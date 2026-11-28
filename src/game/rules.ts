import {
  CUSTOMER_PROFILES,
  FAULT_SCENARIOS,
  HOTSPOTS,
  MOTORCYCLE_MODELS,
  SPARE_PARTS,
  UPGRADES,
} from './database';
import type {
  ActiveCustomer,
  CustomerProfileId,
  DailyReport,
  FaultScenario,
  GameSaveState,
  HotspotId,
  MotorcycleTypeId,
  PartId,
  PriceStrategy,
  UpgradeId,
} from './types';

export const SAVE_STORAGE_KEY = 'okkes_usta_moto_save_v1';

export function clampReputation(val: number): number {
  return Math.round(Math.max(1.0, Math.min(5.0, val)) * 100) / 100;
}

export function createInitialSaveState(): GameSaveState {
  return {
    day: 1,
    cash: 1250,
    reputation: 3.2,
    teaEnergy: 100,
    maxTeaEnergy: 100,
    inventory: {
      buji: 3,
      karburator_tamir: 2,
      disli_seti_14_36: 1,
      disli_seti_14_38: 1,
      aku: 1,
      fren_balatasi: 2,
      motor_yagi: 2,
      elektrik_konjektor: 1,
      debriyaj_balatasi: 1,
      egzoz_conta: 2,
    },
    upgrades: {
      havali_tabanca: false,
      hidrolik_lift: false,
      cay_ocagi: false,
      tabela_isiklandirma: false,
    },
    soundEnabled: true,
    stats: {
      totalRepaired: 0,
      totalWalked: 0,
      totalRevenue: 0,
      totalExpenses: 0,
      wrongDiagnoses: 0,
      teaServed: 0,
      bikesRepairedByType: {
        cup_50: 0,
        cg_150: 0,
        scooter_125: 0,
        naked_250: 0,
      },
    },
    recentReports: [],
  };
}

export function loadSaveState(): GameSaveState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createInitialSaveState();
    }
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return createInitialSaveState();
    const parsed = JSON.parse(raw) as Partial<GameSaveState>;
    const initial = createInitialSaveState();
    return {
      ...initial,
      ...parsed,
      inventory: { ...initial.inventory, ...(parsed.inventory ?? {}) },
      upgrades: { ...initial.upgrades, ...(parsed.upgrades ?? {}) },
      stats: {
        ...initial.stats,
        ...(parsed.stats ?? {}),
        bikesRepairedByType: {
          ...initial.stats.bikesRepairedByType,
          ...(parsed.stats?.bikesRepairedByType ?? {}),
        },
      },
      recentReports: Array.isArray(parsed.recentReports) ? parsed.recentReports : [],
    };
  } catch {
    return createInitialSaveState();
  }
}

