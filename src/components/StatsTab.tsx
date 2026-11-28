import React, { useState } from 'react';
import { RotateCcw, Volume2, VolumeX, Star } from 'lucide-react';
import { OkkasUstaPortrait, DetailedMotorcyclePreview } from './RealisticAssets';
import { MOTORCYCLE_MODELS } from '../game/database';
import { getUstaRank } from '../game/rules';
import type { GameSaveState, MotorcycleTypeId } from '../game/types';

interface StatsTabProps {
  saveState: GameSaveState;
  onToggleSound: () => void;
  onResetSave: () => void;
}

export const StatsTab: React.FC<StatsTabProps> = ({
  saveState,
  onToggleSound,
  onResetSave,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const rank = getUstaRank(saveState.reputation, saveState.stats.totalRepaired);
  const bikeTypes = Object.keys(MOTORCYCLE_MODELS) as MotorcycleTypeId[];

  return (
    <div className="flex flex-col h-full min-h-0 px-2.5 pt-2.5 pb-2 bg-[#121417]">
      <div className="flex-1 min-h-0 overflow-y-auto thin-scroll flex flex-col gap-2.5 pr-0.5">
        {/* Ökkeş Usta Master Card */}
        <div className="rounded-xl bg-[#1e2229] border-2 border-[#2f3542] p-3 flex items-center gap-3">
          <OkkasUstaPortrait mood="proud" className="w-16 h-16 shrink-0" />
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-black text-[#f59e0b] truncate">
              Ökkeş Usta
            </h2>
            <p className="text-xs font-bold text-stone-100">{rank}</p>
            <div className="flex items-center gap-1.5 text-xs text-stone-300 mt-1 tabular-nums font-semibold">
              <Star className="w-3.5 h-3.5 text-[#f59e0b] fill-[#f59e0b]" />
              <span>{saveState.reputation.toFixed(2)} / 5.00 İtibar</span>
              <span aria-hidden="true">·</span>
              <span>{saveState.day}. Gün</span>
            </div>
          </div>
        </div>

        {/* Ledger Numbers */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-[#1e2229] border-2 border-[#2f3542] p-2.5">
            <div className="text-[11px] font-bold text-stone-400">Tamir Edilen Motor</div>
            <div className="text-xl font-black text-stone-100 tabular-nums mt-0.5">
              {saveState.stats.totalRepaired}
            </div>
          </div>
          <div className="rounded-xl bg-[#1e2229] border-2 border-[#2f3542] p-2.5">
            <div className="text-[11px] font-bold text-stone-400">Toplam Ciro</div>
            <div className="text-xl font-black text-emerald-400 tabular-nums mt-0.5">
              {saveState.stats.totalRevenue.toLocaleString('tr-TR')} TL
            </div>
          </div>
          <div className="rounded-xl bg-[#1e2229] border-2 border-[#2f3542] p-2.5">
            <div className="text-[11px] font-bold text-stone-400">İkram Edilen Çay</div>
            <div className="text-lg font-black text-[#fbbf24] tabular-nums mt-0.5">
              {saveState.stats.teaServed} Bardak
            </div>
          </div>
          <div className="rounded-xl bg-[#1e2229] border-2 border-[#2f3542] p-2.5">
            <div className="text-[11px] font-bold text-stone-400">Kızıp Giden Müşteri</div>
            <div className="text-lg font-black text-rose-400 tabular-nums mt-0.5">
              {saveState.stats.totalWalked}
            </div>
          </div>
        </div>

        {/* Repaired Breakdown by Bike Model */}
        <div className="rounded-xl bg-[#1e2229] border-2 border-[#2f3542] p-2.5">
          <h3 className="text-[11px] font-black uppercase tracking-wider text-[#f59e0b] mb-1.5">
            Model Bazlı Tamir Defteri
          </h3>
          <div className="flex flex-col gap-1">
            {bikeTypes.map((bId) => (
              <div
                key={bId}
                className="flex items-center justify-between text-xs py-1 border-b border-[#2f3542] last:border-b-0"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <DetailedMotorcyclePreview bikeId={bId} className="w-12 h-7 shrink-0" />
                  <span className="text-stone-200 font-semibold truncate">{MOTORCYCLE_MODELS[bId].name}</span>
                </div>
                <span className="font-black text-[#fbbf24] tabular-nums shrink-0">
                  {saveState.stats.bikesRepairedByType[bId] ?? 0} adet
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sound & Save Reset Controls */}
        <div className="flex flex-col gap-2 pt-0.5">
          <button
            type="button"
            onClick={onToggleSound}
            className="w-full min-h-[46px] rounded-xl bg-[#1e2229] hover:bg-[#2a303b] border-2 border-[#343b4a] border-b-4 border-b-[#0c0e11] text-stone-100 text-xs font-black flex items-center justify-center gap-2 active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer"
          >
            {saveState.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#f59e0b]" />
            ) : (
              <VolumeX className="w-4 h-4 text-stone-400" />
            )}
            <span>
              {saveState.soundEnabled ? 'Ses Efektleri: Açık' : 'Ses Efektleri: Kapalı'}
            </span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full min-h-[46px] rounded-xl bg-[#1e2229] hover:bg-rose-950/60 border-2 border-rose-900/70 border-b-4 border-b-[#0c0e11] text-rose-400 text-xs font-black flex items-center justify-center gap-2 active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Kayıtlı Dükkanı Sıfırla</span>
            </button>
          ) : (
            <div className="rounded-xl bg-rose-950/70 border-2 border-rose-600 p-2.5 flex flex-col gap-2">
              <p className="text-xs text-rose-200 text-center font-bold">
                Tüm paran, günün ve malzemelerin sıfırlansın mı?
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[46px] rounded-xl bg-[#1e2229] border-2 border-[#343b4a] border-b-4 border-b-[#0c0e11] text-stone-200 text-xs font-black cursor-pointer"
                >
                  Vazgeç
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReset(false);
                    onResetSave();
                  }}
                  className="min-h-[46px] rounded-xl bg-rose-600 border-2 border-rose-300 border-b-4 border-b-rose-900 text-white text-xs font-black cursor-pointer"
                >
                  Evet, Sıfırla
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
