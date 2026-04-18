import React from 'react';

const formatFullCurrency = (num) => {
  return '₹' + num.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

export default function AfterHarvestingCard({ data }) {
  if (!data) return null;
  const netStcg = data.stcg.profits - data.stcg.losses;
  const netLtcg = data.ltcg.profits - data.ltcg.losses;
  const totalEffective = netStcg + netLtcg;

  return (
    <div className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] rounded-2xl p-6 shadow-xl shadow-indigo-500/20 flex flex-col gap-6 text-white transition-all transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/30">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">After-Harvesting</h2>
        <span className="text-xs font-bold text-indigo-100 uppercase tracking-wider bg-white/10 px-2 py-1 rounded">Projected</span>
      </div>

      <div className="grid grid-cols-2 gap-4 text-white/90">
        <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
          <p className="text-xs font-bold uppercase mb-1 text-indigo-100">ST Capital Gains</p>
          <div className="flex flex-col">
            <span className="font-bold text-sm">+{formatFullCurrency(data.stcg.profits)}</span>
            <span className="font-bold text-sm">−{formatFullCurrency(data.stcg.losses)}</span>
          </div>
        </div>
        <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
          <p className="text-xs font-bold uppercase mb-1 text-indigo-100">LT Capital Gains</p>
          <div className="flex flex-col">
            <span className="font-bold text-sm">+{formatFullCurrency(data.ltcg.profits)}</span>
            <span className="font-bold text-sm">−{formatFullCurrency(data.ltcg.losses)}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 pt-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-indigo-50">Effective Capital Gain</span>
        <span className="text-xl font-black">
          {totalEffective >= 0 ? '+' : '−'} {formatFullCurrency(Math.abs(totalEffective))}
        </span>
      </div>
    </div>
  );
}
