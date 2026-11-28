import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Coffee,
  Hammer,
  Package,
  Star,
  Store,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  CUSTOMER_PROFILES,
  FAULT_SCENARIOS,
  MOTORCYCLE_MODELS,
  SPARE_PARTS,
} from './game/database';
import {
  applyPersuasionMove,
  buildDailyReport,
  buyShopUpgrade,
  buyWholesalePart,
  calculateQuoteOptions,
  clampReputation,
  computeShopRentAndElectric,
  consumePartsForRepair,
  createInitialSaveState,
  evaluateHotspotInspection,
  evaluatePriceOffer,
  generateDailyCustomers,
  getCustomerReaction,
  hasExistingSave,
  loadSaveState,
  persistSaveState,
  type QuoteOption,
} from './game/rules';
import { soundEngine } from './game/sound';
import type {
  ActiveCustomer,
  DailyReport,
  GameSaveState,
  HotspotId,
  PartId,
  TabId,
  UpgradeId,
} from './game/types';
import { TitleScreen } from './components/TitleScreen';
import { CustomerPortrait, OkkasUstaPortrait } from './components/RealisticAssets';
import { MotorcycleStage } from './components/MotorcycleStage';
import { DiagnosisDrawer } from './components/DiagnosisDrawer';
import { BargainPanel } from './components/BargainPanel';
import { MiniGameStage } from './components/MiniGames';
import { WholesalerTab } from './components/WholesalerTab';
import { UpgradesTab } from './components/UpgradesTab';
import { StatsTab } from './components/StatsTab';
import { EndOfDayModal } from './components/EndOfDayModal';

