import React from 'react';
import { Volume2, VolumeX, Wrench } from 'lucide-react';
import { OkkasUstaPortrait } from './RealisticAssets';
import type { GameSaveState } from '../game/types';
import { getUstaRank } from '../game/rules';

interface TitleScreenProps {
  saveState: GameSaveState;
  hasSave: boolean;
  onStart: () => void;
  onToggleSound: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  saveState,
  hasSave,
  onStart,
  onToggleSound,
}) => {
  const rank = getUstaRank(saveState.reputation, saveState.stats.totalRepaired);

  return (
    <div className="relative flex flex-col justify-between h-full w-full bg-[#121417] text-stone-100 overflow-hidden px-4 py-5">
      {/* Sanayi Workshop Atmospheric SVG Backdrop */}
      <svg
        viewBox="0 0 400 720"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect x="20" y="20" width="360" height="220" fill="#1e2229" stroke="#2f3542" strokeWidth="2" />
        {[45, 70, 95, 120, 145, 170, 195, 220].map((y) => (
          <line key={y} x1="22" y1={y} x2="378" y2={y} stroke="#121417" strokeWidth="3" />
        ))}
        <line x1="200" y1="0" x2="200" y2="54" stroke="#57534e" strokeWidth="3" />
        <path d="M170 54 L230 54 L245 76 L155 76 Z" fill="#44403c" />
        <polygon points="155,76 245,76 340,420 60,420" fill="#f59e0b" opacity="0.08" />
        <rect x="0" y="540" width="400" height="180" fill="#181b21" />
        <ellipse cx="200" cy="600" rx="130" ry="26" fill="#0c0e11" opacity="0.8" />
      </svg>

      {/* Top Row: Sound Toggle */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#f59e0b] bg-[#1e2229] border-2 border-[#2f3542] px-2.5 py-1 rounded-lg">
          Oto Sanayi · Mobil Oyun
        </span>
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={saveState.soundEnabled ? 'Sesi kapat' : 'Sesi aç'}
          className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl bg-[#1e2229] border-2 border-[#343b4a] border-b-4 border-b-[#0c0e11] text-stone-200 active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer"
        >
          {saveState.soundEnabled ? <Volume2 className="w-5 h-5 text-[#f59e0b]" /> : <VolumeX className="w-5 h-5 text-stone-500" />}
        </button>
      </div>

      {/* Centerpiece: Shop Sign SVG + Ökkeş Usta */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto">
        <div className="w-full max-w-[330px] mb-4">
          <svg viewBox="0 0 340 138" className="w-full drop-shadow-xl" role="img" aria-label="Motorsiklet Tamircisi Ökkeş Usta tabelası">
            <rect x="6" y="8" width="328" height="122" rx="14" fill="#1e2229" stroke="#f59e0b" strokeWidth="4" />
            <rect x="13" y="15" width="314" height="108" rx="10" fill="#121417" stroke="#92400e" strokeWidth="1.5" strokeDasharray="6 4" />
            <circle cx="24" cy="26" r="3.5" fill="#78716c" />
            <circle cx="316" cy="26" r="3.5" fill="#78716c" />
            <circle cx="24" cy="112" r="3.5" fill="#78716c" />
            <circle cx="316" cy="112" r="3.5" fill="#78716c" />
            <text x="170" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fbbf24" letterSpacing="2">
              OTO SANAYİ 4. BLOK NO:12
            </text>
            <text x="170" y="75" textAnchor="middle" fontSize="21" fontWeight="900" fill="#fafaf9" letterSpacing="0.8">
              MOTORSİKLET TAMİRCİSİ
            </text>
            <text x="170" y="108" textAnchor="middle" fontSize="30" fontWeight="900" fill="#f59e0b" letterSpacing="1.5">
              ÖKKEŞ USTA
            </text>
          </svg>
        </div>

        <div className="relative flex flex-col items-center mb-4">
          <OkkasUstaPortrait mood="proud" className="w-28 h-28 drop-shadow-lg" />
          <div className="mt-3 rounded-xl bg-[#1e2229] border-2 border-[#2f3542] px-3.5 py-2 max-w-[300px]">
            <p className="text-xs text-stone-200 leading-relaxed font-semibold">
              “Motorun ciğerini sesinden anlarız yeğenim. Semaver fokurduyo, besmeleyle kepengi açak!”
            </p>
          </div>
        </div>

        {hasSave && saveState.stats.totalRepaired > 0 && (
          <div className="w-full max-w-[310px] py-2 px-4 rounded-xl bg-[#1e2229] border-2 border-[#2f3542] text-xs text-stone-200 flex items-center justify-center gap-2 tabular-nums font-bold">
            <span className="text-[#f59e0b]">{saveState.day}. Gün</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-400">{saveState.cash.toLocaleString('tr-TR')} TL</span>
            <span aria-hidden="true">·</span>
            <span>{rank}</span>
          </div>
        )}
      </div>

      {/* Primary Action CTA */}
      <div className="relative z-10 flex flex-col gap-2">
        <button
          type="button"
          data-start="true"
          onClick={onStart}
          className="w-full min-h-[56px] rounded-2xl bg-[#f59e0b] hover:bg-amber-400 active:translate-y-[2px] active:border-b-2 text-[#121417] border-2 border-[#fde68a] border-b-4 border-b-[#92400e] font-black text-lg uppercase tracking-wide flex items-center justify-center gap-2.5 shadow-xl transition-all cursor-pointer"
        >
          <Wrench className="w-5 h-5" />
          <span>{hasSave && (saveState.day > 1 || saveState.stats.totalRepaired > 0) ? 'Dükkana Devam Et' : 'Dükkana Gir'}</span>
        </button>
        <p className="text-center text-[11px] font-semibold text-stone-400">
          Arızayı bul · Esnaf usulü pazarlık yap · Tamir et
        </p>
      </div>
    </div>
  );
};
