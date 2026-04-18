/**
 * Formats numbers into a compact Indian Rupee format (K, L, Cr)
 * @param {number} value 
 * @returns {string}
 */
export const formatCompactCurrency = (value) => {
  if (value === undefined || value === null || isNaN(value)) {
    return "₹0";
  }

  if (value >= 10000000)
    return `₹${(value / 10000000).toFixed(2)}Cr`;

  if (value >= 100000)
    return `₹${(value / 100000).toFixed(2)}L`;

  if (value >= 1000)
    return `₹${(value / 1000).toFixed(2)}K`;

  return `₹${Number(value).toLocaleString("en-IN")}`;
};
