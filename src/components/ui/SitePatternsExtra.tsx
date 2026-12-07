import { useState, type FormEvent } from 'react';
import {
  Bell,
  Check,
  CreditCard,
  FileText,
  MessageSquare,
  Minus,
  Plus,
  Receipt,
  Search,
  Send,
} from 'lucide-react';
import { Avatar } from './DataDisplay';
import { TextInput } from './FormField';
import { IconButton } from './IconButton';
import { Button } from './Button';
import { SegmentedControl } from './SegmentedControl';
import { StatusBadge } from './StatusBadge';

/* ── 1. Plan Comparison Matrix ────────────────────────────────────────────── */

interface ComparisonRow {
  feature: string;
  category: string;
  starter: boolean | string;
  studio: boolean | string;
  org: boolean | string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: 'Foundation',
    feature: 'Monochrome CSS Tokens (Light & Dark)',
    starter: true,
    studio: true,
    org: true,
  },
  {
    category: 'Foundation',
    feature: 'UI Primitives & Site Patterns',
    starter: '46',
    studio: '62',
    org: '62+',
  },
  {
    category: 'Foundation',
    feature: 'Custom Brand Token Overrides',
    starter: false,
    studio: true,
    org: true,
  },
  {
    category: 'Deployment',
    feature: 'Static GitHub Pages Export',
    starter: true,
    studio: true,
    org: true,
  },
  {
    category: 'Deployment',
    feature: 'Team Seats Included',
    starter: '1',
    studio: '10',
    org: 'Unlimited',
  },
  {
    category: 'Deployment',
    feature: 'SSO & Audit Trail Support',
    starter: false,
    studio: false,
    org: true,
  },
];

function MatrixCell({ value }: { value: boolean | string }) {
  if (typeof value === 'string') {
    return (
      <span className="font-mono text-xs tabular-nums text-ink-strong">
        {value}
      </span>
    );
  }
  return value ? (
    <Check
      size={15}
      strokeWidth={1.75}
      aria-label="Included"
      className="mx-auto text-ink-strong"
    />
  ) : (
    <Minus
      size={14}
      strokeWidth={1.75}
      aria-label="Not included"
      className="mx-auto text-ink-dim"
    />
  );
}

