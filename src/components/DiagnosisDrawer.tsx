import React from 'react';
import { AlertTriangle, CheckCircle2, Gauge, ArrowRight, Wrench } from 'lucide-react';
import { HOTSPOTS, SPARE_PARTS } from '../game/database';
import type { FaultScenario, HotspotId, PartId } from '../game/types';

interface DiagnosisDrawerProps {
  selectedHotspot: HotspotId | null;
  lastResult: {
    hotspot: HotspotId;
    isFault: boolean;
    readingTitle: string;
    readingText: string;
  } | null;
  faultFound: boolean;
  customerReaction?: string;
  scenario: FaultScenario;
  inventory: Record<PartId, number>;
  inspectedHotspots: HotspotId[];
  onQuickInspect: (hotspot: HotspotId) => void;
  onProceedToBargain: () => void;
}

const HOTSPOT_LIST: HotspotId[] = [
  'motor',
  'karburator',
  'buji',
  'aku',
  'zincir',
  'fren',
  'egzoz',
];

const SHORT_LABELS: Record<HotspotId, string> = {
  motor: 'Motor',
  karburator: 'Karbüratör',
  buji: 'Buji',
  aku: 'Akü',
  zincir: 'Zincir',
  fren: 'Frenler',
  egzoz: 'Egzoz',
};

export const DiagnosisDrawer: React.FC<DiagnosisDrawerProps> = ({
  lastResult,
  faultFound,
  customerReaction,
  scenario,
  inventory,
  inspectedHotspots,
  onQuickInspect,
  onProceedToBargain,
}) => {
  const neededPart = SPARE_PARTS[scenario.requiredPart];
  const stockCount = inventory[scenario.requiredPart] ?? 0;

  if (faultFound) {
    return (
      <div className="flex flex-col gap-2 flex-1 min-h-0 justify-between">
        <div className="rounded-xl p-2.5 bg-red-950/55 border-2 border-red-500/80 flex flex-col gap-1.5 min-h-0">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-black text-red-200 leading-tight">
                ARIZA BULUNDU: {scenario.title}
              </p>
              <p className="text-[11px] text-stone-200 mt-0.5 leading-snug line-clamp-2">
                {scenario.diagnosticReading} {customerReaction ? `— “${customerReaction}”` : ''}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] pt-1 border-t border-red-900/70">
            <span className="text-stone-300 truncate">
              Parça: <strong className="text-[#f59e0b]">{neededPart.name}</strong>
            </span>
            <span className={`tabular-nums font-bold shrink-0 ${stockCount > 0 ? 'text-emerald-400' : 'text-[#f59e0b]'}`}>
              {stockCount > 0 ? `Stok: ${stockCount}` : 'Acil kurye'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onProceedToBargain}
          className="w-full min-h-[50px] rounded-xl bg-[#f59e0b] hover:bg-amber-400 active:translate-y-[2px] active:border-b-2 text-[#121417] border-2 border-[#fde68a] border-b-4 border-b-[#92400e] font-black text-sm uppercase tracking-wide flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer px-3"
        >
          <Wrench className="w-5 h-5 shrink-0" />
          <span>Fiyat Ver & Tamire Geç</span>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 flex-1 min-h-0 justify-between">
      {/* Compact Diagnostic Instrument Bar */}
      <div className="rounded-xl px-2.5 py-2 bg-[#1e2229] border-2 border-[#2f3542] flex items-center gap-2 min-h-[42px]">
        {lastResult ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold text-emerald-300 leading-tight truncate">
                {lastResult.readingTitle}:{' '}
                <span className="font-normal text-stone-200">{lastResult.readingText}</span>
              </p>
              {customerReaction && (
                <p className="text-[10px] text-[#fbbf24] truncate mt-0.5">
                  “{customerReaction}”
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <Gauge className="w-4 h-4 text-[#f59e0b] shrink-0" />
            <p className="text-[11px] text-stone-300 leading-tight">
              Motor üzerindeki büyüteçlere veya aşağıdaki parçalara dokun.
            </p>
          </>
        )}
      </div>

      {/* 4x2 Native Game Action Buttons Grid */}
      <div className="grid grid-cols-4 gap-1.5">
        {HOTSPOT_LIST.map((hId) => {
          const meta = HOTSPOTS[hId];
          const checked = inspectedHotspots.includes(hId);

          return (
            <button
              key={hId}
              type="button"
              onClick={() => onQuickInspect(hId)}
              aria-label={`${meta.label} Kontrol Et`}
              className={`min-h-[46px] px-1 py-1 rounded-xl border-2 border-b-4 text-[11px] font-extrabold leading-tight flex flex-col items-center justify-center text-center transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer ${
                checked
                  ? 'bg-emerald-950/80 border-emerald-600 border-b-emerald-900 text-emerald-300'
                  : 'bg-[#1e2229] border-[#343b4a] border-b-[#0c0e11] text-stone-100 hover:border-[#f59e0b]'
              }`}
            >
              <span className="w-full truncate">{SHORT_LABELS[hId]}</span>
              <span className="text-[9px] font-bold uppercase tracking-wider opacity-80 mt-0.5">
                {checked ? 'Sağlam' : 'Yokla'}
              </span>
            </button>
          );
        })}

        {/* 8th Grid Slot: Quick Inspection Counter Tile */}
        <div className="min-h-[46px] px-1 py-1 rounded-xl border-2 border-[#2a303b] bg-[#121417] text-stone-400 flex flex-col items-center justify-center text-center">
          <span className="text-xs font-black text-[#f59e0b] tabular-nums leading-none">
            {inspectedHotspots.length}/7
          </span>
          <span className="text-[9px] font-bold uppercase mt-1 leading-none">
            Kontrol
          </span>
        </div>
      </div>
    </div>
  );
};
