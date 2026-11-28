import React, { useEffect, useRef, useState } from 'react';
import { Check, Wrench, Zap, Droplets, Gauge, Trash2, PackageCheck, Power } from 'lucide-react';
import { SPARE_PARTS } from '../game/database';
import { soundEngine } from '../game/sound';
import type { FaultScenario, MiniGameType } from '../game/types';

interface MiniGameProps {
  miniGame: MiniGameType;
  scenario: FaultScenario;
  hasAirGun: boolean;
  onComplete: () => void;
}

// 1. BOLTS MINI-GAME (Tap bolts to loosen & tighten; 1-tap with Havalı Tabanca!)
const BoltsMiniGame: React.FC<{ hasAirGun: boolean; onComplete: () => void }> = ({
  hasAirGun,
  onComplete,
}) => {
  const maxStep = hasAirGun ? 1 : 2;
  const [bolts, setBolts] = useState<number[]>([0, 0, 0, 0, 0, 0]);
  const [completed, setCompleted] = useState(false);

  const doneCount = bolts.filter((b) => b >= maxStep).length;

  const handleTapBolt = (idx: number) => {
    if (completed || bolts[idx] >= maxStep) return;
    soundEngine.playWrench(hasAirGun);
    const next = [...bolts];
    next[idx] = next[idx] + 1;
    setBolts(next);

    if (next.every((b) => b >= maxStep)) {
      setCompleted(true);
      setTimeout(onComplete, 420);
    }
  };

  return (
    <div className="flex flex-col justify-between flex-1 min-h-0 gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-amber-300">
            Cıvata Sökme & Torklama
          </h3>
          <p className="text-xs text-stone-400">
            {hasAirGun
              ? 'Havalı tabanca aktif: Her somuna 1 dokunuş yeterli!'
              : 'Her cıvataya 2 kez dokunarak sıkıştır.'}
          </p>
        </div>
        <span className="text-sm font-bold text-stone-200 tabular-nums">
          {doneCount}/6
        </span>
      </div>

      {/* Mechanical Cover Plate with 6 Touch Bolts */}
      <div className="relative flex-1 min-h-[210px] rounded-2xl bg-stone-900 border border-stone-700 flex items-center justify-center p-4">
        <div className="w-56 h-44 rounded-3xl bg-stone-800 border-2 border-stone-600 shadow-inner grid grid-cols-3 grid-rows-2 place-items-center p-3 gap-2">
          {bolts.map((level, idx) => {
            const isDone = level >= maxStep;
            const isHalf = !isDone && level === 1;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleTapBolt(idx)}
                aria-label={`Cıvata ${idx + 1} ${isDone ? 'sıkıldı' : 'sık'}`}
                className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center border-2 transition-transform active:scale-90 cursor-pointer ${
                  isDone
                    ? 'bg-emerald-900/70 border-emerald-400 text-emerald-200'
                    : isHalf
                    ? 'bg-amber-900/70 border-amber-400 text-amber-200'
                    : 'bg-stone-700 border-stone-500 text-stone-200 hover:border-amber-400'
                }`}
              >
                <svg
                  viewBox="0 0 40 40"
                  className="w-8 h-8 transition-transform duration-150"
                  style={{ transform: `rotate(${level * 60}deg)` }}
                >
                  <polygon
                    points="20,4 34,12 34,28 20,36 6,28 6,12"
                    fill={isDone ? '#10b981' : isHalf ? '#f59e0b' : '#a8a29e'}
                    stroke="#1c1917"
                    strokeWidth="2"
                  />
                  <circle cx="20" cy="20" r="5" fill="#292524" />
                </svg>
                <span className="text-[10px] font-bold leading-none mt-0.5">
                  {isDone ? 'Tamam' : isHalf ? 'Sık!' : 'Aç'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-3 w-full rounded-full bg-stone-800 overflow-hidden">
        <div
          className="h-full bg-amber-500 transition-all duration-150"
          style={{ width: `${(doneCount / 6) * 100}%` }}
        />
      </div>
    </div>
  );
};

// 2. CARBURETOR / IDLE TUNING MINI-GAME
const CarburetorMiniGame: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [sliderVal, setSliderVal] = useState(22); // Target sweet spot: 56..70
  const [stability, setStability] = useState(0); // 0 to 100
  const completedRef = useRef(false);

  const calibratedRpm = Math.round(600 + sliderVal * 16.5); // at 50..62 => 1425..1623 RPM
  const inSweetSpot = calibratedRpm >= 1380 && calibratedRpm <= 1640;

  useEffect(() => {
    soundEngine.startEngineIdle(55);
    return () => {
      soundEngine.stopEngineIdle();
    };
  }, []);

  useEffect(() => {
    soundEngine.updateEngineRpm(sliderVal / 100);
  }, [sliderVal]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (completedRef.current) return;
      setStability((prev) => {
        const next = inSweetSpot ? Math.min(100, prev + 10) : Math.max(0, prev - 7);
        if (next >= 100 && !completedRef.current) {
          completedRef.current = true;
          soundEngine.stopEngineIdle();
          setTimeout(onComplete, 260);
        }
        return next;
      });
    }, 120);
    return () => window.clearInterval(interval);
  }, [inSweetSpot, onComplete]);

  return (
    <div className="flex flex-col justify-between flex-1 min-h-0 gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-amber-300">
            Karbüratör & Rölanti Ayarı
          </h3>
          <p className="text-xs text-stone-400">
            Devri yeşil alana (1380–1640 RPM) getirip sabit tut.
          </p>
        </div>
        <Gauge className={`w-5 h-5 ${inSweetSpot ? 'text-emerald-400' : 'text-amber-400'}`} />
      </div>

      {/* Analog + Digital Tachometer Dial */}
      <div className="rounded-2xl bg-stone-900 border border-stone-700 p-4 flex flex-col items-center justify-center flex-1">
        <svg viewBox="0 0 220 118" className="w-48 h-26 mb-1" aria-hidden="true">
          {/* Background arc */}
          <path
            d="M 24 102 A 86 86 0 0 1 196 102"
            fill="none"
            stroke="#292524"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Green sweet spot arc (approx 47%-63% of 180deg) */}
          <path
            d="M 101 16.5 A 86 86 0 0 1 142 22.5"
            fill="none"
            stroke="#10b981"
            strokeWidth="16"
          />
          {/* Needle rotated from -90deg (left) to +90deg (right) */}
          <g transform={`translate(110, 102) rotate(${-90 + (sliderVal / 100) * 180})`}>
            <line x1="0" y1="0" x2="0" y2="-74" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
            <circle cx="0" cy="0" r="8" fill="#e7e5e4" stroke="#1c1917" strokeWidth="2.5" />
          </g>
        </svg>

        <div className="text-3xl font-black tabular-nums text-stone-100">
          {calibratedRpm}{' '}
          <span className="text-sm font-bold text-stone-400">RPM</span>
        </div>
        <p className={`text-xs font-bold mt-1 ${inSweetSpot ? 'text-emerald-400' : calibratedRpm < 1380 ? 'text-amber-400' : 'text-rose-400'}`}>
          {inSweetSpot
            ? 'Motor saat gibi çalışıyor, sabit tut!'
            : calibratedRpm < 1380
            ? 'Rölanti çok düşük, stop edecek!'
            : 'Motor çok bağırıyor, ayarı kıs!'}
        </p>

        {/* Visual Gauge Band */}
        <div className="relative w-full h-6 rounded-full bg-stone-800 border border-stone-700 mt-3 overflow-hidden">
          <div
            className="absolute top-0 bottom-0 bg-emerald-600/45 border-x border-emerald-400"
            style={{ left: '47%', width: '16%' }}
          />
          <div
            className="absolute top-0 bottom-0 w-2 bg-amber-400 rounded-full transition-all duration-75"
            style={{ left: `calc(${sliderVal}% - 4px)` }}
          />
        </div>

        {/* Calibration Progress */}
        <div className="w-full mt-3">
          <div className="flex justify-between text-[11px] text-stone-400 mb-1 tabular-nums">
            <span>Rölanti Kalibrasyonu</span>
            <span>%{stability}</span>
          </div>
          <div className="h-3 w-full rounded-full bg-stone-800 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-100"
              style={{ width: `${stability}%` }}
            />
          </div>
        </div>
      </div>

      {/* Large Thumb Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setSliderVal((v) => Math.max(5, v - 5))}
          aria-label="Hava ayarını kıs"
          className="min-w-[52px] min-h-[48px] rounded-xl bg-stone-800 border border-stone-600 text-xl font-bold text-stone-100 active:scale-95 cursor-pointer"
        >
          -
        </button>
        <input
          type="range"
          min={5}
          max={95}
          value={sliderVal}
          onChange={(e) => setSliderVal(Number(e.target.value))}
          aria-label="Karbüratör rölanti ayar vidası"
          className="flex-1 h-10 accent-amber-500 cursor-pointer"
        />
        <button
          type="button"
          onClick={() => setSliderVal((v) => Math.min(95, v + 5))}
          aria-label="Hava ayarını aç"
          className="min-w-[52px] min-h-[48px] rounded-xl bg-stone-800 border border-stone-600 text-xl font-bold text-stone-100 active:scale-95 cursor-pointer"
        >
          +
        </button>
      </div>
    </div>
  );
};

// 3. WIRING MINI-GAME
interface WireDef {
  id: string;
  label: string;
  color: string;
}

const WIRES: WireDef[] = [
  { id: 'red', label: '+12V Kırmızı', color: '#ef4444' },
  { id: 'yellow', label: 'Ateşleme Sarı', color: '#eab308' },
  { id: 'blue', label: 'Sinyal Mavi', color: '#3b82f6' },
  { id: 'black', label: 'Şase Siyah', color: '#a8a29e' },
];

const RIGHT_ORDER = ['blue', 'red', 'black', 'yellow'];

const WiringMiniGame: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [connected, setConnected] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRightTap = (rightId: string) => {
    if (!selectedLeft) {
      setErrorMsg('Önce soldan bir kablo ucu seç.');
      return;
    }
    if (connected.includes(rightId)) return;

    if (selectedLeft === rightId) {
      soundEngine.playSparkTest(true);
      const next = [...connected, rightId];
      setConnected(next);
      setSelectedLeft(null);
      setErrorMsg('');
      if (next.length === WIRES.length) {
        setTimeout(onComplete, 420);
      }
    } else {
      soundEngine.playWarning();
      setErrorMsg('Yanlış renk! Kısa devre olmaması için aynı rengi bağla.');
      setSelectedLeft(null);
    }
  };

  return (
    <div className="flex flex-col justify-between flex-1 min-h-0 gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-amber-300">
            Elektrik Tesisatı & Soket Bağlantısı
          </h3>
          <p className="text-xs text-stone-400">
            Soldaki kopuk kabloyu sağdaki aynı renkli uçla birleştir.
          </p>
        </div>
        <span className="text-sm font-bold text-stone-200 tabular-nums">
          {connected.length}/4
        </span>
      </div>

      <div className="flex-1 rounded-2xl bg-stone-900 border border-stone-700 p-3 flex flex-col justify-center gap-2.5">
        <div className="grid grid-cols-2 gap-4">
          {/* Left Terminals */}
          <div className="flex flex-col gap-2">
            {WIRES.map((w) => {
              const isDone = connected.includes(w.id);
              const isSelected = selectedLeft === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  disabled={isDone}
                  onClick={() => {
                    soundEngine.playTap();
                    setSelectedLeft(w.id);
                    setErrorMsg('');
                  }}
                  className={`min-h-[48px] px-2.5 rounded-xl border-2 text-xs font-bold flex items-center justify-between transition-transform active:scale-95 cursor-pointer ${
                    isDone
                      ? 'bg-emerald-950/50 border-emerald-500 text-emerald-300'
                      : isSelected
                      ? 'bg-stone-800 border-amber-400 text-white scale-[1.03]'
                      : 'bg-stone-800 border-stone-700 text-stone-200'
                  }`}
                >
                  <span className="truncate">{w.label}</span>
                  <span
                    className="w-4 h-4 rounded-full shrink-0 border border-white/30"
                    style={{ backgroundColor: w.color }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Terminals (Shuffled) */}
          <div className="flex flex-col gap-2">
            {RIGHT_ORDER.map((id) => {
              const w = WIRES.find((item) => item.id === id)!;
              const isDone = connected.includes(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  disabled={isDone}
                  onClick={() => handleRightTap(w.id)}
                  className={`min-h-[48px] px-2.5 rounded-xl border-2 text-xs font-bold flex items-center justify-between transition-transform active:scale-95 cursor-pointer ${
                    isDone
                      ? 'bg-emerald-950/50 border-emerald-500 text-emerald-300'
                      : 'bg-stone-800 border-stone-700 text-stone-200 hover:border-amber-400'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full shrink-0 border border-white/30"
                    style={{ backgroundColor: w.color }}
                  />
                  <span className="truncate ml-1.5">
                    {isDone ? 'Bağlandı ✓' : w.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs text-rose-400 font-semibold text-center mt-1">
            {errorMsg}
          </p>
        )}
      </div>
    </div>
  );
};

// 4. CHAIN SCRUB & OIL HTML5 CANVAS MINI-GAME
const ChainCanvasMiniGame: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'scrub' | 'oil' | 'done'>('scrub');
  const [progress, setProgress] = useState(0);
  const spotsRef = useRef<Array<{ x: number; y: number; clean: number; oiled: number }>>([
    { x: 60, y: 78, clean: 0, oiled: 0 },
    { x: 112, y: 72, clean: 0, oiled: 0 },
    { x: 164, y: 72, clean: 0, oiled: 0 },
    { x: 216, y: 72, clean: 0, oiled: 0 },
    { x: 268, y: 78, clean: 0, oiled: 0 },
  ]);
  const isPointerDown = useRef(false);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const redraw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background workshop bench
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(0, 0, w, h);

    // Front & Rear Sprockets
    const drawSprocket = (cx: number, cy: number, r: number) => {
      ctx.save();
      ctx.fillStyle = '#57534e';
      ctx.strokeStyle = '#a8a29e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    drawSprocket(52, 95, 28);
    drawSprocket(276, 95, 36);

    // Chain loop
    ctx.strokeStyle = '#78716c';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(52, 69);
    ctx.lineTo(276, 61);
    ctx.moveTo(52, 121);
    ctx.lineTo(276, 129);
    ctx.stroke();

    // Chain link rivets + rust/oil state
    spotsRef.current.forEach((spot) => {
      // Link plate
      ctx.fillStyle = spot.oiled > 0.8 ? '#f59e0b' : spot.clean > 0.8 ? '#d6d3d1' : '#7c2d12';
      ctx.fillRect(spot.x - 18, spot.y - 10, 36, 20);
      ctx.strokeStyle = '#292524';
      ctx.lineWidth = 2;
      ctx.strokeRect(spot.x - 18, spot.y - 10, 36, 20);

      // Rust speckles if not clean
      if (spot.clean < 0.85) {
        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.arc(spot.x - 6, spot.y - 2, 5, 0, Math.PI * 2);
        ctx.arc(spot.x + 7, spot.y + 3, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      // Golden oil sheen if oiled
      if (spot.oiled > 0.3) {
        ctx.fillStyle = `rgba(251, 191, 36, ${Math.min(0.85, spot.oiled)})`;
        ctx.beginPath();
        ctx.arc(spot.x, spot.y, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  };

  useEffect(() => {
    redraw();
  }, [phase, progress]);

  const applyAtPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || phaseRef.current === 'done') return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    let changed = false;
    spotsRef.current.forEach((spot) => {
      const dist = Math.hypot(spot.x - x, spot.y - y);
      if (dist < 42) {
        if (phaseRef.current === 'scrub' && spot.clean < 1) {
          spot.clean = Math.min(1, spot.clean + 0.35);
          changed = true;
        } else if (phaseRef.current === 'oil' && spot.oiled < 1) {
          spot.oiled = Math.min(1, spot.oiled + 0.35);
          changed = true;
        }
      }
    });

    if (changed) {
      soundEngine.playTap();
      updateProgress();
    }
  };

  const updateProgress = () => {
    const spots = spotsRef.current;
    if (phaseRef.current === 'scrub') {
      const avg = spots.reduce((sum, s) => sum + s.clean, 0) / spots.length;
      const pct = Math.round(avg * 100);
      setProgress(pct);
      if (spots.every((s) => s.clean >= 0.85)) {
        soundEngine.playSparkTest(true);
        setPhase('oil');
        setProgress(0);
      }
    } else if (phaseRef.current === 'oil') {
      const avg = spots.reduce((sum, s) => sum + s.oiled, 0) / spots.length;
      const pct = Math.round(avg * 100);
      setProgress(pct);
      if (spots.every((s) => s.oiled >= 0.85)) {
        setPhase('done');
        setProgress(100);
        setTimeout(onComplete, 350);
      }
    }
    redraw();
  };

  const handleAssistStep = () => {
    if (phase === 'done') return;
    soundEngine.playWrench(false);
    spotsRef.current.forEach((spot) => {
      if (phase === 'scrub') spot.clean = Math.min(1, spot.clean + 0.45);
      else spot.oiled = Math.min(1, spot.oiled + 0.45);
    });
    updateProgress();
  };

  return (
    <div className="flex flex-col justify-between flex-1 min-h-0 gap-2.5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-amber-300">
            {phase === 'scrub'
              ? '1. Adım: Zincir Pasını Fırçala'
              : phase === 'oil'
              ? '2. Adım: Zinciri Yağla & Ger'
              : 'Zincir Pırıl Pırıl Oldu!'}
          </h3>
          <p className="text-xs text-stone-400">
            Zincirin üzerinde parmağını sürt veya aşağıdaki fırça butonuna bas.
          </p>
        </div>
        <Droplets className={`w-5 h-5 ${phase === 'oil' ? 'text-amber-400' : 'text-stone-400'}`} />
      </div>

      <canvas
        ref={canvasRef}
        width={330}
        height={180}
        data-testid="chain-repair-canvas"
        onPointerDown={(e) => {
          isPointerDown.current = true;
          applyAtPoint(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (isPointerDown.current) applyAtPoint(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          isPointerDown.current = false;
        }}
        onPointerLeave={() => {
          isPointerDown.current = false;
        }}
        className="w-full h-[175px] rounded-2xl border border-stone-700 touch-none cursor-crosshair"
      />

      <div className="flex items-center gap-2">
        <div className="flex-1 h-3 rounded-full bg-stone-800 overflow-hidden">
          <div
            className={`h-full transition-all duration-100 ${phase === 'oil' ? 'bg-amber-400' : 'bg-sky-400'}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-bold text-stone-300 tabular-nums w-10 text-right">
          %{progress}
        </span>
      </div>

      <button
        type="button"
        onClick={handleAssistStep}
        className="w-full min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-stone-950 font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
      >
        {phase === 'scrub' ? <Wrench className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
        <span>{phase === 'scrub' ? 'Tel Fırça ile Temizle' : '10W-40 Yağ Sık & Bitir'}</span>
      </button>
    </div>
  );
};

export const MiniGameStage: React.FC<MiniGameProps> = ({
  miniGame,
  scenario,
  hasAirGun,
  onComplete,
}) => {
  const [repairPhase, setRepairPhase] = useState<'remove_old' | 'install_new' | 'minigame' | 'ignition_test'>('remove_old');
  const [revved, setRevved] = useState(false);
  const part = SPARE_PARTS[scenario.requiredPart];

  const stepIndex =
    repairPhase === 'remove_old' || repairPhase === 'install_new'
      ? 1
      : repairPhase === 'minigame'
      ? 2
      : 3;

  const handleRemoveOld = () => {
    soundEngine.playWrench(hasAirGun);
    setRepairPhase('install_new');
  };

  const handleInstallNew = () => {
    soundEngine.playPartSnap();
    setRepairPhase('minigame');
  };

  const handleIgnitionTest = () => {
    if (revved) return;
    setRevved(true);
    soundEngine.playEngineRev();
    setTimeout(onComplete, 700);
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 rounded-2xl bg-stone-950/90 border border-stone-800 p-3">
      {/* Repair Header & 3-Step Indicator */}
      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-stone-800 text-xs gap-2">
        <span className="font-bold text-stone-200 truncate">
          Tamir: {scenario.title}
        </span>
        <span className="text-amber-400 font-bold tabular-nums shrink-0">
          Adım {stepIndex}/3
        </span>
      </div>

      {/* Step 1: Part Removal & Replacement */}
      {(repairPhase === 'remove_old' || repairPhase === 'install_new') && (
        <div className="flex flex-col justify-between flex-1 min-h-0 gap-3">
          <div>
            <h3 className="text-sm font-extrabold text-amber-300">
              {repairPhase === 'remove_old'
                ? '1. Adım: Bozuk Parçayı Sök'
                : '1. Adım: Yeni Parçayı Yerine Tak'}
            </h3>
            <p className="text-xs text-stone-400 mt-0.5">
              {repairPhase === 'remove_old'
                ? 'Arızalı parçayı yerinden çıkarıp tezgaha koy.'
                : `Sıfır "${part.name}" parçasını yuvasına oturt.`}
            </p>
          </div>

          <div className="flex-1 rounded-2xl bg-stone-900 border border-stone-700 p-4 flex flex-col items-center justify-center text-center gap-3">
            <div
              className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center ${
                repairPhase === 'remove_old'
                  ? 'bg-rose-950/50 border-rose-500/80 text-rose-300'
                  : 'bg-emerald-950/50 border-emerald-500/80 text-emerald-300'
              }`}
            >
              {repairPhase === 'remove_old' ? (
                <Trash2 className="w-10 h-10" />
              ) : (
                <PackageCheck className="w-10 h-10" />
              )}
            </div>
            <div>
              <p className="text-sm font-bold text-stone-100">
                {repairPhase === 'remove_old' ? 'Arızalı Parça' : part.name}
              </p>
              <p className="text-xs text-stone-400 mt-1 max-w-[260px]">
                {repairPhase === 'remove_old'
                  ? scenario.oldPartNote
                  : 'Temiz montaj hazır, yerine oturtup sıkmaya geç.'}
              </p>
            </div>
          </div>

          {repairPhase === 'remove_old' ? (
            <button
              type="button"
              onClick={handleRemoveOld}
              className="w-full min-h-[52px] rounded-xl bg-rose-600 hover:bg-rose-500 active:scale-[0.98] text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Wrench className="w-4 h-4" />
              <span>Eski Parçayı Sök</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleInstallNew}
              className="w-full min-h-[52px] rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-stone-950 font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <PackageCheck className="w-5 h-5" />
              <span>Yeni Parçayı Tak ({part.name})</span>
            </button>
          )}
        </div>
      )}

      {/* Step 2: Interactive Touch Mini-Game */}
      {repairPhase === 'minigame' && (
        <>
          {miniGame === 'bolts' && (
            <BoltsMiniGame
              hasAirGun={hasAirGun}
              onComplete={() => setRepairPhase('ignition_test')}
            />
          )}
          {miniGame === 'carburetor' && (
            <CarburetorMiniGame onComplete={() => setRepairPhase('ignition_test')} />
          )}
          {miniGame === 'wiring' && (
            <WiringMiniGame onComplete={() => setRepairPhase('ignition_test')} />
          )}
          {miniGame === 'chain' && (
            <ChainCanvasMiniGame onComplete={() => setRepairPhase('ignition_test')} />
          )}
        </>
      )}

      {/* Step 3: Final Ignition & Rev Test */}
      {repairPhase === 'ignition_test' && (
        <div className="flex flex-col justify-between flex-1 min-h-0 gap-3">
          <div>
            <h3 className="text-sm font-extrabold text-emerald-400">
              3. Adım: Marşa Bas & Motoru Dinle
            </h3>
            <p className="text-xs text-stone-400 mt-0.5">
              Tamir tamamlandı, son kontrol için motoru çalıştırıp sesini dinle.
            </p>
          </div>

          <div className="flex-1 rounded-2xl bg-stone-900 border border-stone-700 p-4 flex flex-col items-center justify-center text-center gap-3">
            <div
              className={`w-20 h-20 rounded-full border-2 flex items-center justify-center transition-transform ${
                revved
                  ? 'bg-emerald-950/60 border-emerald-400 text-emerald-300 scale-110'
                  : 'bg-amber-950/40 border-amber-500 text-amber-300'
              }`}
            >
              {revved ? <Check className="w-10 h-10" /> : <Power className="w-10 h-10" />}
            </div>
            <p className="text-sm font-bold text-stone-100">
              {revved ? 'Vınnn! Motor saat gibi maşallah!' : 'Kontağı çevirmeye hazır'}
            </p>
            <p className="text-xs text-stone-400 max-w-[260px]">
              {revved
                ? 'Saat gibi çalışıyo, sahibine teslim edebilirsin.'
                : 'Parça değişti ve ayarlar yapıldı. Marşa basıp teslimata geç.'}
            </p>
          </div>

          <button
            type="button"
            disabled={revved}
            onClick={handleIgnitionTest}
            className="w-full min-h-[52px] rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-700 active:scale-[0.98] text-stone-950 font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Power className="w-5 h-5" />
            <span>{revved ? 'Test Ediliyor...' : 'Marşa Bas & Teslim Et'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
