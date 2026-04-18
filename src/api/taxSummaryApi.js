export const getTaxYearSummary = async (year = 2024) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 600));
  return {
    year,
    realizedGains: 254000.0,
    realizedLosses: 105000.0,
    harvestedLosses: 45000.0,
    estimatedTaxSaved: 13500.0,
    netGainLoss: 104000.0
  };
};

export const getAuditLogs = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    {
      id: "log-1",
      action: "harvest_simulated",
      asset: "WETH",
      quantity: 0.5,
      estimatedSavings: 15636.0,
      timestamp: "2024-04-18T08:00:00Z"
    },
    {
      id: "log-2",
      action: "lot_imported",
      asset: "ETH",
      quantity: 10.0,
      exchange: "Coinbase",
      timestamp: "2024-04-10T12:30:00Z"
    }
  ];
};
