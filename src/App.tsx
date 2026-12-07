import { useCallback, useMemo, useState } from 'react';
import { AppShell } from './components/shell';
import {
  CommandMenu,
  ToastViewport,
  type CommandItem,
  type ToastItem,
} from './components/ui';
import { SHOWCASE_ANCHORS } from './lib/constants';
import { getStoredTheme, setStoredTheme } from './lib/storage';
import type { ThemeMode } from './types';
import { ComponentShowcase } from './views/ComponentShowcase';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => getStoredTheme());
  const [commandOpen, setCommandOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      setStoredTheme(next);
      return next;
    });
  }, []);

  const pushToast = useCallback((toast: Omit<ToastItem, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const commandItems: CommandItem[] = useMemo(
    () => [
      ...SHOWCASE_ANCHORS.map((anchor) => ({
        id: anchor.id,
        group: 'Jump',
        label: anchor.label,
        onSelect: () => {
          const el = document.getElementById(anchor.id);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
      })),
      {
        id: 'toggle-theme',
        group: 'Theme',
        label:
          theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        onSelect: handleToggleTheme,
      },
    ],
    [handleToggleTheme, theme],
  );

  return (
    <>
      <AppShell
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenCommandMenu={() => setCommandOpen(true)}
      >
        <ComponentShowcase
          onToast={pushToast}
          onOpenCommandMenu={() => setCommandOpen(true)}
        />
      </AppShell>

      <CommandMenu
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        items={commandItems}
      />

      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default App;
