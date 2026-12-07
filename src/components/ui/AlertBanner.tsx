import type { ReactNode } from 'react';
import { AlertCircle, Info, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export type AlertBannerMode = 'neutral' | 'danger' | 'retry';

export interface AlertBannerProps {
  mode?: AlertBannerMode;
  title?: string;
  description: string;
  onRetry?: () => void;
  retryLabel?: string;
  action?: ReactNode;
  className?: string;
}

const MODE_CONTAINER: Record<AlertBannerMode, string> = {
  neutral: 'bg-muted border-line text-ink-secondary',
  danger: 'bg-danger-bg border-danger-line text-danger-ink',
  retry: 'bg-faint border-line text-ink-secondary',
};

export function AlertBanner({
  mode = 'neutral',
  title,
  description,
  onRetry,
  retryLabel = 'Retry',
  action,
  className = '',
}: AlertBannerProps) {
  return (
    <div
      role={mode === 'danger' ? 'alert' : 'status'}
      className={[
        'rounded-xl border p-4 flex items-start justify-between gap-4',
        MODE_CONTAINER[mode],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex items-start gap-3 min-w-0">
        <span className="mt-0.5 shrink-0">
          {mode === 'danger' ? (
            <AlertCircle
              size={16}
              strokeWidth={1.75}
              className="text-danger-icon"
            />
          ) : mode === 'retry' ? (
            <RefreshCw
              size={16}
              strokeWidth={1.75}
              className="text-ink-muted"
            />
          ) : (
            <Info size={16} strokeWidth={1.75} className="text-ink-muted" />
          )}
        </span>
        <div className="min-w-0 space-y-0.5">
          {title ? (
            <p className="text-sm font-medium text-inherit">{title}</p>
          ) : null}
          <p className="text-xs leading-5 opacity-90">{description}</p>
        </div>
      </div>

      {mode === 'retry' && onRetry ? (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          leftIcon={<RefreshCw size={12} strokeWidth={1.75} />}
        >
          {retryLabel}
        </Button>
      ) : action ? (
        <div className="shrink-0">{action}</div>
      ) : null}
    </div>
  );
}
