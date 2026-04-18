import { formatCompactCurrency } from './formatCurrency';

/**
 * Formats gains and losses with + and − signs
 * @param {number} value 
 * @returns {string}
 */
export const formatGainValue = (value) => {
  const formatted = formatCompactCurrency(Math.abs(value ?? 0));
  if (value > 0) return `+${formatted}`;
  if (value < 0) return `−${formatted}`;
  return formatted;
};

/**
 * Returns the color class for gain/loss
 * @param {number} value 
 * @returns {string}
 */
export const getGainColorClass = (value) => {
  if (value > 0) return 'text-[#10b981]';
  if (value < 0) return 'text-[#ef4444]';
  return 'text-[var(--text-secondary)]';
};