export function ComparisonMatrixSpecimen() {
  const [diffOnly, setDiffOnly] = useState<'all' | 'diff'>('all');

  const visibleRows = COMPARISON_ROWS.filter((row) => {
    if (diffOnly === 'all') return true;
    return !(row.starter === row.studio && row.studio === row.org);
  });

  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden">
      <div className="px-5 py-4 border-b border-line flex flex-wrap items-center justify-between gap-3 bg-faint">
        <span className="font-display text-sm font-semibold text-ink-strong">
          Tier Feature Matrix
        </span>
        <SegmentedControl
          value={diffOnly}
          onChange={setDiffOnly}
          options={[
            { value: 'all', label: 'All features' },
            { value: 'diff', label: 'Differences' },
          ]}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-line bg-sidebar">
              <th className="py-3 px-5 font-mono text-2xs uppercase tracking-wider text-ink-faint">
                Capability
              </th>
              <th className="py-3 px-4 text-center font-display text-xs font-semibold text-ink-strong">
                Starter
              </th>
              <th className="py-3 px-4 text-center font-display text-xs font-semibold text-ink-strong bg-hover/60">
                Studio
              </th>
              <th className="py-3 px-4 text-center font-display text-xs font-semibold text-ink-strong">
                Organization
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-subtle">
            {visibleRows.map((row) => (
              <tr key={row.feature} className="hover:bg-hover/40 transition-colors">
                <td className="py-3.5 px-5">
                  <span className="block text-xs font-medium text-ink-strong">
                    {row.feature}
                  </span>
                  <span className="font-mono text-2xs text-ink-faint">
                    {row.category}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-center">
                  <MatrixCell value={row.starter} />
                </td>
                <td className="py-3.5 px-4 text-center bg-hover/40">
                  <MatrixCell value={row.studio} />
                </td>
                <td className="py-3.5 px-4 text-center">
                  <MatrixCell value={row.org} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── 2. FAQ Section ───────────────────────────────────────────────────────── */

const FAQ_ENTRIES = [
  {
    id: 'faq-1',
    topic: 'Tokens',
    q: 'How do Light and Dark themes switch without flash?',
    a: 'Semantic CSS custom properties live inside :root and .dark in index.css, toggled synchronously via the .dark class on document.documentElement.',
  },
  {
    id: 'faq-2',
    topic: 'Deployment',
    q: 'Does the build work on GitHub Pages subpaths?',
    a: 'Yes. Vite sets base: "./" so all scripts, fonts, and asset URLs resolve cleanly regardless of repository subpath.',
  },
  {
    id: 'faq-3',
    topic: 'Tokens',
    q: 'Why are card shadows omitted throughout the library?',
    a: 'Structure relies on crisp 1px hairline borders, subtle luminance steps, and generous whitespace rather than blur shadows.',
  },
  {
    id: 'faq-4',
    topic: 'Licensing',
    q: 'Can components be copied individually into existing apps?',
    a: 'Yes. Every component uses standard React 19, Tailwind CSS v4 utilities, and Lucide icons with zero external runtime bloat.',
  },
];

export function FaqSectionSpecimen() {
  const [topic, setTopic] = useState<'All' | 'Tokens' | 'Deployment' | 'Licensing'>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string>('faq-1');

  const filtered = FAQ_ENTRIES.filter((entry) => {
    const matchTopic = topic === 'All' || entry.topic === topic;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      entry.q.toLowerCase().includes(q) ||
      entry.a.toLowerCase().includes(q);
    return matchTopic && matchQuery;
  });

  return (
    <div className="rounded-xl border border-line bg-surface p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-xs">
          <Search
            size={14}
            strokeWidth={1.75}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
            aria-label="Search FAQ"
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-line bg-subtle text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-line-focus"
          />
        </div>

        <SegmentedControl
          value={topic}
          onChange={setTopic}
          options={[
            { value: 'All', label: 'All' },
            { value: 'Tokens', label: 'Tokens' },
            { value: 'Deployment', label: 'Deploy' },
            { value: 'Licensing', label: 'License' },
          ]}
        />
      </div>

      <div className="divide-y divide-line-subtle border-t border-line-subtle">
        {filtered.length === 0 ? (
          <p className="py-6 text-xs text-ink-subtle">
            No questions match &ldquo;{query}&rdquo;.
          </p>
        ) : (
          filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm font-medium text-ink-strong">
                    {item.q}
                  </span>
                  <span className="h-6 w-6 rounded-md border border-line bg-faint inline-flex items-center justify-center shrink-0 text-ink-muted">
                    {isOpen ? (
                      <Minus size={13} strokeWidth={1.75} />
                    ) : (
                      <Plus size={13} strokeWidth={1.75} />
                    )}
                  </span>
                </button>
                {isOpen ? (
                  <p className="mt-2.5 pr-10 text-xs leading-6 text-ink-muted">
                    {item.a}
                  </p>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

/* ── 3. Comment & Chat Thread ─────────────────────────────────────────────── */

interface CommentMessage {
  id: string;
  author: string;
  initials: string;
  time: string;
  body: string;
  votes: number;
  voted?: boolean;
  replies?: CommentMessage[];
}

const INITIAL_COMMENTS: CommentMessage[] = [
  {
    id: 'c1',
    author: 'Mina Sato',
    initials: 'MS',
    time: '09:42',
    body: 'Verified that Modal and SelectDropdown restore focus back to the trigger on Esc.',
    votes: 4,
    replies: [
      {
        id: 'c1-r1',
        author: 'Alex Lin',
        initials: 'AL',
        time: '09:48',
        body: 'Confirmed in dark mode as well. Tabular numerals look crisp in the pricing grid.',
        votes: 2,
      },
    ],
  },
];

export function CommentThreadSpecimen() {
  const [comments, setComments] = useState<CommentMessage[]>(INITIAL_COMMENTS);
  const [draft, setDraft] = useState('');

  const toggleVote = (targetId: string) => {
    const mapMsg = (msg: CommentMessage): CommentMessage => ({
      ...msg,
      ...(msg.id === targetId
        ? {
            voted: !msg.voted,
            votes: msg.voted ? msg.votes - 1 : msg.votes + 1,
          }
        : {}),
      replies: msg.replies?.map(mapMsg),
    });
    setComments((prev) => prev.map(mapMsg));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setComments((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        author: 'You',
        initials: 'YO',
        time: 'Just now',
        body: trimmed,
        votes: 1,
        voted: true,
      },
    ]);
    setDraft('');
  };

  return (
    <div className="rounded-xl border border-line bg-surface p-6 space-y-6">
      <div className="space-y-5">
        {comments.map((comment) => (
          <div key={comment.id} className="space-y-3">
            <div className="flex items-start gap-3">
              <Avatar initials={comment.initials} size="sm" />
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink-strong">
                    {comment.author}
                  </span>
                  <span className="font-mono text-2xs tabular-nums text-ink-faint">
                    {comment.time}
                  </span>
                </div>
                <p className="text-xs leading-5 text-ink-secondary">
                  {comment.body}
                </p>
                <div className="flex items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => toggleVote(comment.id)}
                    className={[
                      'h-6 px-2 rounded-md border font-mono text-2xs tabular-nums inline-flex items-center gap-1 cursor-pointer transition-colors',
                      comment.voted
                        ? 'border-line-focus bg-hover-strong text-ink-strong'
                        : 'border-line bg-faint text-ink-subtle hover:text-ink-strong',
                    ].join(' ')}
                  >
                    <span>+1</span>
                    <span>{comment.votes}</span>
                  </button>
                </div>
              </div>
            </div>

            {comment.replies && comment.replies.length > 0 ? (
              <div className="ml-8 pl-4 border-l border-line space-y-3">
                {comment.replies.map((reply) => (
                  <div key={reply.id} className="flex items-start gap-3">
                    <Avatar initials={reply.initials} size="xs" />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-ink-strong">
                          {reply.author}
                        </span>
                        <span className="font-mono text-2xs tabular-nums text-ink-faint">
                          {reply.time}
                        </span>
                      </div>
                      <p className="text-xs leading-5 text-ink-muted">
                        {reply.body}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleVote(reply.id)}
                        className={[
                          'h-6 px-2 rounded-md border font-mono text-2xs tabular-nums inline-flex items-center gap-1 cursor-pointer transition-colors',
                          reply.voted
                            ? 'border-line-focus bg-hover-strong text-ink-strong'
                            : 'border-line bg-faint text-ink-subtle hover:text-ink-strong',
                        ].join(' ')}
                      >
                        <span>+1</span>
                        <span>{reply.votes}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="pt-4 border-t border-line-subtle flex items-center gap-2"
      >
        <MessageSquare
          size={14}
          strokeWidth={1.75}
          className="text-ink-faint shrink-0"
        />
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a comment..."
          aria-label="New comment"
          className="flex-1 h-9 px-3 rounded-lg border border-line bg-subtle text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-line-focus"
        />
        <IconButton variant="solid" size="md" type="submit" label="Post comment">
          <Send size={13} strokeWidth={1.75} />
        </IconButton>
      </form>
    </div>
  );
}

/* ── 4. Notification Center / Inbox ───────────────────────────────────────── */

interface InboxNotice {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

const INITIAL_NOTICES: InboxNotice[] = [
  {
    id: 'n1',
    title: 'Production build deployed',
    detail: 'Static bundle published to gh-pages branch.',
    time: '4m ago',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Accessibility review passed',
    detail: 'Keyboard roving focus verified on dropdown primitives.',
    time: '32m ago',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Token snapshot archived',
    detail: 'v1.0.0 monochrome CSS variables locked.',
    time: '3h ago',
    unread: false,
  },
];

export function NotificationCenterSpecimen() {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [notices, setNotices] = useState<InboxNotice[]>(INITIAL_NOTICES);

  const unreadCount = notices.filter((n) => n.unread).length;
  const visible = notices.filter((n) => (filter === 'unread' ? n.unread : true));

  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden">
      <div className="px-5 py-3.5 border-b border-line bg-faint flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Bell size={15} strokeWidth={1.75} className="text-ink-strong" />
          <span className="font-display text-sm font-semibold text-ink-strong">
            Inbox
          </span>
          <StatusBadge variant="bordered">{unreadCount} unread</StatusBadge>
        </div>

        <div className="flex items-center gap-2">
          <SegmentedControl
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'All' },
              { value: 'unread', label: 'Unread' },
            ]}
          />
          <Button
            variant="outline"
            size="sm"
            disabled={unreadCount === 0}
            onClick={() =>
              setNotices((prev) => prev.map((n) => ({ ...n, unread: false })))
            }
          >
            Mark all read
          </Button>
        </div>
      </div>

      <div className="divide-y divide-line-subtle">
        {visible.length === 0 ? (
          <div className="py-8 text-center text-xs text-ink-subtle">
            You are completely caught up.
          </div>
        ) : (
          visible.map((notice) => (
            <button
              key={notice.id}
              type="button"
              onClick={() =>
                setNotices((prev) =>
                  prev.map((n) =>
                    n.id === notice.id ? { ...n, unread: !n.unread } : n,
                  ),
                )
              }
              className="w-full px-5 py-3.5 text-left flex items-start justify-between gap-4 hover:bg-hover/50 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span
                  aria-hidden="true"
                  className={[
                    'mt-1.5 h-2 w-2 rounded-full shrink-0',
                    notice.unread ? 'bg-ink-strong' : 'bg-line',
                  ].join(' ')}
                />
                <div className="space-y-0.5 min-w-0">
                  <p
                    className={[
                      'text-xs truncate',
                      notice.unread
                        ? 'font-semibold text-ink-strong'
                        : 'font-medium text-ink-muted',
                    ].join(' ')}
                  >
                    {notice.title}
                  </p>
                  <p className="text-xs text-ink-subtle truncate">
                    {notice.detail}
                  </p>
                </div>
              </div>
              <span className="font-mono text-2xs tabular-nums text-ink-faint shrink-0">
                {notice.time}
              </span>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

/* ── 5. Checkout & Invoice Summary ────────────────────────────────────────── */

export function CheckoutSummarySpecimen() {
  const [method, setMethod] = useState<'card' | 'invoice'>('card');
  const [promoInput, setPromoInput] = useState('PAPER10');
  const [promoApplied, setPromoApplied] = useState(true);
  const [completed, setCompleted] = useState(false);

  const subtotal = 190;
  const discount = promoApplied ? 19 : 0;
  const total = subtotal - discount;

  return (
    <div className="rounded-xl border border-line bg-surface p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
      {/* Left: Billing Details */}
      <div className="lg:col-span-3 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-sm font-semibold text-ink-strong">
            Billing Method
          </h3>
          <SegmentedControl
            value={method}
            onChange={(m) => {
              setMethod(m);
              setCompleted(false);
            }}
            options={[
              { value: 'card', label: 'Card' },
              { value: 'invoice', label: 'PO / Invoice' },
            ]}
          />
        </div>

        {method === 'card' ? (
          <div className="space-y-4">
            <TextInput
              id="chk-card"
              label="Card Number"
              defaultValue="4242 •••• •••• 4242"
            />
            <div className="grid grid-cols-2 gap-4">
              <TextInput id="chk-exp" label="Expiry" defaultValue="08 / 29" />
              <TextInput id="chk-cvc" label="Security Code" defaultValue="842" />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <TextInput
              id="chk-company"
              label="Legal Entity"
              defaultValue="Monochrome Systems Inc."
            />
            <TextInput
              id="chk-po"
              label="Purchase Order #"
              defaultValue="PO-2026-0419"
            />
          </div>
        )}

        <div className="pt-2 flex items-center gap-2 text-2xs text-ink-subtle">
          <CreditCard size={13} strokeWidth={1.75} className="shrink-0" />
          <span>Encrypted payment token · Instant downloadable PDF receipt</span>
        </div>
      </div>

      {/* Right: Invoice Summary */}
      <div className="lg:col-span-2 pt-6 border-t border-line-subtle lg:pt-0 lg:border-t-0 lg:border-l lg:pl-8 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-semibold text-ink-strong">
              Invoice Summary
            </span>
            <Receipt size={15} strokeWidth={1.75} className="text-ink-subtle" />
          </div>

          <div className="space-y-2 text-xs border-b border-line-subtle pb-4">
            <div className="flex justify-between">
              <span className="text-ink-muted">Studio Annual Plan</span>
              <span className="font-mono tabular-nums text-ink-strong">
                ${subtotal}.00
              </span>
            </div>
            {promoApplied ? (
              <div className="flex justify-between">
                <span className="text-ink-subtle">Promo (PAPER10)</span>
                <span className="font-mono tabular-nums text-ink-strong">
                  -${discount}.00
                </span>
              </div>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
              placeholder="Promo code"
              aria-label="Promo code"
              className="flex-1 h-8 px-2.5 rounded-md border border-line bg-surface font-mono text-2xs text-ink uppercase focus:outline-none focus:border-line-focus"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPromoApplied(promoInput.trim().length > 0)}
            >
              Apply
            </Button>
          </div>
        </div>

        <div className="space-y-3 pt-3 border-t border-line-subtle">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-medium text-ink-strong">Total Due</span>
            <span className="font-mono text-xl font-semibold tabular-nums text-ink-strong">
              ${total}.00
            </span>
          </div>

          <Button
            variant="primary"
            size="sm"
            className="w-full"
            onClick={() => setCompleted(true)}
          >
            {completed ? 'Order Confirmed' : 'Complete Order'}
          </Button>

          {completed ? (
            <div className="flex items-center justify-center gap-1.5 font-mono text-2xs text-ink-muted">
              <FileText size={12} strokeWidth={1.75} />
              <span>Receipt #INV-2026-09 ready</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ── 6. Design Tokens & Typography Specimen ───────────────────────────────── */

const TOKEN_SWATCHES = [
  { name: '--bg-canvas', role: 'Primary canvas', className: 'bg-canvas border border-line' },
  { name: '--bg-sidebar', role: 'Nav chrome', className: 'bg-sidebar border border-line' },
  { name: '--bg-surface', role: 'Card surface', className: 'bg-surface border border-line' },
  { name: '--bg-subtle', role: 'Input fill', className: 'bg-subtle border border-line' },
  { name: '--accent-bg', role: 'Primary CTA', className: 'bg-accent border border-line' },
  { name: '--border-focus', role: 'Focus ring', className: 'bg-surface border-2 border-line-focus' },
];

export function DesignTokensSpecimen() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {TOKEN_SWATCHES.map((swatch) => (
          <div
            key={swatch.name}
            className="rounded-xl border border-line bg-surface p-3 space-y-2.5"
          >
            <div className={['h-12 w-full rounded-md', swatch.className].join(' ')} />
            <div>
              <p className="font-mono text-2xs font-semibold text-ink-strong truncate">
                {swatch.name}
              </p>
              <p className="text-2xs text-ink-subtle truncate">{swatch.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-line bg-surface divide-y divide-line-subtle">
        <div className="p-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <span className="font-mono text-2xs text-ink-faint">Display · Plus Jakarta Sans</span>
          <span className="font-display text-2xl font-bold tracking-tight text-ink-strong">
            Architectural Hierarchy
          </span>
        </div>
        <div className="p-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <span className="font-mono text-2xs text-ink-faint">Body · DM Sans</span>
          <span className="text-sm text-ink-secondary">
            Clean monochrome legibility across Light &amp; Dark surfaces.
          </span>
        </div>
        <div className="p-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <span className="font-mono text-2xs text-ink-faint">Mono · JetBrains Mono</span>
          <span className="font-mono text-sm tabular-nums text-ink-strong">
            0123456789 · $19.00 · 99.8%
          </span>
        </div>
      </div>
    </div>
  );
}
