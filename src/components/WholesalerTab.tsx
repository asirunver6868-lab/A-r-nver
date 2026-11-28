import React from 'react';
import { PackagePlus } from 'lucide-react';
import { SPARE_PARTS } from '../game/database';
import type { PartId } from '../game/types';

interface WholesalerTabProps {
  cash: number;
  inventory: Record<PartId, number>;
  onBuyPart: (partId: PartId, qty: number) => void;
}

export const WholesalerTab: React.FC<WholesalerTabProps> = ({
  cash,
  inventory,
  onBuyPart,
}) => {
  const parts = Object.values(SPARE_PARTS);

  return (
    <div className="flex flex-col h-full min-h-0 px-2.5 pt-2.5 pb-2 bg-[#121417]">
      <div className="mb-2 rounded-xl bg-[#1e2229] border-2 border-[#2f3542] px-3 py-2 shrink-0">
        <h2 className="text-sm font-black uppercase tracking-wide text-[#f59e0b]">
          Sanayi Malzemecisi / Toptancı
        </h2>
        <p className="text-[11px] text-stone-300">
          Peşin toptan parça al, acil kurye farkı ödeme.
        </p>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto thin-scroll flex flex-col gap-2 pr-0.5">
        {parts.map((part) => {
          const stock = inventory[part.id] ?? 0;
          const canBuy1 = cash >= part.wholesalePrice;
          const canBuy3 = cash >= part.wholesalePrice * 3;

          return (
            <div
              key={part.id}
              className="rounded-xl bg-[#1e2229] border-2 border-[#2f3542] p-2.5 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-xs font-black text-stone-100 truncate">
                  {part.name}
                </div>
                <div className="text-[11px] text-stone-300 mt-0.5 flex items-center gap-1.5 tabular-nums">
                  <span className="text-stone-400">{part.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-[#fbbf24]">{part.wholesalePrice} TL</span>
                  <span aria-hidden="true">·</span>
                  <span className={stock === 0 ? 'text-rose-400 font-black' : 'text-emerald-400 font-black'}>
                    Stok: {stock}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={!canBuy1}
                  onClick={() => onBuyPart(part.id, 1)}
                  aria-label={`${part.name} 1 adet al (${part.wholesalePrice} TL)`}
                  className="min-h-[46px] px-3 rounded-xl bg-[#f59e0b] hover:bg-amber-400 disabled:bg-[#121417] disabled:text-stone-500 text-[#121417] border-2 border-[#fde68a] border-b-4 border-b-[#92400e] disabled:border-[#2f3542] font-black text-xs flex items-center gap-1 active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  <PackagePlus className="w-3.5 h-3.5" />
                  <span>+1</span>
                </button>
                <button
                  type="button"
                  disabled={!canBuy3}
                  onClick={() => onBuyPart(part.id, 3)}
                  aria-label={`${part.name} 3 adet al (${part.wholesalePrice * 3} TL)`}
                  className="min-h-[46px] px-2.5 rounded-xl bg-[#2a303b] hover:bg-[#343b4a] disabled:bg-[#121417] disabled:text-stone-500 text-stone-100 border-2 border-[#4b5563] border-b-4 border-b-[#0c0e11] disabled:border-[#2f3542] font-black text-xs active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  +3
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
