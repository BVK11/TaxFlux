import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, TrendingDown, Clock, ShieldAlert, History, Activity } from 'lucide-react';
import { getHoldings } from '../api/holdingsApi';
import { formatCompactCurrency } from '../utils/formatCurrency';
import { formatGainValue, getGainColorClass } from '../utils/formatGain';
import { motion } from 'motion/react';

export default function AssetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [asset, setAsset] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const holdings = await getHoldings();
        const found = holdings.find(h => h.id === id);
        setAsset(found);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, [id]);

  if (isLoading) return <div className="p-12 text-center animate-pulse">Loading Asset Details...</div>;
  if (!asset) return <div className="p-12 text-center">Asset not found</div>;

  const totalValue = asset.totalHolding * asset.currentPrice;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 flex flex-col gap-8 bg-[var(--bg-main)] min-h-screen text-[var(--text-primary)]">
      {/* Back & Title */}
      <div className="flex flex-col gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-[var(--text-secondary)] hover:text-[#6366f1] text-sm font-bold transition-colors w-fit"
        >
          <ChevronLeft size={16} /> Back
        </button>
        <div className="flex items-center gap-4">
          <img src={asset.logo} className="w-12 h-12 rounded-full" />
          <div>
            <h1 className="text-3xl font-black tracking-tight">{asset.coinName}</h1>
            <p className="text-[var(--text-secondary)] font-medium uppercase text-xs tracking-widest">{asset.coin} • {asset.lots.length} Open Lots</p>
          </div>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-professional p-6 flex flex-col gap-1">
          <span className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">Total Position</span>
          <span className="text-2xl font-black">{formatCompactCurrency(totalValue ?? 0)}</span>
          <span className="text-sm font-medium text-[var(--text-secondary)]">{asset.totalHolding.toLocaleString()} {asset.coin}</span>
        </div>
        <div className="card-professional p-6 flex flex-col gap-1">
          <span className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">Unrealized P&L</span>
          <span className={`text-2xl font-black ${getGainColorClass(asset.unrealizedGainLoss)}`}>
            {formatGainValue(asset.unrealizedGainLoss)}
          </span>
          <span className="text-sm font-medium text-[var(--text-secondary)]">Total across all lots</span>
        </div>
        <div className="card-professional p-6 flex flex-col gap-1">
          <span className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">Current Price</span>
          <span className="text-2xl font-black">{formatCompactCurrency(asset?.currentPrice ?? 0)}</span>
          <span className="text-sm font-medium text-[#10b981] flex items-center gap-1">
            <TrendingDown size={14} className="rotate-180" /> +2.4% today
          </span>
        </div>
      </div>

      {/* Lot Breakdown */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <History size={20} className="text-[#6366f1]" />
            Tax Lots
          </h2>
          <div className="flex gap-2">
             <span className="text-xs bg-[var(--bg-card)] border border-[var(--border-color)] px-3 py-1 rounded-full font-bold text-[var(--text-secondary)]">Method: FIFO</span>
          </div>
        </div>

        <div className="card-professional overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-[var(--table-header)] text-[var(--text-secondary)] text-[10px] uppercase font-bold">
              <tr>
                <th className="px-6 py-3">Purchase Date</th>
                <th className="px-6 py-3">Exchange</th>
                <th className="px-6 py-3 text-right">Quantity</th>
                <th className="px-6 py-3 text-right">Cost Basis</th>
                <th className="px-6 py-3 text-right">Market Value</th>
                <th className="px-6 py-3 text-right">P&L</th>
                <th className="px-6 py-3">Holding Period</th>
                <th className="px-6 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {asset.lots.map((lot) => {
                const lotValue = lot.remainingQuantity * asset.currentPrice;
                const lotGain = lotValue - lot.costBasis;
                return (
                  <tr key={lot.id} className="hover:bg-[var(--row-hover)] transition-colors">
                    <td className="px-6 py-4 font-medium">{new Date(lot.buyDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-[var(--text-secondary)]">{lot.exchange}</td>
                    <td className="px-6 py-4 text-right font-medium">{lot.remainingQuantity.toLocaleString()} {asset.coin}</td>
                    <td className="px-6 py-4 text-right">{formatCompactCurrency(lot?.costBasis ?? 0)}</td>
                    <td className="px-6 py-4 text-right font-bold">{formatCompactCurrency(lotValue ?? 0)}</td>
                    <td className={`px-6 py-4 text-right font-black ${getGainColorClass(lotGain)}`}>
                      {formatGainValue(lotGain)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tighter ${lot.holdingPeriod === 'long_term' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                        {lot.holdingPeriod.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        disabled={lotGain >= 0}
                        onClick={() => navigate('/harvesting')}
                        className={`text-[10px] font-bold px-3 py-1 rounded-lg transition-all ${
                          lotGain < 0 
                            ? 'bg-[#ef4444] text-white hover:bg-[#dc2626] cursor-pointer' 
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        Harvest
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Compliance & Warnings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="card-professional p-6 border-l-4 border-amber-500 bg-amber-500/5 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold">
            <ShieldAlert size={20} />
            Jurisdiction Rules (India)
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
             VDA (Virtual Digital Assets) losses cannot be set off against any other income or even against other VDA gains in India. 
             Losses can only be carried forward under specific conditions. Please consult a tax professional.
          </p>
        </div>

        <div className="card-professional p-6 border-l-4 border-[#6366f1] bg-[#6366f1]/5 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-[#6366f1] font-bold">
            <Activity size={20} />
            Simulation Notes
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            A 1% TDS (Tax Deducted at Source) is applicable on every sell/swap transaction. 
            Ensure your harvest calculation accounts for this recurring cost basis impact.
          </p>
        </div>
      </div>
    </div>
  );
}
