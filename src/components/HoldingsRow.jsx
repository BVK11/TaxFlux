import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { formatCompactCurrency } from '../utils/formatCurrency';
import { formatGainValue, getGainColorClass } from '../utils/formatGain';

export default function HoldingsRow({ asset, isSelected, onToggle }) {
  const navigate = useNavigate();
  const compositeId = `${asset.coin}-${asset.coinName}`;
  
  const formatSmallNumber = (num) => {
    if (num === 0) return "0.00";
    if (num < 0.0001) return num.toExponential(4);
    return num.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  return (
    <motion.div 
      initial={false}
      whileHover={{ backgroundColor: 'var(--row-hover)' }}
      animate={{ 
        backgroundColor: isSelected ? 'var(--row-selected)' : 'transparent',
      }}
      className={`grid grid-cols-[40px_1.2fr_0.8fr_0.8fr_0.8fr_1fr_1fr_1fr] px-4 py-3 items-center text-[13px] border-b border-[var(--border-color)] transition-colors cursor-pointer`}
      onClick={() => onToggle(compositeId)}
    >
      <div className="flex justify-center" onClick={(e) => e.stopPropagation()}>
        <input 
          type="checkbox" 
          checked={isSelected}
          onChange={() => onToggle(compositeId)}
          className="w-4 h-4 rounded border-2 border-slate-300 dark:border-slate-600 cursor-pointer accent-[#6366f1]"
        />
      </div>
      
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-[10px] overflow-hidden flex-shrink-0 transition-colors">
          <img src={asset.logo} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="font-semibold text-[var(--text-primary)] leading-none truncate">{asset.coinName}</span>
          <span className="text-[10px] text-[var(--text-secondary)] uppercase font-medium">{asset.coin}</span>
        </div>
      </div>

      <div className="text-[var(--text-secondary)] font-medium whitespace-nowrap">
        {formatSmallNumber(asset.totalHolding)} {asset.coin}
      </div>

      <div className="text-right text-[var(--text-secondary)] whitespace-nowrap">
        {formatCompactCurrency(asset?.averageBuyPrice ?? 0)}
      </div>
      <div className="text-right text-[var(--text-secondary)] whitespace-nowrap">
        {formatCompactCurrency(asset?.currentPrice ?? 0)}
      </div>

      <div className="text-right flex flex-col items-end">
        <span className={`font-medium ${getGainColorClass(asset.stcg.gain)}`}>
          {formatGainValue(asset.stcg.gain)}
        </span>
        <span className="text-[10px] text-[var(--text-secondary)]">{formatSmallNumber(asset.stcg.balance)} {asset.coin}</span>
      </div>

      <div className="text-right flex flex-col items-end">
        <span className={`font-medium ${getGainColorClass(asset.ltcg.gain)}`}>
          {formatGainValue(asset.ltcg.gain)}
        </span>
        <span className="text-[10px] text-[var(--text-secondary)]">{formatSmallNumber(asset.ltcg.balance)} {asset.coin}</span>
      </div>

      <div className="text-right flex items-center justify-end gap-3 pr-2">
        <div className="font-bold text-[var(--text-primary)] whitespace-nowrap overflow-hidden">
          <motion.span
            key={isSelected ? 'selected' : 'not'}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {isSelected ? `${formatSmallNumber(asset.totalHolding)} ${asset.coin}` : '0.00'}
          </motion.span>
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); navigate(`/assets/${asset.id || compositeId}`); }}
          className="bg-indigo-50 dark:bg-indigo-900/30 text-[#6366f1] p-1.5 rounded-lg hover:bg-[#6366f1] hover:text-white transition-all flex-shrink-0"
          title="See Lot Details"
        >
          <ExternalLink size={14} />
        </button>
      </div>
    </motion.div>
  );
}
