import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Loader2, X } from 'lucide-react';
import { Button } from './Button';

/* ── Toasts & Snackbars ───────────────────────────────────────────────────── */

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: 'default' | 'danger';
  actionLabel?: string;
  onAction?: () => void;
}

export function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-88 max-w-[calc(100vw-2rem)]"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={[
            'rounded-xl border p-3.5 backdrop-blur-md flex items-start justify-between gap-3',
            toast.tone === 'danger'
              ? 'bg-danger-bg border-danger-line text-danger-ink'
              : 'bg-surface-glass border-line text-ink-strong',
          ].join(' ')}
        >
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs font-semibold">{toast.title}</p>
            {toast.description ? (
              <p
                className={
                  toast.tone === 'danger'
                    ? 'text-xs text-danger-muted'
                    : 'text-xs text-ink-subtle'
                }
              >
                {toast.description}
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {toast.actionLabel && toast.onAction ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  toast.onAction?.();
                  onDismiss(toast.id);
                }}
              >
                {toast.actionLabel}
              </Button>
            ) : null}
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => onDismiss(toast.id)}
              className="h-6 w-6 rounded-sm inline-flex items-center justify-center text-ink-faint hover:bg-hover hover:text-ink-strong cursor-pointer"
            >
              <X size={13} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Tooltip ──────────────────────────────────────────────────────────────── */

export function Tooltip({
  content,
  children,
}: {
  content: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open ? (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-40 px-2.5 py-1 rounded-sm bg-accent text-accent-fg font-mono text-2xs whitespace-nowrap"
        >
          {content}
        </span>
      ) : null}
    </span>
  );
}

/* ── Popover ──────────────────────────────────────────────────────────────── */

export function Popover({
  trigger,
  children,
  align = 'left',
}: {
  trigger: ReactNode;
  children: ReactNode;
  align?: 'left' | 'right';
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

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
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative inline-block">
      <div onClick={() => setOpen((v) => !v)}>{trigger}</div>
      {open ? (
        <div
          className={[
            'absolute top-full mt-2 z-40 w-64 p-4 rounded-xl border border-line bg-surface-glass backdrop-blur-md',
            align === 'right' ? 'right-0' : 'left-0',
          ].join(' ')}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

/* ── Loaders & Skeletons ──────────────────────────────────────────────────── */

export function Spinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const px = size === 'sm' ? 14 : size === 'lg' ? 24 : 18;
  return (
    <Loader2
      size={px}
      strokeWidth={1.75}
      aria-label="Loading"
      className="animate-spin text-ink-strong"
    />
  );
}

export function ProgressBar({
  value,
  label,
}: {
  value: number;
  label?: string;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className="space-y-1.5">
      {label ? (
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-muted">{label}</span>
          <span className="font-mono tabular-nums text-ink-strong">
            {clamped}%
          </span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full rounded-full bg-subtle border border-line-subtle overflow-hidden"
      >
        <div
          className="h-full bg-accent transition-all duration-200"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={['rounded-md bg-subtle animate-pulse', className]
        .filter(Boolean)
        .join(' ')}
    />
  );
}
