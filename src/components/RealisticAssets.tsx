import React, { useId } from 'react';
import { MOTORCYCLE_MODELS } from '../game/database';
import type { CustomerProfileId, MotorcycleTypeId } from '../game/types';

/* ============================================================================
 * 1. OKKAS USTA PORTRAIT — GTA Loading Screen / Semi-Realistic 2D Comic Style
 * ============================================================================ */

export const OkkasUstaPortrait: React.FC<{
  mood?: 'happy' | 'thinking' | 'proud' | 'worried';
  className?: string;
}> = ({ mood = 'happy', className = 'w-14 h-14' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `gtaBg_${uid}`;
  const skinId = `gtaSkin_${uid}`;
  const shadowSkinId = `gtaSkinSh_${uid}`;
  const navyId = `gtaNavy_${uid}`;
  const shirtId = `gtaShirt_${uid}`;
  const capId = `gtaCap_${uid}`;
  const frameId = `gtaFrame_${uid}`;
  const sweatId = `gtaSweat_${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-label="Ökkeş Usta portresi"
      role="img"
    >
      <defs>
        {/* Dramatic warm golden-hour sanayi comic backdrop */}
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="52%" stopColor="#3b2618" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id={skinId} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#f9c8a2" />
          <stop offset="55%" stopColor="#e19d72" />
          <stop offset="100%" stopColor="#b56c45" />
        </linearGradient>
        <linearGradient id={shadowSkinId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9c5636" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#69331d" stopOpacity="0.82" />
        </linearGradient>
        {/* Navy Blue Overalls (Lacivert Tulum) */}
        <linearGradient id={navyId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="55%" stopColor="#172554" />
          <stop offset="100%" stopColor="#09112e" />
        </linearGradient>
        {/* Rolled-sleeve terracotta/ochre mechanic work shirt */}
        <linearGradient id={shirtId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="55%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#5c1d0c" />
        </linearGradient>
        <linearGradient id={capId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#26407a" />
          <stop offset="60%" stopColor="#172554" />
          <stop offset="100%" stopColor="#0b132b" />
        </linearGradient>
        <linearGradient id={frameId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
        <linearGradient id={sweatId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Bold GTA Loading-Screen Style Card Frame */}
      <path
        d="M 18 3 L 102 3 C 111 3, 117 9, 117 18 L 117 102 C 117 111, 111 117, 102 117 L 18 117 C 9 117, 3 111, 3 102 L 3 18 C 3 9, 9 3, 18 3 Z"
        fill={`url(#${bgId})`}
        stroke={`url(#${frameId})`}
        strokeWidth="3.5"
      />
      {/* Diagonal comic graphic sunbeams behind Usta */}
      <path d="M 60 66 L 14 4 L 38 4 Z" fill="#fbbf24" opacity="0.16" />
      <path d="M 60 66 L 78 4 L 106 4 Z" fill="#f59e0b" opacity="0.14" />
      <path d="M 60 66 L 116 28 L 116 58 Z" fill="#fbbf24" opacity="0.12" />
      <path d="M 60 66 L 4 36 L 4 64 Z" fill="#f59e0b" opacity="0.11" />

      {/* Broad Shoulders & Work Shirt */}
      <path
        d="M 8 116 C 10 88, 28 74, 60 74 C 92 74, 110 88, 112 116 Z"
        fill={`url(#${shirtId})`}
        stroke="#0c0a09"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Shirt cel-shadow & golden rim highlight */}
      <path d="M 11 102 C 16 84, 30 76, 42 76" fill="none" stroke="#fde047" strokeWidth="1.8" opacity="0.7" />
      <path d="M 82 77 C 95 82, 104 94, 108 115 L 88 115 Z" fill="#451a03" opacity="0.45" />

      {/* Folded Shirt Collar */}
      <path d="M 41 73 L 54 85 L 44 89 L 35 78 Z" fill="#b45309" stroke="#0c0a09" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M 79 73 L 66 85 L 76 89 L 85 78 Z" fill="#78350f" stroke="#0c0a09" strokeWidth="1.7" strokeLinejoin="round" />

      {/* Navy Blue Mechanic Overalls (Lacivert Tulum) */}
      <path
        d="M 27 116 L 33 88 L 38 74 L 46 74 L 47 88 L 73 88 L 74 74 L 82 74 L 87 88 L 93 116 Z"
        fill={`url(#${navyId})`}
        stroke="#0c0a09"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Hard comic shadow plane on right half of overalls */}
      <path d="M 65 88 L 74 75 L 82 75 L 87 89 L 92 115 L 65 115 Z" fill="#060b21" opacity="0.48" />
      {/* Brass Overall Buckles */}
      <path d="M 36.5 84 L 46.5 84 L 46.5 90 L 36.5 90 Z" fill="#fbbf24" stroke="#0c0a09" strokeWidth="1.4" />
      <path d="M 73.5 84 L 83.5 84 L 83.5 90 L 73.5 90 Z" fill="#d97706" stroke="#0c0a09" strokeWidth="1.4" />
      {/* Stitched Chest Pocket + Red Shop Rag + Grease Stains */}
      <path d="M 48 94 L 72 94 L 71 111 L 49 111 Z" fill="#1e3a8a" stroke="#0c0a09" strokeWidth="1.6" />
      <path d="M 62 94 L 68 89 L 70 94 Z" fill="#dc2626" stroke="#0c0a09" strokeWidth="1.2" />
      <path d="M 52 101 C 56 99, 63 102, 60 107 C 56 108, 50 105, 52 101 Z" fill="#09090b" opacity="0.55" />
      <path d="M 33 105 C 37 103, 41 107, 38 111 C 34 111, 31 108, 33 105 Z" fill="#09090b" opacity="0.48" />

      {/* Heavy Chrome Wrench Resting on Shoulder */}
      <path
        d="M 88 86 L 97 73 C 102 71, 108 75, 105 81 L 101 79 L 98 83 L 102 85 C 99 90, 93 91, 90 89 L 81 115 L 75 113 Z"
        fill="#cbd5e1"
        stroke="#0c0a09"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Thick Muscular Neck with Cel Shadow */}
      <path d="M 46 61 L 46 77 Q 60 84 74 77 L 74 61 Z" fill="#d89268" stroke="#0c0a09" strokeWidth="2.1" />
      <path d="M 46 64 Q 60 75 74 64 L 74 73 Q 60 80 46 73 Z" fill={`url(#${shadowSkinId})`} />

      {/* Strong Ears */}
      <path d="M 32 45 C 26 45, 25 58, 33 59 Z" fill="#e6a176" stroke="#0c0a09" strokeWidth="2" />
      <path d="M 88 45 C 94 45, 95 58, 87 59 Z" fill="#c47c54" stroke="#0c0a09" strokeWidth="2" />

      {/* Strong Square-Jawed Semi-Realistic Anatolian Face */}
      <path
        d="M 33 34 C 33 17, 87 17, 87 34 L 86.5 52 C 85.5 65, 75 75, 60 76 C 45 75, 34.5 65, 33.5 52 Z"
        fill={`url(#${skinId})`}
        stroke="#0c0a09"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* GTA-style hard comic shadow plane on right cheek & jawline */}
      <path
        d="M 73 36 L 86 36 L 85.5 52 C 84.5 64, 74 74, 60 75 C 70 70, 77 60, 77 48 Z"
        fill={`url(#${shadowSkinId})`}
        opacity="0.72"
      />
      {/* Heavy 5-o'clock beard stubble around jaw */}
      <path
        d="M 35 55 C 37 67, 47 74.5, 60 75 C 73 74.5, 83 67, 85 55 Q 72 61 60 61 Q 48 61 35 55 Z"
        fill="#3b261d"
        opacity="0.28"
      />

      {/* Cap Visor Cast Shadow across Upper Brow */}
      <path d="M 34 33 L 86 33 L 85 40 Q 60 36 35 40 Z" fill="#4a2511" opacity="0.42" />

      {/* Grease Smudge Streak on Cheek & Temple (Alnında/Yanağında Yağ Lekesi) */}
      <path
        d="M 38 51 C 41 49, 46 51, 45 55 C 42 56, 37 54, 38 51 Z"
        fill="#1c1917"
        opacity="0.62"
      />
      <path
        d="M 74 36 C 77 35, 82 37, 80 40 C 77 41, 73 38, 74 36 Z"
        fill="#1c1917"
        opacity="0.58"
      />

      {/* Mechanic Navy Cap with Oil Smudges */}
      <path
        d="M 30 33 C 31 12, 89 12, 90 33 Q 60 28 30 33 Z"
        fill={`url(#${capId})`}
        stroke="#0c0a09"
        strokeWidth="2.2"
      />
      {/* Cap front patch & highlight */}
      <path d="M 48 19 L 72 19 L 70 28 L 50 28 Z" fill="#1e3a8a" stroke="#0c0a09" strokeWidth="1.2" />
      <path d="M 54 23.5 L 66 23.5" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
      {/* Curved Brim */}
      <path
        d="M 28 33 Q 61 26 95 36 L 91 40 Q 60 31.5 29 36.5 Z"
        fill="#0f1b3d"
        stroke="#0c0a09"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Forehead Furrow & glistening Sweat Drops (Alnında Ter Damlası) */}
      <path d="M 47 37 Q 60 35.5 73 37" stroke="#7c3e23" strokeWidth="1.1" fill="none" opacity="0.7" />
      <path
        d="M 79 37 C 81 40, 82 43, 79 44 C 76.5 44, 76.5 40, 79 37 Z"
        fill={`url(#${sweatId})`}
        stroke="#0c0a09"
        strokeWidth="0.9"
      />
      <path d="M 78.2 40 L 79 41.8" stroke="#ffffff" strokeWidth="0.9" strokeLinecap="round" />

      {/* Thick Expressive Comic Eyebrows */}
      <path
        d={
          mood === 'worried'
            ? 'M 39 44 Q 46 41.5 53 39.5'
            : mood === 'thinking'
            ? 'M 39 41.5 Q 46 38.5 53.5 41.5'
            : 'M 39 42 Q 46 38.2 53.5 41.8'
        }
        stroke="#1c1411"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={
          mood === 'worried'
            ? 'M 67 39.5 Q 74 41.5 81 44'
            : mood === 'thinking'
            ? 'M 66.5 39.5 Q 74 36.2 81.5 40'
            : 'M 66.5 41.8 Q 74 38.2 81 42'
        }
        stroke="#1c1411"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Sharp Focused Comic Eyes with Hard Upper Eyelid Shadow */}
      <path
        d="M 41 47.5 C 43 44, 51 44, 53 47.5 C 51 50.5, 43 50.5, 41 47.5 Z"
        fill="#fafaf9"
        stroke="#0c0a09"
        strokeWidth="1.5"
      />
      <path
        d="M 67 47.5 C 69 44, 77 44, 79 47.5 C 77 50.5, 69 50.5, 67 47.5 Z"
        fill="#fafaf9"
        stroke="#0c0a09"
        strokeWidth="1.5"
      />
      <path d="M 45 47.4 A 2.4 2.4 0 1 0 49.8 47.4 A 2.4 2.4 0 1 0 45 47.4 Z" fill="#451a03" />
      <path d="M 70.2 47.4 A 2.4 2.4 0 1 0 75 47.4 A 2.4 2.4 0 1 0 70.2 47.4 Z" fill="#451a03" />
      <path d="M 46.4 47.4 A 1.1 1.1 0 1 0 48.6 47.4 A 1.1 1.1 0 1 0 46.4 47.4 Z" fill="#09090b" />
      <path d="M 71.6 47.4 A 1.1 1.1 0 1 0 73.8 47.4 A 1.1 1.1 0 1 0 71.6 47.4 Z" fill="#09090b" />
      <path d="M 47.8 46.2 A 0.8 0.8 0 1 0 49.4 46.2 A 0.8 0.8 0 1 0 47.8 46.2 Z" fill="#ffffff" />
      <path d="M 73 46.2 A 0.8 0.8 0 1 0 74.6 46.2 A 0.8 0.8 0 1 0 73 46.2 Z" fill="#ffffff" />

      {/* Strong Sculpted Anatolian Nose with Bridge Highlight & Cast Shadow */}
      <path
        d="M 56 46 L 54 54 C 54 57.5, 66 57.5, 66 54 L 63 46"
        fill="#db8461"
        stroke="#0c0a09"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M 58 47 L 57.5 53" stroke="#fde8d7" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />

      {/* Iconic Thick Pos Bıyık (Handlebar Mustache) */}
      <path
        d="M 35 62 C 39 53, 52 53, 60 57.5 C 68 53, 81 53, 85 62 C 82 67, 73 66, 65 63.5 C 61.5 62.5, 58.5 62.5, 55 63.5 C 47 66, 38 67, 35 62 Z"
        fill="#1e1511"
        stroke="#090605"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Mustache strand highlights & silver touches */}
      <path
        d="M 41 60.5 Q 48 56.5 56 59.5 M 64 59.5 Q 72 56.5 79 60.5"
        fill="none"
        stroke="#6b4f43"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M 44 62 Q 49 60 53 61.5" fill="none" stroke="#a8a29e" strokeWidth="0.9" opacity="0.6" />

      {/* Expressive Mouth + Chin */}
      {mood === 'happy' || mood === 'proud' ? (
        <path d="M 52 67.5 Q 60 71 68 67.5" stroke="#5c1d0c" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      ) : mood === 'worried' ? (
        <path d="M 53 69.5 Q 60 66.5 67 69.5" stroke="#5c1d0c" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M 54 68.2 Q 60 67.2 66 68.2" stroke="#5c1d0c" strokeWidth="2" strokeLinecap="round" fill="none" />
      )}
    </svg>
  );
};

