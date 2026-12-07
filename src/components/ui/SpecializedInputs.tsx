import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowDown, ArrowUp, Eraser, GripVertical } from 'lucide-react';
import { Button } from './Button';
import { IconButton } from './IconButton';
import { SelectDropdown } from './SelectDropdown';

/* ── PhoneInput ───────────────────────────────────────────────────────────── */

const COUNTRIES = [
  { value: '+1', label: 'US (+1)' },
  { value: '+44', label: 'UK (+44)' },
  { value: '+81', label: 'JP (+81)' },
  { value: '+49', label: 'DE (+49)' },
  { value: '+61', label: 'AU (+61)' },
];

function formatPhoneNumber(digits: string, code: string): string {
  const clean = digits.replace(/\D/g, '').slice(0, 11);
  if (code === '+1') {
    if (clean.length <= 3) return clean;
    if (clean.length <= 6) return `(${clean.slice(0, 3)}) ${clean.slice(3)}`;
    return `(${clean.slice(0, 3)}) ${clean.slice(3, 6)}-${clean.slice(6, 10)}`;
  }
  return clean.replace(/(\d{3,4})(?=\d)/g, '$1 ').trim();
}

export function PhoneInput({ label = 'Phone Number' }: { label?: string }) {
  const [countryCode, setCountryCode] = useState('+1');
  const [rawDigits, setRawDigits] = useState('4155550192');

  const formatted = formatPhoneNumber(rawDigits, countryCode);
  const e164 = `${countryCode}${rawDigits.replace(/\D/g, '')}`;

  return (
    <div className="space-y-2">
      <span className="block text-xs font-medium text-ink-muted">{label}</span>
      <div className="flex items-center gap-2">
        <SelectDropdown
          options={COUNTRIES}
          value={countryCode}
          onChange={setCountryCode}
          className="w-32 shrink-0"
        />
        <input
          type="tel"
          value={formatted}
          onChange={(e) =>
            setRawDigits(e.target.value.replace(/\D/g, '').slice(0, 11))
          }
          placeholder="(415) 555-0192"
          aria-label={label}
          className="flex-1 h-10 px-3 rounded-lg border border-line bg-subtle font-mono text-sm tabular-nums text-ink focus:outline-none focus:border-line-focus"
        />
      </div>
      <p className="font-mono text-2xs tabular-nums text-ink-faint">
        E.164: {e164}
      </p>
    </div>
  );
}

/* ── CurrencyInput ────────────────────────────────────────────────────────── */

const CURRENCIES = [
  { value: 'USD', label: 'USD ($)', symbol: '$', decimals: 2, locale: 'en-US' },
  { value: 'EUR', label: 'EUR (€)', symbol: '€', decimals: 2, locale: 'de-DE' },
  { value: 'GBP', label: 'GBP (£)', symbol: '£', decimals: 2, locale: 'en-GB' },
  { value: 'JPY', label: 'JPY (¥)', symbol: '¥', decimals: 0, locale: 'ja-JP' },
];

export function CurrencyInput({ label = 'Amount' }: { label?: string }) {
  const [currency, setCurrency] = useState('USD');
  const [rawInput, setRawInput] = useState('1250.50');

  const cfg = CURRENCIES.find((c) => c.value === currency) ?? CURRENCIES[0];
  const numeric = Number.parseFloat(rawInput.replace(/[^0-9.]/g, '')) || 0;
  const formatted = new Intl.NumberFormat(cfg.locale, {
    style: 'currency',
    currency: cfg.value,
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  }).format(numeric);

  return (
    <div className="space-y-2">
      <span className="block text-xs font-medium text-ink-muted">{label}</span>
      <div className="flex items-center gap-2">
        <SelectDropdown
          options={CURRENCIES.map((c) => ({ value: c.value, label: c.label }))}
          value={currency}
          onChange={(next) => {
            setCurrency(next);
            const nextCfg = CURRENCIES.find((c) => c.value === next);
            if (nextCfg?.decimals === 0) {
              setRawInput(String(Math.round(numeric)));
            }
          }}
          className="w-32 shrink-0"
        />
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-ink-subtle">
            {cfg.symbol}
          </span>
          <input
            type="text"
            inputMode="decimal"
            value={rawInput}
            onChange={(e) => {
              const pattern = cfg.decimals === 0 ? /[^0-9]/g : /[^0-9.]/g;
              const cleaned = e.target.value.replace(pattern, '');
              setRawInput(cleaned);
            }}
            onBlur={() => {
              setRawInput(numeric.toFixed(cfg.decimals));
            }}
            aria-label={label}
            className="w-full h-10 pl-8 pr-3 rounded-lg border border-line bg-subtle font-mono text-sm tabular-nums text-ink focus:outline-none focus:border-line-focus"
          />
        </div>
      </div>
      <p className="font-mono text-2xs tabular-nums text-ink-faint">
        Locale formatted: {formatted}
      </p>
    </div>
  );
}

