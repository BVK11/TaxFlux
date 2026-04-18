import React from 'react';
import { Search, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import HoldingsRow from './HoldingsRow';

export default function HoldingsTable({ 
  holdings, 
  selectedIds, 
  onToggle, 
  onToggleAll, 
  searchTerm, 
  onSearchChange,
  sortConfig,
  onSortRequest,
  isExpanded,
  onExpand,
  totalHoldingsCount
}) {
  const isAllSelected = holdings.length > 0 && holdings.every(h => selectedIds.includes(`${h.coin}-${h.coinName}`));
  const hasMore = !isExpanded && totalHoldingsCount > holdings.length && !searchTerm;

  const SortHeader = ({ label, sortKey, align = "left" }) => {
    const isActive = sortConfig.key === sortKey;
    const Icon = !isActive ? ArrowUpDown : sortConfig.direction === 'asc' ? ArrowUp : ArrowDown;
    
    return (
      <button 
        onClick={() => onSortRequest(sortKey)}
        className={`flex items-center gap-1 hover:text-[#6366f1] transition-colors cursor-pointer w-full ${align === 'right' ? 'justify-end' : 'justify-start'}`}
      >
        <span>{label}</span>
        <Icon size={12} className={isActive ? 'text-[#6366f1]' : 'text-slate-400'} />
      </button>
    );
  };

  return (
    <div className="w-full card-professional overflow-hidden flex flex-col mb-12">
      <div className="p-4 border-b border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">Holdings Breakdown</h3>
        
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)] group-focus-within:text-[#6366f1] transition-colors" />
          <input 
            type="text"
            placeholder="Search asset or symbol..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 pr-4 py-2 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-lg text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-[#6366f1]/20 focus:border-[#6366f1] text-[var(--text-primary)] transition-all"
          />
        </div>
      </div>

      <div className="w-full overflow-x-auto scrollbar-custom">
        <div className="min-w-[1000px]">
          <div className="bg-[var(--table-header)] grid grid-cols-[40px_1.2fr_0.8fr_0.8fr_0.8fr_1fr_1fr_1fr] px-4 py-3 text-[11px] font-bold text-[var(--text-secondary)] uppercase border-b border-[var(--border-color)] sticky top-0 z-10 items-center transition-colors">
            <div className="flex justify-center">
              <input 
                type="checkbox" 
                checked={isAllSelected}
                onChange={onToggleAll}
                className="w-4 h-4 rounded border-2 border-slate-300 dark:border-slate-600 cursor-pointer accent-[#6366f1]"
              />
            </div>
            <div>
              <SortHeader label="Asset" sortKey="name" />
            </div>
            <div>
              <SortHeader label="Holdings" sortKey="holdings" />
            </div>
            <div className="text-right">
              <SortHeader label="Avg Price" sortKey="avgPrice" align="right" />
            </div>
            <div className="text-right">
              <SortHeader label="Current" sortKey="currentPrice" align="right" />
            </div>
            <div className="text-right">
              <SortHeader label="ST Gain" sortKey="stGain" align="right" />
            </div>
            <div className="text-right">
              <SortHeader label="LT Gain" sortKey="ltGain" align="right" />
            </div>
            <div className="text-right">Amount to Sell</div>
          </div>
          
          <div className="divide-y divide-[var(--border-color)]">
            {holdings.length > 0 ? (
              holdings.map((asset) => {
                const compositeId = `${asset.coin}-${asset.coinName}`;
                return (
                  <HoldingsRow 
                    key={compositeId} 
                    asset={asset}
                    isSelected={selectedIds.includes(compositeId)}
                    onToggle={onToggle}
                  />
                );
              })
            ) : (
              <div className="p-12 text-center text-[var(--text-secondary)] font-medium bg-[var(--bg-card)]">
                No assets found matching "{searchTerm}"
              </div>
            )}
          </div>
        </div>
      </div>
      
      {hasMore && (
        <div className="p-3 bg-slate-50/50 dark:bg-slate-800/20 border-t border-[var(--border-color)] flex justify-end transition-colors">
          <button 
            onClick={onExpand}
            className="text-[#6366f1] font-semibold text-xs hover:underline cursor-pointer uppercase tracking-wide"
          >
            View all assets ({totalHoldingsCount})
          </button>
        </div>
      )}
    </div>
  );
}
