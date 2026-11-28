import React from 'react';
import { Receipt, Sun } from 'lucide-react';
import type { DailyReport } from '../game/types';

interface EndOfDayModalProps {
  report: DailyReport;
  onNextDay: () => void;
}

export const EndOfDayModal: React.FC<EndOfDayModalProps> = ({
  report,
  onNextDay,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gün Sonu Raporu"
      className="absolute inset-0 z-50 bg-[#0c0e11]/92 flex items-center justify-center p-4"
    >
      <div className="w-full rounded-2xl bg-[#1e2229] border-2 border-[#f59e0b] p-5 shadow-2xl flex flex-col gap-4">
        <div className="flex items-center gap-3 border-b-2 border-[#2f3542] pb-3">
          <div className="w-11 h-11 rounded-xl bg-[#121417] border-2 border-[#f59e0b]/60 flex items-center justify-center">
            <Receipt className="w-6 h-6 text-[#f59e0b]" />
          </div>
          <div>
            <h2 className="text-lg font-black text-[#f59e0b]">
              {report.day}. Gün Sonu Hesabı
            </h2>
            <p className="text-xs text-stone-300 tabular-nums font-semibold">
              {report.customersServed} motor tamir · {report.customersWalked} kaçan müşteri
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-sm tabular-nums bg-[#121417] border-2 border-[#2f3542] rounded-xl p-3">
          <div className="flex justify-between text-stone-200">
            <span>Günlük Ciro (Tamir Geliri)</span>
            <span className="font-black text-emerald-400">
              +{report.revenue.toLocaleString('tr-TR')} TL
            </span>
          </div>
          <div className="flex justify-between text-stone-300">
            <span>Kullanılan Parça Maliyeti</span>
            <span className="font-bold text-rose-400">
              -{report.partExpenses.toLocaleString('tr-TR')} TL
            </span>
          </div>
          <div className="flex justify-between text-stone-300">
            <span>Dükkan Kirası & Elektrik</span>
            <span className="font-bold text-rose-400">
              -{report.shopRentAndElectric.toLocaleString('tr-TR')} TL
            </span>
          </div>

          <div className="border-t-2 border-[#2f3542] pt-2.5 mt-1 flex justify-between items-center">
            <span className="font-black text-stone-100">Net Günlük Kâr</span>
            <span
              className={`text-xl font-black ${
                report.netProfit >= 0 ? 'text-[#fbbf24]' : 'text-rose-400'
              }`}
            >
              {report.netProfit >= 0 ? '+' : ''}
              {report.netProfit.toLocaleString('tr-TR')} TL
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onNextDay}
          className="w-full min-h-[52px] rounded-xl bg-[#f59e0b] hover:bg-amber-400 active:translate-y-[2px] active:border-b-2 text-[#121417] border-2 border-[#fde68a] border-b-4 border-b-[#92400e] font-black text-base uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer transition-all"
        >
          <Sun className="w-5 h-5" />
          <span>{report.day + 1}. Güne Kepenk Aç</span>
        </button>
      </div>
    </div>
  );
};
