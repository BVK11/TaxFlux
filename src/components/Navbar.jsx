import { NavLink } from "react-router-dom";
import { Menu, Sun, Moon, Plus } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className="w-full h-16 bg-[var(--bg-card)] border-b border-[var(--border-color)] flex items-center justify-between px-8 sticky top-0 z-50 shadow-sm transition-colors duration-200">
      <div className="flex items-center gap-2">
        <NavLink to="/" className="text-xl font-extrabold text-[#6366f1] tracking-tighter flex items-center gap-2">
          TAXFLUX
        </NavLink>
      </div>

      <div className="hidden md:flex items-center h-full gap-2 text-sm font-medium text-[var(--text-secondary)]">
        {[
          { name: 'Overview', path: '/' },
          { name: 'Harvesting', path: '/harvesting' },
          { name: 'Holdings', path: '/holdings' },
          { name: 'Reports', path: '/reports' }
        ].map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `h-full flex items-center px-4 border-b-2 transition-all ${
                isActive 
                  ? 'border-[#6366f1] text-[#6366f1]' 
                  : 'border-transparent hover:text-[#6366f1]'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button 
          className="hidden lg:flex items-center gap-2 bg-[var(--bg-main)] text-[var(--text-primary)] border border-[var(--border-color)] px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-[var(--bg-card)] transition-all"
          onClick={() => alert("CSV Import Triggered")}
        >
          <Plus size={14} className="text-[#6366f1]" />
          Import
        </button>
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
          aria-label="Toggle theme"
        >
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 border border-[var(--border-color)]"></div>
        <div className="md:hidden">
          <Menu className="w-6 h-6 text-[var(--text-secondary)]" />
        </div>
      </div>
    </nav>
  );
}