export default function App() {
  const [hasSave, setHasSave] = useState<boolean>(() => hasExistingSave());
  const [saveState, setSaveState] = useState<GameSaveState>(() => loadSaveState());
  const [screen, setScreen] = useState<'title' | 'playing'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'playing';
    }
    return 'title';
  });

  const [activeTab, setActiveTab] = useState<TabId>('dukkan');
  const [dailyQueue, setDailyQueue] = useState<ActiveCustomer[]>(() =>
    generateDailyCustomers(saveState.day, saveState.upgrades)
  );
  const [customerIndex, setCustomerIndex] = useState(0);

  // Day tracking for End-of-Day Report
  const [dayRevenue, setDayRevenue] = useState(0);
  const [dayPartCost, setDayPartCost] = useState(0);
  const [dayRepDelta, setDayRepDelta] = useState(0);
  const [dayServed, setDayServed] = useState(0);
  const [dayWalked, setDayWalked] = useState(0);
  const [endOfDayReport, setEndOfDayReport] = useState<DailyReport | null>(null);

  // Per-customer interactive UI state
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotId | null>(null);
  const [lastInspection, setLastInspection] = useState<{
    hotspot: HotspotId;
    isFault: boolean;
    readingTitle: string;
    readingText: string;
  } | null>(null);
  const [bargainFeedback, setBargainFeedback] = useState('');
  const [repairBonusNote, setRepairBonusNote] = useState('');

  // Sync sound engine & document.body.dataset.state
  useEffect(() => {
    soundEngine.setEnabled(saveState.soundEnabled);
  }, [saveState.soundEnabled]);

  useEffect(() => {
    document.body.dataset.state = screen;
  }, [screen]);

  // Low-volume looping industrial workshop ambient sound only while playing
  useEffect(() => {
    if (screen === 'playing' && saveState.soundEnabled) {
      soundEngine.startWorkshopAmbient();
      document.body.dataset.ambient = 'playing';
    } else {
      soundEngine.stopWorkshopAmbient();
      document.body.dataset.ambient = 'stopped';
    }
    return () => {
      soundEngine.stopWorkshopAmbient();
    };
  }, [screen, saveState.soundEnabled]);

  // Persist saveState automatically on changes
  useEffect(() => {
    persistSaveState(saveState);
  }, [saveState]);

  const handleStartGame = useCallback(() => {
    soundEngine.playTap();
    if (saveState.soundEnabled) {
      soundEngine.startWorkshopAmbient();
    }
    setScreen('playing');
  }, [saveState.soundEnabled]);

  // Enter / Space shortcut on title screen
  useEffect(() => {
    if (screen !== 'title') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleStartGame();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, handleStartGame]);

  const currentCustomer = dailyQueue[customerIndex] ?? null;
  const currentScenario = useMemo(() => {
    if (!currentCustomer) return null;
    return FAULT_SCENARIOS.find((s) => s.id === currentCustomer.scenarioId) ?? null;
  }, [currentCustomer]);

  const quoteOptions = useMemo(() => {
    if (!currentCustomer || !currentScenario) return [];
    return calculateQuoteOptions(
      currentScenario,
      currentCustomer,
      saveState.reputation,
      saveState.upgrades
    );
  }, [currentCustomer, currentScenario, saveState.reputation, saveState.upgrades]);

  const updateCurrentCustomer = (next: ActiveCustomer) => {
    setDailyQueue((prev) =>
      prev.map((c, idx) => (idx === customerIndex ? next : c))
    );
  };

  const handleInspectHotspot = (hotspotId: HotspotId) => {
    if (!currentCustomer || !currentScenario || currentCustomer.stage !== 'diagnosing') return;

    setSelectedHotspot(hotspotId);
    const result = evaluateHotspotInspection(currentCustomer, hotspotId, currentScenario);
    soundEngine.playSparkTest(result.isFault);

    setLastInspection({
      hotspot: hotspotId,
      isFault: result.isFault,
      readingTitle: result.readingTitle,
      readingText: result.readingText,
    });

    updateCurrentCustomer(result.nextCustomer);

    if (result.repDelta !== 0 || result.patienceLost > 0) {
      setDayRepDelta((d) => d + result.repDelta);
      setSaveState((prev) => ({
        ...prev,
        reputation: clampReputation(prev.reputation + result.repDelta),
        stats: {
          ...prev.stats,
          wrongDiagnoses:
            prev.stats.wrongDiagnoses + (!result.isFault && !result.alreadyInspected ? 1 : 0),
          totalWalked: prev.stats.totalWalked + (result.customerWalkedOut ? 1 : 0),
        },
      }));
    }

    if (result.customerWalkedOut) {
      soundEngine.playWarning();
      setDayWalked((w) => w + 1);
    }
  };

  const handleProceedToBargain = () => {
    if (!currentCustomer || !currentCustomer.faultFound) return;
    soundEngine.playTap();
    setBargainFeedback('');
    updateCurrentCustomer({
      ...currentCustomer,
      stage: 'bargaining',
    });
  };

  const handleSelectQuote = (quote: QuoteOption) => {
    if (!currentCustomer) return;
    const evaluation = evaluatePriceOffer(currentCustomer, quote);

    if (evaluation.status === 'accepted') {
      soundEngine.playCoin();
      setBargainFeedback(evaluation.message);
      setDayRepDelta((d) => d + evaluation.repDelta);
      setSaveState((prev) => ({
        ...prev,
        reputation: clampReputation(prev.reputation + evaluation.repDelta),
      }));
      updateCurrentCustomer(evaluation.nextCustomer);
    } else if (evaluation.status === 'objected') {
      soundEngine.playWarning();
      setBargainFeedback(evaluation.message);
      updateCurrentCustomer(evaluation.nextCustomer);
    } else {
      soundEngine.playWarning();
      setBargainFeedback(evaluation.message);
      setDayWalked((w) => w + 1);
      setDayRepDelta((d) => d + evaluation.repDelta);
      setSaveState((prev) => ({
        ...prev,
        reputation: clampReputation(prev.reputation + evaluation.repDelta),
        stats: {
          ...prev.stats,
          totalWalked: prev.stats.totalWalked + 1,
        },
      }));
      updateCurrentCustomer(evaluation.nextCustomer);
    }
  };

  const handlePersuade = (move: 'tea' | 'old_part') => {
    if (!currentCustomer) return;
    const res = applyPersuasionMove(
      currentCustomer,
      move,
      saveState.upgrades,
      saveState.teaEnergy
    );

    if (move === 'tea' && res.teaCost > 0) {
      soundEngine.playTeaClink();
      setSaveState((prev) => ({
        ...prev,
        teaEnergy: Math.max(0, prev.teaEnergy - res.teaCost),
        stats: {
          ...prev.stats,
          teaServed: prev.stats.teaServed + 1,
        },
      }));
    } else if (res.success) {
      soundEngine.playCoin();
    } else {
      soundEngine.playWarning();
    }

    setBargainFeedback(res.message);
    updateCurrentCustomer(res.nextCustomer);
  };

  const handleRepairComplete = () => {
    if (!currentCustomer || !currentScenario) return;
    soundEngine.playSuccessFanfare();

    const profile = CUSTOMER_PROFILES[currentCustomer.profileId];
    const partRes = consumePartsForRepair(
      saveState.inventory,
      currentScenario.requiredPart,
      currentScenario.partQty
    );

    const tip =
      currentCustomer.selectedStrategy === 'esnaf' && Math.random() < profile.tipChance
        ? 40
        : 0;
    const earned = currentCustomer.agreedPrice + tip;
    const netCashChange = earned - partRes.emergencyOrderCost;

    setDayRevenue((r) => r + earned);
    setDayPartCost((c) => c + partRes.wholesaleCostValue);
    setDayServed((s) => s + 1);
    setDayRepDelta((d) => d + currentScenario.reputationReward);

    const partName = SPARE_PARTS[currentScenario.requiredPart].name;
    const noteParts: string[] = [];
    if (!partRes.usedFromStock) {
      noteParts.push(
        `Depoda ${partName} kalmadığı için acil kuryeden ${partRes.emergencyOrderCost} TL’ye temin edildi.`
      );
    }
    if (tip > 0) {
      noteParts.push(`Müşteri esnaflığından memnun kalıp +${tip} TL bahşiş bıraktı!`);
    }
    setRepairBonusNote(noteParts.join(' '));

    setSaveState((prev) => ({
      ...prev,
      cash: prev.cash + netCashChange,
      reputation: clampReputation(prev.reputation + currentScenario.reputationReward),
      inventory: partRes.nextInventory,
      stats: {
        ...prev.stats,
        totalRepaired: prev.stats.totalRepaired + 1,
        totalRevenue: prev.stats.totalRevenue + earned,
        totalExpenses: prev.stats.totalExpenses + partRes.emergencyOrderCost,
        bikesRepairedByType: {
          ...prev.stats.bikesRepairedByType,
          [currentCustomer.bikeId]:
            (prev.stats.bikesRepairedByType[currentCustomer.bikeId] ?? 0) + 1,
        },
      },
    }));

    const farewell = getCustomerReaction(
      currentCustomer.profileId,
      'repairDoneFarewells',
      saveState.day + customerIndex
    );

    updateCurrentCustomer({
      ...currentCustomer,
      stage: 'resolved',
      leftAngry: false,
      outcomeMessage: `${earned} TL tahsil edildi! “${farewell}”`,
    });
  };

  const handleNextCustomer = () => {
    soundEngine.playTap();
    setSelectedHotspot(null);
    setLastInspection(null);
    setBargainFeedback('');
    setRepairBonusNote('');

    if (customerIndex + 1 < dailyQueue.length) {
      setCustomerIndex((idx) => idx + 1);
    } else {
      // Day finished -> build report & deduct daily shop rent/electric
      const report = buildDailyReport({
        day: saveState.day,
        customersServed: dayServed,
        customersWalked: dayWalked,
        revenue: dayRevenue,
        partExpenses: dayPartCost,
        reputationDelta: dayRepDelta,
      });
      setEndOfDayReport(report);
    }
  };

  const handleStartNextDay = () => {
    if (!endOfDayReport) return;
    soundEngine.playCoin();

    const rent = computeShopRentAndElectric(saveState.day);
    const nextDay = saveState.day + 1;

    setSaveState((prev) => ({
      ...prev,
      day: nextDay,
      cash: Math.max(0, prev.cash - rent),
      teaEnergy: prev.maxTeaEnergy,
      stats: {
        ...prev.stats,
        totalExpenses: prev.stats.totalExpenses + rent,
      },
      recentReports: [endOfDayReport, ...prev.recentReports].slice(0, 10),
    }));

    setDailyQueue(generateDailyCustomers(nextDay, saveState.upgrades));
    setCustomerIndex(0);
    setDayRevenue(0);
    setDayPartCost(0);
    setDayRepDelta(0);
    setDayServed(0);
    setDayWalked(0);
    setEndOfDayReport(null);
    setSelectedHotspot(null);
    setLastInspection(null);
    setBargainFeedback('');
    setRepairBonusNote('');
  };

  const handleBuyPart = (partId: PartId, qty: number) => {
    const res = buyWholesalePart(saveState, partId, qty);
    if (res.success) {
      soundEngine.playCoin();
      setSaveState(res.nextState);
    } else {
      soundEngine.playWarning();
    }
  };

  const handleBuyUpgrade = (upgradeId: UpgradeId) => {
    const res = buyShopUpgrade(saveState, upgradeId);
    if (res.success) {
      soundEngine.playSuccessFanfare();
      setSaveState(res.nextState);
    } else {
      soundEngine.playWarning();
    }
  };

  const handleToggleSound = () => {
    setSaveState((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  const handleResetSave = () => {
    const fresh = createInitialSaveState();
    setSaveState(fresh);
    setHasSave(false);
    setDailyQueue(generateDailyCustomers(1, fresh.upgrades));
    setCustomerIndex(0);
    setDayRevenue(0);
    setDayPartCost(0);
    setDayRepDelta(0);
    setDayServed(0);
    setDayWalked(0);
    setEndOfDayReport(null);
    setSelectedHotspot(null);
    setLastInspection(null);
    setBargainFeedback('');
    setRepairBonusNote('');
    setActiveTab('dukkan');
    soundEngine.playTap();
  };

  return (
    <div className="w-full h-[100dvh] bg-[#0c0e11] flex items-center justify-center overflow-hidden sanayi-grid-bg">
      {/* Locked Portrait Android Mobile Game Shell (max 430px, 100dvh, zero page scroll) */}
      <div className="relative w-full max-w-[430px] h-[100dvh] bg-[#121417] border-x-2 border-[#2a2f3a] shadow-[0_0_50px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden">
        {screen === 'title' ? (
          <TitleScreen
            saveState={saveState}
            hasSave={hasSave}
            onStart={handleStartGame}
            onToggleSound={handleToggleSound}
          />
        ) : (
          <>
            {/* TOP GAME HUD BAR */}
            <header className="h-[52px] shrink-0 bg-[#1e2229] border-b-2 border-[#2f3542] px-2.5 flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 bg-[#121417] border-2 border-[#343b4a] rounded-lg px-2 py-1 text-[11px] font-black tabular-nums">
                <span className="text-[#f59e0b]">{saveState.day}. GÜN</span>
                {activeTab === 'dukkan' && (
                  <>
                    <span className="text-stone-500" aria-hidden="true">·</span>
                    <span className="text-stone-200">
                      {Math.min(customerIndex + 1, dailyQueue.length)}/{dailyQueue.length}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-1.5 text-[11px] font-black tabular-nums">
                <span
                  className="bg-[#121417] border-2 border-emerald-700/70 rounded-lg px-2 py-1 text-emerald-400"
                  aria-label="Kasa bakiyesi"
                >
                  {saveState.cash.toLocaleString('tr-TR')} TL
                </span>
                <span
                  className="bg-[#121417] border-2 border-[#343b4a] rounded-lg px-2 py-1 flex items-center gap-1 text-[#fbbf24]"
                  aria-label="İtibar puanı"
                >
                  <Star className="w-3.5 h-3.5 fill-[#f59e0b] text-[#f59e0b]" />
                  {saveState.reputation.toFixed(1)}
                </span>
                <span
                  className="bg-[#121417] border-2 border-[#343b4a] rounded-lg px-2 py-1 flex items-center gap-1 text-orange-300"
                  aria-label="Çay enerjisi"
                >
                  <Coffee className="w-3.5 h-3.5 text-orange-400" />
                  {saveState.teaEnergy}
                </span>
              </div>
            </header>

            {/* MAIN CONTENT STAGE */}
            <main className="flex-1 min-h-0 flex flex-col overflow-hidden bg-[#121417]">
              {activeTab === 'dukkan' && currentCustomer && currentScenario && (
                <div className="flex flex-col h-full min-h-0 p-2 gap-2">
                  {currentCustomer.stage === 'diagnosing' ? (
                    <>
                      {/* UPPER 60%: Motorcycle Repair Workshop Stage */}
                      <MotorcycleStage
                        bikeId={currentCustomer.bikeId}
                        inspectedHotspots={currentCustomer.inspectedHotspots}
                        faultHotspot={currentScenario.hotspot}
                        faultFound={currentCustomer.faultFound}
                        selectedHotspot={selectedHotspot}
                        upgrades={saveState.upgrades}
                        onSelectHotspot={handleInspectHotspot}
                      />

                      {/* LOWER 40%: Customer Speech Bubble + Game Action Buttons */}
                      <div className="flex-[4] min-h-0 flex flex-col gap-1.5">
                        <div
                          key={currentCustomer.instanceId}
                          data-customer-id={currentCustomer.instanceId}
                          className="animate-customer-enter rounded-xl bg-[#1e2229] border-2 border-[#2f3542] px-2.5 py-1.5 flex items-center gap-2 shrink-0"
                        >
                          <CustomerPortrait
                            profileId={currentCustomer.profileId}
                            className="w-11 h-11 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-black text-stone-100 truncate">
                                {currentCustomer.name}{' '}
                                <span className="font-semibold text-[#f59e0b]">
                                  · {CUSTOMER_PROFILES[currentCustomer.profileId].title}
                                </span>
                              </span>
                              <span className="text-[10px] font-black bg-[#121417] border border-[#343b4a] px-1.5 py-0.5 rounded text-[#fbbf24] tabular-nums shrink-0">
                                Sabır {currentCustomer.patience}/{currentCustomer.maxPatience}
                              </span>
                            </div>
                            <p className="text-[11px] text-stone-200 mt-0.5 leading-snug line-clamp-2">
                              “{currentScenario.complaint}”
                            </p>
                          </div>
                        </div>

                        <DiagnosisDrawer
                          selectedHotspot={selectedHotspot}
                          lastResult={lastInspection}
                          faultFound={currentCustomer.faultFound}
                          customerReaction={
                            lastInspection
                              ? getCustomerReaction(
                                  currentCustomer.profileId,
                                  lastInspection.isFault
                                    ? 'faultFoundReactions'
                                    : 'wrongCheckReactions',
                                  currentCustomer.inspectedHotspots.length
                                )
                              : undefined
                          }
                          scenario={currentScenario}
                          inventory={saveState.inventory}
                          inspectedHotspots={currentCustomer.inspectedHotspots}
                          onQuickInspect={handleInspectHotspot}
                          onProceedToBargain={handleProceedToBargain}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Customer Speech Header for Bargaining / Repairing / Resolved */}
                      <div
                        key={currentCustomer.instanceId}
                        data-customer-id={currentCustomer.instanceId}
                        className="animate-customer-enter rounded-xl bg-[#1e2229] border-2 border-[#2f3542] p-2.5 flex items-start gap-2.5 shrink-0"
                      >
                        <CustomerPortrait
                          profileId={currentCustomer.profileId}
                          className="w-12 h-12 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-black text-stone-100 truncate">
                              {currentCustomer.name}{' '}
                              <span className="font-semibold text-[#f59e0b]">
                                · {CUSTOMER_PROFILES[currentCustomer.profileId].title}
                              </span>
                            </span>
                            <span className="text-[11px] font-black bg-[#121417] border border-[#343b4a] px-1.5 py-0.5 rounded text-[#fbbf24] tabular-nums shrink-0">
                              Sabır {currentCustomer.patience}/{currentCustomer.maxPatience}
                            </span>
                          </div>
                          <p className="text-[11px] text-amber-300/95 mt-0.5 leading-snug">
                            “{currentCustomer.greetingLine}”
                          </p>
                          <p className="text-xs text-stone-200 mt-0.5 leading-snug line-clamp-2">
                            “{currentScenario.complaint}”
                          </p>
                        </div>
                      </div>

                      {currentCustomer.stage === 'bargaining' && (
                        <BargainPanel
                          customer={currentCustomer}
                          scenario={currentScenario}
                          quotes={quoteOptions}
                          inventory={saveState.inventory}
                          upgrades={saveState.upgrades}
                          teaEnergy={saveState.teaEnergy}
                          feedbackMessage={bargainFeedback}
                          onSelectQuote={handleSelectQuote}
                          onPersuade={handlePersuade}
                        />
                      )}

                      {currentCustomer.stage === 'repairing' && (
                        <MiniGameStage
                          miniGame={currentScenario.miniGame}
                          scenario={currentScenario}
                          hasAirGun={saveState.upgrades.havali_tabanca}
                          onComplete={handleRepairComplete}
                        />
                      )}

                      {currentCustomer.stage === 'resolved' && (
                        <div className="flex-1 flex flex-col justify-between rounded-2xl bg-[#1e2229] border-2 border-[#2f3542] p-4">
                          <div className="flex flex-col items-center text-center my-auto gap-3">
                            {currentCustomer.leftAngry ? (
                              <XCircle className="w-14 h-14 text-rose-500" />
                            ) : (
                              <CheckCircle2 className="w-14 h-14 text-emerald-400" />
                            )}
                            <h3
                              className={`text-lg font-black ${
                                currentCustomer.leftAngry ? 'text-rose-300' : 'text-emerald-300'
                              }`}
                            >
                              {currentCustomer.leftAngry
                                ? 'Müşteri Dükkandan Ayrıldı'
                                : 'Tamir Başarıyla Tamamlandı!'}
                            </h3>
                            <p className="text-sm text-stone-200 leading-relaxed max-w-[290px]">
                              {currentCustomer.outcomeMessage}
                            </p>
                            {repairBonusNote && (
                              <p className="text-xs text-[#fbbf24] font-bold max-w-[290px]">
                                {repairBonusNote}
                              </p>
                            )}
                            <div className="flex items-center gap-2.5 pt-2">
                              <OkkasUstaPortrait
                                mood={currentCustomer.leftAngry ? 'worried' : 'proud'}
                                className="w-12 h-12"
                              />
                              <span className="text-xs text-stone-300 text-left max-w-[200px]">
                                {currentCustomer.leftAngry
                                  ? 'Canın sağ olsun yiğidim, kısmetten ötesi olmaz. Sıradaki motora bakak.'
                                  : `${MOTORCYCLE_MODELS[currentCustomer.bikeId].name} ceylan gibi oldu, güle güle bin!`}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={handleNextCustomer}
                            className="w-full min-h-[52px] rounded-xl bg-[#f59e0b] hover:bg-amber-400 active:translate-y-[2px] active:border-b-2 text-[#121417] border-2 border-[#fde68a] border-b-4 border-b-[#92400e] font-black text-base uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer transition-all"
                          >
                            <span>
                              {customerIndex + 1 < dailyQueue.length
                                ? 'Sıradaki Müşteriyi Al'
                                : 'Gün Sonu Hesabını Kes'}
                            </span>
                            <ArrowRight className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {activeTab === 'toptanci' && (
                <WholesalerTab
                  cash={saveState.cash}
                  inventory={saveState.inventory}
                  onBuyPart={handleBuyPart}
                />
              )}

              {activeTab === 'gelistirmeler' && (
                <UpgradesTab
                  cash={saveState.cash}
                  upgrades={saveState.upgrades}
                  onBuyUpgrade={handleBuyUpgrade}
                />
              )}

              {activeTab === 'istatistikler' && (
                <StatsTab
                  saveState={saveState}
                  onToggleSound={handleToggleSound}
                  onResetSave={handleResetSave}
                />
              )}
            </main>

            {/* LARGE TACTILE ANDROID GAME BOTTOM TABS */}
            <nav
              aria-label="Ana menü"
              className="h-[66px] shrink-0 bg-[#1e2229] border-t-2 border-[#2f3542] grid grid-cols-4 gap-1.5 p-1.5"
            >
              {(
                [
                  { id: 'dukkan', label: 'Dükkan', icon: Store },
                  { id: 'toptanci', label: 'Toptancı', icon: Package },
                  { id: 'gelistirmeler', label: 'Geliştirmeler', icon: Hammer },
                  { id: 'istatistikler', label: 'İstatistikler', icon: BarChart3 },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setActiveTab(id);
                    }}
                    className={`min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl border-2 border-b-4 transition-all active:translate-y-[1px] active:border-b-2 cursor-pointer ${
                      active
                        ? 'bg-[#f59e0b] text-[#121417] border-[#fde68a] border-b-[#92400e] font-black shadow-md'
                        : 'bg-[#121417] text-stone-300 border-[#2f3542] border-b-[#090a0c] hover:border-[#4b5563] font-bold'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-[#121417]' : 'text-[#f59e0b]'}`} />
                    <span className="text-[10px] leading-none whitespace-nowrap">
                      {label}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* END OF DAY MODAL */}
            {endOfDayReport && (
              <EndOfDayModal report={endOfDayReport} onNextDay={handleStartNextDay} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