/* ── SignaturePad ─────────────────────────────────────────────────────────── */

export function SignaturePad() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [hasStroke, setHasStroke] = useState(false);
  const [savedPreview, setSavedPreview] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 2;
    }
  }, []);

  const getPoint = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const getStrokeColor = () => {
    const token = getComputedStyle(document.documentElement)
      .getPropertyValue('--text-primary')
      .trim();
    return token || 'currentColor';
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = getPoint(e);
    ctx.strokeStyle = getStrokeColor();
    ctx.beginPath();
    ctx.moveTo(x, y);
    drawingRef.current = true;
    setHasStroke(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const clearPad = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasStroke(false);
    setSavedPreview(null);
  };

  const capturePng = () => {
    if (!canvasRef.current || !hasStroke) return;
    setSavedPreview(canvasRef.current.toDataURL('image/png'));
  };

  return (
    <div className="space-y-3">
      <div className="relative rounded-xl border border-line bg-subtle overflow-hidden">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-40 touch-none cursor-crosshair block"
        />
        {!hasStroke ? (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-xs text-ink-faint">
            Sign here using mouse or touch
          </span>
        ) : null}
        <div className="pointer-events-none absolute inset-x-6 bottom-6 border-b border-dashed border-line-strong" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={clearPad}
            leftIcon={<Eraser size={13} strokeWidth={1.75} />}
          >
            Clear
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={!hasStroke}
            onClick={capturePng}
          >
            Capture PNG
          </Button>
        </div>

        {savedPreview ? (
          <span className="font-mono text-2xs text-ink-subtle">
            Signature captured ({Math.round(savedPreview.length / 1024)} KB)
          </span>
        ) : null}
      </div>
    </div>
  );
}

/* ── SortableList (Drag & Drop + Accessible Reorder) ──────────────────────── */

export interface SortableItem {
  id: string;
  title: string;
  tag: string;
}

const INITIAL_SORTABLE: SortableItem[] = [
  { id: 's1', title: 'Audit light & dark surface tokens', tag: 'P0' },
  { id: 's2', title: 'Verify keyboard focus outlines', tag: 'P1' },
  { id: 's3', title: 'Test relative GitHub Pages asset paths', tag: 'P1' },
  { id: 's4', title: 'Publish v1.0.0 release tag', tag: 'P2' },
];

export function SortableList() {
  const [items, setItems] = useState<SortableItem[]>(INITIAL_SORTABLE);
  const [dragId, setDragId] = useState<string | null>(null);

  const moveItem = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= items.length || fromIdx === toIdx) return;
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      return next;
    });
  };

  return (
    <ul className="divide-y divide-line-subtle rounded-xl border border-line bg-surface">
      {items.map((item, idx) => (
        <li
          key={item.id}
          draggable
          onDragStart={() => setDragId(item.id)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => {
            if (!dragId || dragId === item.id) return;
            const fromIdx = items.findIndex((x) => x.id === dragId);
            moveItem(fromIdx, idx);
            setDragId(null);
          }}
          onDragEnd={() => setDragId(null)}
          className={[
            'px-4 py-3 flex items-center justify-between gap-3 transition-colors',
            dragId === item.id ? 'bg-subtle opacity-60' : 'hover:bg-hover',
          ].join(' ')}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="text-ink-faint cursor-grab active:cursor-grabbing shrink-0"
              aria-hidden="true"
            >
              <GripVertical size={15} strokeWidth={1.75} />
            </span>
            <span className="font-mono text-2xs tabular-nums text-ink-faint w-5 shrink-0">
              0{idx + 1}
            </span>
            <span className="text-sm text-ink-strong truncate">
              {item.title}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="font-mono text-2xs px-1.5 py-0.5 rounded-sm bg-muted border border-line text-ink-secondary mr-1">
              {item.tag}
            </span>
            <IconButton
              variant="ghost"
              size="xs"
              label={`Move ${item.title} up`}
              disabled={idx === 0}
              onClick={() => moveItem(idx, idx - 1)}
            >
              <ArrowUp size={12} strokeWidth={1.75} />
            </IconButton>
            <IconButton
              variant="ghost"
              size="xs"
              label={`Move ${item.title} down`}
              disabled={idx === items.length - 1}
              onClick={() => moveItem(idx, idx + 1)}
            >
              <ArrowDown size={12} strokeWidth={1.75} />
            </IconButton>
          </div>
        </li>
      ))}
    </ul>
  );
}
