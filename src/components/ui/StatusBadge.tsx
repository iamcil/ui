import type { ReactNode } from 'react';

export type StatusBadgeVariant = 'plain' | 'bordered';
export type StatusBadgeTone = 'default' | 'danger';

export interface StatusBadgeProps {
  variant?: StatusBadgeVariant;
  tone?: StatusBadgeTone;
  className?: string;
  children: ReactNode;
}

export function StatusBadge({
  variant = 'bordered',
  tone = 'default',
  className = '',
  children,
}: StatusBadgeProps) {
  const toneClasses =
    tone === 'danger'
      ? variant === 'bordered'
        ? 'bg-danger-soft border border-danger-line text-danger-ink'
        : 'text-danger-muted'
      : variant === 'bordered'
        ? 'bg-muted border border-line text-ink-secondary'
        : 'text-ink-subtle';

  const layoutClasses =
    variant === 'bordered'
      ? 'inline-flex items-center px-1.5 py-0.5 rounded-sm'
      : 'inline-flex items-center';

  return (
    <span
      className={[
        'font-mono text-2xs leading-4 tracking-tight tabular-nums whitespace-nowrap shrink-0',
        layoutClasses,
        toneClasses,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  );
}
