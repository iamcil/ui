import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { IconButton } from './IconButton';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: 'lg' | '2xl';
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  size = 'lg',
  children,
  footer,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const widthClass = size === '2xl' ? 'max-w-2xl' : 'max-w-lg';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-backdrop backdrop-blur-xs transition-opacity duration-150"
      />
      <div
        className={[
          'relative z-10 w-full rounded-xl border border-line bg-surface p-6',
          widthClass,
        ].join(' ')}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-line-subtle">
          <div className="min-w-0">
            <h2
              id="modal-title"
              className="font-display text-lg font-semibold tracking-tight text-ink-strong"
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 text-sm text-ink-subtle">{subtitle}</p>
            ) : null}
          </div>
          <IconButton
            variant="ghost"
            size="md"
            label="Close modal"
            onClick={onClose}
          >
            <X size={16} strokeWidth={1.75} />
          </IconButton>
        </div>

        <div className="pt-5 text-sm text-ink-secondary">{children}</div>

        {footer ? (
          <div className="pt-5 mt-5 border-t border-line-subtle flex items-center justify-end gap-2.5">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
