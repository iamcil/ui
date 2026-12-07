import { useEffect, type ReactNode } from 'react';
import type { ThemeMode } from '../../types';
import { TopBar } from './TopBar';

export interface AppShellProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandMenu: () => void;
  children: ReactNode;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return (
    tag === 'input' ||
    tag === 'textarea' ||
    tag === 'select' ||
    target.isContentEditable
  );
}

export function AppShell({
  theme,
  onToggleTheme,
  onOpenCommandMenu,
  children,
}: AppShellProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenCommandMenu();
        return;
      }

      if (
        event.key === '/' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditableTarget(event.target)
      ) {
        const searchInput = document.querySelector<HTMLInputElement>(
          '[data-search-input="true"]',
        );
        if (searchInput) {
          event.preventDefault();
          searchInput.focus();
          searchInput.select();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenCommandMenu]);

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-canvas">
      <TopBar
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenCommandMenu={onOpenCommandMenu}
      />

      <main className="relative flex-1 min-h-0 overflow-y-auto bg-canvas">
        {children}
      </main>
    </div>
  );
}
