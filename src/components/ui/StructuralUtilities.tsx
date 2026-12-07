import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

/* ── ScrollArea ───────────────────────────────────────────────────────────── */

export function ScrollArea({
  children,
  maxHeight = '14rem',
  className = '',
}: {
  children: ReactNode;
  maxHeight?: string;
  className?: string;
}) {
  return (
    <div
      style={{ maxHeight }}
      className={[
        'overflow-auto custom-scrollbar rounded-xl border border-line bg-surface',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}

/* ── AspectRatio ──────────────────────────────────────────────────────────── */

export function AspectRatio({
  ratio = 16 / 9,
  children,
  className = '',
}: {
  ratio?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{ aspectRatio: String(ratio) }}
      className={[
        'relative w-full overflow-hidden rounded-xl border border-line bg-subtle-soft',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}

/* ── Collapsible (Single-Item Disclosure) ─────────────────────────────────── */

export function Collapsible({
  title,
  subtitle,
  defaultOpen = false,
  children,
}: {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-hover transition-colors cursor-pointer"
      >
        <div className="min-w-0">
          <span className="block text-sm font-medium text-ink-strong">
            {title}
          </span>
          {subtitle ? (
            <span className="block text-xs text-ink-subtle mt-0.5">
              {subtitle}
            </span>
          ) : null}
        </div>
        <ChevronDown
          size={16}
          strokeWidth={1.75}
          className={[
            'text-ink-muted shrink-0 transition-transform duration-150',
            open ? 'rotate-180' : '',
          ].join(' ')}
        />
      </button>

      {open ? (
        <div className="px-5 pb-5 pt-3 border-t border-line-subtle text-xs leading-6 text-ink-muted">
          {children}
        </div>
      ) : null}
    </div>
  );
}

/* ── MasonryGrid ──────────────────────────────────────────────────────────── */

export function MasonryGrid({ children }: { children: ReactNode }) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      {children}
    </div>
  );
}

export function MasonryItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        'break-inside-avoid rounded-xl border border-line bg-surface p-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}

/* ── StickyHeaderFrame (AppShell / StickyHeader Pattern Specimen) ─────────── */

export function StickyHeaderFrame() {
  return (
    <div className="h-64 rounded-xl border border-line bg-canvas overflow-hidden flex flex-col">
      <div className="h-11 px-4 border-b border-line bg-sidebar flex items-center justify-between shrink-0">
        <span className="font-display text-xs font-semibold text-ink-strong">
          StickyHeader
        </span>
        <span className="font-mono text-2xs text-ink-faint">
          Locked Outer Frame
        </span>
      </div>

      <div className="flex-1 min-h-0 flex">
        <div className="w-36 border-r border-line bg-sidebar p-3 space-y-1.5 shrink-0 hidden sm:block">
          <div className="h-6 rounded-sm bg-hover-strong px-2 flex items-center text-2xs font-medium text-ink-strong">
            Overview
          </div>
          <div className="h-6 rounded-sm px-2 flex items-center text-2xs text-ink-muted">
            Routes
          </div>
          <div className="h-6 rounded-sm px-2 flex items-center text-2xs text-ink-muted">
            Tokens
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
          <div className="sticky top-0 py-1.5 px-3 rounded-md bg-surface-glass backdrop-blur-xs border border-line text-2xs font-mono text-ink-strong">
            Sticky Subheader inside Scrollable Main
          </div>
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className="p-3 rounded-lg border border-line-subtle bg-faint text-xs text-ink-subtle"
            >
              Scrollable viewport block #{n}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
