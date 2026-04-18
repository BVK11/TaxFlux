import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TrendingUp, TrendingDown, ArrowUpRight, Plus, ExternalLink, Download } from 'lucide-react';
import { getHoldings } from '../api/holdingsApi';
import { getTaxYearSummary } from '../api/taxSummaryApi';
import { formatCompactCurrency } from '../utils/formatCurrency';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function PortfolioOverview() {
  const [holdings, setHoldings] = useState([]);
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const [h, s] = await Promise.all([getHoldings(), getTaxYearSummary()]);
        setHoldings(h);
        setSummary(s);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const totalValue = holdings.reduce((acc, curr) => acc + (curr.totalHolding * curr.currentPrice), 0);
  const totalUnrealized = holdings.reduce((acc, curr) => acc + (curr.unrealizedGainLoss || 0), 0);

  const chartData = holdings.map(h => ({
    name: h.coin,
    value: h.totalHolding * h.currentPrice
  })).sort((a, b) => b.value - a.value);

  const performanceData = [
    { name: 'Jan', value: 4000000 },
    { name: 'Feb', value: 4200000 },
    { name: 'Mar', value: 3800000 },
    { name: 'Apr', value: totalValue },
  ];

  if (isLoading || !holdings || holdings.length === 0) return <div className="p-8 text-center animate-pulse">Loading Portfolio...</div>;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col gap-8 bg-[var(--bg-main)] min-h-screen text-[var(--text-primary)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Portfolio Overview</h1>
          <p className="text-[var(--text-secondary)]">Manage your crypto assets and tax performance</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[var(--bg-main)] transition-all font-medium">
            <Download size={18} />
            Export Report
          </button>
          <button className="bg-[#6366f1] text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[#4f46e5] transition-all shadow-lg shadow-indigo-500/20 font-bold">
            <Plus size={18} />
            Import CSV
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div whileHover={{ y: -4 }} className="card-professional p-6 flex flex-col gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Total Value</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black">{formatCompactCurrency(totalValue ?? 0)}</span>
            <span className="text-[#10b981] text-xs font-bold flex items-center gap-0.5">
              <TrendingUp size={12} /> +4.2%
            </span>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="card-professional p-6 flex flex-col gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Unrealized P&L</span>
          <div className="flex items-baseline gap-2">
            <span className={`text-2xl font-black ${totalUnrealized >= 0 ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
              {totalUnrealized >= 0 ? '+' : ''}{formatCompactCurrency(totalUnrealized ?? 0)}
            </span>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="card-professional p-6 flex flex-col gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Tax Savings (YTD)</span>
          <div className="flex items-baseline gap-2 text-[#6366f1]">
            <span className="text-2xl font-black">{formatCompactCurrency(summary?.harvestedLosses ?? 0)}</span>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="card-professional p-6 flex flex-col gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Harvest Opportunities</span>
          <button 
            onClick={() => navigate('/harvesting')}
            className="flex items-center gap-2 text-sm font-bold text-[#6366f1] hover:underline"
          >
            {holdings.filter(h => h.unrealizedGainLoss < 0).length} Available
            <ArrowUpRight size={14} />
          </button>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-professional p-6 flex flex-col gap-6">
          <h3 className="font-bold text-[var(--text-primary)]">Performance History</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '12px' }}
                  itemStyle={{ color: '#6366f1' }}
                />
                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-professional p-6 flex flex-col gap-6">
          <h3 className="font-bold text-[var(--text-primary)]">Allocation</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-2">
            {chartData.slice(0, 3).map((h, i) => (
              <div key={h.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="font-medium text-[var(--text-secondary)]">{h.name}</span>
                </div>
                <span className="font-bold">{((h.value / totalValue) * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Assets Table Summary */}
      <div className="card-professional overflow-hidden">
        <div className="p-4 border-b border-[var(--border-color)] flex items-center justify-between">
          <h3 className="font-bold text-[var(--text-primary)] text-sm uppercase tracking-wide">Top Positions</h3>
          <button 
            onClick={() => navigate('/holdings')}
            className="text-xs font-bold text-[#6366f1] hover:underline flex items-center gap-1"
          >
            View Full Portfolio <ExternalLink size={12} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[var(--table-header)] text-[var(--text-secondary)] text-[11px] uppercase font-bold sticky top-0">
              <tr>
                <th className="px-6 py-3">Asset</th>
                <th className="px-6 py-3">Price</th>
                <th className="px-6 py-3">Balance</th>
                <th className="px-6 py-3">Value</th>
                <th className="px-6 py-3 text-right">24h Gain/Loss</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {holdings.slice(0, 5).map((asset) => (
                <tr key={asset.id} className="hover:bg-[var(--row-hover)] transition-colors cursor-pointer" onClick={() => navigate(`/assets/${asset.id}`)}>
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img src={asset.logo} className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold">{asset.coinName}</p>
                      <p className="text-[10px] text-[var(--text-secondary)]">{asset.coin}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium">{formatCompactCurrency(asset?.currentPrice ?? 0)}</td>
                  <td className="px-6 py-4 text-[var(--text-secondary)] font-medium">
                    {asset.totalHolding.toLocaleString()} {asset.coin}
                  </td>
                  <td className="px-6 py-4 font-black">{formatCompactCurrency((asset?.totalHolding ?? 0) * (asset?.currentPrice ?? 0))}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-bold ${asset.unrealizedGainLoss >= 0 ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
                      {asset?.unrealizedGainLoss >= 0 ? '+' : ''}{formatCompactCurrency(asset?.unrealizedGainLoss ?? 0)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
