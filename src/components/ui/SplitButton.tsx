import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SplitButtonAction {
  id: string;
  label: string;
  onSelect: () => void;
  danger?: boolean;
}

export interface SplitButtonProps {
  label: string;
  onClick: () => void;
  actions: SplitButtonAction[];
  variant?: 'primary' | 'outline';
  leftIcon?: ReactNode;
  className?: string;
}

export function SplitButton({
  label,
  onClick,
  actions,
  variant = 'primary',
  leftIcon,
  className = '',
}: SplitButtonProps) {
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

  const baseClasses =
    variant === 'primary'
      ? 'bg-accent text-accent-fg hover:bg-accent-hover'
      : 'bg-surface text-ink-strong border border-line hover:bg-hover';

  return (
    <div
      ref={rootRef}
      className={['relative inline-flex shrink-0', className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="inline-flex rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={onClick}
          className={[
            'h-10 px-4 text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors duration-150 cursor-pointer',
            variant === 'outline' ? 'rounded-l-lg border-r-0' : '',
            baseClasses,
          ].join(' ')}
        >
          {leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
          <span>{label}</span>
        </button>

        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="More actions"
          onClick={() => setOpen((v) => !v)}
          className={[
            'h-10 w-9 inline-flex items-center justify-center transition-colors duration-150 cursor-pointer border-l',
            variant === 'primary'
              ? 'bg-accent text-accent-fg hover:bg-accent-hover border-white/20 dark:border-black/20'
              : 'bg-surface text-ink-strong border border-line rounded-r-lg hover:bg-hover',
          ].join(' ')}
        >
          <ChevronDown
            size={14}
            strokeWidth={1.75}
            className={open ? 'rotate-180 transition-transform' : 'transition-transform'}
          />
        </button>
      </div>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-full mt-1.5 z-40 min-w-44 p-1 rounded-lg border border-line bg-surface-glass backdrop-blur-md"
        >
          {actions.map((act) => (
            <button
              key={act.id}
              type="button"
              role="menuitem"
              onClick={() => {
                act.onSelect();
                setOpen(false);
              }}
              className={[
                'w-full px-2.5 py-2 rounded-md text-left text-xs transition-colors cursor-pointer',
                act.danger
                  ? 'text-danger-muted hover:bg-danger-soft'
                  : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
              ].join(' ')}
            >
              {act.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export interface FloatingActionButtonProps {
  icon: ReactNode;
  label: string;
  extended?: boolean;
  onClick: () => void;
  className?: string;
}

export function FloatingActionButton({
  icon,
  label,
  extended = false,
  onClick,
  className = '',
}: FloatingActionButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-accent-fg border border-line-strong hover:bg-accent-hover transition-colors duration-150 cursor-pointer shrink-0',
        extended ? 'h-12 px-5 text-sm font-medium' : 'h-12 w-12',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="shrink-0">{icon}</span>
      {extended ? <span className="whitespace-nowrap">{label}</span> : null}
    </button>
  );
}
