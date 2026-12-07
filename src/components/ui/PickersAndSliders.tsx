import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Upload,
  X,
} from 'lucide-react';
import { IconButton } from './IconButton';

/* ── DatePicker ───────────────────────────────────────────────────────────── */

export interface DatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (value: string) => void;
  label?: string;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function parseIsoDate(iso: string): Date {
  const parts = iso.split('-').map(Number);
  if (parts.length === 3 && !parts.some(Number.isNaN)) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date();
}

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function DatePicker({ value, onChange, label }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const parsed = parseIsoDate(value);
  const [viewYear, setViewYear] = useState(parsed.getFullYear());
  const [viewMonth, setViewMonth] = useState(parsed.getMonth());
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  const firstDayOffset = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: Array<number | null> = [
    ...Array.from({ length: firstDayOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  return (
    <div ref={rootRef} className="relative">
      {label ? (
        <span className="block mb-1.5 text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full h-10 px-3 rounded-lg border border-line bg-surface hover:bg-hover flex items-center justify-between gap-2 text-sm font-mono tabular-nums text-ink cursor-pointer transition-colors"
      >
        <span>{value || 'YYYY-MM-DD'}</span>
        <Calendar size={15} strokeWidth={1.75} className="text-ink-subtle" />
      </button>

      {open ? (
        <div className="absolute left-0 top-full mt-1.5 z-40 w-72 p-3 rounded-xl border border-line bg-surface-glass backdrop-blur-md space-y-3">
          <div className="flex items-center justify-between">
            <IconButton
              variant="ghost"
              size="sm"
              label="Previous month"
              onClick={() => shiftMonth(-1)}
            >
              <ChevronLeft size={14} strokeWidth={1.75} />
            </IconButton>
            <span className="font-display text-xs font-semibold text-ink-strong">
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <IconButton
              variant="ghost"
              size="sm"
              label="Next month"
              onClick={() => shiftMonth(1)}
            >
              <ChevronRight size={14} strokeWidth={1.75} />
            </IconButton>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((day) => (
              <span
                key={day}
                className="font-mono text-2xs text-ink-faint py-1"
              >
                {day}
              </span>
            ))}
            {cells.map((day, idx) => {
              if (day === null) {
                return <span key={`empty-${idx}`} />;
              }
              const cellIso = toIsoDate(new Date(viewYear, viewMonth, day));
              const isSelected = cellIso === value;
              return (
                <button
                  key={cellIso}
                  type="button"
                  onClick={() => {
                    onChange(cellIso);
                    setOpen(false);
                  }}
                  className={[
                    'h-8 rounded-md font-mono text-xs tabular-nums transition-colors cursor-pointer',
                    isSelected
                      ? 'bg-accent text-accent-fg font-medium'
                      : 'text-ink-secondary hover:bg-hover hover:text-ink-strong',
                  ].join(' ')}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ── TimePicker ───────────────────────────────────────────────────────────── */

export interface TimePickerProps {
  value: string; // HH:MM
  onChange: (value: string) => void;
  label?: string;
}

const TIME_SLOTS = Array.from({ length: 24 * 2 }, (_, idx) => {
  const h = String(Math.floor(idx / 2)).padStart(2, '0');
  const m = idx % 2 === 0 ? '00' : '30';
  return `${h}:${m}`;
});

export function TimePicker({ value, onChange, label }: TimePickerProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      {label ? (
        <span className="block mb-1.5 text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full h-10 px-3 rounded-lg border border-line bg-surface hover:bg-hover flex items-center justify-between gap-2 text-sm font-mono tabular-nums text-ink cursor-pointer transition-colors"
      >
        <span>{value || '09:00'}</span>
        <Clock size={15} strokeWidth={1.75} className="text-ink-subtle" />
      </button>

      {open ? (
        <ul
          role="listbox"
          className="absolute left-0 top-full mt-1.5 z-40 w-full max-h-52 overflow-y-auto p-1 rounded-lg border border-line bg-surface-glass backdrop-blur-md"
        >
          {TIME_SLOTS.map((slot) => {
            const active = slot === value;
            return (
              <li key={slot} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(slot);
                    setOpen(false);
                  }}
                  className={[
                    'w-full px-2.5 py-1.5 rounded-md text-left font-mono text-xs tabular-nums transition-colors cursor-pointer',
                    active
                      ? 'bg-hover-strong text-ink-strong font-medium'
                      : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
                  ].join(' ')}
                >
                  {slot}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

/* ── ColorPicker ──────────────────────────────────────────────────────────── */

const MONOCHROME_SWATCHES = [
  '#ffffff',
  '#f5f5f5',
  '#e5e5e5',
  '#a3a3a3',
  '#525252',
  '#262626',
  '#171717',
  '#0a0a0a',
];

export interface ColorPickerProps {
  value: string;
  onChange: (hex: string) => void;
  label?: string;
}

export function ColorPicker({ value, onChange, label }: ColorPickerProps) {
  return (
    <div className="space-y-2">
      {label ? (
        <span className="block text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}

      <div className="flex items-center gap-2">
        <label className="relative h-10 w-10 rounded-lg border border-line overflow-hidden shrink-0 cursor-pointer">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-label="Pick custom color"
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
          <span
            className="block w-full h-full"
            style={{ backgroundColor: value }}
          />
        </label>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Hex color value"
          className="h-10 w-28 px-3 rounded-lg border border-line bg-subtle font-mono text-xs tabular-nums text-ink focus:outline-none focus:border-line-focus"
        />

        <div className="flex flex-wrap items-center gap-1.5">
          {MONOCHROME_SWATCHES.map((swatch) => {
            const active = value.toLowerCase() === swatch;
            return (
              <button
                key={swatch}
                type="button"
                aria-label={`Select ${swatch}`}
                onClick={() => onChange(swatch)}
                style={{ backgroundColor: swatch }}
                className={[
                  'h-6 w-6 rounded-sm border transition-transform cursor-pointer',
                  active
                    ? 'border-line-focus scale-110'
                    : 'border-line hover:scale-105',
                ].join(' ')}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── FileUpload ───────────────────────────────────────────────────────────── */

export interface UploadedFileItem {
  id: string;
  name: string;
  size: number;
}

export interface FileUploadProps {
  files: UploadedFileItem[];
  onAddFiles: (files: UploadedFileItem[]) => void;
  onRemoveFile: (id: string) => void;
  label?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileUpload({
  files,
  onAddFiles,
  onRemoveFile,
  label,
}: FileUploadProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileList = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const added: UploadedFileItem[] = Array.from(list).map((f, idx) => ({
      id: `${Date.now()}-${idx}-${f.name}`,
      name: f.name,
      size: f.size,
    }));
    onAddFiles(added);
  };

  return (
    <div className="space-y-2.5">
      {label ? (
        <span className="block text-xs font-medium text-ink-muted">
          {label}
        </span>
      ) : null}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFileList(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={[
          'rounded-xl border border-dashed p-5 text-center transition-colors cursor-pointer',
          dragging
            ? 'border-line-focus bg-hover'
            : 'border-line-strong bg-faint hover:bg-hover',
        ].join(' ')}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => handleFileList(e.target.files)}
        />
        <Upload
          size={18}
          strokeWidth={1.75}
          className="mx-auto text-ink-muted"
        />
        <p className="mt-2 text-xs font-medium text-ink-strong">
          Drop files here or click to browse
        </p>
        <p className="mt-0.5 text-2xs font-mono text-ink-subtle">
          Any file format · Client-side preview
        </p>
      </div>

      {files.length > 0 ? (
        <ul className="divide-y divide-line-subtle rounded-lg border border-line bg-surface">
          {files.map((file) => (
            <li
              key={file.id}
              className="px-3 py-2 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText
                  size={14}
                  strokeWidth={1.75}
                  className="text-ink-subtle shrink-0"
                />
                <span className="text-xs text-ink-strong truncate">
                  {file.name}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-2xs tabular-nums text-ink-subtle">
                  {formatBytes(file.size)}
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => onRemoveFile(file.id)}
                  className="h-6 w-6 rounded-sm inline-flex items-center justify-center text-ink-faint hover:bg-hover hover:text-ink-strong cursor-pointer"
                >
                  <X size={12} strokeWidth={1.75} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/* ── RangeSlider ──────────────────────────────────────────────────────────── */

export interface RangeSliderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  label?: string;
  onChange: (value: number) => void;
}

export function RangeSlider({
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  label,
  onChange,
}: RangeSliderProps) {
  const percent = ((value - min) / Math.max(1, max - min)) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        {label ? (
          <span className="text-xs font-medium text-ink-muted">{label}</span>
        ) : (
          <span />
        )}
        <span className="font-mono text-xs tabular-nums text-ink-strong">
          {value}
          {unit}
        </span>
      </div>

      <div className="relative h-5 flex items-center">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="peer absolute inset-0 z-10 w-full opacity-0 cursor-pointer"
          aria-label={label ?? 'Range slider'}
        />
        <div className="w-full h-1.5 rounded-full bg-subtle border border-line-subtle overflow-hidden">
          <div
            className="h-full bg-accent"
            style={{ width: `${percent}%` }}
          />
        </div>
        <span
          aria-hidden="true"
          style={{ left: `calc(${percent}% - 8px)` }}
          className="pointer-events-none absolute h-4 w-4 rounded-full bg-surface border-2 border-line-focus peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-line-focus"
        />
      </div>

      <div className="flex justify-between font-mono text-2xs tabular-nums text-ink-faint">
        <span>
          {min}
          {unit}
        </span>
        <span>
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
}
