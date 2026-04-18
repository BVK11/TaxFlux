import React from 'react';
import { Info } from 'lucide-react';

export default function ImportantNotes() {
  return (
    <div className="w-full bg-[var(--bg-card)] border-l-4 border-[#6366f1] rounded-r-xl shadow-sm p-4 flex gap-4 transition-all duration-200">
      <div className="w-8 h-8 rounded-full bg-[#6366f1]/10 flex items-center justify-center flex-shrink-0 transition-colors">
        <Info className="w-4 h-4 text-[#6366f1]" />
      </div>
      
      <div className="flex flex-col gap-1">
        <h4 className="text-sm font-bold text-[var(--text-primary)]">Important Note:</h4>
        <div className="text-xs leading-relaxed text-[var(--text-secondary)] flex flex-col gap-1">
          <p>• Short-term losses can be set off against both ST and LT gains. Long-term losses can only be set off against LT gains.</p>
          <p>• Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.</p>
        </div>
      </div>
    </div>
  );
}
