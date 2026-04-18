import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

const formatFullCurrency = (num) => {
  return '₹' + num.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
};

export default function SavingsBanner({ savings }) {
  if (savings <= 0) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="w-full bg-[#10b981] text-white py-4 px-6 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/20 font-bold text-base md:text-lg border border-emerald-400/20"
      >
        <span role="img" aria-label="party" className="text-xl">🎉</span>
        <span>You are going to save {formatFullCurrency(savings)} in taxes this year by harvesting losses.</span>
      </motion.div>
    </AnimatePresence>
  );
}
