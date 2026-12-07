import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';
export type ButtonSize = 'default' | 'sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-fg border border-transparent hover:bg-accent-hover',
  secondary:
    'bg-surface text-ink-strong border border-line hover:bg-hover',
  outline:
    'bg-transparent text-ink-secondary border border-line hover:bg-hover hover:text-ink-strong',
  danger:
    'bg-danger-soft text-danger-ink border border-danger-line hover:bg-danger-hover',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  default: 'h-10 px-4 text-sm rounded-lg gap-2',
  sm: 'h-8 px-3 text-xs rounded-md gap-1.5',
};

export function Button({
  variant = 'primary',
  size = 'default',
  leftIcon,
  rightIcon,
  className = '',
  type = 'button',
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer',
        'disabled:opacity-45 disabled:pointer-events-none',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
    </button>
  );
}
