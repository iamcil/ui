import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CornerDownLeft,
  Search,
} from 'lucide-react';

/* ── TopNavbar ────────────────────────────────────────────────────────────── */

export interface NavbarItem {
  id: string;
  label: string;
}

export interface TopNavbarProps {
  brand: string;
  items: NavbarItem[];
  activeId: string;
  onSelect: (id: string) => void;
  rightSlot?: ReactNode;
}

export function TopNavbar({
  brand,
  items,
  activeId,
  onSelect,
  rightSlot,
}: TopNavbarProps) {
  return (
    <nav
      aria-label="Horizontal navigation"
      className="h-14 px-4 rounded-xl border border-line bg-surface flex items-center justify-between gap-4"
    >
      <div className="flex items-center gap-6 min-w-0">
        <span className="font-display text-sm font-semibold tracking-tight text-ink-strong shrink-0">
          {brand}
        </span>
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={[
                  'h-8 px-3 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer',
                  active
                    ? 'bg-hover-strong text-ink-strong'
                    : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
                ].join(' ')}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </nav>
  );
}

/* ── Tabs ─────────────────────────────────────────────────────────────────── */

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
  count?: number;
}

export interface TabsProps<T extends string = string> {
  items: TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
}

export function Tabs<T extends string = string>({
  items,
  value,
  onChange,
}: TabsProps<T>) {
  return (
    <div
      role="tablist"
      className="border-b border-line flex items-center gap-5 overflow-x-auto no-scrollbar"
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={[
              'relative py-2.5 text-sm font-medium whitespace-nowrap inline-flex items-center gap-2 transition-colors cursor-pointer',
              active
                ? 'text-ink-strong'
                : 'text-ink-subtle hover:text-ink-strong',
            ].join(' ')}
          >
            <span>{item.label}</span>
            {typeof item.count === 'number' ? (
              <span className="font-mono text-2xs tabular-nums text-ink-faint">
                {item.count}
              </span>
            ) : null}
            {active ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-accent"
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/* ── Breadcrumbs ──────────────────────────────────────────────────────────── */

export interface BreadcrumbItem {
  id: string;
  label: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate?: (id: string) => void;
}

export function Breadcrumbs({ items, onNavigate }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.id} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <ChevronRight
                  size={13}
                  strokeWidth={1.75}
                  className="text-ink-faint"
                  aria-hidden="true"
                />
              ) : null}
              {isLast ? (
                <span
                  aria-current="page"
                  className="font-medium text-ink-strong"
                >
                  {item.label}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate?.(item.id)}
                  className="text-ink-subtle hover:text-ink-strong transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ── Pagination ───────────────────────────────────────────────────────────── */

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-4"
    >
      <span className="font-mono text-xs tabular-nums text-ink-subtle">
        Page {page} of {totalPages}
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          aria-label="Previous page"
          className="h-8 w-8 rounded-md border border-line bg-surface inline-flex items-center justify-center text-ink-secondary hover:bg-hover disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronLeft size={14} strokeWidth={1.75} />
        </button>

        {pages.map((p) => {
          const active = p === page;
          return (
            <button
              key={p}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onChange(p)}
              className={[
                'h-8 min-w-8 px-2 rounded-md border font-mono text-xs tabular-nums transition-colors cursor-pointer',
                active
                  ? 'bg-accent text-accent-fg border-transparent font-medium'
                  : 'bg-surface text-ink-secondary border-line hover:bg-hover hover:text-ink-strong',
              ].join(' ')}
            >
              {p}
            </button>
          );
        })}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          aria-label="Next page"
          className="h-8 w-8 rounded-md border border-line bg-surface inline-flex items-center justify-center text-ink-secondary hover:bg-hover disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronRight size={14} strokeWidth={1.75} />
        </button>
      </div>
    </nav>
  );
}

/* ── Stepper ──────────────────────────────────────────────────────────────── */

export interface StepperStep {
  id: string;
  title: string;
  subtitle?: string;
}

export interface StepperProps {
  steps: StepperStep[];
  currentStep: number; // 0-indexed
  onStepClick?: (index: number) => void;
}

export function Stepper({ steps, currentStep, onStepClick }: StepperProps) {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {steps.map((step, idx) => {
        const completed = idx < currentStep;
        const active = idx === currentStep;
        return (
          <li key={step.id}>
            <button
              type="button"
              onClick={() => onStepClick?.(idx)}
              className={[
                'w-full p-3.5 rounded-lg border text-left flex items-start gap-3 transition-colors cursor-pointer',
                active
                  ? 'border-line-focus bg-surface'
                  : 'border-line bg-faint hover:bg-hover',
              ].join(' ')}
            >
              <span
                className={[
                  'h-6 w-6 rounded-sm font-mono text-2xs tabular-nums inline-flex items-center justify-center shrink-0',
                  completed
                    ? 'bg-accent text-accent-fg'
                    : active
                      ? 'border border-line-focus text-ink-strong font-semibold'
                      : 'border border-line text-ink-subtle',
                ].join(' ')}
              >
                {completed ? <Check size={12} strokeWidth={2.25} /> : idx + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium text-ink-strong truncate">
                  {step.title}
                </span>
                {step.subtitle ? (
                  <span className="block text-2xs text-ink-subtle truncate mt-0.5">
                    {step.subtitle}
                  </span>
                ) : null}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/* ── CommandMenu (Cmd+K / Ctrl+K) ─────────────────────────────────────────── */

export interface CommandItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  items: CommandItem[];
}

export function CommandMenu({ open, onClose, items }: CommandMenuProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length,
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose, filtered, activeIndex]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-backdrop backdrop-blur-xs"
      />
      <div className="relative z-10 w-full max-w-lg rounded-xl border border-line bg-surface overflow-hidden">
        <div className="h-12 px-4 border-b border-line flex items-center gap-3">
          <Search
            size={16}
            strokeWidth={1.75}
            className="text-ink-faint shrink-0"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or jump to category..."
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
          />
          <kbd className="px-1.5 py-0.5 rounded-sm border border-line-strong bg-subtle font-mono text-2xs text-ink-faint">
            Esc
          </kbd>
        </div>

        <ul className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-xs text-ink-subtle">
              No commands match &ldquo;{query}&rdquo;
            </li>
          ) : (
            filtered.map((item, idx) => {
              const highlighted = idx === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      item.onSelect();
                      onClose();
                    }}
                    className={[
                      'w-full px-3 py-2.5 rounded-md flex items-center justify-between gap-3 text-left transition-colors cursor-pointer',
                      highlighted
                        ? 'bg-hover-strong text-ink-strong'
                        : 'text-ink-muted hover:bg-hover',
                    ].join(' ')}
                  >
                    <span className="min-w-0 flex items-center gap-2.5">
                      <span className="font-mono text-2xs text-ink-faint shrink-0">
                        {item.group}
                      </span>
                      <span className="text-sm font-medium truncate">
                        {item.label}
                      </span>
                    </span>
                    <span className="flex items-center gap-2 shrink-0">
                      {item.shortcut ? (
                        <kbd className="px-1.5 py-0.5 rounded-sm border border-line bg-subtle font-mono text-2xs text-ink-subtle">
                          {item.shortcut}
                        </kbd>
                      ) : null}
                      {highlighted ? (
                        <CornerDownLeft
                          size={13}
                          strokeWidth={1.75}
                          className="text-ink-subtle"
                        />
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