/* ============================================================================
 * 2. CUSTOMER PORTRAIT — Shaded Comic-Book Portraits for All 5 Customers
 * ============================================================================ */

export const CustomerPortrait: React.FC<{
  profileId: CustomerProfileId;
  className?: string;
}> = ({ profileId, className = 'w-12 h-12' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `cpBg_${profileId}_${uid}`;
  const skinId = `cpSkin_${profileId}_${uid}`;
  const shadowId = `cpSh_${profileId}_${uid}`;
  const frameId = `cpFr_${profileId}_${uid}`;

  const palettes: Record<CustomerProfileId, [string, string, string]> = {
    ogrenci: ['#0c4a6e', '#1e3a8a', '#38bdf8'],
    esnaf_kurye: ['#7c2d12', '#431407', '#fbbf24'],
    delikanli: ['#7f1d1d', '#18181b', '#ef4444'],
    emekli_amca: ['#365314', '#1a2e05', '#eab308'],
    filo_sahibi: ['#1e293b', '#0f172a', '#f59e0b'],
  };
  const [c1, c2, accent] = palettes[profileId];

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-label="Müşteri portresi"
      role="img"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
        <linearGradient id={skinId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#fbd0ae" />
          <stop offset="60%" stopColor="#e2a076" />
          <stop offset="100%" stopColor="#b87049" />
        </linearGradient>
        <linearGradient id={shadowId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#854428" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#4f2514" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id={frameId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
      </defs>

      {/* Comic Portrait Frame */}
      <path
        d="M 15 3 L 85 3 C 92 3, 97 8, 97 15 L 97 85 C 97 92, 92 97, 85 97 L 15 97 C 8 97, 3 92, 3 85 L 3 15 C 3 8, 8 3, 15 3 Z"
        fill={`url(#${bgId})`}
        stroke={`url(#${frameId})`}
        strokeWidth="2.8"
      />
      {/* Graphic Comic Action Slash */}
      <path d="M 50 54 L 18 4 L 38 4 Z" fill={accent} opacity="0.16" />
      <path d="M 50 54 L 74 4 L 94 4 Z" fill="#ffffff" opacity="0.09" />

      {/* ================= OUTFITS BY ARCHETYPE ================= */}
      {profileId === 'esnaf_kurye' && (
        <g>
          {/* High-Vis Courier Jacket & Neon Reflective Stripes */}
          <path d="M 10 96 C 14 70, 29 63, 50 63 C 71 63, 86 70, 90 96 Z" fill="#ea580c" stroke="#0c0a09" strokeWidth="2.2" />
          <path d="M 27 68 L 24 96 L 31 96 L 33 68 Z" fill="#fef08a" stroke="#0c0a09" strokeWidth="1" />
          <path d="M 73 68 L 76 96 L 69 96 L 67 68 Z" fill="#fef08a" stroke="#0c0a09" strokeWidth="1" />
          <path d="M 38 63 L 50 77 L 62 63 L 59 75 L 41 75 Z" fill="#18181b" stroke="#0c0a09" strokeWidth="1.3" />
        </g>
      )}

      {profileId === 'delikanli' && (
        <g>
          {/* Black Biker Jacket with Crimson Lapel & Zipper */}
          <path d="M 10 96 C 14 70, 29 63, 50 63 C 71 63, 86 70, 90 96 Z" fill="#18181b" stroke="#0c0a09" strokeWidth="2.2" />
          <path d="M 36 63 L 50 85 L 64 63 Z" fill="#e4e4e7" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 29 64 L 38 63 L 36 79 Z" fill="#dc2626" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 71 64 L 62 63 L 64 79 Z" fill="#dc2626" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 50 85 L 50 96" stroke="#a1a1aa" strokeWidth="1.8" />
        </g>
      )}

      {profileId === 'emekli_amca' && (
        <g>
          {/* Wool Cardigan Vest & Checkered Anatolian Shirt */}
          <path d="M 10 96 C 14 70, 29 63, 50 63 C 71 63, 86 70, 90 96 Z" fill="#57534e" stroke="#0c0a09" strokeWidth="2.2" />
          <path d="M 38 63 L 50 84 L 62 63 Z" fill="#d6d3d1" stroke="#0c0a09" strokeWidth="1.3" />
          <path d="M 50 73 L 50 96" stroke="#292524" strokeWidth="1.8" />
          {/* Amber Tespih Beads */}
          <path d="M 65 82 A 2 2 0 1 0 69 82 A 2 2 0 1 0 65 82 Z M 68 87 A 2 2 0 1 0 72 87 A 2 2 0 1 0 68 87 Z M 71 92 A 2 2 0 1 0 75 92 A 2 2 0 1 0 71 92 Z" fill="#f59e0b" stroke="#0c0a09" strokeWidth="0.8" />
        </g>
      )}

      {profileId === 'ogrenci' && (
        <g>
          {/* Cobalt Hoodie + Backpack Straps */}
          <path d="M 10 96 C 14 70, 29 63, 50 63 C 71 63, 86 70, 90 96 Z" fill="#2563eb" stroke="#0c0a09" strokeWidth="2.2" />
          <path d="M 22 68 L 19 96 L 27 96 L 29 67 Z" fill="#0f172a" stroke="#0c0a09" strokeWidth="1.3" />
          <path d="M 78 68 L 81 96 L 73 96 L 71 67 Z" fill="#0f172a" stroke="#0c0a09" strokeWidth="1.3" />
          <path d="M 36 65 Q 50 78 64 65" fill="none" stroke="#1d4ed8" strokeWidth="5" strokeLinecap="round" />
          <path d="M 41 72 L 41 85 M 59 72 L 59 85" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {profileId === 'filo_sahibi' && (
        <g>
          {/* Sharp Navy Blazer & Crisp White Collar */}
          <path d="M 10 96 C 14 70, 29 63, 50 63 C 71 63, 86 70, 90 96 Z" fill="#1e3a5f" stroke="#0c0a09" strokeWidth="2.2" />
          <path d="M 39 63 L 50 86 L 61 63 Z" fill="#f8fafc" stroke="#0c0a09" strokeWidth="1.3" />
          <path d="M 32 64 L 40 63 L 45 92 L 30 82 Z" fill="#2b5282" stroke="#0c0a09" strokeWidth="1.3" />
          <path d="M 68 64 L 60 63 L 55 92 L 70 82 Z" fill="#2b5282" stroke="#0c0a09" strokeWidth="1.3" />
          <path d="M 65 84 L 74 81 L 76 86 L 65 87 Z" fill="#dc2626" stroke="#0c0a09" strokeWidth="1" />
        </g>
      )}

      {/* Neck & Ears */}
      <path d="M 41 53 L 41 66 Q 50 72 59 66 L 59 53 Z" fill="#d89268" stroke="#0c0a09" strokeWidth="1.8" />
      <path d="M 29 38 C 24 38, 24 49, 30 50 Z" fill="#e6a176" stroke="#0c0a09" strokeWidth="1.7" />
      <path d="M 71 38 C 76 38, 76 49, 70 50 Z" fill="#c47c54" stroke="#0c0a09" strokeWidth="1.7" />

      {/* Face Contour + Hard Comic Shadow Plane */}
      <path
        d="M 30 30 C 30 16, 70 16, 70 30 L 69.5 46 C 68.5 57, 60 64, 50 64 C 40 64, 31.5 57, 30.5 46 Z"
        fill={`url(#${skinId})`}
        stroke="#0c0a09"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M 60 30 L 69.5 30 L 69 46 C 68 56, 60 63, 50 63.5 C 58 58, 62 49, 62 39 Z"
        fill={`url(#${shadowId})`}
        opacity="0.62"
      />

      {/* ================= SPECIFIC HEADGEAR & EXPRESSIONS ================= */}
      {profileId === 'esnaf_kurye' && (
        <g>
          {/* Courier Open-Face Helmet with Flipped-Up Tinted Visor */}
          <path
            d="M 26 42 C 26 11, 74 11, 74 42 L 70 54 L 66 54 L 66 31 L 34 31 L 34 54 L 30 54 Z"
            fill="#f59e0b"
            stroke="#0c0a09"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M 34 21 L 66 21 L 66 30 L 34 30 Z" fill="#0f172a" stroke="#0c0a09" strokeWidth="1.4" opacity="0.88" />
          <path d="M 37 23 L 46 28" stroke="#38bdf8" strokeWidth="1.5" opacity="0.65" />
          {/* 3-day stubble */}
          <path d="M 32 49 Q 50 64 68 49 L 65 57 Q 50 64 35 57 Z" fill="#3b261d" opacity="0.34" />
          {/* Alert tired eyes & rushing sweat drop */}
          <path d="M 36 37 L 45 38.5 M 55 38.5 L 64 37" stroke="#1c1411" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 37 42.5 C 39 40, 44 40, 46 42.5 C 44 45, 39 45, 37 42.5 Z" fill="#ffffff" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 54 42.5 C 56 40, 61 40, 63 42.5 C 61 45, 56 45, 54 42.5 Z" fill="#ffffff" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 40.5 42.5 A 1.7 1.7 0 1 0 43.9 42.5 A 1.7 1.7 0 1 0 40.5 42.5 Z" fill="#3f210d" />
          <path d="M 57.5 42.5 A 1.7 1.7 0 1 0 60.9 42.5 A 1.7 1.7 0 1 0 57.5 42.5 Z" fill="#3f210d" />
          <path d="M 47 42 L 46 48 C 46 50.5, 54 50.5, 54 48 L 53 42" fill="#db8461" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 42 52.5 Q 50 50 58 52.5" stroke="#1c1411" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M 44 56 Q 50 54.5 56 56" stroke="#7c2d12" strokeWidth="1.7" strokeLinecap="round" fill="none" />
          <path d="M 63 35 C 65 37, 65 39, 63 40 C 61.5 40, 61.5 37, 63 35 Z" fill="#7dd3fc" stroke="#0c0a09" strokeWidth="0.7" />
        </g>
      )}

      {profileId === 'delikanli' && (
        <g>
          {/* Sharp Fade Haircut */}
          <path d="M 29 33 L 32 19 Q 41 13 50 12 Q 59 13 68 19 L 71 33 Q 50 26 29 33 Z" fill="#1c1917" stroke="#0c0a09" strokeWidth="1.8" />
          <path d="M 37 22 Q 48 16 61 20" stroke="#52525b" strokeWidth="1.4" fill="none" />
          {/* Sharp Comic Shades */}
          <path d="M 33 38 L 47 38 L 46 46 L 34 46 Z" fill="#09090b" stroke="#71717a" strokeWidth="1.3" />
          <path d="M 53 38 L 67 38 L 66 46 L 54 46 Z" fill="#09090b" stroke="#71717a" strokeWidth="1.3" />
          <path d="M 47 40 L 53 40" stroke="#71717a" strokeWidth="1.8" />
          <path d="M 36 40 L 40 44 M 56 40 L 60 44" stroke="#ffffff" strokeWidth="1.2" opacity="0.55" />
          {/* Nose, Trim Mustache, Goatee & Smirk */}
          <path d="M 47 42 L 46 48 C 46 50.5, 54 50.5, 54 48 L 53 42" fill="#db8461" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 42 52 Q 50 49.8 58 52" stroke="#1c1917" strokeWidth="2.1" strokeLinecap="round" fill="none" />
          <path d="M 44 55 Q 50 57.5 56 54" stroke="#7c2d12" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M 45 58 L 55 58 L 52 63 L 48 63 Z" fill="#1c1917" stroke="#0c0a09" strokeWidth="1" />
        </g>
      )}

      {profileId === 'emekli_amca' && (
        <g>
          {/* Classic Turkish Herringbone Kasket (Flat Cap) */}
          <path d="M 27 31 C 28 14, 72 14, 73 31 Z" fill="#78716c" stroke="#0c0a09" strokeWidth="1.9" />
          <path d="M 24 31 Q 50 26.5 76 33 L 72 36 Q 50 31 25 34 Z" fill="#44403c" stroke="#0c0a09" strokeWidth="1.7" />
          {/* Silver Hair at Temples & Bushy White Brows */}
          <path d="M 30 34 L 34 34 L 33 41 L 30 40 Z M 70 34 L 66 34 L 67 41 L 70 40 Z" fill="#e7e5e4" stroke="#0c0a09" strokeWidth="1" />
          <path d="M 35 38 Q 41 35 46 38.5 M 54 38.5 Q 59 35 65 38" stroke="#f5f5f4" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Kind Weathered Eyes */}
          <path d="M 37 42.5 C 39 40, 44 40, 46 42.5 C 44 45, 39 45, 37 42.5 Z" fill="#ffffff" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 54 42.5 C 56 40, 61 40, 63 42.5 C 61 45, 56 45, 54 42.5 Z" fill="#ffffff" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 40.5 42.5 A 1.6 1.6 0 1 0 43.7 42.5 A 1.6 1.6 0 1 0 40.5 42.5 Z" fill="#451a03" />
          <path d="M 57.3 42.5 A 1.6 1.6 0 1 0 60.5 42.5 A 1.6 1.6 0 1 0 57.3 42.5 Z" fill="#451a03" />
          <path d="M 46 42 L 45 48.5 C 45 51, 55 51, 55 48.5 L 54 42" fill="#db8461" stroke="#0c0a09" strokeWidth="1.2" />
          {/* Thick White Turkish Mustache */}
          <path
            d="M 35 55 C 39 48, 47 49, 50 52 C 53 49, 61 48, 65 55 C 61 59, 54 57, 50 56 C 46 57, 39 59, 35 55 Z"
            fill="#f5f5f4"
            stroke="#0c0a09"
            strokeWidth="1.4"
          />
          <path d="M 45 59 Q 50 61.5 55 59" stroke="#7c2d12" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>
      )}

      {profileId === 'ogrenci' && (
        <g>
          {/* Casual Street Cap & Messy Hair Tuft */}
          <path d="M 29 29 C 30 14, 70 14, 71 29 Z" fill="#0284c7" stroke="#0c0a09" strokeWidth="1.8" />
          <path d="M 48 27 L 76 31 L 73 35 L 45 31 Z" fill="#0369a1" stroke="#0c0a09" strokeWidth="1.5" />
          <path d="M 32 32 Q 38 26 43 31 Q 48 26 53 31" fill="#292524" stroke="#0c0a09" strokeWidth="1.2" />
          {/* Worried Student Brows & Wide Eyes */}
          <path d="M 36 37.5 Q 41 35 46 37 M 54 37 Q 59 35 64 37.5" stroke="#1c1411" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M 37 42.5 C 39 39.5, 44 39.5, 46 42.5 C 44 45.5, 39 45.5, 37 42.5 Z" fill="#ffffff" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 54 42.5 C 56 39.5, 61 39.5, 63 42.5 C 61 45.5, 56 45.5, 54 42.5 Z" fill="#ffffff" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 40.5 42.5 A 1.8 1.8 0 1 0 44.1 42.5 A 1.8 1.8 0 1 0 40.5 42.5 Z" fill="#3f210d" />
          <path d="M 57.5 42.5 A 1.8 1.8 0 1 0 61.1 42.5 A 1.8 1.8 0 1 0 57.5 42.5 Z" fill="#3f210d" />
          <path d="M 47 42 L 46 48 C 46 50.5, 54 50.5, 54 48 L 53 42" fill="#db8461" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 44 55 Q 50 58 56 55" stroke="#7c2d12" strokeWidth="1.7" strokeLinecap="round" fill="none" />
        </g>
      )}

      {profileId === 'filo_sahibi' && (
        <g>
          {/* Neatly Combed Salt & Pepper Hair + Bluetooth Earpiece */}
          <path d="M 29 33 C 29 17, 41 15, 46 20 Q 50 23 54 20 C 59 15, 71 17, 71 33 Q 60 26 50 27 Q 40 26 29 33 Z" fill="#44403c" stroke="#0c0a09" strokeWidth="1.6" />
          <path d="M 33 27 Q 38 24 43 26 M 57 26 Q 62 24 67 27" stroke="#d4d4d8" strokeWidth="1.3" fill="none" />
          <path d="M 68 41 L 73 41 L 73 49 L 68 49 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
          {/* Gold-rimmed Glasses & Sharp Eyes */}
          <path d="M 36 37 L 45 38 M 55 38 L 64 37" stroke="#1c1411" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M 37 42.5 C 39 40, 44 40, 46 42.5 C 44 45, 39 45, 37 42.5 Z" fill="#ffffff" stroke="#0c0a09" strokeWidth="1.1" />
          <path d="M 54 42.5 C 56 40, 61 40, 63 42.5 C 61 45, 56 45, 54 42.5 Z" fill="#ffffff" stroke="#0c0a09" strokeWidth="1.1" />
          <path d="M 40.5 42.5 A 1.6 1.6 0 1 0 43.7 42.5 A 1.6 1.6 0 1 0 40.5 42.5 Z" fill="#3f210d" />
          <path d="M 57.3 42.5 A 1.6 1.6 0 1 0 60.5 42.5 A 1.6 1.6 0 1 0 57.3 42.5 Z" fill="#3f210d" />
          <path d="M 34 39 L 47 39 L 46 46 L 34 46 Z" fill="#fef3c7" fillOpacity="0.14" stroke="#f59e0b" strokeWidth="1.4" />
          <path d="M 53 39 L 66 39 L 66 46 L 54 46 Z" fill="#fef3c7" fillOpacity="0.14" stroke="#f59e0b" strokeWidth="1.4" />
          <path d="M 47 41.5 L 53 41.5" stroke="#f59e0b" strokeWidth="1.4" />
          <path d="M 47 42 L 46 48 C 46 50.5, 54 50.5, 54 48 L 53 42" fill="#db8461" stroke="#0c0a09" strokeWidth="1.2" />
          <path d="M 41 53.5 Q 46 49.5 50 51.8 Q 54 49.5 59 53.5 Q 54 55.8 50 54.5 Q 46 55.8 41 53.5 Z" fill="#2e211c" stroke="#0c0a09" strokeWidth="1.1" />
          <path d="M 45 57.2 Q 50 59 55 57.2" stroke="#7c2d12" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>
      )}
    </svg>
  );
};

/* ============================================================================
 * 3. DETAILED MOTORCYCLE — Multi-Layered Comic & Metallic Side-Profile Bikes
 * ============================================================================ */

function ringPath(cx: number, cy: number, r: number): string {
  return `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
}

function tireTreadPath(cx: number, cy: number, r: number, lugs = 28): string {
  const parts: string[] = [];
  for (let i = 0; i < lugs; i++) {
    const a1 = (i / lugs) * Math.PI * 2;
    const aMid = ((i + 0.5) / lugs) * Math.PI * 2;
    const a2 = ((i + 0.85) / lugs) * Math.PI * 2;
    const rOut = r + 1.8;
    const rIn = r;
    const x1 = (cx + Math.cos(a1) * rIn).toFixed(1);
    const y1 = (cy + Math.sin(a1) * rIn).toFixed(1);
    const xm = (cx + Math.cos(aMid) * rOut).toFixed(1);
    const ym = (cy + Math.sin(aMid) * rOut).toFixed(1);
    const x2 = (cx + Math.cos(a2) * rIn).toFixed(1);
    const y2 = (cy + Math.sin(a2) * rIn).toFixed(1);
    parts.push(`${i === 0 ? 'M' : 'L'} ${x1} ${y1} L ${xm} ${ym} L ${x2} ${y2}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

function sprocketPath(cx: number, cy: number, rOuter: number, rInner: number, teeth = 16): string {
  const parts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.25) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.75) / teeth) * Math.PI * 2;
    const p0 = `${(cx + Math.cos(a0) * rInner).toFixed(1)} ${(cy + Math.sin(a0) * rInner).toFixed(1)}`;
    const p1 = `${(cx + Math.cos(a1) * rOuter).toFixed(1)} ${(cy + Math.sin(a1) * rOuter).toFixed(1)}`;
    const p2 = `${(cx + Math.cos(a2) * rOuter).toFixed(1)} ${(cy + Math.sin(a2) * rOuter).toFixed(1)}`;
    const p3 = `${(cx + Math.cos(a3) * rInner).toFixed(1)} ${(cy + Math.sin(a3) * rInner).toFixed(1)}`;
    parts.push(`${i === 0 ? 'M' : 'L'} ${p0} L ${p1} L ${p2} L ${p3}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

const WireSpokeWheel: React.FC<{
  cx: number;
  cy: number;
  r: number;
  uid: string;
  frontBrake?: boolean;
}> = ({ cx, cy, r, uid, frontBrake = false }) => {
  const rimR = r - 7.5;
  const spokeCount = 18;
  const tireId = `dmTire_${uid}_${cx}`;
  const rimId = `dmRim_${uid}_${cx}`;
  const discId = `dmDisc_${uid}_${cx}`;

  return (
    <g>
      <defs>
        <radialGradient id={tireId} cx="50%" cy="45%" r="55%">
          <stop offset="55%" stopColor="#181615" />
          <stop offset="82%" stopColor="#2e2a27" />
          <stop offset="100%" stopColor="#09090b" />
        </radialGradient>
        <linearGradient id={rimId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#a1a1aa" />
          <stop offset="100%" stopColor="#52525b" />
        </linearGradient>
        <linearGradient id={discId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4f4f5" />
          <stop offset="50%" stopColor="#71717a" />
          <stop offset="100%" stopColor="#d4d4d8" />
        </linearGradient>
      </defs>

      <path d={`${tireTreadPath(cx, cy, r, 30)} ${ringPath(cx, cy, rimR + 0.8)}`} fill={`url(#${tireId})`} fillRule="evenodd" stroke="#09090b" strokeWidth="1.4" />
      <path d={ringPath(cx, cy, r - 3.6)} fill="none" stroke="#44403c" strokeWidth="1.2" opacity="0.7" />
      <path d={`${ringPath(cx, cy, rimR + 1.2)} ${ringPath(cx, cy, rimR - 2.6)}`} fill={`url(#${rimId})`} fillRule="evenodd" stroke="#0c0a09" strokeWidth="1.2" />

      {Array.from({ length: spokeCount }).map((_, idx) => {
        const aRim = (idx / spokeCount) * Math.PI * 2;
        const aHub = aRim + (idx % 2 === 0 ? 0.42 : -0.42);
        const hx = (cx + Math.cos(aHub) * 6.5).toFixed(1);
        const hy = (cy + Math.sin(aHub) * 6.5).toFixed(1);
        const rx = (cx + Math.cos(aRim) * (rimR - 2.2)).toFixed(1);
        const ry = (cy + Math.sin(aRim) * (rimR - 2.2)).toFixed(1);
        const nx = (cx + Math.cos(aRim) * (rimR - 4.2)).toFixed(1);
        const ny = (cy + Math.sin(aRim) * (rimR - 4.2)).toFixed(1);
        return (
          <g key={idx}>
            <path d={`M ${hx} ${hy} L ${rx} ${ry}`} stroke={idx % 2 === 0 ? '#f4f4f5' : '#a1a1aa'} strokeWidth="1.1" strokeLinecap="round" opacity="0.9" />
            <path d={`M ${nx} ${ny} L ${rx} ${ry}`} stroke="#eab308" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
          </g>
        );
      })}

      {frontBrake && (
        <g>
          <path d={`${ringPath(cx, cy, r * 0.48)} ${ringPath(cx, cy, r * 0.28)}`} fill={`url(#${discId})`} fillRule="evenodd" stroke="#18181b" strokeWidth="1" />
          <path d={ringPath(cx, cy, r * 0.39)} fill="none" stroke="#18181b" strokeWidth="1.6" strokeDasharray="1.8 2.8" opacity="0.82" />
          <path
            d={`M ${cx + 5} ${cy - 16} C ${cx + 12} ${cy - 15}, ${cx + 18} ${cy - 9}, ${cx + 17} ${cy - 2} L ${cx + 10} ${cy + 1} L ${cx + 5} ${cy - 7} Z`}
            fill="#dc2626"
            stroke="#0c0a09"
            strokeWidth="1.3"
          />
        </g>
      )}

      <path d={ringPath(cx, cy, 7.2)} fill={`url(#${rimId})`} stroke="#0c0a09" strokeWidth="1.3" />
      <path d={ringPath(cx, cy, 3.2)} fill="#3f3f46" stroke="#0c0a09" strokeWidth="0.9" />
    </g>
  );
};

const CastAlloyWheel: React.FC<{
  cx: number;
  cy: number;
  r: number;
  rimTapeColor: string;
  uid: string;
  hasDisc?: boolean;
  sporty?: boolean;
}> = ({ cx, cy, r, rimTapeColor, uid, hasDisc = false, sporty = false }) => {
  const rimR = r - 7.5;
  const armCount = sporty ? 6 : 5;
  const tireId = `dmATire_${uid}_${cx}`;
  const alloyId = `dmAlloy_${uid}_${cx}`;

  return (
    <g>
      <defs>
        <radialGradient id={tireId} cx="50%" cy="45%" r="55%">
          <stop offset="56%" stopColor="#141312" />
          <stop offset="84%" stopColor="#292624" />
          <stop offset="100%" stopColor="#09090b" />
        </radialGradient>
        <linearGradient id={alloyId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#71717a" />
          <stop offset="50%" stopColor="#27272a" />
          <stop offset="100%" stopColor="#18181b" />
        </linearGradient>
      </defs>

      <path d={`${tireTreadPath(cx, cy, r, 26)} ${ringPath(cx, cy, rimR + 1.2)}`} fill={`url(#${tireId})`} fillRule="evenodd" stroke="#09090b" strokeWidth="1.4" />
      <path d={ringPath(cx, cy, r - 3.8)} fill="none" stroke="#3a3634" strokeWidth="1.1" opacity="0.68" />
      <path d={`${ringPath(cx, cy, rimR + 1.5)} ${ringPath(cx, cy, rimR - 2.6)}`} fill={`url(#${alloyId})`} fillRule="evenodd" stroke="#0c0a09" strokeWidth="1.1" />
      <path d={ringPath(cx, cy, rimR - 0.5)} fill="none" stroke={rimTapeColor} strokeWidth="1.5" strokeDasharray="16 5" opacity="0.95" />

      {Array.from({ length: armCount }).map((_, idx) => {
        const baseA = (idx / armCount) * Math.PI * 2;
        const aLeft = baseA - 0.16;
        const aRight = baseA + 0.16;
        const hx = (cx + Math.cos(baseA) * 5).toFixed(1);
        const hy = (cy + Math.sin(baseA) * 5).toFixed(1);
        const mx = (cx + Math.cos(baseA) * (rimR * 0.48)).toFixed(1);
        const my = (cy + Math.sin(baseA) * (rimR * 0.48)).toFixed(1);
        const lx = (cx + Math.cos(aLeft) * (rimR - 2)).toFixed(1);
        const ly = (cy + Math.sin(aLeft) * (rimR - 2)).toFixed(1);
        const rx = (cx + Math.cos(aRight) * (rimR - 2)).toFixed(1);
        const ry = (cy + Math.sin(aRight) * (rimR - 2)).toFixed(1);
        return (
          <g key={idx}>
            <path d={`M ${hx} ${hy} L ${mx} ${my} L ${lx} ${ly}`} fill="none" stroke="#3f3f46" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${mx} ${my} L ${rx} ${ry}`} fill="none" stroke="#3f3f46" strokeWidth="2.7" strokeLinecap="round" />
            <path d={`M ${hx} ${hy} L ${mx} ${my}`} fill="none" stroke="#a1a1aa" strokeWidth="1" strokeLinecap="round" opacity="0.72" />
          </g>
        );
      })}

      {hasDisc && (
        <g>
          <path d={`${sprocketPath(cx, cy, r * 0.54, r * 0.47, 12)} ${ringPath(cx, cy, r * 0.31)}`} fill="#e4e4e7" fillRule="evenodd" stroke="#18181b" strokeWidth="1" />
          <path d={ringPath(cx, cy, r * 0.41)} fill="none" stroke="#18181b" strokeWidth="1.6" strokeDasharray="2 3" opacity="0.85" />
          <path
            d={`M ${cx + 6} ${cy - 17} C ${cx + 14} ${cy - 15}, ${cx + 19} ${cy - 8}, ${cx + 17} ${cy - 1} L ${cx + 10} ${cy + 1} L ${cx + 6} ${cy - 7} Z`}
            fill="#eab308"
            stroke="#0c0a09"
            strokeWidth="1.3"
          />
        </g>
      )}

      <path d={ringPath(cx, cy, 6.8)} fill="#52525b" stroke="#0c0a09" strokeWidth="1.3" />
      <path d={ringPath(cx, cy, 2.8)} fill="#e4e4e7" />
    </g>
  );
};

const CoilShock: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  springColor: string;
}> = ({ x1, y1, x2, y2, springColor }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const coils = 6;
  const coilPaths: string[] = [];
  for (let i = 0; i < coils; i++) {
    const sx = 9 + i * ((len - 18) / coils);
    const ex = sx + (len - 18) / coils;
    coilPaths.push(`M ${sx.toFixed(1)} -4.2 L ${((sx + ex) / 2).toFixed(1)} 4.2 L ${ex.toFixed(1)} -4.2`);
  }

  return (
    <g transform={`translate(${x1} ${y1}) rotate(${angleDeg.toFixed(1)})`}>
      <path d={`M 3 -2 L ${len - 3} -2 L ${len - 3} 2 L 3 2 Z`} fill="#e4e4e7" stroke="#0c0a09" strokeWidth="1.1" />
      <path d={ringPath(0, 0, 3.6)} fill="#52525b" stroke="#0c0a09" strokeWidth="1.1" />
      <path d={ringPath(len, 0, 3.6)} fill="#52525b" stroke="#0c0a09" strokeWidth="1.1" />
      <path d={coilPaths.join(' ')} fill="none" stroke="#0c0a09" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d={coilPaths.join(' ')} fill="none" stroke={springColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

const ChainDriveAssembly: React.FC<{
  fx: number;
  fy: number;
  rx: number;
  ry: number;
}> = ({ fx, fy, rx, ry }) => (
  <g>
    <path
      d={`${sprocketPath(rx, ry, 13.5, 11, 18)} ${ringPath(rx, ry, 5.5)}`}
      fill="#71717a"
      fillRule="evenodd"
      stroke="#0c0a09"
      strokeWidth="1.1"
    />
    <path d={`M ${fx} ${fy - 5} L ${rx} ${ry - 11.5}`} stroke="#0c0a09" strokeWidth="4.4" strokeLinecap="round" />
    <path d={`M ${fx} ${fy - 5} L ${rx} ${ry - 11.5}`} stroke="#d4d4d8" strokeWidth="2.4" strokeDasharray="3.2 1.8" strokeLinecap="round" />
    <path d={`M ${fx} ${fy + 5} L ${rx} ${ry + 11.5}`} stroke="#0c0a09" strokeWidth="4.4" strokeLinecap="round" />
    <path d={`M ${fx} ${fy + 5} L ${rx} ${ry + 11.5}`} stroke="#71717a" strokeWidth="2.4" strokeDasharray="3.2 1.8" strokeLinecap="round" />
  </g>
);

/** 1. KUBA EGE 50 / CUP — Ön Sepet, İnce Grenaj, Tel Jant */
const CupMotorcycleLayer: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const uid = useId().replace(/:/g, '');
  const paintId = `dmCupPaint_${uid}`;
  const creamId = `dmCupCream_${uid}`;
  const chromeId = `dmCupChr_${uid}`;
  const alloyId = `dmCupAl_${uid}`;

  return (
    <g data-bike-frame="cup_50">
      <defs>
        <linearGradient id={paintId} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="32%" stopColor={accentColor} />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
        <linearGradient id={creamId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#e7e5e4" />
          <stop offset="100%" stopColor="#a8a29e" />
        </linearGradient>
        <linearGradient id={chromeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="42%" stopColor="#d4d4d8" />
          <stop offset="75%" stopColor="#71717a" />
          <stop offset="100%" stopColor="#f4f4f5" />
        </linearGradient>
        <linearGradient id={alloyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e4e4e7" />
          <stop offset="55%" stopColor="#8b8b94" />
          <stop offset="100%" stopColor="#52525b" />
        </linearGradient>
      </defs>

      {/* Crossed Wire-Spoked Wheels (Tel Jant) */}
      <WireSpokeWheel cx={84} cy={144} r={31} uid={uid} frontBrake />
      <WireSpokeWheel cx={276} cy={144} r={31} uid={uid} />

      {/* Center Stand */}
      <path d="M178 148 L170 174 L190 174 L184 169 L176 169 L184 148 Z" fill="#27272a" stroke="#0c0a09" strokeWidth="1.4" strokeLinejoin="round" />

      {/* Swingarm + Chain & Rear Sprocket */}
      <path d="M188 136 L276 140 L276 148 L188 146 Z" fill="#3f3f46" stroke="#0c0a09" strokeWidth="1.5" />
      <ChainDriveAssembly fx={186} fy={141} rx={276} ry={144} />
      <path d="M192 128 L272 131 C282 132, 286 138, 282 142 L262 141 L194 136 Z" fill="#52525b" stroke="#0c0a09" strokeWidth="1.4" />

      <CoilShock x1={250} y1={98} x2={271} y2={141} springColor="#ef4444" />

      {/* Rear Chrome Fender & Tail Light */}
      <path d="M262 110 C282 108, 297 118, 304 136 L296 138 C291 124, 278 116, 260 116 Z" fill={`url(#${chromeId})`} stroke="#0c0a09" strokeWidth="1.4" />
      <path d="M283 97 L294 98 L296 108 L284 108 Z" fill="#dc2626" stroke="#0c0a09" strokeWidth="1.3" />
      <path d="M286 109 L292 109 L292 113 L286 113 Z" fill="#f59e0b" stroke="#0c0a09" strokeWidth="1" />

      {/* Chrome Exhaust */}
      <path
        d="M140 137 C144 152, 162 158, 194 157 L294 155 C304 155, 310 151, 310 147 C310 143, 304 141, 292 142 L212 145 L186 149 C160 151, 150 145, 146 136 Z"
        fill={`url(#${chromeId})`}
        stroke="#0c0a09"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M214 146 L288 144 L288 148 L214 150 Z" fill="#ffffff" opacity="0.62" />

      {/* Horizontal Air-Cooled 50cc Engine Block + Cooling Fins + Spark Plug */}
      <path d="M126 119 L160 119 L160 138 L126 138 Z" fill={`url(#${alloyId})`} stroke="#0c0a09" strokeWidth="1.6" strokeLinejoin="round" />
      {[123, 127, 131, 135].map((y) => (
        <path key={y} d={`M 127 ${y} L 154 ${y}`} stroke="#27272a" strokeWidth="1.6" />
      ))}
      <path d="M132 119 L128 112 L134 111 L137 119 Z" fill="#dc2626" stroke="#0c0a09" strokeWidth="1.2" />
      <path d="M158 124 C172 121, 192 126, 194 139 C194 151, 174 155, 158 149 Z" fill={`url(#${alloyId})`} stroke="#0c0a09" strokeWidth="1.6" />
      <path d={ringPath(175, 138, 6.2)} fill="#e4e4e7" stroke="#18181b" strokeWidth="1.2" />
      {/* Carburetor */}
      <path d="M148 119 C149 108, 154 103, 165 103 L165 110 L155 111 L154 119 Z" fill="#a1a1aa" stroke="#0c0a09" strokeWidth="1.2" />
      <path d="M156 92 L171 92 L172 105 L155 105 Z" fill={`url(#${chromeId})`} stroke="#0c0a09" strokeWidth="1.3" />

      {/* Slim Cup Cream Leg Shield (İnce Grenaj) */}
      <path
        d="M111 71 C123 70, 133 77, 137 94 L142 128 L124 129 C116 114, 108 92, 111 71 Z"
        fill={`url(#${creamId})`}
        stroke="#0c0a09"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M115 78 C120 94, 124 110, 127 124" fill="none" stroke="#ffffff" strokeWidth="2.1" opacity="0.72" strokeLinecap="round" />

      {/* Slim Underbone Body & Metallic Crimson Panel */}
      <path
        d="M128 89 L154 114 L185 98 L274 93 C284 93, 289 102, 285 113 L252 124 L184 132 L148 122 Z"
        fill={`url(#${paintId})`}
        stroke="#0c0a09"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M196 106 L274 100" stroke="#fef3c7" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M196 110 L264 105" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />

      {/* Front Wire Basket (Ön Sepet) + Steel Mount Bracket */}
      <g>
        <path d="M 96 96 L 111 86 L 113 90 L 97 100 Z" fill="#27272a" stroke="#0c0a09" strokeWidth="1" />
        {/* Basket Frame */}
        <path
          d="M 62 77 L 98 79 L 94 101 L 68 101 Z"
          fill="#18181b"
          fillOpacity="0.28"
          stroke="#18181b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M 61 77 L 99 79" stroke="#e4e4e7" strokeWidth="2.6" strokeLinecap="round" />
        {/* Basket Mesh Grid */}
        <path d="M 64 84 L 96 85 M 66 92 L 95 92 M 72 78 L 75 101 M 81 78 L 82 101 M 90 79 L 89 101" stroke="#52525b" strokeWidth="1.2" />
      </g>

      {/* Painted Fork Covers, Chrome Sliders & Fender */}
      <path d="M114 69 L123 71 L104 118 L95 115 Z" fill={`url(#${paintId})`} stroke="#0c0a09" strokeWidth="1.6" />
      <path d="M97 115 L103 117 L88 146 L81 143 Z" fill={`url(#${chromeId})`} stroke="#0c0a09" strokeWidth="1.4" />
      <path d="M54 127 C68 110, 96 110, 113 125 L107 130 C92 119, 72 119, 59 131 Z" fill={`url(#${paintId})`} stroke="#0c0a09" strokeWidth="1.6" />

      {/* Handlebar Nacelle, Chrome-Rimmed Headlight & Mirror */}
      <path d="M107 58 L137 57 L141 72 L111 74 Z" fill={`url(#${paintId})`} stroke="#0c0a09" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M102 65 C102 60, 112 60, 113 66 C113 71, 102 72, 102 65 Z" fill="#fef08a" stroke="#e4e4e7" strokeWidth="1.9" />
      <path d="M114 68 C114 65, 121 65, 121 69 C121 72, 114 72, 114 68 Z" fill="#f97316" stroke="#0c0a09" strokeWidth="1.1" />
      <path d="M128 58 L137 42 L139 43 L131 59 Z" fill="#e4e4e7" stroke="#0c0a09" strokeWidth="1" />
      <path d="M133 41 C134 37, 146 37, 147 41 C147 45, 134 45, 133 41 Z" fill="#27272a" stroke="#e4e4e7" strokeWidth="1.2" />

      {/* Stepped Seat & Chrome Rear Rack */}
      <path d="M185 93 C214 86, 248 86, 270 93 L266 102 L185 100 Z" fill="#18181b" stroke="#0c0a09" strokeWidth="1.6" />
      <path d="M192 94 C216 90, 244 90, 264 95" fill="none" stroke="#52525b" strokeWidth="1.3" />
      <path d="M268 92 L288 89 L291 93 L271 97" fill="none" stroke="#e4e4e7" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** 2. MONDIAL 150 CG — Damla Depo, Dik Silindir, Krom Egzoz */
const CgMotorcycleLayer: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const uid = useId().replace(/:/g, '');
  const tankId = `dmCgTank_${uid}`;
  const chromeId = `dmCgChr_${uid}`;
  const alloyId = `dmCgAl_${uid}`;

  return (
    <g data-bike-frame="cg_150">
      <defs>
        <linearGradient id={tankId} x1="0" y1="0" x2="0.1" y2="1">
          <stop offset="0%" stopColor="#fed7aa" />
          <stop offset="32%" stopColor={accentColor} />
          <stop offset="100%" stopColor="#9a3412" />
        </linearGradient>
        <linearGradient id={chromeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#d4d4d8" />
          <stop offset="72%" stopColor="#71717a" />
          <stop offset="100%" stopColor="#f4f4f5" />
        </linearGradient>
        <linearGradient id={alloyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e4e4e7" />
          <stop offset="55%" stopColor="#8b8b94" />
          <stop offset="100%" stopColor="#52525b" />
        </linearGradient>
      </defs>

      <WireSpokeWheel cx={84} cy={144} r={32} uid={uid} frontBrake />
      <WireSpokeWheel cx={276} cy={144} r={32} uid={uid} />

      {/* Center Stand */}
      <path d="M176 148 L168 174 L189 174 L184 169 L175 169 L182 148 Z" fill="#27272a" stroke="#0c0a09" strokeWidth="1.4" />

      {/* Swingarm & Chain Drive */}
      <path d="M188 136 L276 140 L276 147 L188 144 Z" fill="#27272a" stroke="#0c0a09" strokeWidth="1.4" />
      <ChainDriveAssembly fx={186} fy={140} rx={276} ry={144} />

      {/* Chrome Rear Fender & Tail Light */}
      <path d="M248 114 C272 108, 294 117, 303 137 L295 139 C288 123, 270 116, 248 120 Z" fill={`url(#${chromeId})`} stroke="#0c0a09" strokeWidth="1.4" />
      <path d="M286 101 L296 101 L297 110 L286 110 Z" fill="#dc2626" stroke="#0c0a09" strokeWidth="1.3" />
      <path d={ringPath(281, 111, 3.3)} fill="#f59e0b" stroke="#0c0a09" strokeWidth="1.1" />

      {/* Gleaming Classic CG Chrome Exhaust (Krom Egzoz) */}
      <path
        d="M150 120 C150 144, 166 156, 198 156 L296 154 C306 154, 312 150, 312 146 C312 142, 306 140, 294 141 L202 146 C174 147, 160 139, 157 119 Z"
        fill={`url(#${chromeId})`}
        stroke="#0c0a09"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M198 150 L294 147" stroke="#ffffff" strokeWidth="1.8" opacity="0.72" strokeLinecap="round" />

      {/* Black Steel Diamond Frame */}
      <path d="M132 76 L198 86 L256 96 L186 138 L142 128 Z" fill="none" stroke="#18181b" strokeWidth="4" strokeLinejoin="round" />

      {/* Tall Vertical Air-Cooled Cylinder (Dik Silindir) + Cooling Fins + Kickstarter */}
      <path d="M145 92 L185 92 L185 124 L145 124 Z" fill={`url(#${alloyId})`} stroke="#0c0a09" strokeWidth="1.7" />
      {[97, 102, 107, 112, 117].map((y) => (
        <path key={y} d={`M 145 ${y} L 185 ${y}`} stroke="#27272a" strokeWidth="1.9" />
      ))}
      <path d="M144 122 L187 122 C192 133, 189 147, 174 149 L154 149 C143 146, 141 133, 144 122 Z" fill={`url(#${alloyId})`} stroke="#0c0a09" strokeWidth="1.6" />
      <path d={ringPath(169, 136, 7.5)} fill="#e4e4e7" stroke="#18181b" strokeWidth="1.2" />
      <path d="M174 136 L195 125 L199 128 L178 140 Z" fill={`url(#${chromeId})`} stroke="#0c0a09" strokeWidth="1.2" />
      <path d="M149 92 L145 85 L151 84 L154 92 Z" fill="#dc2626" stroke="#0c0a09" strokeWidth="1.2" />
      {/* PZ27 Carburetor */}
      <path d="M187 100 L203 100 L203 117 L187 117 Z" fill={`url(#${chromeId})`} stroke="#0c0a09" strokeWidth="1.3" />
      <path d="M192 96 L198 96 L198 100 L192 100 Z" fill="#27272a" />

      <CoilShock x1={249} y1={98} x2={271} y2={141} springColor="#dc2626" />

      {/* Side Battery Cover */}
      <path d="M198 97 L232 99 L226 125 L196 123 Z" fill={`url(#${tankId})`} stroke="#0c0a09" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M202 110 L224 111" stroke="#fef3c7" strokeWidth="2.3" strokeLinecap="round" />

      {/* Iconic CG Teardrop Fuel Tank (Damla Depo) */}
      <path
        d="M126 83 C127 68, 152 62, 186 68 C198 71, 206 81, 204 89 L193 96 C172 95, 142 97, 128 91 Z"
        fill={`url(#${tankId})`}
        stroke="#0c0a09"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Tank Highlight & Racing Stripe */}
      <path d="M138 72 C154 66, 176 67, 192 73" fill="none" stroke="#ffedd5" strokeWidth="2.4" strokeLinecap="round" opacity="0.78" />
      <path d="M136 85 L195 83" stroke="#fafaf9" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M160 64 L171 64 L171 67 L160 67 Z" fill="#e4e4e7" stroke="#0c0a09" strokeWidth="1" />

      {/* Ribbed Flat Bench Seat */}
      <path d="M196 85 L281 87 L283 99 L196 97 Z" fill="#18181b" stroke="#0c0a09" strokeWidth="1.6" strokeLinejoin="round" />
      {[208, 222, 236, 250, 264].map((x) => (
        <path key={x} d={`M ${x} 87 L ${x} 96`} stroke="#3f3f46" strokeWidth="1.7" />
      ))}

      {/* Telescopic Chrome Forks, Fender, Round Headlight, Gauges & Bars */}
      <path d="M126 57 L133 60 L114 100 L107 97 Z" fill="#27272a" stroke="#0c0a09" strokeWidth="1.4" />
      <path d="M107 97 L113 100 L88 145 L81 142 Z" fill={`url(#${chromeId})`} stroke="#0c0a09" strokeWidth="1.5" />
      <path d="M56 125 C70 109, 98 109, 114 125 L108 130 C94 118, 74 118, 61 129 Z" fill={`url(#${chromeId})`} stroke="#0c0a09" strokeWidth="1.5" />

      <path d="M121 52 L135 52 L134 59 L120 59 Z" fill="#27272a" stroke="#e4e4e7" strokeWidth="1.2" />
      <path d={ringPath(112, 71, 9.8)} fill="#18181b" stroke="#e4e4e7" strokeWidth="2.1" />
      <path d={ringPath(109.5, 71, 6.6)} fill="#fef08a" />
      <path d={ringPath(122, 80, 3.2)} fill="#f59e0b" stroke="#0c0a09" strokeWidth="1.1" />
      <path d="M126 59 L138 46 L154 50" fill="none" stroke="#e4e4e7" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M148 48 L156 50" stroke="#18181b" strokeWidth="4.8" strokeLinecap="round" />
      <path d="M138 46 L147 33 L149 34 L140 47 Z" fill="#e4e4e7" stroke="#0c0a09" strokeWidth="1" />
      <path d="M143 32 C144 28, 156 28, 157 32 C157 36, 144 36, 143 32 Z" fill="#27272a" stroke="#e4e4e7" strokeWidth="1.2" />
    </g>
  );
};

/** 3. HONDA DIO / KURYE 125 — Geniş Ön Gövde, Kurye Kutusu, CVT */
const ScooterMotorcycleLayer: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const uid = useId().replace(/:/g, '');
  const bodyId = `dmScootBody_${uid}`;
  const boxId = `dmScootBox_${uid}`;
  const cvtId = `dmScootCvt_${uid}`;

  return (
    <g data-bike-frame="scooter_125">
      <defs>
        <linearGradient id={bodyId} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="45%" stopColor={accentColor} />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
        <linearGradient id={boxId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id={cvtId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#71717a" />
          <stop offset="100%" stopColor="#27272a" />
        </linearGradient>
      </defs>

      <CastAlloyWheel cx={88} cy={148} r={25} rimTapeColor="#38bdf8" uid={uid} hasDisc />
      <CastAlloyWheel cx={266} cy={148} r={24} rimTapeColor="#38bdf8" uid={uid} />

      <path d="M190 154 L185 171 L202 171 L197 166 L191 166 L196 154 Z" fill="#27272a" stroke="#0c0a09" strokeWidth="1.3" />
      <CoilShock x1={242} y1={110} x2={260} y2={140} springColor="#f59e0b" />

      {/* CVT Variator Cover & Air Filter */}
      <path
        d="M195 131 L268 140 C273 141, 274 155, 265 157 L194 156 C189 148, 190 137, 195 131 Z"
        fill={`url(#${cvtId})`}
        stroke="#0c0a09"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d={ringPath(211, 145, 7.5)} fill="#52525b" stroke="#0c0a09" strokeWidth="1.2" />
      <path d={ringPath(259, 147, 5.5)} fill="#3f3f46" stroke="#0c0a09" strokeWidth="1.1" />
      <path d="M204 121 L234 123 L232 134 L203 132 Z" fill="#18181b" stroke="#3f3f46" strokeWidth="1.2" />

      {/* Upswept Muffler */}
      <path d="M228 148 L298 131 L305 143 L233 158 Z" fill="#18181b" stroke="#0c0a09" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M244 144 L290 134 L293 140 L246 150 Z" fill="#e4e4e7" stroke="#0c0a09" strokeWidth="1.1" />

      {/* Floorboard & Side Fairing */}
      <path
        d="M112 141 L176 141 L198 102 L265 102 L286 125 L249 141 L112 146 Z"
        fill={`url(#${bodyId})`}
        stroke="#0c0a09"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M124 138 L173 138 L185 113 L127 115 Z" fill="#1c1917" stroke="#0c0a09" strokeWidth="1.2" />
      <path d="M208 113 L268 110" stroke="#e0f2fe" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />

      {/* Wide Sculpted Front Body Apron (Geniş Ön Gövde) */}
      <path
        d="M84 134 C86 105, 96 78, 111 65 L144 73 L128 137 Z"
        fill={`url(#${bodyId})`}
        stroke="#0c0a09"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M98 76 C94 94, 92 110, 91 125" fill="none" stroke="#bae6fd" strokeWidth="2.2" opacity="0.7" strokeLinecap="round" />
      <path d="M92 86 L112 82 L107 104 L88 102 Z" fill="#fef08a" stroke="#0c0a09" strokeWidth="1.4" />
      <path d="M99 74 L109 72 L106 81 L96 81 Z" fill="#f97316" stroke="#0c0a09" strokeWidth="1.1" />

      {/* Front Fork & Painted Fender */}
      <path d="M110 106 L115 108 L92 150 L86 147 Z" fill="#71717a" stroke="#0c0a09" strokeWidth="1.3" />
      <path d="M64 134 C78 119, 101 119, 114 134 L108 138 C96 127, 81 127, 69 138 Z" fill={`url(#${bodyId})`} stroke="#0c0a09" strokeWidth="1.5" />

      {/* Handlebar Cowl, Windshield & Mirror */}
      <path d="M112 62 L139 58 L143 71 L114 73 Z" fill="#18181b" stroke="#0c0a09" strokeWidth="1.4" />
      <path d="M112 61 L106 39 L123 37 L126 59 Z" fill="#93c5fd" opacity="0.55" stroke="#e2e8f0" strokeWidth="1.2" />
      <path d="M132 58 L140 42 L142 43 L134 59 Z" fill="#e4e4e7" stroke="#0c0a09" strokeWidth="1" />
      <path d="M137 41 C138 37, 150 37, 151 41 C151 45, 138 45, 137 41 Z" fill="#27272a" stroke="#e4e4e7" strokeWidth="1.2" />

      {/* Seat & Thermal Courier Box */}
      <path d="M177 95 C204 87, 238 87, 257 95 L253 105 L177 104 Z" fill="#18181b" stroke="#0c0a09" strokeWidth="1.5" />
      <path d="M254 98 L294 98 L292 104 L254 104 Z" fill="#3f3f46" stroke="#0c0a09" strokeWidth="1.2" />
      <path d="M254 62 C254 60, 256 59, 259 59 L297 59 C300 59, 302 60, 302 62 L302 95 C302 98, 300 100, 297 100 L259 100 C256 100, 254 98, 254 95 Z" fill={`url(#${boxId})`} stroke="#78350f" strokeWidth="1.8" />
      <path d="M254 62 L302 62 L302 71 L254 71 Z" fill="#b45309" stroke="#78350f" strokeWidth="1.1" />
      <path d="M262 84 L294 84" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
};

/** 4. MT-25 / PULSAR 250 — Kaslı Depo, Ters Maşa, Trellis Şasi */
const NakedMotorcycleLayer: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const uid = useId().replace(/:/g, '');
  const tankId = `dmNkTank_${uid}`;
  const forkId = `dmNkFork_${uid}`;
  const alloyId = `dmNkAlloy_${uid}`;

  return (
    <g data-bike-frame="naked_250">
      <defs>
        <linearGradient id={tankId} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="42%" stopColor={accentColor} />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
        <linearGradient id={forkId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
        <linearGradient id={alloyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#71717a" />
          <stop offset="50%" stopColor="#3f3f46" />
          <stop offset="100%" stopColor="#18181b" />
        </linearGradient>
      </defs>

      <CastAlloyWheel cx={82} cy={144} r={32} rimTapeColor="#f59e0b" uid={uid} hasDisc sporty />
      <CastAlloyWheel cx={276} cy={144} r={32} rimTapeColor="#f59e0b" uid={uid} sporty />

      <path d="M184 148 L171 174 L177 174 L189 149 Z" fill="#27272a" stroke="#0c0a09" strokeWidth="1.4" />

      {/* Gull-Arm Swingarm & Chain */}
      <path d="M188 134 L276 140 L276 148 L188 144 Z" fill="#52525b" stroke="#0c0a09" strokeWidth="1.6" strokeLinejoin="round" />
      <ChainDriveAssembly fx={186} fy={139} rx={276} ry={144} />

      <CoilShock x1={208} y1={104} x2={227} y2={137} springColor="#eab308" />

      {/* Titanium Header + Upswept Sport Muffler */}
      <path
        d="M150 131 C156 149, 174 156, 224 155 L292 125 L302 137 L226 160 C172 161, 152 153, 145 135 Z"
        fill="#27272a"
        stroke="#0c0a09"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M291 124 L306 122 L308 135 L300 137 Z" fill="#e4e4e7" stroke="#0c0a09" strokeWidth="1.3" />

      {/* Crankcase, Bronze Clutch & Belly Spoiler */}
      <path d="M145 103 L192 103 L192 138 L145 138 Z" fill={`url(#${alloyId})`} stroke="#0c0a09" strokeWidth="1.7" strokeLinejoin="round" />
      <path d={ringPath(174, 127, 9.5)} fill="#a16207" stroke="#0c0a09" strokeWidth="1.4" />
      <path d={ringPath(174, 127, 4)} fill="#d97706" stroke="#0c0a09" strokeWidth="1" />
      <path d="M152 94 L158 94 L158 103 L152 103 Z" fill="#dc2626" stroke="#0c0a09" strokeWidth="1" />
      <path d="M137 134 L191 134 L182 151 L145 149 Z" fill="#18181b" stroke="#3f3f46" strokeWidth="1.3" strokeLinejoin="round" />

      {/* Crimson Trellis Frame */}
      <path
        d="M136 82 L205 85 L227 112 L188 138 L145 117 Z"
        fill="none"
        stroke="#dc2626"
        strokeWidth="4.4"
        strokeLinejoin="round"
      />
      <path d="M166 84 L188 138" stroke="#dc2626" strokeWidth="3.2" />

      {/* Muscular Fuel Tank (Kaslı Depo) + Radiator Shrouds */}
      <path
        d="M126 74 C146 50, 188 53, 207 81 L192 98 L136 94 Z"
        fill={`url(#${tankId})`}
        stroke="#0c0a09"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M142 66 C164 57, 184 60, 197 74" fill="none" stroke="#fef9c3" strokeWidth="2.6" strokeLinecap="round" opacity="0.78" />
      <path d="M132 82 L159 84 L149 111 L126 99 Z" fill="#1f2937" stroke="#0c0a09" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Split Seat & Razor Tail */}
      <path d="M195 88 C210 94, 224 92, 240 81 L244 92 L194 98 Z" fill="#18181b" stroke="#0c0a09" strokeWidth="1.4" />
      <path d="M238 80 L292 68 L296 76 L244 94 Z" fill={`url(#${tankId})`} stroke="#0c0a09" strokeWidth="1.7" strokeLinejoin="round" />

      {/* Gold Upside-Down (USD) Front Forks (Ters Maşa) */}
      <path d="M121 55 L131 59 L104 115 L94 111 Z" fill={`url(#${forkId})`} stroke="#0c0a09" strokeWidth="1.7" />
      <path d="M97 112 L102 114 L85 145 L79 142 Z" fill="#f4f4f5" stroke="#0c0a09" strokeWidth="1.4" />
      <path d="M56 124 C70 107, 96 107, 108 124 L103 129 C92 116, 73 116, 61 128 Z" fill="#18181b" stroke="#3f3f46" strokeWidth="1.3" />

      {/* Aggressive Twin-LED Headlight Mask & Tapered Bars */}
      <path d="M97 71 L122 62 L118 86 L95 83 Z" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M99 75 L114 71 L112 81 L98 80 Z" fill="#fef08a" />
      <path d="M99 70 L116 66" stroke="#38bdf8" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M124 58 L142 52 L155 56" fill="none" stroke="#27272a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M138 52 L148 39 L150 40 L140 53 Z" fill="#71717a" stroke="#0c0a09" strokeWidth="1" />
      <path d="M145 38 L160 36 L158 43 L145 42 Z" fill="#18181b" stroke="#e4e4e7" strokeWidth="1.1" />
    </g>
  );
};

export const DETAILED_MOTORCYCLE_LIBRARY: Record<
  MotorcycleTypeId,
  React.FC<{ accentColor: string }>
> = {
  cup_50: CupMotorcycleLayer,
  cg_150: CgMotorcycleLayer,
  scooter_125: ScooterMotorcycleLayer,
  naked_250: NakedMotorcycleLayer,
};

/** Main workshop lift motorcycle renderer */
export const DetailedMotorcycle: React.FC<{
  bikeId: MotorcycleTypeId;
  accentColor?: string;
  animateIdle?: boolean;
}> = ({ bikeId, accentColor, animateIdle = true }) => {
  const model = MOTORCYCLE_MODELS[bikeId];
  const BikeComponent = DETAILED_MOTORCYCLE_LIBRARY[bikeId] ?? CgMotorcycleLayer;
  return (
    <g
      data-bike-id={bikeId}
      className={animateIdle ? 'animate-motor-idle' : undefined}
    >
      <BikeComponent accentColor={accentColor ?? model.accentColor} />
    </g>
  );
};

/** Standalone responsive preview for StatsTab ledger rows */
export const DetailedMotorcyclePreview: React.FC<{
  bikeId: MotorcycleTypeId;
  className?: string;
}> = ({ bikeId, className = 'w-14 h-9' }) => {
  const model = MOTORCYCLE_MODELS[bikeId];
  const BikeComponent = DETAILED_MOTORCYCLE_LIBRARY[bikeId] ?? CgMotorcycleLayer;
  return (
    <svg
      viewBox="42 28 274 156"
      className={className}
      role="img"
      aria-label={`${model.name} ikonu`}
    >
      <BikeComponent accentColor={model.accentColor} />
    </svg>
  );
};
