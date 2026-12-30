import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  showLabel = false,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`btn-secondary inline-flex items-center justify-center gap-2 rounded-full transition-colors cursor-pointer ${
        showLabel ? 'px-3.5 py-2 text-xs font-medium' : 'h-9 w-9 shrink-0'
      } ${className}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-pearl" aria-hidden="true" />
      )}
      {showLabel && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
    </button>
  );
};
