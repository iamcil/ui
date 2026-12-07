import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type IconButtonVariant = 'outline' | 'surface' | 'ghost' | 'solid';
export type IconButtonSize = 'xs' | 'sm' | 'md' | 'lg';
export type IconButtonRadius = 'none' | 'sm' | 'md' | 'lg';

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  radius?: IconButtonRadius;
  label: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  outline:
    'bg-transparent border border-line text-ink-secondary hover:bg-hover hover:text-ink-strong',
  surface:
    'bg-surface border border-line text-ink-secondary hover:bg-hover hover:text-ink-strong',
  ghost:
    'bg-transparent border border-transparent text-ink-muted hover:bg-hover hover:text-ink-strong',
  solid:
    'bg-accent border border-transparent text-accent-fg hover:bg-accent-hover',
};

const SIZE_CLASSES: Record<IconButtonSize, string> = {
  xs: 'h-6 w-6', // 24px
  sm: 'h-7 w-7', // 28px
  md: 'h-8 w-8', // 32px
  lg: 'h-9 w-9', // 36px
};

const RADIUS_CLASSES: Record<IconButtonRadius, string> = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
};

export function IconButton({
  variant = 'outline',
  size = 'md',
  radius = 'md',
  label,
  className = '',
  type = 'button',
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={[
        'inline-flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer',
        'disabled:opacity-40 disabled:pointer-events-none',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        RADIUS_CLASSES[radius],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}
