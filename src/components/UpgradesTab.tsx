import React from 'react';
import { Check, Coffee, Lightbulb, ArrowUpFromLine, Wrench } from 'lucide-react';
import { UPGRADES } from '../game/database';
import type { UpgradeId } from '../game/types';

interface UpgradesTabProps {
  cash: number;
  upgrades: Record<UpgradeId, boolean>;
  onBuyUpgrade: (upgradeId: UpgradeId) => void;
}

const ICON_MAP: Record<UpgradeId, React.ReactNode> = {
  havali_tabanca: <Wrench className="w-6 h-6 text-[#f59e0b]" />,
  hidrolik_lift: <ArrowUpFromLine className="w-6 h-6 text-rose-400" />,
  cay_ocagi: <Coffee className="w-6 h-6 text-orange-400" />,
  tabela_isiklandirma: <Lightbulb className="w-6 h-6 text-yellow-300" />,
};

export const UpgradesTab: React.FC<UpgradesTabProps> = ({
  cash,
  upgrades,
  onBuyUpgrade,
}) => {
  return (
    <div className="flex flex-col h-full min-h-0 px-2.5 pt-2.5 pb-2 bg-[#121417]">
      <div className="mb-2 rounded-xl bg-[#1e2229] border-2 border-[#2f3542] px-3 py-2 shrink-0">
        <h2 className="text-sm font-black uppercase tracking-wide text-[#f59e0b]">
          Dükkan Geliştirmeleri
        </h2>
        <p className="text-[11px] text-stone-300">
          Tezgahını donat, daha büyük işleri ve fazla müşteriyi kap.
        </p>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto thin-scroll flex flex-col gap-2 pr-0.5">
        {UPGRADES.map((up) => {
          const owned = upgrades[up.id];
          const canAfford = cash >= up.price;

          return (
            <div
              key={up.id}
              className={`rounded-xl border-2 p-3 flex flex-col gap-2 ${
                owned
                  ? 'bg-emerald-950/35 border-emerald-600/80'
                  : 'bg-[#1e2229] border-[#2f3542]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <div className="w-11 h-11 rounded-xl bg-[#121417] border-2 border-[#343b4a] flex items-center justify-center shrink-0">
                  {ICON_MAP[up.iconKey]}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-black text-stone-100 leading-snug">
                    {up.name}
                  </h3>
                  <p className="text-[11px] text-stone-300 mt-0.5 leading-snug">
                    {up.description}
                  </p>
                  <p className="text-[11px] font-bold text-[#fbbf24] mt-1">
                    {up.effectText}
                  </p>
                </div>
              </div>

              {owned ? (
                <div className="min-h-[46px] rounded-xl bg-emerald-900/50 border-2 border-emerald-600 text-emerald-300 text-xs font-black uppercase tracking-wide flex items-center justify-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>Dükkanda Kurulu</span>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => onBuyUpgrade(up.id)}
                  className="w-full min-h-[46px] rounded-xl bg-[#f59e0b] hover:bg-amber-400 disabled:bg-[#121417] disabled:text-stone-500 text-[#121417] border-2 border-[#fde68a] border-b-4 border-b-[#92400e] disabled:border-[#2f3542] font-black text-xs uppercase tracking-wide tabular-nums cursor-pointer disabled:cursor-not-allowed active:translate-y-[2px] active:border-b-2 transition-all"
                >
                  {canAfford
                    ? `Satın Al (${up.price.toLocaleString('tr-TR')} TL)`
                    : `Yetersiz Bakiye (${up.price.toLocaleString('tr-TR')} TL)`}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
