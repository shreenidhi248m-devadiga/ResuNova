import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle({ className = '', showLabel = false }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/80 dark:bg-white/8 text-[#060B28] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/14 hover:border-[#268BFF]/45 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF] ${
        showLabel ? 'px-3.5 py-2 text-sm font-semibold' : 'p-2.5'
      } ${className}`}
    >
      {isDark ? (
        <Sun className="w-4.5 h-4.5 text-[#38D0FF]" />
      ) : (
        <Moon className="w-4.5 h-4.5 text-[#7C3BFF]" />
      )}
      {showLabel && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
    </button>
  );
}