export function persistSaveState(state: GameSaveState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function hasExistingSave(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    return window.localStorage.getItem(SAVE_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

export function getCustomerCountForDay(upgrades: Record<UpgradeId, boolean>): number {
  return upgrades.tabela_isiklandirma ? 5 : 3;
}

export function generateDailyCustomers(
  day: number,
  upgrades: Record<UpgradeId, boolean>,
  rng: () => number = Math.random
): ActiveCustomer[] {
  const count = getCustomerCountForDay(upgrades);
  const availableBikes: MotorcycleTypeId[] = upgrades.hidrolik_lift
    ? ['cup_50', 'cg_150', 'scooter_125', 'naked_250']
    : ['cup_50', 'cg_150', 'scooter_125'];

  const availableScenarios = FAULT_SCENARIOS.filter((sc) =>
    sc.allowedBikes.some((b) => availableBikes.includes(b))
  );

  const profileIds = Object.keys(CUSTOMER_PROFILES) as CustomerProfileId[];
  const usedScenarioIds = new Set<string>();
  const customers: ActiveCustomer[] = [];

  for (let i = 0; i < count; i++) {
    const scenarioPool = availableScenarios.filter((s) => !usedScenarioIds.has(s.id));
    const pool = scenarioPool.length > 0 ? scenarioPool : availableScenarios;
    const scenario = pool[Math.floor(rng() * pool.length)];
    usedScenarioIds.add(scenario.id);

    const validBikesForScenario = scenario.allowedBikes.filter((b) =>
      availableBikes.includes(b)
    );
    const bikeId =
      validBikesForScenario[Math.floor(rng() * validBikesForScenario.length)] ??
      availableBikes[0];

    const profileId = profileIds[Math.floor(rng() * profileIds.length)];
    const profile = CUSTOMER_PROFILES[profileId];
    const name =
      profile.sampleNames[Math.floor(rng() * profile.sampleNames.length)];
    const greetings = profile.dialogueTemplates.greetings;
    const greetingLine = greetings[Math.floor(rng() * greetings.length)];

    customers.push({
      instanceId: `d${day}_c${i}_${scenario.id}`,
      name,
      profileId,
      bikeId,
      scenarioId: scenario.id,
      greetingLine,
      patience: profile.maxPatience,
      maxPatience: profile.maxPatience,
      inspectedHotspots: [],
      faultFound: false,
      stage: 'diagnosing',
      negotiationAttempted: false,
      objectedStrategy: null,
      teaUsed: false,
      oldPartShown: false,
      agreedPrice: 0,
      selectedStrategy: null,
      outcomeMessage: '',
      leftAngry: false,
    });
  }

  return customers;
}

export function getCustomerReaction(
  profileId: CustomerProfileId,
  category: 'wrongCheckReactions' | 'faultFoundReactions' | 'repairDoneFarewells',
  seedIndex = 0
): string {
  const list = CUSTOMER_PROFILES[profileId].dialogueTemplates[category];
  if (!list || list.length === 0) return '';
  return list[Math.abs(seedIndex) % list.length];
}

export interface InspectionResult {
  isFault: boolean;
  alreadyInspected: boolean;
  readingTitle: string;
  readingText: string;
  patienceLost: number;
  repDelta: number;
  customerWalkedOut: boolean;
  nextCustomer: ActiveCustomer;
}

export function evaluateHotspotInspection(
  customer: ActiveCustomer,
  hotspotId: HotspotId,
  scenario: FaultScenario
): InspectionResult {
  const meta = HOTSPOTS[hotspotId];
  const alreadyInspected = customer.inspectedHotspots.includes(hotspotId);

  if (alreadyInspected) {
    const isFault = hotspotId === scenario.hotspot;
    return {
      isFault,
      alreadyInspected: true,
      readingTitle: meta.toolName,
      readingText: isFault
        ? scenario.diagnosticReading
        : meta.healthyReadings[0],
      patienceLost: 0,
      repDelta: 0,
      customerWalkedOut: false,
      nextCustomer: customer,
    };
  }

  const nextInspected = [...customer.inspectedHotspots, hotspotId];

  if (hotspotId === scenario.hotspot) {
    return {
      isFault: true,
      alreadyInspected: false,
      readingTitle: meta.toolName,
      readingText: scenario.diagnosticReading,
      patienceLost: 0,
      repDelta: 0.05,
      customerWalkedOut: false,
      nextCustomer: {
        ...customer,
        inspectedHotspots: nextInspected,
        faultFound: true,
      },
    };
  }

  // Wrong hotspot checked
  const nextPatience = Math.max(0, customer.patience - 1);
  const walkedOut = nextPatience <= 0;
  const repDelta = walkedOut ? -0.25 : -0.05;
  const readingIdx = nextInspected.length % meta.healthyReadings.length;

  return {
    isFault: false,
    alreadyInspected: false,
    readingTitle: meta.toolName,
    readingText: meta.healthyReadings[readingIdx],
    patienceLost: 1,
    repDelta,
    customerWalkedOut: walkedOut,
    nextCustomer: {
      ...customer,
      inspectedHotspots: nextInspected,
      patience: nextPatience,
      stage: walkedOut ? 'resolved' : customer.stage,
      leftAngry: walkedOut,
      outcomeMessage: walkedOut
        ? 'Usta sağlam yerleri kurcalayıp durdun, ben gidiyorum!'
        : '',
    },
  };
}

export interface QuoteOption {
  strategy: PriceStrategy;
  label: string;
  subtitle: string;
  partCost: number;
  laborCost: number;
  totalPrice: number;
  repDelta: number;
  acceptChance: number; // 0 to 1
}

export function calculateQuoteOptions(
  scenario: FaultScenario,
  customer: ActiveCustomer,
  reputation: number,
  upgrades: Record<UpgradeId, boolean>
): QuoteOption[] {
  const part = SPARE_PARTS[scenario.requiredPart];
  const profile = CUSTOMER_PROFILES[customer.profileId];
  const basePartCost = part.retailPrice * scenario.partQty;
  const airGunBonus = upgrades.havali_tabanca ? 50 : 0;
  const baseLabor = scenario.laborFee + airGunBonus;
  const teaBonus = upgrades.cay_ocagi ? 0.15 : 0;
  const repBonus = (reputation - 3.0) * 0.06;

  const esnafTotal = Math.round((basePartCost + baseLabor * 0.8) / 10) * 10;
  const piyasaTotal = Math.round((basePartCost + baseLabor) / 10) * 10;
  const sanayiTotal = Math.round((basePartCost * 1.18 + baseLabor * 1.45) / 10) * 10;

  const piyasaChance = Math.max(
    0.4,
    Math.min(0.95, 0.72 * profile.priceTolerance + teaBonus + repBonus)
  );
  const sanayiChance = Math.max(
    0.15,
    Math.min(0.75, 0.35 * profile.priceTolerance + teaBonus + repBonus)
  );

  return [
    {
      strategy: 'esnaf',
      label: 'Esnaf İşi',
      subtitle: 'Makul fiyat · Kesin kabul · Yüksek itibar',
      partCost: basePartCost,
      laborCost: esnafTotal - basePartCost,
      totalPrice: esnafTotal,
      repDelta: 0.15,
      acceptChance: 1.0,
    },
    {
      strategy: 'piyasa',
      label: 'Piyasa Fiyatı',
      subtitle: 'Dengeli kâr · Normal itibar',
      partCost: basePartCost,
      laborCost: piyasaTotal - basePartCost,
      totalPrice: piyasaTotal,
      repDelta: 0.05,
      acceptChance: Math.round(piyasaChance * 100) / 100,
    },
    {
      strategy: 'sanayi',
      label: 'Sanayi Tarifesi',
      subtitle: 'Yüksek kâr · İtiraz ve itibar riski',
      partCost: basePartCost,
      laborCost: sanayiTotal - basePartCost,
      totalPrice: sanayiTotal,
      repDelta: -0.15,
      acceptChance: Math.round(sanayiChance * 100) / 100,
    },
  ];
}

export interface OfferEvaluation {
  status: 'accepted' | 'objected' | 'walked_away';
  message: string;
  agreedPrice: number;
  repDelta: number;
  nextCustomer: ActiveCustomer;
}

export function evaluatePriceOffer(
  customer: ActiveCustomer,
  quote: QuoteOption,
  rng: () => number = Math.random
): OfferEvaluation {
  const profile = CUSTOMER_PROFILES[customer.profileId];
  const roll = rng();

  if (quote.strategy === 'esnaf' || roll <= quote.acceptChance) {
    return {
      status: 'accepted',
      message: profile.bargainPhrases.accept,
      agreedPrice: quote.totalPrice,
      repDelta: quote.repDelta,
      nextCustomer: {
        ...customer,
        stage: 'repairing',
        selectedStrategy: quote.strategy,
        agreedPrice: quote.totalPrice,
        objectedStrategy: null,
      },
    };
  }

  // Customer objects; if already objected once or very low patience, walks away
  if (customer.negotiationAttempted || customer.patience <= 1) {
    return {
      status: 'walked_away',
      message: profile.bargainPhrases.walkAway,
      agreedPrice: 0,
      repDelta: -0.2,
      nextCustomer: {
        ...customer,
        stage: 'resolved',
        leftAngry: true,
        outcomeMessage: profile.bargainPhrases.walkAway,
      },
    };
  }

  return {
    status: 'objected',
    message: profile.bargainPhrases.objection,
    agreedPrice: quote.totalPrice,
    repDelta: 0,
    nextCustomer: {
      ...customer,
      patience: customer.patience - 1,
      negotiationAttempted: true,
      objectedStrategy: quote.strategy,
      selectedStrategy: quote.strategy,
      agreedPrice: quote.totalPrice,
    },
  };
}

export function getTeaCost(upgrades: Record<UpgradeId, boolean>): number {
  return upgrades.cay_ocagi ? 12 : 25;
}

export interface PersuasionResult {
  success: boolean;
  message: string;
  teaCost: number;
  nextCustomer: ActiveCustomer;
}

export function applyPersuasionMove(
  customer: ActiveCustomer,
  move: 'tea' | 'old_part',
  upgrades: Record<UpgradeId, boolean>,
  teaEnergy: number,
  rng: () => number = Math.random
): PersuasionResult {
  const profile = CUSTOMER_PROFILES[customer.profileId];

  if (move === 'tea') {
    const cost = getTeaCost(upgrades);
    if (teaEnergy < cost) {
      return {
        success: false,
        message: 'Demlikte çay kalmamış! İkna etmek için çay enerjisi gerekli.',
        teaCost: 0,
        nextCustomer: customer,
      };
    }

    const chance = upgrades.cay_ocagi ? 0.92 : 0.72;
    const success = rng() <= chance;

    if (success) {
      return {
        success: true,
        message: profile.bargainPhrases.teaConvinced,
        teaCost: cost,
        nextCustomer: {
          ...customer,
          teaUsed: true,
          stage: 'repairing',
          objectedStrategy: null,
        },
      };
    }

    return {
      success: false,
      message: 'Çay güzel ama fiyat hala yüksek geldi usta, biraz düş istersen.',
      teaCost: cost,
      nextCustomer: {
        ...customer,
        teaUsed: true,
      },
    };
  }

  // 'old_part'
  const chance = customer.objectedStrategy === 'piyasa' ? 0.8 : 0.55;
  const success = rng() <= chance;

  if (success) {
    return {
      success: true,
      message: profile.bargainPhrases.oldPartConvinced,
      teaCost: 0,
      nextCustomer: {
        ...customer,
        oldPartShown: true,
        stage: 'repairing',
        objectedStrategy: null,
      },
    };
  }

  return {
    success: false,
    message: 'Parçayı gördüm de usta işçiliği biraz makul tutalım yine de.',
    teaCost: 0,
    nextCustomer: {
      ...customer,
      oldPartShown: true,
    },
  };
}

export function consumePartsForRepair(
  inventory: Record<PartId, number>,
  partId: PartId,
  qty: number
): {
  nextInventory: Record<PartId, number>;
  usedFromStock: boolean;
  emergencyOrderCost: number;
  wholesaleCostValue: number;
} {
  const part = SPARE_PARTS[partId];
  const currentQty = inventory[partId] ?? 0;

  if (currentQty >= qty) {
    return {
      nextInventory: {
        ...inventory,
        [partId]: currentQty - qty,
      },
      usedFromStock: true,
      emergencyOrderCost: 0,
      wholesaleCostValue: part.wholesalePrice * qty,
    };
  }

  // Emergency local courier order (more expensive than wholesaler)
  const emergencyCost = Math.round(part.retailPrice * 0.85) * qty;
  return {
    nextInventory: inventory,
    usedFromStock: false,
    emergencyOrderCost: emergencyCost,
    wholesaleCostValue: emergencyCost,
  };
}

export function buyWholesalePart(
  state: GameSaveState,
  partId: PartId,
  quantity: number
): { success: boolean; nextState: GameSaveState; cost: number } {
  const part = SPARE_PARTS[partId];
  const cost = part.wholesalePrice * quantity;
  if (quantity <= 0 || state.cash < cost) {
    return { success: false, nextState: state, cost };
  }

  return {
    success: true,
    cost,
    nextState: {
      ...state,
      cash: state.cash - cost,
      inventory: {
        ...state.inventory,
        [partId]: (state.inventory[partId] ?? 0) + quantity,
      },
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + cost,
      },
    },
  };
}

export function buyShopUpgrade(
  state: GameSaveState,
  upgradeId: UpgradeId
): { success: boolean; nextState: GameSaveState } {
  const upgrade = UPGRADES.find((u) => u.id === upgradeId);
  if (!upgrade || state.upgrades[upgradeId] || state.cash < upgrade.price) {
    return { success: false, nextState: state };
  }

  return {
    success: true,
    nextState: {
      ...state,
      cash: state.cash - upgrade.price,
      upgrades: {
        ...state.upgrades,
        [upgradeId]: true,
      },
      stats: {
        ...state.stats,
        totalExpenses: state.stats.totalExpenses + upgrade.price,
      },
    },
  };
}

export function computeShopRentAndElectric(day: number): number {
  return Math.min(450, 180 + (day - 1) * 15);
}

export function buildDailyReport(params: {
  day: number;
  customersServed: number;
  customersWalked: number;
  revenue: number;
  partExpenses: number;
  reputationDelta: number;
}): DailyReport {
  const shopRentAndElectric = computeShopRentAndElectric(params.day);
  const netProfit = params.revenue - params.partExpenses - shopRentAndElectric;
  return {
    day: params.day,
    customersServed: params.customersServed,
    customersWalked: params.customersWalked,
    revenue: params.revenue,
    partExpenses: params.partExpenses,
    shopRentAndElectric,
    netProfit,
    reputationDelta: Math.round(params.reputationDelta * 100) / 100,
  };
}

export function getUstaRank(reputation: number, totalRepaired: number): string {
  if (totalRepaired >= 35 && reputation >= 4.5) return 'Sanayinin Efsanesi';
  if (totalRepaired >= 20 && reputation >= 4.0) return 'Baş Usta';
  if (totalRepaired >= 10 && reputation >= 3.5) return 'Kadrolu Usta';
  if (totalRepaired >= 4) return 'Pratik Kalfa';
  return 'Yeni Esnaf';
}

export function getBikeDisplayName(bikeId: MotorcycleTypeId): string {
  return MOTORCYCLE_MODELS[bikeId].name;
}
