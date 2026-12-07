import { Command, Moon, Sun } from 'lucide-react';
import { APP_NAME } from '../../lib/constants';
import type { ThemeMode } from '../../types';
import { IconButton } from '../ui/IconButton';

export interface TopBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandMenu: () => void;
}

export function TopBar({
  theme,
  onToggleTheme,
  onOpenCommandMenu,
}: TopBarProps) {
  return (
    <header className="h-14 px-6 sm:px-8 bg-sidebar border-b border-line flex items-center justify-between gap-4 shrink-0 select-none">
      <span className="font-display text-base font-semibold tracking-tight text-ink-strong">
        {APP_NAME}
      </span>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenCommandMenu}
          className="h-8 px-3 rounded-md border border-line bg-surface text-xs text-ink-muted hover:bg-hover hover:text-ink-strong inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Command size={13} strokeWidth={1.75} />
          <span className="hidden sm:inline">Jump to component</span>
          <kbd className="font-mono text-2xs tabular-nums text-ink-faint">
            ⌘K
          </kbd>
        </button>

        <IconButton
          variant="outline"
          size="sm"
          label={
            theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
          }
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? (
            <Sun size={14} strokeWidth={1.75} />
          ) : (
            <Moon size={14} strokeWidth={1.75} />
          )}
        </IconButton>
      </div>
    </header>
  );
}
