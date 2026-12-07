import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Cookie,
  Globe,
  Layers,
  Lock,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { Button } from './Button';
import { PasswordInput, TextInput } from './FormField';
import { IconButton } from './IconButton';
import { Divider } from './LayoutContainers';
import { SegmentedControl } from './SegmentedControl';
import { ToggleSwitch } from './SelectionControls';
import { StatusBadge } from './StatusBadge';

/* ── 1. Announcement Bar & Cookie Consent Banner ──────────────────────────── */

export function AnnouncementAndCookieSpecimen() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [cookieState, setCookieState] = useState<'pending' | 'accepted' | 'essential'>(
    'pending',
  );

  return (
    <div className="space-y-4">
      {bannerVisible ? (
        <div className="rounded-xl border border-line bg-sidebar px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <StatusBadge variant="bordered">v1.0.0</StatusBadge>
            <p className="text-xs text-ink-secondary truncate">
              Monochrome Paper &amp; Ink tokens and 55+ patterns ready for static deployment.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('comp-site-pricing')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="text-xs font-medium text-ink-strong hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>View plans</span>
              <ArrowRight size={12} strokeWidth={1.75} />
            </button>
            <IconButton
              variant="ghost"
              size="xs"
              label="Dismiss announcement"
              onClick={() => setBannerVisible(false)}
            >
              <X size={13} strokeWidth={1.75} />
            </IconButton>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-line-strong bg-faint px-4 py-3 flex items-center justify-between">
          <span className="text-xs text-ink-subtle">Announcement dismissed.</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setBannerVisible(true)}
          >
            Restore Banner
          </Button>
        </div>
      )}

      {cookieState === 'pending' ? (
        <div className="rounded-xl border border-line bg-surface p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <Cookie
              size={18}
              strokeWidth={1.75}
              className="text-ink-strong shrink-0 mt-0.5"
            />
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-ink-strong">
                Privacy &amp; Storage Preferences
              </p>
              <p className="text-xs text-ink-subtle leading-5">
                Only local theme preferences are persisted unless you opt in to optional analytics.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCookieState('essential')}
            >
              Essential Only
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setCookieState('accepted')}
            >
              Accept All
            </Button>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-line bg-faint px-4 py-3 flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-ink-muted">
            Consent state: {cookieState}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCookieState('pending')}
          >
            Reset Consent
          </Button>
        </div>
      )}
    </div>
  );
}

/* ── 2. Site Header (Mega Menu) & Mobile Nav Drawer ───────────────────────── */

const MEGA_MENU_GROUPS = [
  {
    heading: 'Foundation',
    links: [
      { title: 'Design Tokens', desc: 'Light & Dark CSS variables' },
      { title: 'Typography', desc: 'Plus Jakarta Sans, DM Sans, JetBrains Mono' },
      { title: 'Layout Shell', desc: 'Viewport frame & responsive navigation' },
    ],
  },
  {
    heading: 'Patterns',
    links: [
      { title: 'Marketing Sections', desc: 'Heroes, bento grids, pricing, footers' },
      { title: 'Account Flows', desc: 'Sign in, settings, and status views' },
      { title: 'Interactive Media', desc: 'Lightbox gallery & custom media player' },
    ],
  },
];

