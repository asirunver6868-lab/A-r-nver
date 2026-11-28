import React, { useId } from 'react';
import { Check, AlertTriangle, Search } from 'lucide-react';
import { HOTSPOTS, MOTORCYCLE_MODELS } from '../game/database';
import type { HotspotId, MotorcycleTypeId, UpgradeId } from '../game/types';
import { DetailedMotorcycle } from './RealisticAssets';

interface MotorcycleStageProps {
  bikeId: MotorcycleTypeId;
  inspectedHotspots: HotspotId[];
  faultHotspot: HotspotId;
  faultFound: boolean;
  selectedHotspot: HotspotId | null;
  upgrades: Record<UpgradeId, boolean>;
  onSelectHotspot: (hotspot: HotspotId) => void;
}

const HOTSPOT_ORDER: HotspotId[] = [
  'fren',
  'buji',
  'karburator',
  'motor',
  'aku',
  'zincir',
  'egzoz',
];

function ovalPath(cx: number, cy: number, rx: number, ry: number): string {
  return `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
}

function wrenchPath(x: number, y: number, len: number, headR: number): string {
  const r = headR;
  const hw = r * 0.42;
  return [
    `M ${x - r} ${y}`,
    `A ${r} ${r} 0 1 1 ${x + r} ${y}`,
    `L ${x + hw} ${y + r * 0.7}`,
    `L ${x + hw} ${y + len}`,
    `L ${x + r * 0.9} ${y + len + r * 0.6}`,
    `L ${x + r * 0.45} ${y + len + r * 1.15}`,
    `L ${x + r * 0.35} ${y + len + r * 0.5}`,
    `L ${x - r * 0.35} ${y + len + r * 0.5}`,
    `L ${x - r * 0.45} ${y + len + r * 1.15}`,
    `L ${x - r * 0.9} ${y + len + r * 0.6}`,
    `L ${x - hw} ${y + len}`,
    `L ${x - hw} ${y + r * 0.7}`,
    'Z',
  ].join(' ');
}

export const MotorcycleStage: React.FC<MotorcycleStageProps> = ({
  bikeId,
  inspectedHotspots,
  faultHotspot,
  faultFound,
  selectedHotspot,
  upgrades,
  onSelectHotspot,
}) => {
  const model = MOTORCYCLE_MODELS[bikeId];
  const uid = useId().replace(/:/g, '');

  const wallGradId = `stWall_${uid}`;
  const wainscotGradId = `stWain_${uid}`;
  const floorGradId = `stFloor_${uid}`;
  const beamGradId = `stBeam_${uid}`;
  const cabinetGradId = `stCab_${uid}`;
  const drumGradId = `stDrum_${uid}`;
  const steelGradId = `stSteel_${uid}`;
  const oilRedGradId = `stOilRed_${uid}`;
  const oilGoldGradId = `stOilGold_${uid}`;
  const shadowGradId = `stShadow_${uid}`;

  return (
    <div
      data-active-bike={bikeId}
      className="relative flex-[6] min-h-0 w-full flex flex-col justify-end rounded-2xl overflow-hidden bg-[#121417] border-2 border-[#2f3542] shadow-[inset_0_0_32px_rgba(0,0,0,0.85)]"
    >
      {/* Full-Bleed Tall Workshop Backdrop SVG */}
      <svg
        viewBox="0 0 360 340"
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={wallGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121417" />
            <stop offset="55%" stopColor="#1e2229" />
            <stop offset="100%" stopColor="#181b21" />
          </linearGradient>
          <linearGradient id={wainscotGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#262b34" />
            <stop offset="100%" stopColor="#16191f" />
          </linearGradient>
          <linearGradient id={floorGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#21252d" />
            <stop offset="35%" stopColor="#16191f" />
            <stop offset="100%" stopColor="#0c0e11" />
          </linearGradient>
          <linearGradient id={beamGradId} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.24" />
            <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={cabinetGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="65%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
          <linearGradient id={drumGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="40%" stopColor="#2563eb" />
            <stop offset="78%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#172554" />
          </linearGradient>
          <linearGradient id={steelGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e4e4e7" />
            <stop offset="50%" stopColor="#71717a" />
            <stop offset="100%" stopColor="#52525b" />
          </linearGradient>
          <linearGradient id={oilRedGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#991b1b" />
          </linearGradient>
          <linearGradient id={oilGoldGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        {/* Tall Corrugated Workshop Wall */}
        <path d="M 0 0 L 360 0 L 360 278 L 0 278 Z" fill={`url(#${wallGradId})`} />
        {[24, 48, 72, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312, 336].map((x) => (
          <path key={x} d={`M ${x} 0 L ${x} 195`} stroke="#0c0e11" strokeWidth="1.3" opacity="0.55" />
        ))}
        {/* Ceiling Steel I-Beam */}
        <path d="M 0 0 L 360 0 L 360 12 L 0 12 Z" fill="#2a303b" stroke="#0c0e11" strokeWidth="1.2" />

        {/* Lower Wainscoting & Industrial Caution Stripe */}
        <path d="M 0 195 L 360 195 L 360 278 L 0 278 Z" fill={`url(#${wainscotGradId})`} />
        <path d="M 0 194 L 360 194 L 360 198 L 0 198 Z" fill="#f59e0b" opacity="0.72" />

        {/* Overhead Pendant Lamp & Spotlight Cone */}
        <path d="M 88 26 L 272 26 L 330 300 L 30 300 Z" fill={`url(#${beamGradId})`} />
        <path d="M 178 10 L 182 10 L 182 20 L 178 20 Z" fill="#52525b" />
        <path d="M 160 26 C 166 17, 194 17, 200 26 Z" fill="#3f3f46" stroke="#0c0e11" strokeWidth="1.1" />
        <path d="M 170 26 L 190 26 L 185 30 L 175 30 Z" fill="#fef08a" opacity="0.9" />

        {/* Riveted Shop Sign / LED Tabela */}
        <path
          d="M 122 38 L 240 38 C 243 38, 244 39, 244 42 L 244 64 C 244 66, 243 68, 240 68 L 122 68 C 119 68, 118 66, 118 64 L 118 42 C 118 39, 119 38, 122 38 Z"
          fill="#121417"
          stroke={upgrades.tabela_isiklandirma ? '#f59e0b' : '#4b5563'}
          strokeWidth={upgrades.tabela_isiklandirma ? '2.2' : '1.4'}
        />
        <text
          x="181"
          y="57"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="900"
          fill={upgrades.tabela_isiklandirma ? '#fbbf24' : '#9ca3af'}
        >
          ÖKKEŞ USTA TAMİR
        </text>

        {/* Left Wall Pegboard (Takım Panosu) */}
        <path
          d="M 10 82 L 124 82 C 127 82, 128 84, 128 86 L 128 166 C 128 168, 127 170, 124 170 L 10 170 C 8 170, 7 168, 7 166 L 7 86 C 7 84, 8 82, 10 82 Z"
          fill="#121417"
          stroke="#374151"
          strokeWidth="1.6"
        />
        <path d="M 12 87 L 123 87 L 123 165 L 12 165 Z" fill="#181b21" stroke="#262b34" strokeWidth="0.9" />
        <path d={wrenchPath(24, 96, 42, 4.6)} fill={`url(#${steelGradId})`} stroke="#09090b" strokeWidth="1" />
        <path d={wrenchPath(42, 99, 36, 4)} fill={`url(#${steelGradId})`} stroke="#09090b" strokeWidth="1" />
        <path d={wrenchPath(58, 102, 28, 3.4)} fill={`url(#${steelGradId})`} stroke="#09090b" strokeWidth="1" />
        <path d="M 73 96 L 79 96 L 78 115 L 74 115 Z" fill="#71717a" stroke="#09090b" strokeWidth="0.9" />
        <path d="M 74 115 C 70 125, 70 137, 72 147" fill="none" stroke="#dc2626" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 78 115 C 82 125, 82 137, 80 147" fill="none" stroke="#dc2626" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M 92 95 L 100 95 L 99 116 L 93 116 Z" fill="#f59e0b" stroke="#09090b" strokeWidth="0.9" />
        <path d="M 95 116 L 97 116 L 97 148 L 95 148 Z" fill="#e4e4e7" stroke="#09090b" strokeWidth="0.7" />
        <path d="M 108 98 L 116 98 L 115 115 L 109 115 Z" fill="#dc2626" stroke="#09090b" strokeWidth="0.9" />
        <path d="M 111 115 L 113 115 L 113 144 L 111 144 Z" fill="#e4e4e7" stroke="#09090b" strokeWidth="0.7" />

        {/* Right Wall Parts Shelf with Spare Tire & Oil Bottles */}
        <path d="M 232 124 L 352 124 L 352 130 L 232 130 Z" fill="#374151" stroke="#0c0e11" strokeWidth="1.2" />
        <path d="M 248 130 L 254 130 L 248 144 L 244 144 Z M 332 130 L 338 130 L 342 144 L 336 144 Z" fill="#262b34" />
        {/* Spare Tire on Upper Shelf */}
        <path d={ovalPath(264, 108, 16, 16)} fill="#18181b" stroke="#09090b" strokeWidth="1.4" />
        <path d={ovalPath(264, 108, 8, 8)} fill="#262b34" stroke="#52525b" strokeWidth="1.2" />
        {/* Oil Cans on Upper Shelf */}
        <path d="M 294 98 L 308 98 L 311 105 L 311 124 L 292 124 L 292 103 Z" fill={`url(#${oilGoldGradId})`} stroke="#09090b" strokeWidth="1.1" />
        <path d="M 318 102 L 330 102 L 332 107 L 332 124 L 316 124 L 316 106 Z" fill="#0284c7" stroke="#09090b" strokeWidth="1.1" />
        <path d="M 337 104 L 347 104 L 347 124 L 337 124 Z" fill={`url(#${oilRedGradId})`} stroke="#09090b" strokeWidth="1" />

        {/* Left 200L Oil Drum (Yağ Varili) & Oil Jug */}
        <g>
          <path d="M 6 205 C 6 201, 44 201, 44 205 L 44 276 C 44 280, 6 280, 6 276 Z" fill={`url(#${drumGradId})`} stroke="#09090b" strokeWidth="1.3" />
          <path d={ovalPath(25, 205, 19, 3.6)} fill="#3b82f6" stroke="#09090b" strokeWidth="1" />
          <path d="M 6 228 L 44 228 M 6 252 L 44 252" stroke="#1e3a8a" strokeWidth="2.2" />
          <path d="M 11 235 L 39 235 L 39 246 L 11 246 Z" fill="#facc15" opacity="0.9" />
          {/* Red Oil Jug */}
          <path d="M 36 250 L 50 250 L 53 257 L 53 278 L 34 278 L 34 255 Z" fill={`url(#${oilRedGradId})`} stroke="#09090b" strokeWidth="1.1" />
          <path d="M 39 245 L 45 245 L 45 250 L 39 250 Z" fill="#18181b" />
          <path d="M 37 262 L 50 262 L 50 271 L 37 271 Z" fill="#fef3c7" opacity="0.9" />
        </g>

        {/* Right Rolling Red Tool Cabinet (Takım Dolabı) & Samovar */}
        <g>
          <path d="M 284 196 L 354 196 L 354 274 L 284 274 Z" fill={`url(#${cabinetGradId})`} stroke="#0c0e11" strokeWidth="1.4" />
          <path d="M 282 191 L 356 191 L 356 197 L 282 197 Z" fill="#27272a" stroke="#09090b" strokeWidth="1.1" />
          <path d="M 278 205 L 284 205 L 284 209 L 280 209 L 280 228 L 284 228 L 284 232 L 278 232 Z" fill="#a1a1aa" stroke="#09090b" strokeWidth="1" />
          {[202, 215, 228, 242, 256].map((dy, idx) => {
            const dh = idx >= 3 ? 11 : 9;
            return (
              <g key={dy}>
                <path d={`M 290 ${dy} L 348 ${dy} L 348 ${dy + dh} L 290 ${dy + dh} Z`} fill="#b91c1c" stroke="#450a0a" strokeWidth="1" />
                <path d={`M 302 ${dy + 2.5} L 336 ${dy + 2.5} L 336 ${dy + 4.8} L 302 ${dy + 4.8} Z`} fill="#e4e4e7" stroke="#181412" strokeWidth="0.6" />
              </g>
            );
          })}
          <path d={ovalPath(295, 277, 4, 4)} fill="#18181b" stroke="#09090b" strokeWidth="1" />
          <path d={ovalPath(343, 277, 4, 4)} fill="#18181b" stroke="#09090b" strokeWidth="1" />

          {upgrades.cay_ocagi ? (
            <g transform="translate(302, 142)">
              <path d="M 10 22 C 10 18, 34 18, 34 22 L 34 46 C 34 49, 10 49, 10 46 Z" fill="#b45309" stroke="#fbbf24" strokeWidth="1.4" />
              <path d="M 15 13 L 29 13 L 29 21 L 15 21 Z" fill="#d97706" stroke="#78350f" strokeWidth="1" />
              <path d={ovalPath(22, 11, 2.2, 2.2)} fill="#fef3c7" />
            </g>
          ) : (
            <g>
              <path d="M 326 168 L 340 168 L 343 174 L 343 191 L 324 191 L 324 172 Z" fill={`url(#${oilGoldGradId})`} stroke="#09090b" strokeWidth="1.1" />
              <path d="M 328 164 L 334 164 L 334 168 L 328 168 Z" fill="#dc2626" />
              <path d="M 302 172 L 315 172 L 318 178 L 318 191 L 300 191 L 300 176 Z" fill="#0284c7" stroke="#09090b" strokeWidth="1.1" />
              <path d="M 304 168 L 310 168 L 310 172 L 304 172 Z" fill="#facc15" />
            </g>
          )}
        </g>

        {/* Air Compressor Hose */}
        {upgrades.havali_tabanca && (
          <path
            d="M 12 182 Q 28 202 16 224 Q 30 242 46 252"
            fill="none"
            stroke="#f97316"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}

        {/* Concrete Floor */}
        <path d="M 0 278 L 360 278 L 360 340 L 0 340 Z" fill={`url(#${floorGradId})`} />
        <path d="M 0 278 L 360 278" stroke="#374151" strokeWidth="1.5" />
        <path d="M 76 278 L 42 340 M 284 278 L 318 340" stroke="#0c0e11" strokeWidth="1.5" opacity="0.85" />
      </svg>

      {/* Top In-Canvas Game HUD Overlay: Bike Name + Inspection Progress */}
      <div className="absolute top-2 left-2 right-2 z-20 pointer-events-none flex items-center justify-between gap-2">
        <span className="text-[11px] font-black tracking-wide uppercase text-[#f59e0b] bg-[#121417]/90 px-2.5 py-1 rounded-lg border-2 border-[#2f3542] shadow-md">
          {model.name}
        </span>
        <span className="text-[11px] font-extrabold text-stone-200 bg-[#121417]/90 px-2.5 py-1 rounded-lg border-2 border-[#2f3542] tabular-nums shadow-md">
          {inspectedHotspots.length}/7 Kontrol
        </span>
      </div>

      {/* Bottom-Anchored Exact Aspect Bike + Lift + Hotspot Layer */}
      <div className="relative w-full aspect-[9/5] max-h-full z-10">
        <svg
          viewBox="0 0 360 200"
          className="w-full h-full block"
          preserveAspectRatio="xMidYMid meet"
          aria-label={`${model.name} inceleme sahnesi`}
        >
          <defs>
            <radialGradient id={shadowGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#09090b" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#09090b" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Lift Platform (Floor track or Raised Hydraulic Scissor Lift) */}
          {upgrades.hidrolik_lift ? (
            <g>
              <path d="M 116 196 L 238 179" stroke="#52525b" strokeWidth="5" strokeLinecap="round" />
              <path d="M 238 196 L 116 179" stroke="#71717a" strokeWidth="5" strokeLinecap="round" />
              <path d="M 164 195 L 188 180" stroke="#d4d4d8" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 60 172 L 298 172 L 298 180 L 60 180 Z" fill="#dc2626" stroke="#450a0a" strokeWidth="1.4" />
              <path d="M 60 172 L 298 172 L 298 174 L 60 174 Z" fill="#f87171" opacity="0.65" />
              <path d="M 298 172 L 320 186 L 314 188 L 298 180 Z" fill="#991b1b" stroke="#450a0a" strokeWidth="1.1" />
            </g>
          ) : (
            <g>
              <path d="M 64 173 L 296 173 L 302 181 L 58 181 Z" fill="#1e2229" stroke="#374151" strokeWidth="1.2" opacity="0.9" />
              <path d="M 74 176 L 286 176" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="8 6" opacity="0.5" />
            </g>
          )}

          {/* Bike Contact Shadow */}
          <path d={ovalPath(180, 175, 114, 9)} fill={`url(#${shadowGradId})`} />

          {/* Detailed Motorcycle Illustration */}
          <g transform={upgrades.hidrolik_lift ? 'translate(0, -3)' : 'translate(0, 1)'}>
            <DetailedMotorcycle bikeId={bikeId} accentColor={model.accentColor} />
          </g>
        </svg>

        {/* Per-bike Aligned Touch Hotspots */}
        {HOTSPOT_ORDER.map((id) => {
          const coords = model.hotspotCoords[id];
          const meta = HOTSPOTS[id];
          const inspected = inspectedHotspots.includes(id);
          const isFault = inspected && id === faultHotspot && faultFound;
          const isClean = inspected && !isFault;
          const isSelected = selectedHotspot === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectHotspot(id)}
              aria-label={`${meta.label} incele`}
              style={{
                left: `${coords.x}%`,
                top: `${coords.y}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer group focus:outline-none"
            >
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 shadow-lg transition-transform group-active:scale-90 ${
                  isFault
                    ? 'bg-red-600 border-red-200 text-white scale-110'
                    : isClean
                    ? 'bg-emerald-700/95 border-emerald-300 text-white'
                    : isSelected
                    ? 'bg-[#f59e0b] border-white text-[#121417] scale-110'
                    : 'bg-[#121417]/90 border-[#f59e0b] text-[#fbbf24] hover:bg-[#f59e0b] hover:text-[#121417]'
                }`}
              >
                {isFault ? (
                  <AlertTriangle className="w-4 h-4" />
                ) : isClean ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Search className="w-3.5 h-3.5" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
