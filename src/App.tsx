import { Routes, Route, Navigate } from "react-router-dom";
import TaxLossHarvesting from './pages/TaxLossHarvesting';
import PortfolioOverview from './pages/PortfolioOverview';
import AssetDetail from './pages/AssetDetail';
import Reports from './pages/Reports';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';

function Placeholder({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] flex items-center justify-center pt-20">
      <div className="bg-[var(--bg-card)] p-12 rounded-2xl border border-[var(--border-color)] shadow-xl text-center">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">{title} Page</h2>
        <p className="text-[var(--text-secondary)]">This feature is currently under development.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<PortfolioOverview />} />
        <Route path="/harvesting" element={<TaxLossHarvesting />} />
        <Route path="/holdings" element={<Placeholder title="Holdings Page Coming Soon" />} />
        <Route path="/assets/:id" element={<AssetDetail />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ThemeProvider>
  );
}
