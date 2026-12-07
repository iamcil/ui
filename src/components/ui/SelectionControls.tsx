import { useId } from 'react';
import { Check, Minus } from 'lucide-react';
import type { SelectOption } from '../../types';

export interface CheckboxProps {
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export function Checkbox({
  checked,
  indeterminate = false,
  onChange,
  label,
  description,
  disabled = false,
}: CheckboxProps) {
  const id = useId();
  const isActive = checked || indeterminate;

  return (
    <label
      htmlFor={id}
      className={[
        'relative inline-flex items-start gap-2.5 select-none',
        disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer',
      ].join(' ')}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={[
          'mt-0.5 h-4 w-4 rounded-xs border inline-flex items-center justify-center shrink-0 transition-colors duration-150',
          'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-line-focus',
          isActive
            ? 'bg-accent border-transparent text-accent-fg'
            : 'bg-surface border-line-strong text-transparent hover:border-line-focus',
        ].join(' ')}
      >
        {indeterminate ? (
          <Minus size={11} strokeWidth={2.25} />
        ) : checked ? (
          <Check size={11} strokeWidth={2.25} />
        ) : null}
      </span>
      {label || description ? (
        <span className="min-w-0">
          {label ? (
            <span className="block text-sm text-ink-strong leading-5">
              {label}
            </span>
          ) : null}
          {description ? (
            <span className="block text-xs text-ink-subtle leading-4">
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </label>
  );
}

export interface RadioGroupProps<T extends string = string> {
  options: SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  name?: string;
  orientation?: 'vertical' | 'horizontal';
}

export function RadioGroup<T extends string = string>({
  options,
  value,
  onChange,
  name,
  orientation = 'vertical',
}: RadioGroupProps<T>) {
  const generatedName = useId();
  const groupName = name ?? generatedName;

  return (
    <div
      role="radiogroup"
      className={
        orientation === 'horizontal'
          ? 'flex flex-wrap items-center gap-4'
          : 'space-y-2.5'
      }
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <label
            key={opt.value}
            className="relative inline-flex items-start gap-2.5 cursor-pointer select-none"
          >
            <input
              type="radio"
              name={groupName}
              value={opt.value}
              checked={selected}
              onChange={() => onChange(opt.value)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className={[
                'mt-0.5 h-4 w-4 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors duration-150',
                'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-line-focus',
                selected
                  ? 'border-line-focus bg-surface'
                  : 'border-line-strong bg-surface',
              ].join(' ')}
            >
              {selected ? (
                <span className="h-2 w-2 rounded-full bg-accent" />
              ) : null}
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-ink-strong leading-5">
                {opt.label}
              </span>
              {opt.description ? (
                <span className="block text-xs text-ink-subtle leading-4">
                  {opt.description}
                </span>
              ) : null}
            </span>
          </label>
        );
      })}
    </div>
  );
}

export interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      {label || description ? (
        <div className="min-w-0">
          {label ? (
            <p className="text-sm font-medium text-ink-strong">{label}</p>
          ) : null}
          {description ? (
            <p className="text-xs text-ink-subtle">{description}</p>
          ) : null}
        </div>
      ) : null}

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label ?? 'Toggle switch'}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={[
          'relative inline-flex h-6 w-11 shrink-0 rounded-full border transition-colors duration-150 cursor-pointer',
          'disabled:opacity-45 disabled:cursor-not-allowed',
          checked
            ? 'bg-accent border-transparent'
            : 'bg-subtle border-line-strong',
        ].join(' ')}
      >
        <span
          aria-hidden="true"
          className={[
            'pointer-events-none inline-block h-4 w-4 rounded-full transition-transform duration-150 mt-[3px]',
            checked
              ? 'translate-x-5.5 bg-accent-fg'
              : 'translate-x-1 bg-ink-muted',
          ].join(' ')}
        />
      </button>
    </div>
  );
}
