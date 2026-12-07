import { useEffect, useState, type ReactNode } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { IconButton } from './IconButton';

/* ── Card ─────────────────────────────────────────────────────────────────── */

export function Card({
  title,
  subtitle,
  action,
  footer,
  children,
  className = '',
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={[
        'rounded-xl border border-line bg-surface p-6 flex flex-col justify-between gap-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {title || subtitle || action ? (
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {title ? (
              <h3 className="font-display text-base font-semibold text-ink-strong truncate">
                {title}
              </h3>
            ) : null}
            {subtitle ? (
              <p className="mt-0.5 text-xs text-ink-subtle">{subtitle}</p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      ) : null}

      <div className="text-sm text-ink-secondary">{children}</div>

      {footer ? (
        <div className="pt-4 border-t border-line-subtle flex items-center justify-between gap-3">
          {footer}
        </div>
      ) : null}
    </section>
  );
}

/* ── Accordion ────────────────────────────────────────────────────────────── */

export interface AccordionItem {
  id: string;
  title: string;
  meta?: string;
  content: ReactNode;
}

export function Accordion({
  items,
  allowMultiple = false,
}: {
  items: AccordionItem[];
  allowMultiple?: boolean;
}) {
  const [openIds, setOpenIds] = useState<string[]>(
    items[0] ? [items[0].id] : [],
  );

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (exists) return prev.filter((item) => item !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className="rounded-xl border border-line bg-surface divide-y divide-line-subtle overflow-hidden">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-hover transition-colors cursor-pointer"
            >
              <div className="min-w-0 flex items-center gap-3">
                <span className="text-sm font-medium text-ink-strong truncate">
                  {item.title}
                </span>
                {item.meta ? (
                  <span className="font-mono text-2xs tabular-nums text-ink-faint shrink-0">
                    {item.meta}
                  </span>
                ) : null}
              </div>
              <ChevronDown
                size={15}
                strokeWidth={1.75}
                className={[
                  'text-ink-muted shrink-0 transition-transform duration-150',
                  isOpen ? 'rotate-180' : '',
                ].join(' ')}
              />
            </button>
            {isOpen ? (
              <div className="px-5 pb-4 pt-1 text-xs leading-relaxed text-ink-muted">
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/* ── Drawer / Sheet ───────────────────────────────────────────────────────── */

export type DrawerSide = 'right' | 'left' | 'bottom';

export function Drawer({
  open,
  onClose,
  side = 'right',
  title,
  subtitle,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  side?: DrawerSide;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const panelClasses =
    side === 'bottom'
      ? 'fixed inset-x-0 bottom-0 max-h-[80vh] rounded-t-xl border-t'
      : side === 'left'
        ? 'fixed inset-y-0 left-0 w-96 max-w-[90vw] border-r'
        : 'fixed inset-y-0 right-0 w-96 max-w-[90vw] border-l';

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-backdrop backdrop-blur-xs"
      />
      <aside
        className={[
          'z-10 bg-surface border-line flex flex-col',
          panelClasses,
        ].join(' ')}
      >
        <div className="px-6 py-4 border-b border-line flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="font-display text-base font-semibold text-ink-strong truncate">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-0.5 text-xs text-ink-subtle">{subtitle}</p>
            ) : null}
          </div>
          <IconButton
            variant="ghost"
            size="sm"
            label="Close drawer"
            onClick={onClose}
          >
            <X size={15} strokeWidth={1.75} />
          </IconButton>
        </div>

        <div className="flex-1 overflow-y-auto p-6 text-sm text-ink-secondary">
          {children}
        </div>

        {footer ? (
          <div className="px-6 py-4 border-t border-line flex items-center justify-end gap-2.5 shrink-0">
            {footer}
          </div>
        ) : null}
      </aside>
    </div>
  );
}

/* ── Divider & Grid ───────────────────────────────────────────────────────── */

export function Divider({ label }: { label?: string }) {
  if (!label) {
    return <hr className="border-0 border-t border-line-subtle my-2" />;
  }
  return (
    <div className="flex items-center gap-3 my-2">
      <span className="h-px flex-1 bg-line-subtle" />
      <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
        {label}
      </span>
      <span className="h-px flex-1 bg-line-subtle" />
    </div>
  );
}

export function Grid({
  cols = 3,
  children,
}: {
  cols?: 1 | 2 | 3 | 4;
  children: ReactNode;
}) {
  const colClass =
    cols === 1
      ? 'grid-cols-1'
      : cols === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : cols === 4
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return <div className={['grid gap-4', colClass].join(' ')}>{children}</div>;
}
