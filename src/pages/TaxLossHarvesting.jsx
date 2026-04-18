import React, { useState, useEffect, useMemo } from 'react';
import ImportantNotes from '../components/ImportantNotes';
import PreHarvestingCard from '../components/PreHarvestingCard';
import AfterHarvestingCard from '../components/AfterHarvestingCard';
import SavingsBanner from '../components/SavingsBanner';
import HoldingsTable from '../components/HoldingsTable';
import { getCapitalGains } from '../api/capitalGainsApi';
import { getHoldings } from '../api/holdingsApi';

export default function TaxLossHarvesting() {
  const [preHarvestData, setPreHarvestData] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: 'value', direction: 'desc' });
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [gainsRes, holdingsRes] = await Promise.all([
          getCapitalGains(),
          getHoldings()
        ]);
        setPreHarvestData(gainsRes.capitalGains);
        setHoldings(holdingsRes);
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleToggle = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const filteredAndSortedHoldings = useMemo(() => {
    let result = holdings.filter(h => 
      h.coin.toLowerCase().includes(searchTerm.toLowerCase()) || 
      h.coinName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortConfig.key) {
      result.sort((a, b) => {
        let aVal, bVal;
        switch (sortConfig.key) {
          case 'name':
            aVal = a.coinName.toLowerCase();
            bVal = b.coinName.toLowerCase();
            break;
          case 'value':
            aVal = a.totalHolding * a.currentPrice;
            bVal = b.totalHolding * b.currentPrice;
            break;
          case 'holdings':
            aVal = a.totalHolding;
            bVal = b.totalHolding;
            break;
          case 'avgPrice':
            aVal = a.averageBuyPrice;
            bVal = b.averageBuyPrice;
            break;
          case 'currentPrice':
            aVal = a.currentPrice;
            bVal = b.currentPrice;
            break;
          case 'stGain':
            aVal = a.stcg.gain;
            bVal = b.stcg.gain;
            break;
          case 'ltGain':
            aVal = a.ltcg.gain;
            bVal = b.ltcg.gain;
            break;
          default:
            return 0;
        }

        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [holdings, searchTerm, sortConfig]);

  const visibleHoldings = useMemo(() => {
    if (isExpanded || searchTerm) return filteredAndSortedHoldings;
    return filteredAndSortedHoldings.slice(0, 5);
  }, [filteredAndSortedHoldings, isExpanded, searchTerm]);

  const handleToggleAll = () => {
    const visibleIds = filteredAndSortedHoldings.map(h => `${h.coin}-${h.coinName}`);
    const allVisibleSelected = visibleIds.every(id => selectedIds.includes(id));

    if (allVisibleSelected) {
      setSelectedIds(prev => prev.filter(id => !visibleIds.includes(id)));
    } else {
      setSelectedIds(prev => [...new Set([...prev, ...visibleIds])]);
    }
  };

  const requestSort = (key) => {
    let direction = 'desc';
    if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
  };

  const afterHarvestData = useMemo(() => {
    if (!preHarvestData) return null;

    // Start with pre-harvest values
    let results = JSON.parse(JSON.stringify(preHarvestData));

    // Apply selected assets impact
    holdings.forEach(asset => {
      const id = `${asset.coin}-${asset.coinName}`;
      if (selectedIds.includes(id)) {
        // Short term impact
        if (asset.stcg.gain > 0) {
          results.stcg.profits += asset.stcg.gain;
        } else {
          results.stcg.losses += Math.abs(asset.stcg.gain);
        }

        // Long term impact
        if (asset.ltcg.gain > 0) {
          results.ltcg.profits += asset.ltcg.gain;
        } else {
          results.ltcg.losses += Math.abs(asset.ltcg.gain);
        }
      }
    });

    return results;
  }, [preHarvestData, holdings, selectedIds]);

  const preHarvestRealisedGain = useMemo(() => {
    if (!preHarvestData) return 0;
    return (preHarvestData.stcg.profits - preHarvestData.stcg.losses) + 
           (preHarvestData.ltcg.profits - preHarvestData.ltcg.losses);
  }, [preHarvestData]);

  const postHarvestEffectiveGain = useMemo(() => {
    if (!afterHarvestData) return 0;
    return (afterHarvestData.stcg.profits - afterHarvestData.stcg.losses) + 
           (afterHarvestData.ltcg.profits - afterHarvestData.ltcg.losses);
  }, [afterHarvestData]);

  const savings = preHarvestRealisedGain - postHarvestEffectiveGain;

  if (isLoading) return (
    <div className="min-h-screen bg-[var(--bg-main)] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#6366f1] border-t-transparent rounded-full animate-spin"></div>
        <span className="text-[var(--text-secondary)] font-medium animate-pulse">Loading Tax Dashboard...</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-main)] font-sans text-[var(--text-primary)] transition-colors duration-200">
      <main className="max-w-6xl mx-auto py-8 px-8 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Harvesting Dashboard</h1>
        </div>

        <ImportantNotes />

        <SavingsBanner savings={savings > 0 ? savings : 0} />

        <div className="summary-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          <PreHarvestingCard data={preHarvestData} />
          <AfterHarvestingCard 
            data={afterHarvestData} 
          />
        </div>

        <HoldingsTable 
          holdings={visibleHoldings}
          totalHoldingsCount={filteredAndSortedHoldings.length}
          selectedIds={selectedIds}
          onToggle={handleToggle}
          onToggleAll={handleToggleAll}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          sortConfig={sortConfig}
          onSortRequest={requestSort}
          isExpanded={isExpanded}
          onExpand={() => setIsExpanded(true)}
        />
      </main>
    </div>
  );
}
