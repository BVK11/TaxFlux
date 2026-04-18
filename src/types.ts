export interface Asset {
  id: string;
  coin: string;
  coinName: string;
  logo: string;
  currentPrice: number;
}

export interface Lot {
  id: string;
  assetId: string;
  buyDate: string;
  quantity: number;
  costBasis: number;
  remainingQuantity: number;
  exchange: string;
  holdingPeriod: 'short_term' | 'long_term';
}

export interface Transaction {
  id: string;
  date: string;
  type: 'buy' | 'sell' | 'swap' | 'transfer' | 'reward';
  asset: string;
  amount: number;
  price: number;
  fee: number;
  total: number;
  exchange: string;
}

export interface Holding extends Asset {
  totalHolding: number;
  averageBuyPrice: number;
  unrealizedGainLoss: number;
  stcg: {
    balance: number;
    gain: number;
  };
  ltcg: {
    balance: number;
    gain: number;
  };
  lots: Lot[];
}

export interface CapitalGainsSummary {
  stcg: {
    profits: number;
    losses: number;
  };
  ltcg: {
    profits: number;
    losses: number;
  };
}

export interface TaxYearSummary {
  year: number;
  realizedGains: number;
  realizedLosses: number;
  harvestedLosses: number;
  estimatedTaxSaved: number;
  netGainLoss: number;
}

export interface HarvestAction {
  id: string;
  lotIds: string[];
  quantitySold: number;
  salePrice: number;
  timestamp: string;
  estimatedTaxImpact: number;
  status: 'pending' | 'completed';
}
