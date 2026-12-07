import { useMemo, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, X } from 'lucide-react';
import { Checkbox } from './SelectionControls';
import { StatusBadge } from './StatusBadge';

/* ── DataTable (Sorting, Filtering, Selection, Inline Editing) ────────────── */

export interface TableRowRecord {
  id: string;
  code: string;
  name: string;
  owner: string;
  status: 'Active' | 'Draft' | 'Verified';
  latencyMs: number;
}

export interface DataTableProps {
  rows: TableRowRecord[];
  onUpdateName: (id: string, nextName: string) => void;
}

type SortKey = 'code' | 'name' | 'latencyMs';

export function DataTable({ rows, onUpdateName }: DataTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('code');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');

  const sorted = useMemo(() => {
    return [...rows].sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      const cmp =
        typeof valA === 'number' && typeof valB === 'number'
          ? valA - valB
          : String(valA).localeCompare(String(valB));
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [rows, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const allSelected = rows.length > 0 && selectedIds.length === rows.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) return <ArrowUpDown size={12} strokeWidth={1.75} />;
    return sortDir === 'asc' ? (
      <ArrowUp size={12} strokeWidth={1.75} />
    ) : (
      <ArrowDown size={12} strokeWidth={1.75} />
    );
  };

  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden">
      <div className="px-4 py-2.5 border-b border-line bg-faint flex items-center justify-between text-xs">
        <span className="font-mono tabular-nums text-ink-subtle">
          {selectedIds.length} / {rows.length} selected · Double-click Name to
          edit inline
        </span>
        {selectedIds.length > 0 ? (
          <button
            type="button"
            onClick={() => setSelectedIds([])}
            className="font-mono text-2xs text-ink-strong hover:underline cursor-pointer"
          >
            Clear selection
          </button>
        ) : null}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-line bg-faint">
              <th className="w-10 py-3 px-4">
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={(checked) =>
                    setSelectedIds(checked ? rows.map((r) => r.id) : [])
                  }
                />
              </th>
              <th className="py-3 px-4">
                <button
                  type="button"
                  onClick={() => toggleSort('code')}
                  className="inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-wider text-ink-faint hover:text-ink-strong cursor-pointer"
                >
                  <span>ID</span>
                  {renderSortIcon('code')}
                </button>
              </th>
              <th className="py-3 px-4">
                <button
                  type="button"
                  onClick={() => toggleSort('name')}
                  className="inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-wider text-ink-faint hover:text-ink-strong cursor-pointer"
                >
                  <span>Name</span>
                  {renderSortIcon('name')}
                </button>
              </th>
              <th className="py-3 px-4 font-mono text-2xs uppercase tracking-wider text-ink-faint">
                Owner
              </th>
              <th className="py-3 px-4 font-mono text-2xs uppercase tracking-wider text-ink-faint">
                State
              </th>
              <th className="py-3 px-4 text-right">
                <button
                  type="button"
                  onClick={() => toggleSort('latencyMs')}
                  className="inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-wider text-ink-faint hover:text-ink-strong cursor-pointer"
                >
                  <span>Latency</span>
                  {renderSortIcon('latencyMs')}
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-subtle">
            {sorted.map((row) => {
              const isSelected = selectedIds.includes(row.id);
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={[
                    'transition-colors',
                    isSelected ? 'bg-subtle' : 'hover:bg-hover',
                  ].join(' ')}
                >
                  <td className="py-3 px-4">
                    <Checkbox
                      checked={isSelected}
                      onChange={(checked) =>
                        setSelectedIds((prev) =>
                          checked
                            ? [...prev, row.id]
                            : prev.filter((id) => id !== row.id),
                        )
                      }
                    />
                  </td>
                  <td className="py-3 px-4 font-mono text-xs tabular-nums text-ink-subtle whitespace-nowrap">
                    {row.code}
                  </td>
                  <td
                    className="py-3 px-4 text-sm font-medium text-ink-strong min-w-44"
                    onDoubleClick={() => {
                      setEditingId(row.id);
                      setDraftName(row.name);
                    }}
                  >
                    {isEditing ? (
                      <input
                        type="text"
                        autoFocus
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        onBlur={() => {
                          if (draftName.trim()) {
                            onUpdateName(row.id, draftName.trim());
                          }
                          setEditingId(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            if (draftName.trim()) {
                              onUpdateName(row.id, draftName.trim());
                            }
                            setEditingId(null);
                          } else if (e.key === 'Escape') {
                            setEditingId(null);
                          }
                        }}
                        className="w-full h-7 px-2 rounded-sm border border-line-focus bg-surface text-sm text-ink focus:outline-none"
                      />
                    ) : (
                      <span
                        title="Double-click to edit"
                        className="cursor-text"
                      >
                        {row.name}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs text-ink-muted whitespace-nowrap">
                    {row.owner}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <StatusBadge variant="bordered">{row.status}</StatusBadge>
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs tabular-nums text-ink-secondary whitespace-nowrap">
                    {row.latencyMs} ms
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── ListFeed ─────────────────────────────────────────────────────────────── */

export interface FeedItem {
  id: string;
  author: string;
  initials: string;
  action: string;
  timestamp: string;
  detail?: string;
}

export function ListFeed({ items }: { items: FeedItem[] }) {
  return (
    <ul className="divide-y divide-line-subtle rounded-xl border border-line bg-surface">
      {items.map((item) => (
        <li key={item.id} className="p-4 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <Avatar initials={item.initials} size="sm" />
            <div className="min-w-0 space-y-0.5">
              <p className="text-sm text-ink-strong">
                <span className="font-medium">{item.author}</span>{' '}
                <span className="text-ink-muted">{item.action}</span>
              </p>
              {item.detail ? (
                <p className="text-xs text-ink-subtle truncate">{item.detail}</p>
              ) : null}
            </div>
          </div>
          <span className="font-mono text-2xs tabular-nums text-ink-faint shrink-0">
            {item.timestamp}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ── Chip / Removable Tag ─────────────────────────────────────────────────── */

export interface ChipProps {
  label: string;
  onRemove?: () => void;
  selected?: boolean;
  onClick?: () => void;
}

export function Chip({
  label,
  onRemove,
  selected = false,
  onClick,
}: ChipProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 h-7 px-2.5 rounded-sm border font-mono text-2xs tabular-nums transition-colors',
        selected
          ? 'bg-accent text-accent-fg border-transparent'
          : 'bg-muted border-line text-ink-secondary',
        onClick ? 'cursor-pointer hover:border-line-strong' : '',
      ].join(' ')}
      onClick={onClick}
    >
      <span>{label}</span>
      {onRemove ? (
        <button
          type="button"
          aria-label={`Remove ${label}`}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="inline-flex items-center justify-center rounded-xs hover:text-ink-strong cursor-pointer"
        >
          <X size={11} strokeWidth={2} />
        </button>
      ) : null}
    </span>
  );
}

/* ── Avatar & AvatarGroup ─────────────────────────────────────────────────── */

export interface AvatarProps {
  initials: string;
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const AVATAR_SIZE = {
  xs: 'h-6 w-6 text-2xs',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
};

export function Avatar({
  initials,
  src,
  alt = '',
  size = 'md',
}: AvatarProps) {
  return (
    <span
      className={[
        'inline-flex items-center justify-center rounded-full border border-line bg-subtle font-mono font-medium text-ink-strong overflow-hidden shrink-0',
        AVATAR_SIZE[size],
      ].join(' ')}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </span>
  );
}

export function AvatarGroup({ children }: { children: ReactNode }) {
  return <div className="flex items-center -space-x-2">{children}</div>;
}

/* ── Monochrome Charts & ProgressRing ─────────────────────────────────────── */

export interface ChartPoint {
  label: string;
  value: number;
}

export function BarChart({
  data,
  height = 140,
}: {
  data: ChartPoint[];
  height?: number;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="space-y-2">
      <div
        className="flex items-end gap-2 border-b border-line pb-2"
        style={{ height }}
      >
        {data.map((point, idx) => {
          const pct = Math.round((point.value / max) * 100);
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={point.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="flex-1 h-full flex flex-col items-center justify-end gap-1"
            >
              <span
                className={[
                  'font-mono text-2xs tabular-nums transition-opacity',
                  isHovered ? 'opacity-100 text-ink-strong' : 'opacity-0',
                ].join(' ')}
              >
                {point.value}
              </span>
              <div
                style={{ height: `${Math.max(pct, 6)}%` }}
                className={[
                  'w-full max-w-9 rounded-t-sm transition-colors',
                  isHovered ? 'bg-accent' : 'bg-ink-dim dark:bg-ink-faint',
                ].join(' ')}
              />
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        {data.map((point) => (
          <span
            key={point.label}
            className="flex-1 text-center font-mono text-2xs tabular-nums text-ink-subtle truncate"
          >
            {point.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function LineChart({ data }: { data: ChartPoint[] }) {
  const width = 320;
  const height = 120;
  const padX = 16;
  const padY = 16;
  const max = Math.max(...data.map((d) => d.value), 1);
  const min = Math.min(...data.map((d) => d.value), 0);
  const range = Math.max(max - min, 1);

  const coords = data.map((point, idx) => {
    const x =
      padX +
      (idx / Math.max(data.length - 1, 1)) * (width - padX * 2);
    const y =
      height -
      padY -
      ((point.value - min) / range) * (height - padY * 2);
    return { x, y, ...point };
  });

  const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-32 overflow-visible"
        role="img"
        aria-label="Line chart"
      >
        <line
          x1={padX}
          y1={height - padY}
          x2={width - padX}
          y2={height - padY}
          stroke="var(--border-default)"
          strokeWidth="1"
        />
        <line
          x1={padX}
          y1={height / 2}
          x2={width - padX}
          y2={height / 2}
          stroke="var(--border-subtle)"
          strokeDasharray="3 3"
          strokeWidth="1"
        />
        <polyline
          fill="none"
          stroke="var(--text-strong)"
          strokeWidth="1.75"
          points={polyline}
        />
        {coords.map((c) => (
          <circle
            key={c.label}
            cx={c.x}
            cy={c.y}
            r="3"
            fill="var(--bg-surface)"
            stroke="var(--text-strong)"
            strokeWidth="1.75"
          />
        ))}
      </svg>

      <div className="flex justify-between px-2">
        {data.map((point) => (
          <span
            key={point.label}
            className="font-mono text-2xs tabular-nums text-ink-subtle"
          >
            {point.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProgressRing({
  value,
  size = 76,
  strokeWidth = 6,
  label,
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <div
        className="relative inline-flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--border-default)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--accent-bg)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute font-mono text-xs font-semibold tabular-nums text-ink-strong">
          {clamped}%
        </span>
      </div>
      {label ? <span className="text-xs text-ink-subtle">{label}</span> : null}
    </div>
  );
}
