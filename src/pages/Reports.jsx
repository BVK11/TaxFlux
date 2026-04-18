import React, { useState, useEffect } from 'react';
import { getTaxYearSummary, getAuditLogs } from '../api/taxSummaryApi';
import { formatCompactCurrency } from '../utils/formatCurrency';
import { Download, Printer, ShieldCheck, History } from 'lucide-react';
import { motion } from 'motion/react';

export default function Reports() {
  const [summary, setSummary] = useState(null);
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [s, l] = await Promise.all([getTaxYearSummary(), getAuditLogs()]);
        setSummary(s);
        setLogs(l);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  if (isLoading) return <div className="p-8 text-center animate-pulse">Generating Reports...</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 flex flex-col gap-8 bg-[var(--bg-main)] min-h-screen text-[var(--text-primary)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Tax Reports & Documents</h1>
          <p className="text-[var(--text-secondary)]">FY {summary.year} - {summary.year + 1} Summary</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[var(--bg-main)] transition-all font-medium">
            <Printer size={18} /> Print
          </button>
          <button className="bg-[#6366f1] text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-[#4f46e5] transition-all shadow-lg font-bold">
            <Download size={18} /> Download All
          </button>
        </div>
      </div>

      {/* High Level Report Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card-professional p-6 flex flex-col gap-1 border-t-4 border-indigo-500">
           <span className="text-[10px] uppercase font-bold text-[var(--text-secondary)]">Realized Gains</span>
           <span className="text-xl font-black">{formatCompactCurrency(summary?.realizedGains ?? 0)}</span>
        </div>
        <div className="card-professional p-6 flex flex-col gap-1 border-t-4 border-amber-500">
           <span className="text-[10px] uppercase font-bold text-[var(--text-secondary)]">Realized Losses</span>
           <span className="text-xl font-black">{formatCompactCurrency(summary?.realizedLosses ?? 0)}</span>
        </div>
        <div className="card-professional p-6 flex flex-col gap-1 border-t-4 border-emerald-500">
           <span className="text-[10px] uppercase font-bold text-[var(--text-secondary)]">Harvested Losses</span>
           <span className="text-xl font-black">{formatCompactCurrency(summary?.harvestedLosses ?? 0)}</span>
        </div>
        <div className="card-professional p-6 flex flex-col gap-1 border-t-4 border-[#6366f1]">
           <span className="text-[10px] uppercase font-bold text-[var(--text-secondary)]">Tax Savings</span>
           <span className="text-xl font-black">{formatCompactCurrency(summary?.estimatedTaxSaved ?? 0)}</span>
        </div>
      </div>

      {/* Main Report Table */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2">
           <ShieldCheck size={20} className="text-emerald-500" />
           <h2 className="text-xl font-bold">Compliant Audit Trail</h2>
        </div>
        
        <div className="card-professional overflow-hidden">
           <table className="w-full text-sm text-left">
             <thead className="bg-[var(--table-header)] text-[var(--text-secondary)] text-[10px] uppercase font-bold">
               <tr>
                 <th className="px-6 py-4">Action</th>
                 <th className="px-6 py-4">Target Asset</th>
                 <th className="px-6 py-4">Amount</th>
                 <th className="px-6 py-4">Estimated Impact</th>
                 <th className="px-6 py-4">Timestamp</th>
                 <th className="px-6 py-4 text-center">Status</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-[var(--border-color)]">
               {logs.map(log => (
                 <tr key={log.id} className="hover:bg-[var(--row-hover)] transition-all">
                   <td className="px-6 py-4 font-bold flex items-center gap-2 text-xs uppercase tracking-tight">
                     <History size={14} className="text-indigo-400" />
                     {log.action.replace('_', ' ')}
                   </td>
                   <td className="px-6 py-4 font-medium">{log.asset}</td>
                   <td className="px-6 py-4 text-[var(--text-secondary)]">{log.quantity.toLocaleString()} {log.asset}</td>
                   <td className="px-6 py-4 font-black">{log.estimatedSavings ? formatCompactCurrency(log?.estimatedSavings ?? 0) : '-'}</td>
                   <td className="px-6 py-4 text-[var(--text-secondary)] text-xs">{new Date(log.timestamp).toLocaleString()}</td>
                   <td className="px-6 py-4 text-center">
                      <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest">Recorded</span>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>
      </div>

      {/* Report CTA */}
      <div className="flex flex-col md:flex-row gap-6 mb-12">
        <div className="flex-1 card-professional p-8 bg-indigo-500/5 flex flex-col gap-4">
           <h4 className="font-black text-[#6366f1]">Download Portfolio Sanity Check</h4>
           <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
             A detailed reconciliation report of your transfers and cost basis across all connected wallets to ensure no duplicate entries are present.
           </p>
           <button className="text-xs font-bold text-[#6366f1] underline hover:no-underline w-fit">Download PDF</button>
        </div>
        <div className="flex-1 card-professional p-8 bg-emerald-500/5 flex flex-col gap-4">
           <h4 className="font-black text-emerald-600">Harvest Ledger FY {summary.year}</h4>
           <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
             A comprehensive log of all simulated and executed harvests for audit purposes. Includes historical prices and proceeds.
           </p>
           <button className="text-xs font-bold text-emerald-600 underline hover:no-underline w-fit">Download CSV</button>
        </div>
      </div>
    </div>
  );
}
