import {
  useEffect,
  useId,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Minus,
  Plus,
  Star,
  X,
} from 'lucide-react';
import type { SelectOption } from '../../types';
import { Button } from './Button';

/* ── Kbd ──────────────────────────────────────────────────────────────────── */

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-sm border border-line-strong bg-subtle font-mono text-2xs tabular-nums text-ink-strong">
      {children}
    </kbd>
  );
}

/* ── CodeBlock ────────────────────────────────────────────────────────────── */

export function CodeBlock({
  code,
  filename,
  language = 'tsx',
}: {
  code: string;
  filename?: string;
  language?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="rounded-xl border border-line bg-subtle overflow-hidden">
      <div className="h-10 px-4 border-b border-line bg-surface flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-xs text-ink-strong truncate">
            {filename ?? 'snippet'}
          </span>
          <span className="font-mono text-2xs text-ink-faint">{language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="h-7 px-2.5 rounded-md border border-line bg-surface hover:bg-hover text-xs font-mono text-ink-muted hover:text-ink-strong inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check size={12} strokeWidth={1.75} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} strokeWidth={1.75} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto font-mono text-xs leading-6 text-ink-secondary">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/* ── NumberInput (Stepper) ────────────────────────────────────────────────── */

export function NumberInput({
  value,
  onChange,
  min = 0,
  max = 99,
  step = 1,
  label,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));

  return (
    <div className="space-y-1.5">
      {label ? (
        <span className="block text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}
      <div className="inline-flex items-center rounded-lg border border-line bg-surface overflow-hidden">
        <button
          type="button"
          aria-label="Decrease value"
          disabled={value <= min}
          onClick={() => onChange(clamp(value - step))}
          className="h-10 w-10 inline-flex items-center justify-center text-ink-secondary hover:bg-hover disabled:opacity-40 disabled:pointer-events-none border-r border-line cursor-pointer"
        >
          <Minus size={14} strokeWidth={1.75} />
        </button>
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          onChange={(e) => {
            const parsed = Number(e.target.value);
            if (!Number.isNaN(parsed)) onChange(clamp(parsed));
          }}
          aria-label={label ?? 'Numeric value'}
          className="h-10 w-16 bg-transparent text-center font-mono text-sm tabular-nums text-ink-strong focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        <button
          type="button"
          aria-label="Increase value"
          disabled={value >= max}
          onClick={() => onChange(clamp(value + step))}
          className="h-10 w-10 inline-flex items-center justify-center text-ink-secondary hover:bg-hover disabled:opacity-40 disabled:pointer-events-none border-l border-line cursor-pointer"
        >
          <Plus size={14} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}

/* ── PinInput (OTP / Verification Code) ───────────────────────────────────── */

export function PinInput({
  length = 6,
  value,
  onChange,
  label,
}: {
  length?: number;
  value: string;
  onChange: (next: string) => void;
  label?: string;
}) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, idx) => value[idx] ?? '');

  const setCharAt = (index: number, char: string) => {
    const chars = digits.slice();
    chars[index] = char;
    onChange(chars.join(''));
  };

  const handleKeyDown = (
    index: number,
    e: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        setCharAt(index, '');
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus();
        setCharAt(index - 1, '');
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputsRef.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData('text')
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(0, length);
    if (pasted) {
      onChange(pasted);
      const nextIdx = Math.min(pasted.length, length - 1);
      inputsRef.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="space-y-2">
      {label ? (
        <span className="block text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputsRef.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            aria-label={`Digit ${idx + 1}`}
            onPaste={handlePaste}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onChange={(e) => {
              const clean = e.target.value.replace(/[^a-zA-Z0-9]/g, '');
              if (!clean) return;
              setCharAt(idx, clean[0]);
              if (idx < length - 1) {
                inputsRef.current[idx + 1]?.focus();
              }
            }}
            className="h-11 w-10 rounded-lg border border-line bg-subtle text-center font-mono text-base font-semibold tabular-nums text-ink-strong focus:outline-none focus:border-line-focus transition-colors"
          />
        ))}
      </div>
    </div>
  );
}

/* ── Rating ───────────────────────────────────────────────────────────────── */

export function Rating({
  value,
  max = 5,
  onChange,
  label,
}: {
  value: number;
  max?: number;
  onChange: (next: number) => void;
  label?: string;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const display = hovered ?? value;

  return (
    <div className="space-y-1.5">
      {label ? (
        <span className="block text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}
      <div className="inline-flex items-center gap-3">
        <div
          className="inline-flex items-center gap-1"
          onMouseLeave={() => setHovered(null)}
        >
          {Array.from({ length: max }, (_, idx) => {
            const score = idx + 1;
            const active = score <= display;
            return (
              <button
                key={score}
                type="button"
                aria-label={`Rate ${score} out of ${max}`}
                onMouseEnter={() => setHovered(score)}
                onClick={() => onChange(score)}
                className="h-8 w-8 rounded-md inline-flex items-center justify-center hover:bg-hover transition-colors cursor-pointer"
              >
                <Star
                  size={17}
                  strokeWidth={1.75}
                  className={
                    active ? 'text-ink-strong' : 'text-ink-dim'
                  }
                  fill={active ? 'currentColor' : 'none'}
                />
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs tabular-nums text-ink-subtle">
          {value} / {max}
        </span>
      </div>
    </div>
  );
}

/* ── ToggleGroup ──────────────────────────────────────────────────────────── */

export interface ToggleGroupItem<T extends string = string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

export function ToggleGroup<T extends string = string>({
  items,
  value,
  onChange,
  label,
}: {
  items: ToggleGroupItem<T>[];
  value: T[];
  onChange: (next: T[]) => void;
  label?: string;
}) {
  const toggleItem = (itemVal: T) => {
    if (value.includes(itemVal)) {
      onChange(value.filter((v) => v !== itemVal));
    } else {
      onChange([...value, itemVal]);
    }
  };

  return (
    <div className="space-y-1.5">
      {label ? (
        <span className="block text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}
      <div
        role="group"
        className="inline-flex rounded-lg border border-line bg-surface divide-x divide-line overflow-hidden"
      >
        {items.map((item) => {
          const active = value.includes(item.value);
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={active}
              onClick={() => toggleItem(item.value)}
              className={[
                'h-9 px-3.5 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer',
                active
                  ? 'bg-accent text-accent-fg'
                  : 'bg-surface text-ink-muted hover:bg-hover hover:text-ink-strong',
              ].join(' ')}
            >
              {item.icon ? <span className="shrink-0">{item.icon}</span> : null}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── MultiSelect ──────────────────────────────────────────────────────────── */

export function MultiSelect<T extends string = string>({
  options,
  value,
  onChange,
  label,
  placeholder = 'Select items...',
}: {
  options: SelectOption<T>[];
  value: T[];
  onChange: (next: T[]) => void;
  label?: string;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  const toggleValue = (val: T) => {
    if (value.includes(val)) {
      onChange(value.filter((v) => v !== val));
    } else {
      onChange([...value, val]);
    }
  };

  return (
    <div ref={rootRef} className="relative w-full">
      {label ? (
        <span className="block mb-1.5 text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}

      <div
        onClick={() => setOpen((o) => !o)}
        className="min-h-10 px-3 py-1.5 rounded-lg border border-line bg-surface hover:border-line-strong flex items-center justify-between gap-2 cursor-pointer transition-colors"
      >
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          {value.length === 0 ? (
            <span className="text-sm text-ink-faint">{placeholder}</span>
          ) : (
            value.map((val) => {
              const opt = options.find((o) => o.value === val);
              return (
                <span
                  key={val}
                  className="inline-flex items-center gap-1 h-6 px-2 rounded-sm bg-muted border border-line font-mono text-2xs text-ink-strong"
                >
                  <span>{opt?.label ?? val}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${opt?.label ?? val}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleValue(val);
                    }}
                    className="text-ink-subtle hover:text-ink-strong cursor-pointer"
                  >
                    <X size={11} strokeWidth={1.75} />
                  </button>
                </span>
              );
            })
          )}
        </div>
        <button
          type="button"
          aria-label={label ? `Toggle ${label} options` : 'Toggle options'}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          onClick={(e) => {
            e.stopPropagation();
            setOpen((o) => !o);
          }}
          className="h-6 w-6 rounded-sm inline-flex items-center justify-center text-ink-subtle hover:bg-hover hover:text-ink-strong shrink-0 cursor-pointer"
        >
          <ChevronDown
            size={15}
            strokeWidth={1.75}
            className={[
              'transition-transform duration-150',
              open ? 'rotate-180' : '',
            ].join(' ')}
          />
        </button>
      </div>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-multiselectable="true"
          className="absolute z-40 mt-1.5 w-full p-1 rounded-lg border border-line bg-surface-glass backdrop-blur-md"
        >
          {options.map((opt) => {
            const selected = value.includes(opt.value);
            return (
              <li key={opt.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => toggleValue(opt.value)}
                  className={[
                    'w-full px-2.5 py-2 rounded-md text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer',
                    selected
                      ? 'bg-hover-strong text-ink-strong font-medium'
                      : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
                  ].join(' ')}
                >
                  <span>{opt.label}</span>
                  {selected ? (
                    <Check size={13} strokeWidth={1.75} />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

/* ── StatCard ─────────────────────────────────────────────────────────────── */

export function StatCard({
  label,
  value,
  delta,
  hint,
}: {
  label: string;
  value: string;
  delta?: string;
  hint?: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-ink-muted">{label}</span>
        {delta ? (
          <span className="font-mono text-2xs tabular-nums px-1.5 py-0.5 rounded-sm bg-muted border border-line text-ink-secondary">
            {delta}
          </span>
        ) : null}
      </div>
      <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-ink-strong">
        {value}
      </p>
      {hint ? (
        <p className="font-mono text-2xs tabular-nums text-ink-subtle">{hint}</p>
      ) : null}
    </div>
  );
}

/* ── Timeline ─────────────────────────────────────────────────────────────── */

export interface TimelineEntry {
  id: string;
  title: string;
  timestamp: string;
  description: string;
  active?: boolean;
}

export function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <ol className="relative space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-line">
      {items.map((item) => (
        <li key={item.id} className="relative pl-8">
          <span
            aria-hidden="true"
            className={[
              'absolute left-1 top-1.5 h-3 w-3 rounded-full border',
              item.active
                ? 'bg-accent border-transparent'
                : 'bg-surface border-line-strong',
            ].join(' ')}
          />
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h4 className="text-sm font-medium text-ink-strong">
              {item.title}
            </h4>
            <span className="font-mono text-2xs tabular-nums text-ink-faint">
              {item.timestamp}
            </span>
          </div>
          <p className="mt-1 text-xs leading-5 text-ink-muted">
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}

/* ── EmptyState ───────────────────────────────────────────────────────────── */

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-xl border border-dashed border-line-strong bg-faint px-6 py-12 text-center space-y-3">
      <div className="mx-auto h-10 w-10 rounded-lg border border-line bg-surface inline-flex items-center justify-center text-ink-muted">
        {icon}
      </div>
      <div className="space-y-1">
        <h3 className="font-display text-base font-semibold text-ink-strong">
          {title}
        </h3>
        <p className="text-xs text-ink-subtle max-w-sm mx-auto leading-5">
          {description}
        </p>
      </div>
      {actionLabel && onAction ? (
        <div className="pt-1">
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

/* ── ContextMenuArea ──────────────────────────────────────────────────────── */

export interface ContextMenuAction {
  id: string;
  label: string;
  shortcut?: string;
  danger?: boolean;
  onSelect: () => void;
}

export function ContextMenuArea({
  actions,
  children,
}: {
  actions: ContextMenuAction[];
  children: ReactNode;
}) {
  const [menuPos, setMenuPos] = useState<{ x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuPos) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuPos(null);
      }
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setMenuPos(null);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [menuPos]);

  const handleContextMenu = (e: ReactMouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setMenuPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div onContextMenu={handleContextMenu} className="relative">
      {children}
      {menuPos ? (
        <div
          ref={menuRef}
          role="menu"
          style={{ left: menuPos.x, top: menuPos.y }}
          className="fixed z-50 min-w-48 p-1 rounded-lg border border-line bg-surface-glass backdrop-blur-md"
        >
          {actions.map((act) => (
            <button
              key={act.id}
              type="button"
              role="menuitem"
              onClick={() => {
                act.onSelect();
                setMenuPos(null);
              }}
              className={[
                'w-full px-2.5 py-2 rounded-md text-left text-xs flex items-center justify-between gap-4 transition-colors cursor-pointer',
                act.danger
                  ? 'text-danger-muted hover:bg-danger-soft'
                  : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
              ].join(' ')}
            >
              <span>{act.label}</span>
              {act.shortcut ? (
                <span className="font-mono text-2xs text-ink-faint">
                  {act.shortcut}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/* ── SplitPane ────────────────────────────────────────────────────────────── */

export function SplitPane({
  left,
  right,
  initialRatio = 45,
}: {
  left: ReactNode;
  right: ReactNode;
  initialRatio?: number;
}) {
  const [ratio, setRatio] = useState(initialRatio);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!draggingRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setRatio(Math.min(75, Math.max(25, Math.round(pct))));
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <div className="space-y-2">
      <div className="flex justify-end">
        <span className="font-mono text-2xs tabular-nums text-ink-faint">
          {ratio}% / {100 - ratio}%
        </span>
      </div>
      <div
        ref={containerRef}
        className="h-44 rounded-xl border border-line bg-surface flex overflow-hidden select-none"
      >
        <div
          style={{ width: `${ratio}%` }}
          className="p-5 overflow-auto bg-faint"
        >
          {left}
        </div>
        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label="Resize split panes"
          aria-valuemin={25}
          aria-valuemax={75}
          aria-valuenow={ratio}
          onMouseDown={() => {
            draggingRef.current = true;
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              setRatio((r) => Math.max(25, r - 5));
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              setRatio((r) => Math.min(75, r + 5));
            }
          }}
          className="w-2 shrink-0 border-x border-line bg-subtle hover:bg-hover-strong cursor-col-resize flex items-center justify-center transition-colors"
        >
          <span className="h-6 w-0.5 rounded-full bg-ink-faint" />
        </div>
        <div className="flex-1 p-5 overflow-auto">{right}</div>
      </div>
    </div>
  );
}
