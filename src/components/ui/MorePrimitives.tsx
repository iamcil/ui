import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  File,
  Folder,
  FolderOpen,
} from 'lucide-react';
import { IconButton } from './IconButton';

/* ── DropdownMenu ─────────────────────────────────────────────────────────── */

export interface DropdownMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  dividerBefore?: boolean;
  onSelect: () => void;
}

export function DropdownMenu({
  trigger,
  items,
  align = 'left',
}: {
  trigger: ReactNode;
  items: DropdownMenuItem[];
  align?: 'left' | 'right';
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerWrapRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTrigger = () => {
    const focusable = triggerWrapRef.current?.querySelector<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    focusable?.focus();
  };

  const getEnabledIndices = () =>
    items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx !== -1);

  const openMenu = (startFromEnd = false) => {
    setOpen(true);
    requestAnimationFrame(() => {
      const enabled = getEnabledIndices();
      if (enabled.length === 0) return;
      const target = startFromEnd ? enabled[enabled.length - 1] : enabled[0];
      itemRefs.current[target]?.focus();
    });
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
        focusTrigger();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  const handleMenuKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const enabled = getEnabledIndices();
    if (enabled.length === 0) return;

    const currentEl = document.activeElement;
    const currentIdx = itemRefs.current.findIndex((el) => el === currentEl);
    const pos = enabled.indexOf(currentIdx);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = enabled[(pos + 1) % enabled.length];
      itemRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev =
        pos <= 0 ? enabled[enabled.length - 1] : enabled[pos - 1];
      itemRefs.current[prev]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      itemRefs.current[enabled[0]]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      itemRefs.current[enabled[enabled.length - 1]]?.focus();
    }
  };

  return (
    <div ref={rootRef} className="relative inline-block">
      <div
        ref={triggerWrapRef}
        onClick={() => (open ? setOpen(false) : openMenu(false))}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            openMenu(false);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            openMenu(true);
          }
        }}
      >
        {trigger}
      </div>

      {open ? (
        <div
          role="menu"
          onKeyDown={handleMenuKeyDown}
          className={[
            'absolute top-full mt-1.5 z-40 min-w-52 p-1 rounded-lg border border-line bg-surface-glass backdrop-blur-md',
            align === 'right' ? 'right-0' : 'left-0',
          ].join(' ')}
        >
          {items.map((item, idx) => (
            <div key={item.id}>
              {item.dividerBefore ? (
                <div className="my-1 border-t border-line-subtle" />
              ) : null}
              <button
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect();
                  setOpen(false);
                  focusTrigger();
                }}
                className={[
                  'w-full px-2.5 py-2 rounded-md text-left text-xs flex items-center justify-between gap-4 transition-colors cursor-pointer',
                  'disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none',
                  item.danger
                    ? 'text-danger-muted hover:bg-danger-soft focus-visible:bg-danger-soft'
                    : 'text-ink-muted hover:bg-hover hover:text-ink-strong focus-visible:bg-hover focus-visible:text-ink-strong',
                ].join(' ')}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  {item.icon ? <span className="shrink-0">{item.icon}</span> : null}
                  <span className="truncate">{item.label}</span>
                </span>
                {item.shortcut ? (
                  <span className="font-mono text-2xs text-ink-faint shrink-0">
                    {item.shortcut}
                  </span>
                ) : null}
              </button>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/* ── Inline Calendar ──────────────────────────────────────────────────────── */

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function toIso(y: number, m: number, d: number): string {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function Calendar({
  value,
  onChange,
}: {
  value: string;
  onChange: (iso: string) => void;
}) {
  const parts = value.split('-').map(Number);
  const initialDate =
    parts.length === 3 && !parts.some(Number.isNaN)
      ? new Date(parts[0], parts[1] - 1, parts[2])
      : new Date();

  const [year, setYear] = useState(initialDate.getFullYear());
  const [month, setMonth] = useState(initialDate.getMonth());

  const offset = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: Array<number | null> = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];

  const shift = (delta: number) => {
    const next = new Date(year, month + delta, 1);
    setYear(next.getFullYear());
    setMonth(next.getMonth());
  };

  return (
    <div className="w-72 p-4 rounded-xl border border-line bg-surface space-y-3">
      <div className="flex items-center justify-between">
        <IconButton
          variant="ghost"
          size="sm"
          label="Previous month"
          onClick={() => shift(-1)}
        >
          <ChevronLeft size={14} strokeWidth={1.75} />
        </IconButton>
        <span className="font-display text-xs font-semibold text-ink-strong">
          {MONTHS[month]} {year}
        </span>
        <IconButton
          variant="ghost"
          size="sm"
          label="Next month"
          onClick={() => shift(1)}
        >
          <ChevronRight size={14} strokeWidth={1.75} />
        </IconButton>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((day) => (
          <span key={day} className="font-mono text-2xs text-ink-faint py-1">
            {day}
          </span>
        ))}
        {cells.map((day, idx) => {
          if (day === null) return <span key={`empty-${idx}`} />;
          const iso = toIso(year, month, day);
          const selected = iso === value;
          return (
            <button
              key={iso}
              type="button"
              onClick={() => onChange(iso)}
              className={[
                'h-8 rounded-md font-mono text-xs tabular-nums transition-colors cursor-pointer',
                selected
                  ? 'bg-accent text-accent-fg font-medium'
                  : 'text-ink-secondary hover:bg-hover hover:text-ink-strong',
              ].join(' ')}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── TreeView ─────────────────────────────────────────────────────────────── */

export interface TreeNode {
  id: string;
  label: string;
  meta?: string;
  children?: TreeNode[];
}

export function TreeView({
  nodes,
  selectedId,
  onSelect,
}: {
  nodes: TreeNode[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    src: true,
    ui: true,
  });

  const toggle = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const renderNodes = (list: TreeNode[], depth: number) =>
    list.map((node) => {
      const hasChildren = Boolean(node.children && node.children.length > 0);
      const isOpen = Boolean(expanded[node.id]);
      const isSelected = node.id === selectedId;

      return (
        <div key={node.id}>
          <button
            type="button"
            onClick={() => {
              if (hasChildren) toggle(node.id);
              onSelect(node.id);
            }}
            style={{ paddingLeft: `${depth * 16 + 10}px` }}
            className={[
              'w-full h-8 pr-3 rounded-md text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer',
              isSelected
                ? 'bg-hover-strong text-ink-strong font-medium'
                : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
            ].join(' ')}
          >
            <span className="flex items-center gap-2 min-w-0">
              {hasChildren ? (
                <>
                  <ChevronDown
                    size={13}
                    strokeWidth={1.75}
                    className={[
                      'text-ink-faint shrink-0 transition-transform',
                      isOpen ? '' : '-rotate-90',
                    ].join(' ')}
                  />
                  {isOpen ? (
                    <FolderOpen size={14} strokeWidth={1.75} className="shrink-0" />
                  ) : (
                    <Folder size={14} strokeWidth={1.75} className="shrink-0" />
                  )}
                </>
              ) : (
                <>
                  <span className="w-[13px] shrink-0" />
                  <File size={14} strokeWidth={1.75} className="shrink-0" />
                </>
              )}
              <span className="truncate font-mono">{node.label}</span>
            </span>

            {node.meta ? (
              <span className="font-mono text-2xs text-ink-faint shrink-0">
                {node.meta}
              </span>
            ) : null}
          </button>

          {hasChildren && isOpen ? (
            <div className="mt-0.5">{renderNodes(node.children!, depth + 1)}</div>
          ) : null}
        </div>
      );
    });

  return (
    <div
      role="tree"
      className="rounded-xl border border-line bg-surface p-2 space-y-0.5"
    >
      {renderNodes(nodes, 0)}
    </div>
  );
}

/* ── DescriptionList ──────────────────────────────────────────────────────── */

export function DescriptionList({
  items,
}: {
  items: Array<{ term: string; detail: string }>;
}) {
  return (
    <dl className="divide-y divide-line-subtle rounded-xl border border-line bg-surface">
      {items.map((item) => (
        <div
          key={item.term}
          className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4"
        >
          <dt className="font-mono text-xs text-ink-faint">{item.term}</dt>
          <dd className="sm:col-span-2 text-sm text-ink-strong font-mono tabular-nums">
            {item.detail}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ── CopyField ────────────────────────────────────────────────────────────── */

export function CopyField({
  label,
  value,
}: {
  label?: string;
  value: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-1.5">
      {label ? (
        <span className="block text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}
      <div className="flex items-center rounded-lg border border-line bg-subtle overflow-hidden">
        <input
          type="text"
          readOnly
          value={value}
          aria-label={label ?? 'Copyable value'}
          className="flex-1 h-10 px-3 bg-transparent font-mono text-xs tabular-nums text-ink-secondary focus:outline-none"
        />
        <button
          type="button"
          onClick={copy}
          className="h-10 px-3 border-l border-line bg-surface hover:bg-hover text-xs font-mono text-ink-strong inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check size={13} strokeWidth={1.75} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} strokeWidth={1.75} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

/* ── HoverCard ────────────────────────────────────────────────────────────── */

export function HoverCard({
  trigger,
  children,
}: {
  trigger: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {trigger}
      {open ? (
        <div className="absolute left-0 top-full mt-2 z-40 w-72 p-4 rounded-xl border border-line bg-surface-glass backdrop-blur-md">
          {children}
        </div>
      ) : null}
    </div>
  );
}

/* ── Meter & Sparkline ────────────────────────────────────────────────────── */

export function Meter({
  label,
  value,
  max = 100,
  unit = '%',
}: {
  label: string;
  value: number;
  max?: number;
  unit?: string;
}) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-ink-muted">{label}</span>
        <span className="font-mono tabular-nums text-ink-strong">
          {value} / {max}
          {unit}
        </span>
      </div>
      <div className="h-2.5 w-full rounded-sm bg-subtle border border-line-subtle overflow-hidden">
        <div
          className="h-full bg-accent transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function Sparkline({ values }: { values: number[] }) {
  const width = 120;
  const height = 32;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = Math.max(max - min, 1);
  const pts = values
    .map((v, i) => {
      const x = (i / Math.max(values.length - 1, 1)) * (width - 4) + 2;
      const y = height - 4 - ((v - min) / range) * (height - 8);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label="Trend sparkline"
    >
      <polyline
        fill="none"
        stroke="var(--text-strong)"
        strokeWidth="1.5"
        points={pts}
      />
    </svg>
  );
}

/* ── Embedded Sidebar Pattern Specimen ─────────────────────────────────────── */

export interface SidebarRailItem {
  id: string;
  label: string;
  icon: ReactNode;
  count?: number;
}

export function SidebarRailSpecimen({
  brand,
  items,
  activeId,
  onSelect,
}: {
  brand: string;
  items: SidebarRailItem[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="w-60 rounded-xl border border-line bg-sidebar overflow-hidden flex flex-col">
      <div className="h-12 px-4 border-b border-line flex items-center justify-between">
        <span className="font-display text-sm font-semibold text-ink-strong">
          {brand}
        </span>
        <span className="font-mono text-2xs text-ink-faint">v1.0</span>
      </div>
      <nav aria-label="Sidebar specimen" className="p-2.5 space-y-1">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={[
                'w-full h-8 px-2.5 rounded-md text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer',
                active
                  ? 'bg-hover-strong text-ink-strong font-medium'
                  : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
              ].join(' ')}
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </span>
              {typeof item.count === 'number' ? (
                <span className="font-mono text-2xs tabular-nums text-ink-subtle">
                  {item.count}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
