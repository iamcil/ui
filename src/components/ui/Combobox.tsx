import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import type { SelectOption } from '../../types';

export interface ComboboxProps<T extends string = string> {
  options: SelectOption<T>[];
  value: T | '';
  onChange: (value: T | '') => void;
  label?: string;
  placeholder?: string;
  emptyText?: string;
  className?: string;
}

export function Combobox<T extends string = string>({
  options,
  value,
  onChange,
  label,
  placeholder = 'Type to filter...',
  emptyText = 'No matching options',
  className = '',
}: ComboboxProps<T>) {
  const selected = options.find((o) => o.value === value);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(selected?.label ?? '');
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || (selected && query === selected.label)) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query, selected]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery(selected?.label ?? '');
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
        setQuery(selected?.label ?? '');
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open, selected]);

  return (
    <div
      ref={rootRef}
      className={['relative w-full', className].filter(Boolean).join(' ')}
    >
      {label ? (
        <span className="block mb-1.5 text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}

      <div className="relative">
        <input
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          value={query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          className="w-full h-10 pl-3 pr-14 rounded-lg border border-line bg-subtle text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-line-focus transition-colors"
        />

        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
          {query ? (
            <button
              type="button"
              aria-label="Clear selection"
              onClick={() => {
                setQuery('');
                onChange('');
                setOpen(true);
              }}
              className="h-6 w-6 rounded-sm inline-flex items-center justify-center text-ink-faint hover:bg-hover hover:text-ink-strong cursor-pointer"
            >
              <X size={13} strokeWidth={1.75} />
            </button>
          ) : null}
          <button
            type="button"
            aria-label="Toggle options"
            onClick={() => setOpen((v) => !v)}
            className="h-6 w-6 rounded-sm inline-flex items-center justify-center text-ink-subtle hover:bg-hover hover:text-ink-strong cursor-pointer"
          >
            <ChevronDown
              size={14}
              strokeWidth={1.75}
              className={open ? 'rotate-180 transition-transform' : 'transition-transform'}
            />
          </button>
        </div>
      </div>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute z-40 mt-1.5 w-full max-h-56 overflow-y-auto p-1 rounded-lg border border-line bg-surface-glass backdrop-blur-md"
        >
          {filtered.length === 0 ? (
            <li className="px-2.5 py-2 text-xs text-ink-subtle">{emptyText}</li>
          ) : (
            filtered.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setQuery(opt.label);
                      setOpen(false);
                    }}
                    className={[
                      'w-full px-2.5 py-2 rounded-md text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer',
                      isSelected
                        ? 'bg-hover-strong text-ink-strong font-medium'
                        : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
                    ].join(' ')}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected ? (
                      <Check size={13} strokeWidth={1.75} className="shrink-0" />
                    ) : null}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      ) : null}
    </div>
  );
}
