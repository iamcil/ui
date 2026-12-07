import {
  useState,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { Eye, EyeOff } from 'lucide-react';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  surface?: 'subtle' | 'surface';
}

export function TextInput({
  label,
  error,
  hint,
  surface = 'subtle',
  className = '',
  id,
  ...props
}: TextInputProps) {
  const surfaceClass = surface === 'surface' ? 'bg-surface' : 'bg-subtle';

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="block text-xs font-medium text-ink-muted"
        >
          {label}
        </label>
      ) : null}
      <input
        id={id}
        className={[
          'w-full h-10 px-3 rounded-lg border text-sm text-ink placeholder:text-ink-faint',
          'transition-colors duration-150 focus:outline-none focus:border-line-focus',
          error ? 'border-danger-line' : 'border-line',
          surfaceClass,
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {error ? (
        <p className="text-xs text-danger-muted">{error}</p>
      ) : hint ? (
        <p className="text-xs text-ink-faint">{hint}</p>
      ) : null}
    </div>
  );
}

export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  surface?: 'subtle' | 'surface';
}

export function PasswordInput({
  label,
  error,
  surface = 'subtle',
  className = '',
  id,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const surfaceClass = surface === 'surface' ? 'bg-surface' : 'bg-subtle';

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="block text-xs font-medium text-ink-muted"
        >
          {label}
        </label>
      ) : null}
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          className={[
            'w-full h-10 pl-3 pr-10 rounded-lg border text-sm text-ink placeholder:text-ink-faint',
            'transition-colors duration-150 focus:outline-none focus:border-line-focus',
            error ? 'border-danger-line' : 'border-line',
            surfaceClass,
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 rounded-sm inline-flex items-center justify-center text-ink-muted hover:bg-hover hover:text-ink-strong transition-colors cursor-pointer"
        >
          {visible ? (
            <EyeOff size={15} strokeWidth={1.75} />
          ) : (
            <Eye size={15} strokeWidth={1.75} />
          )}
        </button>
      </div>
      {error ? <p className="text-xs text-danger-muted">{error}</p> : null}
    </div>
  );
}

export interface TextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  surface?: 'subtle' | 'surface';
}

export function TextArea({
  label,
  error,
  surface = 'subtle',
  className = '',
  id,
  ...props
}: TextAreaProps) {
  const surfaceClass = surface === 'surface' ? 'bg-surface' : 'bg-subtle';

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="block text-xs font-medium text-ink-muted"
        >
          {label}
        </label>
      ) : null}
      <textarea
        id={id}
        className={[
          'w-full min-h-24 p-3 rounded-lg border text-sm text-ink placeholder:text-ink-faint',
          'transition-colors duration-150 focus:outline-none focus:border-line-focus',
          error ? 'border-danger-line' : 'border-line',
          surfaceClass,
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {error ? (
        <p className="text-xs text-danger-muted">{error}</p>
      ) : null}
    </div>
  );
}
