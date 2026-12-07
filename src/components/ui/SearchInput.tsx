import { useRef, type InputHTMLAttributes } from 'react';
import { Search, X } from 'lucide-react';

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  surface?: 'subtle' | 'surface';
  showShortcutHint?: boolean;
}

export function SearchInput({
  value,
  onChange,
  surface = 'subtle',
  showShortcutHint = true,
  placeholder = 'Search...',
  className = '',
  ...props
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const surfaceClasses =
    surface === 'surface' ? 'bg-surface' : 'bg-subtle';

  return (
    <div className={['relative w-full', className].filter(Boolean).join(' ')}>
      <Search
        size={16}
        strokeWidth={1.75}
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        data-search-input="true"
        className={[
          'w-full h-10 pl-9 pr-14 rounded-lg border border-line text-sm text-ink placeholder:text-ink-faint',
          'transition-colors duration-150 focus:outline-none focus:border-line-focus',
          surfaceClasses,
        ].join(' ')}
        {...props}
      />
      {value.length > 0 ? (
        <button
          type="button"
          onClick={() => {
            onChange('');
            inputRef.current?.focus();
          }}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-sm text-ink-faint hover:bg-hover hover:text-ink-strong transition-colors cursor-pointer"
        >
          <X size={14} strokeWidth={1.75} />
        </button>
      ) : showShortcutHint ? (
        <kbd
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center px-1.5 py-0.5 rounded-sm border border-line-strong bg-surface font-mono text-2xs tabular-nums text-ink-faint"
        >
          /
        </kbd>
      ) : null}
    </div>
  );
}
