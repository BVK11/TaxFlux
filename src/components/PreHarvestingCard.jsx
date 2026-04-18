import React from 'react';
import { formatGainValue, getGainColorClass } from '../utils/formatGain';

const formatFullCurrency = (num) => {
  return '₹' + num.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

export default function PreHarvestingCard({ data }) {
  if (!data) return null;
  const netStcg = data.stcg.profits - data.stcg.losses;
  const netLtcg = data.ltcg.profits - data.ltcg.losses;
  const totalRealised = netStcg + netLtcg;

  return (
    <div className="card-professional p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">Pre-Harvesting</h2>
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Status</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[var(--bg-main)] p-4 rounded-lg transition-colors">
          <p className="text-xs font-bold text-[var(--text-secondary)] uppercase mb-1">ST Capital Gains</p>
          <div className="flex flex-col">
            <span className="text-[#10b981] font-bold text-sm">+{formatFullCurrency(data.stcg.profits)}</span>
            <span className="text-[#ef4444] font-bold text-sm">−{formatFullCurrency(data.stcg.losses)}</span>
          </div>
        </div>
        <div className="bg-[var(--bg-main)] p-4 rounded-lg transition-colors">
          <p className="text-xs font-bold text-[var(--text-secondary)] uppercase mb-1">LT Capital Gains</p>
          <div className="flex flex-col">
            <span className="text-[#10b981] font-bold text-sm">+{formatFullCurrency(data.ltcg.profits)}</span>
            <span className="text-[#ef4444] font-bold text-sm">−{formatFullCurrency(data.ltcg.losses)}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border-color)] pt-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-[var(--text-secondary)]">Total Realised Gain</span>
        <span className={`text-xl font-black ${getGainColorClass(totalRealised)}`}>
           {totalRealised >= 0 ? '+' : '−'} {formatFullCurrency(Math.abs(totalRealised))}
        </span>
      </div>
    </div>
  );
}
