import React from 'react';
import { Coffee, Eye, Handshake, ShieldCheck, TrendingUp, AlertCircle } from 'lucide-react';
import { SPARE_PARTS } from '../game/database';
import { getTeaCost, type QuoteOption } from '../game/rules';
import type { ActiveCustomer, FaultScenario, PartId, UpgradeId } from '../game/types';

interface BargainPanelProps {
  customer: ActiveCustomer;
  scenario: FaultScenario;
  quotes: QuoteOption[];
  inventory: Record<PartId, number>;
  upgrades: Record<UpgradeId, boolean>;
  teaEnergy: number;
  feedbackMessage: string;
  onSelectQuote: (quote: QuoteOption) => void;
  onPersuade: (move: 'tea' | 'old_part') => void;
}

export const BargainPanel: React.FC<BargainPanelProps> = ({
  customer,
  scenario,
  quotes,
  inventory,
  upgrades,
  teaEnergy,
  feedbackMessage,
  onSelectQuote,
  onPersuade,
}) => {
  const part = SPARE_PARTS[scenario.requiredPart];
  const stockQty = inventory[scenario.requiredPart] ?? 0;
  const teaCost = getTeaCost(upgrades);
  const isObjected = customer.objectedStrategy !== null;

  return (
    <div className="flex flex-col gap-2.5 flex-1 min-h-0 overflow-y-auto thin-scroll pr-0.5">
      {/* Metallic Summary Card */}
      <div className="rounded-xl bg-[#1e2229] border-2 border-[#2f3542] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-black text-[#f59e0b] truncate uppercase tracking-wide">
            {scenario.title}
          </span>
          <span className="text-[11px] font-bold text-stone-300 tabular-nums shrink-0">
            Sabır: {customer.patience}/{customer.maxPatience}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs text-stone-200 mt-1.5">
          <span>Parça: {part.name}</span>
          <span className={`tabular-nums font-bold ${stockQty > 0 ? 'text-emerald-400' : 'text-[#f59e0b]'}`}>
            {stockQty > 0 ? `Depoda ${stockQty} adet` : 'Stok yok (Acil temin)'}
          </span>
        </div>
      </div>

      {/* Customer Objection & Persuasion Moves */}
      {isObjected && (
        <div className="rounded-xl bg-amber-950/60 border-2 border-[#f59e0b] p-3 flex flex-col gap-2.5">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
            <p className="text-xs text-amber-100 leading-snug font-semibold">
              {feedbackMessage || 'Usta biraz fazla söyledin sanki, orta yolu bulalım!'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={customer.teaUsed || teaEnergy < teaCost}
              onClick={() => onPersuade('tea')}
              className="min-h-[48px] px-2.5 py-2 rounded-xl bg-[#f59e0b] hover:bg-amber-400 disabled:bg-[#121417] disabled:text-stone-500 text-[#121417] border-2 border-[#fde68a] border-b-4 border-b-[#92400e] disabled:border-[#2f3542] font-black text-xs flex items-center justify-center gap-1.5 transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer disabled:cursor-not-allowed"
            >
              <Coffee className="w-4 h-4 shrink-0" />
              <span className="leading-tight text-left">
                Çay Söyle ({teaCost}⚡)
              </span>
            </button>
            <button
              type="button"
              disabled={customer.oldPartShown}
              onClick={() => onPersuade('old_part')}
              className="min-h-[48px] px-2.5 py-2 rounded-xl bg-[#2a303b] hover:bg-[#343b4a] disabled:bg-[#121417] disabled:text-stone-500 text-stone-100 border-2 border-[#4b5563] border-b-4 border-b-[#0c0e11] disabled:border-[#2f3542] font-black text-xs flex items-center justify-center gap-1.5 transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer disabled:cursor-not-allowed"
            >
              <Eye className="w-4 h-4 shrink-0" />
              <span className="leading-tight text-left">
                Eski Parçayı Göster
              </span>
            </button>
          </div>
        </div>
      )}

      {/* 3 Game Quote Strategy Cards */}
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-black uppercase tracking-wider text-stone-400">
          {isObjected
            ? 'İstersen fiyatı düşürüp Esnaf İşi teklif et:'
            : 'Müşteriye Fiyat Teklifi Seç:'}
        </span>
        {quotes.map((q) => {
          const icon =
            q.strategy === 'esnaf' ? (
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : q.strategy === 'piyasa' ? (
              <Handshake className="w-5 h-5 text-[#f59e0b] shrink-0" />
            ) : (
              <TrendingUp className="w-5 h-5 text-rose-400 shrink-0" />
            );

          const isDisabled = isObjected && q.strategy === customer.objectedStrategy;

          return (
            <button
              key={q.strategy}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelectQuote(q)}
              className={`w-full min-h-[62px] rounded-xl border-2 border-b-4 px-3.5 py-2.5 flex items-center justify-between gap-2 text-left transition-all active:translate-y-[2px] active:border-b-2 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                q.strategy === 'esnaf'
                  ? 'bg-emerald-950/45 border-emerald-600/80 border-b-emerald-950 hover:border-emerald-400'
                  : q.strategy === 'piyasa'
                  ? 'bg-[#1e2229] border-[#374151] border-b-[#0c0e11] hover:border-[#f59e0b]'
                  : 'bg-rose-950/40 border-rose-700/80 border-b-rose-950 hover:border-rose-400'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {icon}
                <div className="min-w-0">
                  <div className="text-sm font-black text-stone-100 leading-tight">
                    {q.label}
                  </div>
                  <div className="text-[11px] text-stone-300 truncate mt-0.5">
                    {q.subtitle}
                  </div>
                  <div className="text-[10px] text-stone-400 tabular-nums mt-0.5">
                    Parça {q.partCost} TL + İşçilik {q.laborCost} TL
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-base font-black text-[#fbbf24] tabular-nums">
                  {q.totalPrice} TL
                </div>
                <div className="text-[10px] font-bold text-stone-300 tabular-nums">
                  %{Math.round(q.acceptChance * 100)} kabul
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
