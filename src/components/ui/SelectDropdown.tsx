import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import type { SelectOption } from '../../types';

export interface SelectDropdownProps<T extends string = string> {
  options: SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
  placeholder?: string;
  className?: string;
  align?: 'left' | 'right';
}

export function SelectDropdown<T extends string = string>({
  options,
  value,
  onChange,
  label,
  placeholder = 'Select option',
  className = '',
  align = 'left',
}: SelectDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={['relative inline-block', className].filter(Boolean).join(' ')}
    >
      {label ? (
        <span className="block mb-1.5 text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        className={[
          'w-full h-10 px-3 rounded-lg border border-line bg-surface text-sm text-ink',
          'inline-flex items-center justify-between gap-2.5 transition-colors duration-150 cursor-pointer',
          'hover:bg-hover focus-visible:outline-none focus-visible:border-line-focus',
        ].join(' ')}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          size={15}
          strokeWidth={1.75}
          className={[
            'text-ink-subtle shrink-0 transition-transform duration-150',
            open ? 'rotate-180' : '',
          ].join(' ')}
        />
      </button>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          className={[
            'absolute z-40 mt-1.5 min-w-full w-max max-w-xs p-1 rounded-lg border border-line bg-surface-glass backdrop-blur-md',
            align === 'right' ? 'right-0' : 'left-0',
          ].join(' ')}
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
              >
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={[
                    'w-full px-2.5 py-2 rounded-md text-left text-xs flex items-center justify-between gap-3 transition-colors duration-100 cursor-pointer',
                    isSelected
                      ? 'bg-hover-strong text-ink-strong font-medium'
                      : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
                  ].join(' ')}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected ? (
                    <Check
                      size={14}
                      strokeWidth={1.75}
                      className="text-ink-strong shrink-0"
                    />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
