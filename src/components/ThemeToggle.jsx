import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/useTheme';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`group relative inline-flex h-11 w-11 md:h-9 md:w-9 items-center justify-center rounded-full text-text-primary transition-colors duration-200 hover:bg-bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold ${className}`}
    >
      <span className="transition-transform duration-300 ease-out group-hover:rotate-180">
        {isDark ? (
          <Sun className="h-4.5 w-4.5 text-accent-gold" aria-hidden="true" />
        ) : (
          <Moon className="h-4.5 w-4.5 text-text-primary" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