export function SiteHeaderSpecimen() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState('Home');

  return (
    <div className="relative rounded-xl border border-line bg-surface">
      <header className="h-14 px-5 flex items-center justify-between gap-4 border-b border-line-subtle">
        <div className="flex items-center gap-6">
          <span className="font-display text-sm font-bold tracking-tight text-ink-strong">
            ACME
          </span>

          <nav aria-label="Site primary navigation" className="hidden md:flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setMegaOpen((v) => !v);
                setSelectedRoute('Platform');
              }}
              aria-expanded={megaOpen}
              className="h-8 px-3 rounded-md text-xs font-medium text-ink-secondary hover:bg-hover hover:text-ink-strong inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Platform</span>
              <ChevronDown
                size={13}
                strokeWidth={1.75}
                className={megaOpen ? 'rotate-180 transition-transform' : 'transition-transform'}
              />
            </button>
            {['Solutions', 'Pricing', 'Changelog'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setSelectedRoute(item);
                  setMegaOpen(false);
                }}
                className={[
                  'h-8 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer',
                  selectedRoute === item
                    ? 'bg-hover-strong text-ink-strong'
                    : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
                ].join(' ')}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2">
            <Button variant="outline" size="sm">
              Sign In
            </Button>
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </div>
          <div className="md:hidden">
            <IconButton
              variant="outline"
              size="sm"
              label="Toggle site menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? (
                <X size={15} strokeWidth={1.75} />
              ) : (
                <Menu size={15} strokeWidth={1.75} />
              )}
            </IconButton>
          </div>
        </div>
      </header>

      {megaOpen ? (
        <div className="p-5 bg-surface-glass border-b border-line grid grid-cols-1 sm:grid-cols-2 gap-6">
          {MEGA_MENU_GROUPS.map((group) => (
            <div key={group.heading} className="space-y-2">
              <p className="font-mono text-2xs uppercase tracking-wider text-ink-faint px-2">
                {group.heading}
              </p>
              <div className="space-y-1">
                {group.links.map((lnk) => (
                  <button
                    key={lnk.title}
                    type="button"
                    onClick={() => {
                      setSelectedRoute(lnk.title);
                      setMegaOpen(false);
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-hover transition-colors cursor-pointer"
                  >
                    <span className="block text-xs font-medium text-ink-strong">
                      {lnk.title}
                    </span>
                    <span className="block text-2xs text-ink-subtle">
                      {lnk.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {mobileMenuOpen ? (
        <div className="md:hidden p-4 border-b border-line bg-faint space-y-2">
          {['Platform', 'Solutions', 'Pricing', 'Changelog'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setSelectedRoute(item);
                setMobileMenuOpen(false);
              }}
              className="w-full px-3 py-2 rounded-md text-left text-xs font-medium text-ink-strong hover:bg-hover cursor-pointer"
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}

      <div className="px-5 py-4 bg-faint flex items-center justify-between text-xs">
        <span className="text-ink-subtle">
          Click <strong className="text-ink-strong">Platform</strong> to toggle the mega-menu panel.
        </span>
        <span className="font-mono text-2xs text-ink-faint">
          Route: /{selectedRoute.toLowerCase()}
        </span>
      </div>
    </div>
  );
}

/* ── 3. Hero Section ──────────────────────────────────────────────────────── */

export function HeroSectionSpecimen() {
  return (
    <div className="rounded-xl border border-line bg-surface p-8 sm:p-12 space-y-8">
      <div className="max-w-2xl space-y-5">
        <div className="flex items-center gap-2.5">
          <StatusBadge variant="bordered">Release 1.0</StatusBadge>
          <span className="font-mono text-2xs tabular-nums text-ink-subtle">
            Zero runtime bloat · Static ready
          </span>
        </div>

        <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-strong leading-[1.15]">
          Build monochrome interfaces with architectural clarity.
        </h3>

        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          Crisp 1px hairline borders, synchronized Light &amp; Dark CSS tokens,
          tabular numerals, and keyboard-first workflows designed to drop straight
          into production apps.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button
            variant="primary"
            rightIcon={<ArrowRight size={14} strokeWidth={1.75} />}
          >
            Start Building
          </Button>
          <Button variant="outline">Read Specification</Button>
        </div>
      </div>

      <div className="pt-6 border-t border-line-subtle grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { k: 'Theme Tokens', v: '38 CSS vars' },
          { k: 'Accessibility', v: 'WCAG AA' },
          { k: 'Bundle Target', v: 'Static / SPA' },
        ].map((metric) => (
          <div key={metric.k} className="space-y-0.5">
            <span className="block font-mono text-2xs uppercase tracking-wider text-ink-faint">
              {metric.k}
            </span>
            <span className="block font-mono text-sm font-semibold tabular-nums text-ink-strong">
              {metric.v}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 4. Feature Bento Grid & Logo Cloud ───────────────────────────────────── */

const BENTO_FEATURES = [
  {
    id: 'tokens',
    icon: <Layers size={16} strokeWidth={1.75} />,
    title: 'Single Source of Truth',
    body: 'Every surface, border, and ink tone maps to semantic CSS custom properties.',
    span: 'sm:col-span-2',
  },
  {
    id: 'speed',
    icon: <Zap size={16} strokeWidth={1.75} />,
    title: 'Zero Heavy Shadows',
    body: '1px borders and luminance steps define hierarchy cleanly.',
    span: '',
  },
  {
    id: 'cli',
    icon: <Terminal size={16} strokeWidth={1.75} />,
    title: 'Keyboard Native',
    body: 'Cmd+K command palette, / search focus, and universal Esc dismissal.',
    span: '',
  },
  {
    id: 'security',
    icon: <ShieldCheck size={16} strokeWidth={1.75} />,
    title: 'Safe Rendering',
    body: 'Structured previews and forms built without raw HTML injection.',
    span: 'sm:col-span-2',
  },
];

const STACK_LOGOS = ['REACT 19', 'TYPESCRIPT', 'TAILWIND V4', 'VITE', 'LUCIDE', 'GH PAGES'];

export function FeatureBentoSpecimen() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {BENTO_FEATURES.map((feat) => (
          <div
            key={feat.id}
            className={[
              'rounded-xl border border-line bg-surface p-6 space-y-3',
              feat.span,
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div className="h-8 w-8 rounded-md bg-subtle flex items-center justify-center text-ink-strong">
              {feat.icon}
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-sm font-semibold text-ink-strong">
                {feat.title}
              </h3>
              <p className="text-xs leading-5 text-ink-muted">{feat.body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-line bg-faint px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
          Built With
        </span>
        <div className="flex flex-wrap items-center gap-6">
          {STACK_LOGOS.map((logo) => (
            <span
              key={logo}
              className="font-mono text-xs font-semibold tracking-wider text-ink-subtle"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── 5. Pricing Table ─────────────────────────────────────────────────────── */

const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: 0,
    annual: 0,
    summary: 'Personal projects and open-source kits.',
    features: ['All 55+ monochrome components', 'Light & Dark token presets', 'MIT License'],
    featured: false,
  },
  {
    id: 'pro',
    name: 'Studio',
    monthly: 24,
    annual: 19,
    summary: 'Production apps and design systems.',
    features: ['Multi-brand CSS token packs', 'Figma & React parity', 'Priority template updates'],
    featured: true,
  },
  {
    id: 'enterprise',
    name: 'Organization',
    monthly: 79,
    annual: 64,
    summary: 'Shared internal platforms and SSO.',
    features: ['Unlimited team seats', 'Dedicated audit checklist', 'Custom SLA & onboarding'],
    featured: false,
  },
];

export function PricingTableSpecimen() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [selectedTier, setSelectedTier] = useState('pro');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SegmentedControl
          value={billing}
          onChange={setBilling}
          options={[
            { value: 'monthly', label: 'Monthly' },
            { value: 'annual', label: 'Annual (-20%)' },
          ]}
        />
        <span className="font-mono text-2xs tabular-nums text-ink-subtle">
          Selected tier: {selectedTier}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PRICING_TIERS.map((tier) => {
          const price = billing === 'annual' ? tier.annual : tier.monthly;
          const isSelected = selectedTier === tier.id;
          return (
            <div
              key={tier.id}
              className={[
                'rounded-xl border bg-surface p-6 flex flex-col justify-between gap-6 transition-colors',
                tier.featured ? 'border-line-focus' : 'border-line',
              ].join(' ')}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-ink-strong">
                    {tier.name}
                  </h3>
                  {tier.featured ? (
                    <StatusBadge variant="bordered">Recommended</StatusBadge>
                  ) : null}
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="font-mono text-3xl font-semibold tabular-nums text-ink-strong">
                    ${price}
                  </span>
                  <span className="font-mono text-xs text-ink-faint">/ mo</span>
                </div>

                <p className="text-xs text-ink-subtle leading-5">{tier.summary}</p>

                <ul className="space-y-2 pt-2 border-t border-line-subtle">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-ink-secondary"
                    >
                      <Check
                        size={14}
                        strokeWidth={1.75}
                        className="text-ink-strong shrink-0 mt-0.5"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={tier.featured ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedTier(tier.id)}
              >
                {isSelected ? 'Selected' : `Choose ${tier.name}`}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── 6. Testimonials Grid ─────────────────────────────────────────────────── */

const TESTIMONIALS = [
  {
    id: 'q1',
    quote:
      'Replacing heavy card shadows with 1px hairline borders immediately made our dense dashboard feel calm and legible.',
    author: 'Elena Vance',
    role: 'Staff Product Designer · Linear Ops',
  },
  {
    id: 'q2',
    quote:
      'Every counter uses tabular numerals and every modal obeys Esc. Zero surprises across Light and Dark modes.',
    author: 'Kenji Takahashi',
    role: 'Principal Frontend Engineer · Kumo',
  },
];

export function TestimonialsSpecimen() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {TESTIMONIALS.map((item) => (
        <figure
          key={item.id}
          className="rounded-xl border border-line bg-surface p-6 flex flex-col justify-between gap-5"
        >
          <blockquote className="text-sm leading-relaxed text-ink-secondary">
            &ldquo;{item.quote}&rdquo;
          </blockquote>
          <figcaption className="pt-4 border-t border-line-subtle flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-ink-strong">
                {item.author}
              </p>
              <p className="text-2xs text-ink-subtle">{item.role}</p>
            </div>
            <Sparkles size={14} strokeWidth={1.75} className="text-ink-dim" />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ── 7. Site Footer & Newsletter ──────────────────────────────────────────── */

export function SiteFooterSpecimen() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim().includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="rounded-xl border border-line bg-sidebar p-7 sm:p-8 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-3">
          <span className="font-display text-base font-bold tracking-tight text-ink-strong">
            UI
          </span>
          <p className="text-xs text-ink-subtle max-w-sm leading-5">
            Subscribe for monochrome token updates, new site blocks, and release notes.
          </p>
          <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-sm pt-1">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder="you@domain.com"
              aria-label="Newsletter email"
              className="h-9 flex-1 px-3 rounded-lg border border-line bg-surface text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-line-focus"
            />
            <Button type="submit" variant="primary" size="sm">
              Subscribe
            </Button>
          </form>
          {subscribed ? (
            <p className="font-mono text-2xs text-ink-strong">
              Subscribed to changelog updates.
            </p>
          ) : null}
        </div>

        <div className="space-y-2.5">
          <p className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
            Architecture
          </p>
          <ul className="space-y-1.5 text-xs text-ink-muted">
            {['Design Tokens', 'App Shell', 'Primitives', 'Site Patterns'].map((l) => (
              <li key={l}>
                <a
                  href="#comp-buttons"
                  className="hover:text-ink-strong transition-colors"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <p className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
            Resources
          </p>
          <ul className="space-y-1.5 text-xs text-ink-muted">
            {['Documentation', 'Accessibility', 'Changelog', 'License'].map((l) => (
              <li key={l}>
                <a
                  href="#comp-description-code"
                  className="hover:text-ink-strong transition-colors inline-flex items-center gap-1"
                >
                  <span>{l}</span>
                  <ArrowUpRight size={11} strokeWidth={1.75} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-5 border-t border-line-subtle flex flex-wrap items-center justify-between gap-4 text-xs text-ink-faint">
        <span className="font-mono text-2xs tabular-nums">
          © 2026 UI · All systems operational
        </span>
        <div className="flex items-center gap-4 font-mono text-2xs">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Security</span>
        </div>
      </div>
    </footer>
  );
}

/* ── 8. Authentication Form (Sign In / Sign Up) ───────────────────────────── */

export function AuthScreenSpecimen() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('alex@example.com');
  const [password, setPassword] = useState('paper-ink-2026');
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  return (
    <div className="rounded-xl border border-line bg-surface p-7 sm:p-8 max-w-md space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="font-display text-lg font-semibold text-ink-strong">
            {mode === 'signin' ? 'Sign in to workspace' : 'Create an account'}
          </h3>
          <p className="text-xs text-ink-subtle">
            {mode === 'signin'
              ? 'Enter your credentials to continue.'
              : 'Start with a clean monochrome workspace.'}
          </p>
        </div>
        <Lock size={16} strokeWidth={1.75} className="text-ink-faint shrink-0" />
      </div>

      <SegmentedControl
        value={mode}
        onChange={(v) => {
          setMode(v);
          setSubmittedMsg(null);
        }}
        options={[
          { value: 'signin', label: 'Sign In' },
          { value: 'signup', label: 'Create Account' },
        ]}
      />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmittedMsg(
            mode === 'signin'
              ? `Signed in as ${email}`
              : `Account created for ${email}`,
          );
        }}
        className="space-y-4"
      >
        <TextInput
          id="auth-email"
          type="email"
          label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <PasswordInput
          id="auth-password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit" variant="primary" className="w-full">
          {mode === 'signin' ? 'Continue' : 'Create Account'}
        </Button>
      </form>

      <Divider label="Or" />

      <div className="grid grid-cols-2 gap-2.5">
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Globe size={13} strokeWidth={1.75} />}
          onClick={() => setSubmittedMsg('SSO flow initiated')}
        >
          SSO
        </Button>
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Mail size={13} strokeWidth={1.75} />}
          onClick={() => setSubmittedMsg('Magic link sent')}
        >
          Magic Link
        </Button>
      </div>

      {submittedMsg ? (
        <p className="font-mono text-2xs text-ink-strong">{submittedMsg}</p>
      ) : null}
    </div>
  );
}

/* ── 9. Settings & Profile Panel ──────────────────────────────────────────── */

export function SettingsPanelSpecimen() {
  const [displayName, setDisplayName] = useState('Mina Sato');
  const [compactMode, setCompactMode] = useState(false);
  const [auditLog, setAuditLog] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  return (
    <div className="rounded-xl border border-line bg-surface p-6 sm:p-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-line-subtle">
        <div>
          <h3 className="font-display text-base font-semibold text-ink-strong">
            Workspace Preferences
          </h3>
          <p className="text-xs text-ink-subtle">
            Single-elevation settings layout separated by 1px subtle dividers.
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            setSavedNotice(true);
            window.setTimeout(() => setSavedNotice(false), 1800);
          }}
        >
          {savedNotice ? 'Saved' : 'Save Changes'}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <TextInput
          id="settings-name"
          label="Display Name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
        <TextInput
          id="settings-handle"
          label="Workspace Slug"
          defaultValue="monochrome-studio"
        />
      </div>

      <div className="pt-6 border-t border-line-subtle space-y-4">
        <ToggleSwitch
          checked={compactMode}
          onChange={setCompactMode}
          label="Compact Table Density"
          description="Reduces row padding inside data grids and tree views."
        />
        <ToggleSwitch
          checked={auditLog}
          onChange={setAuditLog}
          label="Session Activity Log"
          description="Records workspace configuration updates chronologically."
        />
      </div>

      <div className="pt-6 border-t border-line-subtle flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-danger-ink">
            Reset Local Preferences
          </p>
          <p className="text-xs text-ink-subtle">
            Restores default spacing and clears local preference flags.
          </p>
        </div>
        <Button
          variant="danger"
          size="sm"
          onClick={() => {
            setDisplayName('Mina Sato');
            setCompactMode(false);
            setAuditLog(true);
          }}
        >
          Reset Defaults
        </Button>
      </div>
    </div>
  );
}

/* ── 10. Error & Status Pages (404 / 503) ─────────────────────────────────── */

export function ErrorStatusPagesSpecimen() {
  const [code, setCode] = useState<'404' | '503'>('404');

  return (
    <div className="rounded-xl border border-line bg-surface p-8 sm:p-10 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <SegmentedControl
          value={code}
          onChange={setCode}
          options={[
            { value: '404', label: '404 Not Found' },
            { value: '503', label: '503 Maintenance' },
          ]}
        />
        <StatusBadge variant="bordered">HTTP {code}</StatusBadge>
      </div>

      <div className="py-6 border-t border-line-subtle space-y-4">
        <span className="font-mono text-4xl font-semibold tabular-nums text-ink-dim block">
          {code}
        </span>
        <h3 className="font-display text-xl font-semibold tracking-tight text-ink-strong">
          {code === '404'
            ? 'The requested page could not be found.'
            : 'Scheduled system maintenance in progress.'}
        </h3>
        <p className="text-sm text-ink-muted max-w-md leading-relaxed">
          {code === '404'
            ? 'Verify the URL path or return to the primary component index.'
            : 'All static assets remain cached. Service will resume shortly.'}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button variant="primary" size="sm">
            {code === '404' ? 'Return Home' : 'Check Status'}
          </Button>
          <Button variant="outline" size="sm">
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
}
