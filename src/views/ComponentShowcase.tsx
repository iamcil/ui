import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bookmark,
  Check,
  ChevronDown,
  Command,
  Compass,
  Copy,
  Download,
  FileCode2,
  FolderOpen,
  Home,
  LayoutGrid,
  List,
  Plus,
  Settings,
  Table2,
  Trash2,
} from 'lucide-react';
import {
  Accordion,
  AlertBanner,
  AspectRatio,
  Avatar,
  AvatarGroup,
  BarChart,
  Breadcrumbs,
  Button,
  Calendar,
  Card,
  Checkbox,
  Chip,
  CodeBlock,
  Collapsible,
  ColorPicker,
  Combobox,
  ContextMenuArea,
  CopyField,
  CurrencyInput,
  DataTable,
  DatePicker,
  DescriptionList,
  Divider,
  Drawer,
  DropdownMenu,
  EmptyState,
  FileUpload,
  FloatingActionButton,
  FormFieldset,
  Grid,
  HorizontalSlider,
  HoverCard,
  IconButton,
  ImageViewer,
  Kbd,
  LineChart,
  ListFeed,
  MarkdownEditor,
  MasonryGrid,
  MasonryItem,
  MediaPlayer,
  MentionsInput,
  Meter,
  Modal,
  MultiSelect,
  NumberInput,
  OnboardingTour,
  Pagination,
  PasswordInput,
  PhoneInput,
  PinInput,
  Popover,
  ProgressBar,
  ProgressRing,
  RadioGroup,
  RangeSlider,
  Rating,
  RichTextEditor,
  ScrollArea,
  SearchInput,
  SegmentedControl,
  SelectDropdown,
  SidebarRailSpecimen,
  SignaturePad,
  Skeleton,
  SortableList,
  Sparkline,
  Spinner,
  SplitButton,
  SplitPane,
  StatCard,
  StatusBadge,
  Stepper,
  StickyHeaderFrame,
  Tabs,
  TextArea,
  TextInput,
  TimePicker,
  Timeline,
  ToggleGroup,
  ToggleSwitch,
  Tooltip,
  TopNavbar,
  TreeView,
  type DrawerSide,
  type TableRowRecord,
  type ToastItem,
  type TreeNode,
} from '../components/ui';
import { SHOWCASE_ANCHORS, TOC_GROUPS } from '../lib/constants';

type ToastTrigger = (toast: Omit<ToastItem, 'id'>) => void;

function SpecimenSection({
  id,
  title,
  description,
  children,
  unboxed = false,
}: {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
  unboxed?: boolean;
}) {
  return (
    <section id={id} data-specimen-id={id} className="scroll-mt-10 space-y-5">
      <div className="space-y-1">
        <h2 className="font-display text-xl font-semibold tracking-tight text-ink-strong">
          {title}
        </h2>
        <p className="text-sm text-ink-subtle">{description}</p>
      </div>

      {unboxed ? (
        children
      ) : (
        <div className="rounded-xl border border-line bg-surface p-7 sm:p-9">
          {children}
        </div>
      )}
    </section>
  );
}

const SAMPLE_TABLE_ROWS: TableRowRecord[] = [
  {
    id: 'r1',
    code: '#1041',
    name: 'Auth Gateway',
    owner: 'A. Lin',
    status: 'Verified',
    latencyMs: 18,
  },
  {
    id: 'r2',
    code: '#1042',
    name: 'Asset Compiler',
    owner: 'M. Sato',
    status: 'Active',
    latencyMs: 42,
  },
  {
    id: 'r3',
    code: '#1043',
    name: 'Edge Router',
    owner: 'K. Patel',
    status: 'Draft',
    latencyMs: 9,
  },
];

const TREE_DATA: TreeNode[] = [
  {
    id: 'src',
    label: 'src',
    children: [
      {
        id: 'ui',
        label: 'components/ui',
        children: [
          { id: 'btn', label: 'Button.tsx', meta: '2.1 KB' },
          { id: 'modal', label: 'Modal.tsx', meta: '1.8 KB' },
          { id: 'table', label: 'DataDisplay.tsx', meta: '9.4 KB' },
        ],
      },
      { id: 'css', label: 'index.css', meta: '4.6 KB' },
      { id: 'app', label: 'App.tsx', meta: '2.4 KB' },
    ],
  },
];

const CHART_POINTS = [
  { label: 'Mon', value: 34 },
  { label: 'Tue', value: 58 },
  { label: 'Wed', value: 46 },
  { label: 'Thu', value: 82 },
  { label: 'Fri', value: 71 },
  { label: 'Sat', value: 49 },
];

const SNIPPET_CODE = `import { Button, Modal, TextInput } from './components/ui';

export function ExampleDialog({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Confirm Action">
      <TextInput label="Identifier" placeholder="paper-ink-01" />
      <Button variant="primary">Save</Button>
    </Modal>
  );
}`;

const MASONRY_NOTES = [
  {
    id: 'm1',
    title: '01 · Paper Surface',
    body: 'Light mode canvas rests at #ffffff with #fafafa navigation chrome.',
  },
  {
    id: 'm2',
    title: '02 · Hairline Borders',
    body: 'Use 1px borders (#e5e5e5 light / #262626 dark) to define structure without drop shadows, gradients, or neon glow effects. Maintain clean whitespace across sections.',
  },
  {
    id: 'm3',
    title: '03 · Tabular Numerals',
    body: 'All metrics, timestamps, and counters pair JetBrains Mono with tabular-nums.',
  },
  {
    id: 'm4',
    title: '04 · Dark Ink',
    body: 'Dark mode shifts to #0a0a0a matte carbon ink with crisp #ffffff primary CTAs.',
  },
  {
    id: 'm5',
    title: '05 · Reduced Motion',
    body: 'Transitions settle cleanly in 100ms–200ms and obey prefers-reduced-motion.',
  },
  {
    id: 'm6',
    title: '06 · Keyboard First',
    body: 'Command palette (⌘K), search (/), and universal Esc dismissal.',
  },
];

export function ComponentShowcase({
  onToast,
  onOpenCommandMenu,
}: {
  onToast: ToastTrigger;
  onOpenCommandMenu: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeAnchor, setActiveAnchor] = useState<string>(
    SHOWCASE_ANCHORS[0].id,
  );
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Interactive Specimen State
  const [loadingBtn, setLoadingBtn] = useState(false);
  const [toggleGroupVal, setToggleGroupVal] = useState<string[]>(['left']);
  const [textVal, setTextVal] = useState('');
  const [passwordVal, setPasswordVal] = useState('monochrome-2026');
  const [notesVal, setNotesVal] = useState('');
  const [searchVal, setSearchVal] = useState('');
  const [numberVal, setNumberVal] = useState(4);
  const [pinVal, setPinVal] = useState('4092');
  const [ratingVal, setRatingVal] = useState(4);

  const [checkA, setCheckA] = useState(true);
  const [checkB, setCheckB] = useState(false);
  const [radioVal, setRadioVal] = useState('comfortable');
  const [switchA, setSwitchA] = useState(true);
  const [switchB, setSwitchB] = useState(false);

  const [selectVal, setSelectVal] = useState('tsx');
  const [multiVal, setMultiVal] = useState<string[]>(['tokens', 'a11y']);
  const [comboVal, setComboVal] = useState<string>('command-menu');
  const [calendarVal, setCalendarVal] = useState('2026-12-06');
  const [dateVal, setDateVal] = useState('2026-12-06');
  const [timeVal, setTimeVal] = useState('14:30');
  const [colorVal, setColorVal] = useState('#171717');
  const [rangeVal, setRangeVal] = useState(64);
  const [files, setFiles] = useState([
    { id: 'f1', name: 'tokens.css', size: 4280 },
  ]);

  const [navId, setNavId] = useState('overview');
  const [sidebarId, setSidebarId] = useState('home');
  const [crumbPath, setCrumbPath] = useState([
    'Root',
    'Workspace',
    'Components',
  ]);
  const [tabId, setTabId] = useState('preview');
  const [segId, setSegId] = useState('grid');
  const [page, setPage] = useState(2);
  const [step, setStep] = useState(1);

  const [tableRows, setTableRows] = useState<TableRowRecord[]>(SAMPLE_TABLE_ROWS);
  const [treeSelected, setTreeSelected] = useState('btn');
  const [chips, setChips] = useState(['monochrome', 'tabular-nums', 'wcag-aa']);
  const [newChip, setNewChip] = useState('');

  const [modalSize, setModalSize] = useState<'lg' | '2xl' | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [drawerSide, setDrawerSide] = useState<DrawerSide | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [progressVal, setProgressVal] = useState(68);
  const [showSkeleton, setShowSkeleton] = useState(true);

  const [aspectChoice, setAspectChoice] = useState<'16/9' | '4/3' | '1/1'>('16/9');
  const [tourOpen, setTourOpen] = useState(false);
  const [fieldsetBio, setFieldsetBio] = useState('Architectural UI kit boilerplate.');

  useEffect(() => {
    const mainEl = containerRef.current?.closest('main');
    if (!mainEl) return;

    const handleScroll = () => {
      const containerTop = mainEl.getBoundingClientRect().top;
      let current: string = SHOWCASE_ANCHORS[0].id;
      for (const anchor of SHOWCASE_ANCHORS) {
        const el = document.getElementById(anchor.id);
        if (!el) continue;
        const offsetTop = el.getBoundingClientRect().top - containerTop;
        if (offsetTop <= 120) {
          current = anchor.id;
        }
      }
      setActiveAnchor(current);
    };

    handleScroll();
    mainEl.addEventListener('scroll', handleScroll, { passive: true });
    return () => mainEl.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveAnchor(id);
    setMobileTocOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div
      ref={containerRef}
      className="max-w-7xl mx-auto px-6 sm:px-10 py-12 sm:py-16 flex items-start gap-12"
    >
      {/* Main Component Flow */}
      <div className="flex-1 min-w-0 max-w-4xl space-y-20">
        {/* Intro */}
        <header className="pb-10 border-b border-line space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <StatusBadge variant="bordered">Boilerplate</StatusBadge>
              <span className="font-mono text-2xs tabular-nums text-ink-subtle">
                {SHOWCASE_ANCHORS.length} component sections
              </span>
            </div>

            {/* Mobile Categorized TOC Toggle */}
            <button
              type="button"
              onClick={() => setMobileTocOpen((v) => !v)}
              className="lg:hidden h-8 px-3 rounded-md border border-line bg-surface text-xs text-ink-strong inline-flex items-center gap-1.5 cursor-pointer"
            >
              <List size={13} strokeWidth={1.75} />
              <span>Contents</span>
              <ChevronDown
                size={13}
                strokeWidth={1.75}
                className={
                  mobileTocOpen
                    ? 'rotate-180 transition-transform'
                    : 'transition-transform'
                }
              />
            </button>
          </div>

          {mobileTocOpen ? (
            <nav
              aria-label="Mobile table of contents"
              className="lg:hidden rounded-xl border border-line bg-surface p-4 space-y-4 max-h-96 overflow-y-auto custom-scrollbar"
            >
              {TOC_GROUPS.map((group) => (
                <div key={group.category} className="space-y-1">
                  <p className="font-mono text-2xs uppercase tracking-wider text-ink-faint px-2">
                    {group.category}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {group.items.map((item) => {
                      const active = item.id === activeAnchor;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          className={[
                            'px-2.5 py-1.5 rounded-md text-left text-xs truncate cursor-pointer',
                            active
                              ? 'bg-hover-strong text-ink-strong font-medium'
                              : 'text-ink-subtle hover:bg-hover hover:text-ink-strong',
                          ].join(' ')}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          ) : null}

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-strong">
            UI
          </h1>
          <p className="text-base text-ink-muted max-w-2xl leading-relaxed">
            Monochrome React &amp; Tailwind component boilerplate with Light and
            Dark tokens, keyboard shortcuts, rich editors, specialized inputs,
            and interactive media primitives.
          </p>
        </header>

        {/* 1. Buttons & Loading */}
        <SpecimenSection
          id="comp-buttons"
          title="Buttons & Loading States"
          description="Primary, secondary, outline, danger, compact, disabled, and async loading buttons."
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                onClick={() => onToast({ title: 'Primary action triggered' })}
              >
                Primary
              </Button>
              <Button
                variant="secondary"
                leftIcon={<Download size={14} strokeWidth={1.75} />}
              >
                Secondary
              </Button>
              <Button variant="outline">Outline</Button>
              <Button
                variant="danger"
                leftIcon={<Trash2 size={14} strokeWidth={1.75} />}
              >
                Danger
              </Button>
              <Button variant="primary" size="sm">
                Compact
              </Button>
              <Button variant="outline" disabled>
                Disabled
              </Button>
            </div>

            <Divider />

            <div className="flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                loading={loadingBtn}
                onClick={() => {
                  setLoadingBtn(true);
                  window.setTimeout(() => {
                    setLoadingBtn(false);
                    onToast({ title: 'Async save completed' });
                  }, 1200);
                }}
              >
                {loadingBtn ? 'Saving...' : 'Trigger Loading'}
              </Button>
              <span className="text-xs text-ink-subtle">
                Click to preview spinner state and automatic disabled lock.
              </span>
            </div>
          </div>
        </SpecimenSection>

        {/* 2. Icon, Split & FAB */}
        <SpecimenSection
          id="comp-icon-split-fab"
          title="Icon Buttons, Split Buttons & Floating Action Button"
          description="Square icon controls (24px–36px), split dropdown actions, and FAB triggers."
        >
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-4">
              <IconButton variant="outline" size="xs" label="24px outline">
                <Plus size={12} strokeWidth={1.75} />
              </IconButton>
              <IconButton variant="outline" size="sm" label="Bookmark">
                <Bookmark size={14} strokeWidth={1.75} />
              </IconButton>
              <IconButton variant="surface" size="md" label="Settings">
                <Settings size={15} strokeWidth={1.75} />
              </IconButton>
              <IconButton variant="ghost" size="md" label="Confirm">
                <Check size={15} strokeWidth={1.75} />
              </IconButton>
              <IconButton variant="solid" size="lg" label="Add">
                <Plus size={16} strokeWidth={1.75} />
              </IconButton>
            </div>

            <Divider />

            <div className="flex flex-wrap items-center gap-5">
              <SplitButton
                label="Deploy"
                onClick={() => onToast({ title: 'Deployed to production' })}
                actions={[
                  {
                    id: 'preview',
                    label: 'Deploy Preview',
                    onSelect: () => onToast({ title: 'Preview build queued' }),
                  },
                  {
                    id: 'rollback',
                    label: 'Rollback Release',
                    danger: true,
                    onSelect: () =>
                      onToast({ title: 'Rollback initiated', tone: 'danger' }),
                  },
                ]}
              />

              <SplitButton
                variant="outline"
                label="Export"
                onClick={() => onToast({ title: 'Exported JSON' })}
                actions={[
                  {
                    id: 'csv',
                    label: 'Export CSV',
                    onSelect: () => onToast({ title: 'Exported CSV' }),
                  },
                  {
                    id: 'md',
                    label: 'Export Markdown',
                    onSelect: () => onToast({ title: 'Exported Markdown' }),
                  },
                ]}
              />

              <FloatingActionButton
                icon={<Plus size={18} strokeWidth={1.75} />}
                label="Create"
                onClick={() => onToast({ title: 'FAB triggered' })}
              />

              <FloatingActionButton
                extended
                icon={<Plus size={16} strokeWidth={1.75} />}
                label="New Item"
                onClick={() => onToast({ title: 'Extended FAB triggered' })}
              />
            </div>
          </div>
        </SpecimenSection>

        {/* 3. Toggle Group */}
        <SpecimenSection
          id="comp-toggle-group"
          title="Toggle Button Group"
          description="Connected multi-state toolbar controls for alignment or formatting."
        >
          <ToggleGroup
            label="Alignment"
            value={toggleGroupVal}
            onChange={setToggleGroupVal}
            items={[
              {
                value: 'left',
                label: 'Left',
                icon: <AlignLeft size={14} strokeWidth={1.75} />,
              },
              {
                value: 'center',
                label: 'Center',
                icon: <AlignCenter size={14} strokeWidth={1.75} />,
              },
              {
                value: 'right',
                label: 'Right',
                icon: <AlignRight size={14} strokeWidth={1.75} />,
              },
            ]}
          />
        </SpecimenSection>

        {/* 4. Text, Password & Textarea */}
        <SpecimenSection
          id="comp-text-inputs"
          title="Text Input, Password & Textarea"
          description="Single-line text fields, password show/hide toggles, and multi-line text areas."
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <TextInput
                id="sp-text"
                label="Text Input"
                placeholder="Enter identifier..."
                value={textVal}
                onChange={(e) => setTextVal(e.target.value)}
                hint="Uses --bg-subtle and --border-focus."
              />
              <PasswordInput
                id="sp-password"
                label="Password Input"
                value={passwordVal}
                onChange={(e) => setPasswordVal(e.target.value)}
              />
            </div>
            <TextArea
              id="sp-textarea"
              label="Multi-line Textarea"
              placeholder="Write notes or structured descriptions..."
              value={notesVal}
              onChange={(e) => setNotesVal(e.target.value)}
            />
          </div>
        </SpecimenSection>

        {/* 5. Copy Field */}
        <SpecimenSection
          id="comp-copy-field"
          title="Copy Field"
          description="Read-only token or URL input with one-click clipboard copy confirmation."
        >
          <div className="max-w-lg">
            <CopyField
              label="Deployment Endpoint"
              value="https://username.github.io/ui/"
            />
          </div>
        </SpecimenSection>

        {/* 6. Search Input */}
        <SpecimenSection
          id="comp-search"
          title="Search Bar"
          description="Slash-focusable search input with clear button."
        >
          <SearchInput
            value={searchVal}
            onChange={setSearchVal}
            placeholder="Press / anywhere to focus..."
          />
        </SpecimenSection>

        {/* 7. Number Stepper & Rating */}
        <SpecimenSection
          id="comp-number-rating"
          title="Number Stepper & Rating"
          description="Bounded numeric stepper input and interactive 5-star review score."
        >
          <div className="flex flex-wrap items-start gap-12">
            <NumberInput
              label="Quantity"
              value={numberVal}
              min={0}
              max={24}
              onChange={setNumberVal}
            />
            <Rating
              label="Score"
              value={ratingVal}
              onChange={setRatingVal}
            />
          </div>
        </SpecimenSection>

        {/* 8. Verification Pin Input */}
        <SpecimenSection
          id="comp-pin"
          title="Verification Pin Input (OTP)"
          description="Auto-advancing monospace verification code fields supporting paste and arrow keys."
        >
          <PinInput
            label="6-Digit Security Code"
            length={6}
            value={pinVal}
            onChange={setPinVal}
          />
        </SpecimenSection>

        {/* 9. Selection Controls */}
        <SpecimenSection
          id="comp-selection"
          title="Checkboxes, Radio Buttons & Toggle Switches"
          description="Multi-choice checkboxes (including indeterminate state), radio groups, and switches."
        >
          <div className="space-y-8">
            <div className="space-y-3">
              <Checkbox
                checked={checkA}
                onChange={setCheckA}
                label="Enable strict 1px hairline borders"
                description="Separates surfaces using --border-default instead of shadows."
              />
              <Checkbox
                checked={checkB}
                indeterminate={!checkB}
                onChange={setCheckB}
                label="Indeterminate batch state"
              />
            </div>

            <Divider />

            <RadioGroup
              value={radioVal}
              onChange={setRadioVal}
              options={[
                {
                  value: 'comfortable',
                  label: 'Comfortable Spacing',
                  description: 'Generous vertical rhythm and 32px section padding.',
                },
                {
                  value: 'compact',
                  label: 'Compact Spacing',
                  description: 'Tighter vertical spacing for dense data tables.',
                },
              ]}
            />

            <Divider />

            <div className="space-y-4 max-w-md">
              <ToggleSwitch
                checked={switchA}
                onChange={setSwitchA}
                label="Tabular Numerals"
                description="Keeps numbers aligned across tables and counters."
              />
              <ToggleSwitch
                checked={switchB}
                onChange={setSwitchB}
                label="Reduced Motion"
              />
            </div>
          </div>
        </SpecimenSection>

        {/* 10. Select & Multi-Select */}
        <SpecimenSection
          id="comp-select-multi"
          title="Select Menu & Multi-Select"
          description="Custom monochrome listbox dropdown and multi-value chip selector."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <SelectDropdown
              label="Select Menu"
              value={selectVal}
              onChange={setSelectVal}
              className="w-full"
              options={[
                { value: 'tsx', label: 'React + TypeScript' },
                { value: 'tw', label: 'Tailwind CSS v4' },
                { value: 'gh', label: 'GitHub Pages Static' },
              ]}
            />

            <MultiSelect
              label="Multi-Select"
              value={multiVal}
              onChange={setMultiVal}
              options={[
                { value: 'tokens', label: 'CSS Tokens' },
                { value: 'a11y', label: 'WCAG AA' },
                { value: 'dark', label: 'Dark Mode' },
                { value: 'kbd', label: 'Keyboard Nav' },
              ]}
            />
          </div>
        </SpecimenSection>

        {/* 11. Combobox */}
        <SpecimenSection
          id="comp-combobox"
          title="Combobox / Autocomplete"
          description="Filter-as-you-type autocomplete selector with Esc dismissal."
        >
          <div className="max-w-md">
            <Combobox
              label="Component Lookup"
              value={comboVal}
              onChange={setComboVal}
              placeholder="Type to filter..."
              options={[
                { value: 'accordion', label: 'Accordion' },
                { value: 'button', label: 'Button' },
                { value: 'calendar', label: 'Calendar' },
                { value: 'command-menu', label: 'Command Menu' },
                { value: 'data-table', label: 'Data Table' },
                { value: 'drawer', label: 'Drawer' },
                { value: 'tree-view', label: 'Tree View' },
              ]}
            />
          </div>
        </SpecimenSection>

        {/* 12. Inline Calendar */}
        <SpecimenSection
          id="comp-calendar"
          title="Inline Calendar"
          description="Standalone month grid calendar with keyboard-accessible day selection."
          unboxed
        >
          <div className="flex flex-wrap items-start gap-8">
            <Calendar value={calendarVal} onChange={setCalendarVal} />
            <div className="space-y-1.5 pt-2">
              <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint block">
                Selected Date
              </span>
              <span className="font-mono text-lg font-semibold tabular-nums text-ink-strong">
                {calendarVal}
              </span>
            </div>
          </div>
        </SpecimenSection>

        {/* 13. Date, Time & Color Pickers */}
        <SpecimenSection
          id="comp-pickers"
          title="Date Picker, Time Picker & Color Picker"
          description="Popover date selector, 30-minute time slot dropdown, and monochrome color swatches."
        >
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <DatePicker
                label="Date Picker"
                value={dateVal}
                onChange={setDateVal}
              />
              <TimePicker
                label="Time Picker"
                value={timeVal}
                onChange={setTimeVal}
              />
            </div>

            <Divider />

            <ColorPicker
              label="Color Picker"
              value={colorVal}
              onChange={setColorVal}
            />
          </div>
        </SpecimenSection>

        {/* 14. Range Slider & File Upload */}
        <SpecimenSection
          id="comp-slider-upload"
          title="Range Slider & File Uploader"
          description="Linear value slider and drag-and-drop file attachment dropzone."
          unboxed
        >
          <div className="space-y-6">
            <Card>
              <div className="max-w-md">
                <RangeSlider
                  label="Opacity / Scale"
                  value={rangeVal}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={setRangeVal}
                />
              </div>
            </Card>

            <FileUpload
              label="Attachments"
              files={files}
              onAddFiles={(added) => setFiles((prev) => [...prev, ...added])}
              onRemoveFile={(id) =>
                setFiles((prev) => prev.filter((f) => f.id !== id))
              }
            />
          </div>
        </SpecimenSection>

        {/* 15. RichTextEditor */}
        <SpecimenSection
          id="comp-rich-editor"
          title="Rich Text Editor (WYSIWYG)"
          description="Block-based editor with formatting toolbar, checklist blocks, and '/' slash commands."
          unboxed
        >
          <RichTextEditor />
        </SpecimenSection>

        {/* 16. MarkdownEditor */}
        <SpecimenSection
          id="comp-markdown-editor"
          title="Markdown Editor"
          description="Split-pane, write, and live-preview markdown editor rendered safely without HTML injection."
          unboxed
        >
          <MarkdownEditor />
        </SpecimenSection>

        {/* 17. MentionsInput */}
        <SpecimenSection
          id="comp-mentions"
          title="Mentions & Tag Input"
          description="Autocomplete trigger on @ or # with live extracted token chips."
        >
          <MentionsInput />
        </SpecimenSection>

        {/* 18. PhoneInput & CurrencyInput */}
        <SpecimenSection
          id="comp-phone-currency"
          title="Phone & Currency Inputs"
          description="Country-code phone formatter and locale-aware currency input with decimal enforcement."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <PhoneInput />
            <CurrencyInput />
          </div>
        </SpecimenSection>

        {/* 19. SignaturePad */}
        <SpecimenSection
          id="comp-signature"
          title="Signature Pad"
          description="HTML5 canvas drawing pad supporting mouse, pen, and touch input with PNG capture."
        >
          <SignaturePad />
        </SpecimenSection>

        {/* 20. SortableList */}
        <SpecimenSection
          id="comp-sortable"
          title="Sortable Drag & Drop List"
          description="Reorderable priority list supporting pointer drag-and-drop and keyboard up/down controls."
          unboxed
        >
          <SortableList />
        </SpecimenSection>

        {/* 21. Navbar & Embedded Sidebar */}
        <SpecimenSection
          id="comp-navbar-sidebar"
          title="Navbar & Embedded Sidebar Rail"
          description="Horizontal top route bar and vertical navigation rail specimen."
          unboxed
        >
          <div className="space-y-8">
            <TopNavbar
              brand="Console"
              activeId={navId}
              onSelect={setNavId}
              items={[
                { id: 'overview', label: 'Overview' },
                { id: 'deployments', label: 'Deployments' },
                { id: 'metrics', label: 'Metrics' },
                { id: 'logs', label: 'Logs' },
              ]}
              rightSlot={<StatusBadge variant="bordered">{navId}</StatusBadge>}
            />

            <div className="flex flex-wrap items-start gap-6">
              <SidebarRailSpecimen
                brand="Workspace"
                activeId={sidebarId}
                onSelect={setSidebarId}
                items={[
                  {
                    id: 'home',
                    label: 'Overview',
                    icon: <Home size={14} strokeWidth={1.75} />,
                  },
                  {
                    id: 'catalog',
                    label: 'Catalog',
                    icon: <LayoutGrid size={14} strokeWidth={1.75} />,
                    count: 16,
                  },
                  {
                    id: 'records',
                    label: 'Records',
                    icon: <Table2 size={14} strokeWidth={1.75} />,
                    count: 8,
                  },
                  {
                    id: 'settings',
                    label: 'Settings',
                    icon: <Settings size={14} strokeWidth={1.75} />,
                  },
                ]}
              />
              <div className="flex-1 min-w-56 p-6 rounded-xl border border-line bg-faint space-y-2">
                <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
                  Active Rail Route
                </span>
                <p className="font-display text-base font-semibold text-ink-strong">
                  /{sidebarId}
                </p>
                <p className="text-xs text-ink-subtle leading-5">
                  Reusable 240px–260px sidebar rail component with active
                  highlight and tabular counters.
                </p>
              </div>
            </div>
          </div>
        </SpecimenSection>

        {/* 22. Breadcrumbs */}
        <SpecimenSection
          id="comp-breadcrumbs"
          title="Breadcrumbs"
          description="Interactive hierarchical location trail."
        >
          <div className="flex items-center justify-between gap-4">
            <Breadcrumbs
              items={crumbPath.map((label, idx) => ({
                id: String(idx),
                label,
              }))}
              onNavigate={(id) =>
                setCrumbPath((prev) => prev.slice(0, Number(id) + 1))
              }
            />
            {crumbPath.length < 3 ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setCrumbPath(['Root', 'Workspace', 'Components'])
                }
              >
                Reset Trail
              </Button>
            ) : null}
          </div>
        </SpecimenSection>

        {/* 23. Tabs & Segmented Control */}
        <SpecimenSection
          id="comp-tabs-segmented"
          title="Tabs & Segmented Control"
          description="Underline tab bar and pill-free segmented view switcher."
        >
          <div className="space-y-8">
            <Tabs
              value={tabId}
              onChange={setTabId}
              items={[
                { id: 'preview', label: 'Preview' },
                { id: 'tokens', label: 'Tokens', count: 38 },
                { id: 'specs', label: 'Specs', count: 6 },
              ]}
            />

            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-ink-subtle">
                Segmented View Switcher
              </span>
              <SegmentedControl
                value={segId}
                onChange={setSegId}
                options={[
                  { value: 'grid', label: 'Grid' },
                  { value: 'list', label: 'List' },
                  { value: 'split', label: 'Split' },
                ]}
              />
            </div>
          </div>
        </SpecimenSection>

        {/* 24. Pagination & Stepper */}
        <SpecimenSection
          id="comp-pagination-stepper"
          title="Pagination & Stepper"
          description="Dataset page controls and multi-step workflow wizard."
        >
          <div className="space-y-8">
            <Pagination page={page} totalPages={5} onChange={setPage} />

            <Divider />

            <div className="space-y-4">
              <Stepper
                currentStep={step}
                onStepClick={setStep}
                steps={[
                  { id: 's1', title: 'Tokens', subtitle: 'Define theme vars' },
                  {
                    id: 's2',
                    title: 'Primitives',
                    subtitle: 'Build components',
                  },
                  { id: 's3', title: 'Deploy', subtitle: 'Static GH Pages' },
                ]}
              />
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                >
                  Back
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setStep((s) => (s >= 2 ? 0 : s + 1))}
                >
                  {step >= 2 ? 'Restart' : 'Next'}
                </Button>
              </div>
            </div>
          </div>
        </SpecimenSection>

        {/* 25. Command Menu & Keycaps */}
        <SpecimenSection
          id="comp-command-kbd"
          title="Command Menu & Keyboard Keycaps"
          description="Global Cmd+K / Ctrl+K command palette and monospace Kbd badges."
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
              <span className="text-xs text-ink-subtle ml-2">
                or press <Kbd>/</Kbd> to focus search
              </span>
            </div>

            <Button
              variant="secondary"
              onClick={onOpenCommandMenu}
              leftIcon={<Command size={14} strokeWidth={1.75} />}
            >
              Open Command Menu
            </Button>
          </div>
        </SpecimenSection>

        {/* 26. Dropdown & Context Menu */}
        <SpecimenSection
          id="comp-dropdown-context"
          title="Dropdown Menu & Context Menu"
          description="Button-triggered action menus and right-click floating menus."
          unboxed
        >
          <div className="space-y-6">
            <DropdownMenu
              trigger={
                <Button
                  variant="outline"
                  rightIcon={<ChevronDown size={14} strokeWidth={1.75} />}
                >
                  Actions Menu
                </Button>
              }
              items={[
                {
                  id: 'copy',
                  label: 'Copy Snippet',
                  icon: <Copy size={13} strokeWidth={1.75} />,
                  shortcut: '⌘C',
                  onSelect: () => onToast({ title: 'Snippet copied' }),
                },
                {
                  id: 'export',
                  label: 'Export JSON',
                  icon: <FileCode2 size={13} strokeWidth={1.75} />,
                  shortcut: '⌘E',
                  onSelect: () => onToast({ title: 'Exported JSON' }),
                },
                {
                  id: 'delete',
                  label: 'Delete Item',
                  icon: <Trash2 size={13} strokeWidth={1.75} />,
                  danger: true,
                  dividerBefore: true,
                  onSelect: () =>
                    onToast({ title: 'Item deleted', tone: 'danger' }),
                },
              ]}
            />

            <ContextMenuArea
              actions={[
                {
                  id: 'copy',
                  label: 'Copy Token Reference',
                  shortcut: '⌘C',
                  onSelect: () => onToast({ title: 'Token reference copied' }),
                },
                {
                  id: 'dup',
                  label: 'Duplicate Component',
                  shortcut: '⌘D',
                  onSelect: () => onToast({ title: 'Component duplicated' }),
                },
                {
                  id: 'del',
                  label: 'Delete Specimen',
                  danger: true,
                  onSelect: () =>
                    onToast({ title: 'Deleted specimen', tone: 'danger' }),
                },
              ]}
            >
              <div className="rounded-xl border border-dashed border-line-strong bg-faint p-8 text-center">
                <p className="text-sm font-medium text-ink-strong">
                  Right-click anywhere inside this frame
                </p>
                <p className="mt-1 text-xs text-ink-subtle">
                  Opens a floating context menu positioned at the cursor.
                </p>
              </div>
            </ContextMenuArea>
          </div>
        </SpecimenSection>

        {/* 27. Data Table */}
        <SpecimenSection
          id="comp-table"
          title="Data Table"
          description="Sortable columns, batch row checkboxes, and double-click inline cell editing."
          unboxed
        >
          <DataTable
            rows={tableRows}
            onUpdateName={(id, nextName) =>
              setTableRows((prev) =>
                prev.map((r) => (r.id === id ? { ...r, name: nextName } : r)),
              )
            }
          />
        </SpecimenSection>

        {/* 28. Tree View */}
        <SpecimenSection
          id="comp-tree"
          title="Tree View"
          description="Expandable hierarchical folder and file tree with active item tracking."
          unboxed
        >
          <div className="max-w-sm">
            <TreeView
              nodes={TREE_DATA}
              selectedId={treeSelected}
              onSelect={setTreeSelected}
            />
          </div>
        </SpecimenSection>

        {/* 29. Stat Cards & Sparklines */}
        <SpecimenSection
          id="comp-stats"
          title="Stat Cards & Sparklines"
          description="Monospace KPI tiles with delta badges and inline SVG trendlines."
          unboxed
        >
          <div className="space-y-4">
            <Grid cols={3}>
              <StatCard
                label="Active Sessions"
                value="1,284"
                delta="+12.4%"
                hint="Last 24 hours"
              />
              <StatCard
                label="Median Latency"
                value="18 ms"
                delta="-4.1%"
                hint="Global edge"
              />
              <StatCard
                label="Build Success"
                value="99.8%"
                delta="Verified"
                hint="312 / 313 runs"
              />
            </Grid>
            <Card title="Inline Sparkline">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-ink-muted">
                  7-day throughput trend
                </span>
                <Sparkline values={[18, 24, 21, 35, 32, 48, 44]} />
              </div>
            </Card>
          </div>
        </SpecimenSection>

        {/* 30. Bar, Line & Progress Ring */}
        <SpecimenSection
          id="comp-charts"
          title="Charts & Progress Rings"
          description="Monochrome SVG bar charts, line graphs, and circular completion gauges."
          unboxed
        >
          <Grid cols={3}>
            <Card title="Bar Chart" subtitle="Hover bars for readout.">
              <BarChart data={CHART_POINTS} />
            </Card>
            <Card title="Line Graph" subtitle="SVG trendline.">
              <LineChart data={CHART_POINTS} />
            </Card>
            <Card title="Progress Rings" subtitle="Completion gauges.">
              <div className="flex items-center justify-around py-3">
                <ProgressRing value={78} label="Build" />
                <ProgressRing value={94} label="Coverage" />
              </div>
            </Card>
          </Grid>
        </SpecimenSection>

        {/* 31. Activity Feed & Timeline */}
        <SpecimenSection
          id="comp-feed-timeline"
          title="Activity Feed & Timeline"
          description="Chronological event feed and vertical milestone timeline."
          unboxed
        >
          <Grid cols={2}>
            <ListFeed
              items={[
                {
                  id: 'f1',
                  author: 'Mina Sato',
                  initials: 'MS',
                  action: 'updated vite.config.ts',
                  detail: 'Enabled relative base "./" for GitHub Pages.',
                  timestamp: '2m ago',
                },
                {
                  id: 'f2',
                  author: 'Alex Lin',
                  initials: 'AL',
                  action: 'verified contrast ratios',
                  detail: 'Light & Dark tokens pass WCAG AA.',
                  timestamp: '18m ago',
                },
                {
                  id: 'f3',
                  author: 'Kiran Patel',
                  initials: 'KP',
                  action: 'published v1.0.0',
                  timestamp: '1h ago',
                },
              ]}
            />

            <Card title="Release Timeline">
              <Timeline
                items={[
                  {
                    id: 't1',
                    title: 'Design System Tokens',
                    timestamp: '09:00',
                    description: 'Declared semantic Light & Dark variables.',
                    active: true,
                  },
                  {
                    id: 't2',
                    title: 'Core UI Primitives',
                    timestamp: '11:30',
                    description: 'Built inputs, overlays, tables, and charts.',
                    active: true,
                  },
                  {
                    id: 't3',
                    title: 'Static Bundle Ready',
                    timestamp: '14:15',
                    description: 'Configured GitHub Pages CI deployment.',
                  },
                ]}
              />
            </Card>
          </Grid>
        </SpecimenSection>

        {/* 32. Badges, Chips & Avatars */}
        <SpecimenSection
          id="comp-badges-avatars"
          title="Badges, Removable Chips & Avatars"
          description="Monospace status labels, interactive filter chips, and stacked avatar groups."
        >
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge variant="bordered">Admin</StatusBadge>
              <StatusBadge variant="bordered">Verified</StatusBadge>
              <StatusBadge variant="bordered" tone="danger">
                Revoked
              </StatusBadge>
              <StatusBadge variant="plain">#2026</StatusBadge>
              <StatusBadge variant="plain">3 / 16</StatusBadge>
            </div>

            <Divider />

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {chips.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    onRemove={() =>
                      setChips((prev) => prev.filter((c) => c !== tag))
                    }
                  />
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const trimmed = newChip.trim();
                  if (trimmed && !chips.includes(trimmed)) {
                    setChips((prev) => [...prev, trimmed]);
                    setNewChip('');
                  }
                }}
                className="flex items-center gap-2 max-w-xs"
              >
                <input
                  type="text"
                  value={newChip}
                  onChange={(e) => setNewChip(e.target.value)}
                  placeholder="Add filter tag..."
                  className="h-9 flex-1 px-3 rounded-lg border border-line bg-subtle text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-line-focus"
                />
                <Button type="submit" variant="outline" size="sm">
                  Add
                </Button>
              </form>
            </div>

            <Divider />

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <Avatar initials="AL" size="xs" />
                <Avatar initials="MS" size="sm" />
                <Avatar initials="KP" size="md" />
                <Avatar initials="ZI" size="lg" />
              </div>
              <AvatarGroup>
                <Avatar initials="AL" size="sm" />
                <Avatar initials="MS" size="sm" />
                <Avatar initials="KP" size="sm" />
                <Avatar initials="+5" size="sm" />
              </AvatarGroup>
            </div>
          </div>
        </SpecimenSection>

        {/* 33. Description List & Code Block */}
        <SpecimenSection
          id="comp-description-code"
          title="Description List & Code Block"
          description="Structured key-value specifications and copyable monospace code snippets."
          unboxed
        >
          <div className="space-y-6">
            <DescriptionList
              items={[
                { term: 'Runtime', detail: 'Vite + React 19 + TypeScript' },
                { term: 'Styling', detail: 'Tailwind CSS v4 (@theme inline)' },
                { term: 'Deployment', detail: 'GitHub Pages (base: "./")' },
              ]}
            />
            <CodeBlock
              filename="ExampleDialog.tsx"
              language="tsx"
              code={SNIPPET_CODE}
            />
          </div>
        </SpecimenSection>

        {/* 34. Modals & Alert Dialogs */}
        <SpecimenSection
          id="comp-modals"
          title="Modals & Confirmation Dialogs"
          description="Standard, wide, and destructive confirmation overlay dialogs."
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={() => setModalSize('lg')}>
              Open Modal (lg)
            </Button>
            <Button variant="outline" onClick={() => setModalSize('2xl')}>
              Open Modal (2xl)
            </Button>
            <Button variant="danger" onClick={() => setConfirmOpen(true)}>
              Destructive Dialog
            </Button>
          </div>
        </SpecimenSection>

        {/* 35. Drawers & Bottom Sheets */}
        <SpecimenSection
          id="comp-drawers"
          title="Drawers & Bottom Sheets"
          description="Slide-over panels anchored to right, left, or bottom edges."
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" onClick={() => setDrawerSide('right')}>
              Right Drawer
            </Button>
            <Button variant="outline" onClick={() => setDrawerSide('left')}>
              Left Drawer
            </Button>
            <Button variant="outline" onClick={() => setDrawerSide('bottom')}>
              Bottom Sheet
            </Button>
          </div>
        </SpecimenSection>

        {/* 36. Alert Banners & Toasts */}
        <SpecimenSection
          id="comp-alerts-toasts"
          title="Alert Banners & Toasts"
          description="Inline status banners and auto-dismissing bottom-right snackbars."
        >
          <div className="space-y-6">
            <div className="space-y-3">
              <AlertBanner
                mode="neutral"
                title="GitHub Pages Ready"
                description="Relative bundle paths ensure clean loading across any subpath."
              />
              <AlertBanner
                mode="danger"
                title="Validation Error"
                description="One or more required fields need attention before saving."
              />
              <AlertBanner
                mode="retry"
                title="Connection Interrupted"
                description={`Retry attempts triggered: ${retryCount}`}
                onRetry={() => setRetryCount((c) => c + 1)}
              />
            </div>

            <Divider label="Toast Triggers" />

            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  onToast({
                    title: 'Changes saved',
                    description: 'Synced locally.',
                  })
                }
              >
                Default Toast
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  onToast({
                    title: 'Item archived',
                    actionLabel: 'Undo',
                    onAction: () => onToast({ title: 'Archive undone' }),
                  })
                }
              >
                Toast with Undo
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() =>
                  onToast({
                    title: 'Request failed',
                    description: 'Check permissions.',
                    tone: 'danger',
                  })
                }
              >
                Danger Toast
              </Button>
            </div>
          </div>
        </SpecimenSection>

        {/* 37. Tooltip, Popover & Hover Card */}
        <SpecimenSection
          id="comp-tooltip-popover"
          title="Tooltip, Popover & Hover Card"
          description="Hover hint, click-triggered floating panel, and rich profile hover preview."
        >
          <div className="flex flex-wrap items-center gap-6 py-2">
            <Tooltip content="Shortcut: Cmd + S">
              <Button variant="outline">Hover for Tooltip</Button>
            </Tooltip>

            <Popover
              trigger={<Button variant="secondary">Open Popover</Button>}
            >
              <div className="space-y-2">
                <p className="font-display text-xs font-semibold text-ink-strong">
                  Monochrome Popover
                </p>
                <p className="text-xs text-ink-muted leading-5">
                  Uses --bg-surface-glass with backdrop blur; closes on outside
                  click or Esc.
                </p>
              </div>
            </Popover>

            <HoverCard
              trigger={
                <Button variant="outline" size="sm">
                  Hover Profile Card
                </Button>
              }
            >
              <div className="flex items-start gap-3">
                <Avatar initials="MS" size="md" />
                <div className="space-y-1">
                  <p className="font-display text-sm font-semibold text-ink-strong">
                    Mina Sato
                  </p>
                  <p className="text-xs text-ink-subtle">
                    Systems Architect · Tokyo
                  </p>
                  <p className="font-mono text-2xs tabular-nums text-ink-faint">
                    48 components maintained
                  </p>
                </div>
              </div>
            </HoverCard>
          </div>
        </SpecimenSection>

        {/* 38. Spinners, Meter, Progress & Skeletons */}
        <SpecimenSection
          id="comp-loaders"
          title="Spinners, Progress Bar, Meter & Skeletons"
          description="Loading spinners, determinate progress tracks, resource meters, and placeholder shapes."
        >
          <div className="space-y-8">
            <div className="flex items-center gap-5">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
              <span className="font-mono text-xs text-ink-subtle">
                sm · md · lg
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <ProgressBar value={progressVal} label="Upload Progress" />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setProgressVal((v) => Math.max(0, v - 15))}
                  >
                    -15%
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setProgressVal((v) => Math.min(100, v + 15))
                    }
                  >
                    +15%
                  </Button>
                </div>
              </div>

              <Meter label="Storage Quota" value={74} max={100} unit=" GB" />
            </div>

            <Divider />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-ink-muted">
                  Skeleton Placeholder
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSkeleton((s) => !s)}
                >
                  {showSkeleton ? 'Reveal Content' : 'Show Skeleton'}
                </Button>
              </div>

              {showSkeleton ? (
                <div className="p-5 rounded-lg bg-faint space-y-3">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-3.5 w-1/3" />
                      <Skeleton className="h-3 w-1/4" />
                    </div>
                  </div>
                  <Skeleton className="h-12 w-full" />
                </div>
              ) : (
                <div className="p-5 rounded-lg bg-faint flex items-center gap-3">
                  <Avatar initials="UI" size="md" />
                  <div>
                    <p className="text-sm font-medium text-ink-strong">
                      Content Loaded
                    </p>
                    <p className="text-xs text-ink-subtle">
                      Placeholder replaced with live view.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </SpecimenSection>

        {/* 39. ScrollArea & AspectRatio */}
        <SpecimenSection
          id="comp-scroll-aspect"
          title="Scroll Area & Aspect Ratio"
          description="Consistent cross-OS custom thin scrollbars and locked proportional media containers."
          unboxed
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-2">
              <span className="block text-xs font-medium text-ink-muted">
                Custom ScrollArea
              </span>
              <ScrollArea maxHeight="13rem">
                <div className="divide-y divide-line-subtle">
                  {Array.from({ length: 12 }, (_, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-2.5 flex items-center justify-between text-xs"
                    >
                      <span className="text-ink-strong">
                        Log entry #{idx + 101}
                      </span>
                      <span className="font-mono text-2xs tabular-nums text-ink-faint">
                        00:{String(idx * 4).padStart(2, '0')}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-ink-muted">
                  AspectRatio ({aspectChoice})
                </span>
                <SegmentedControl
                  value={aspectChoice}
                  onChange={setAspectChoice}
                  options={[
                    { value: '16/9', label: '16:9' },
                    { value: '4/3', label: '4:3' },
                    { value: '1/1', label: '1:1' },
                  ]}
                />
              </div>

              <AspectRatio
                ratio={
                  aspectChoice === '16/9'
                    ? 16 / 9
                    : aspectChoice === '4/3'
                      ? 4 / 3
                      : 1
                }
              >
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                  <span className="font-mono text-sm font-semibold tabular-nums text-ink-strong">
                    {aspectChoice}
                  </span>
                  <span className="text-xs text-ink-subtle mt-1">
                    Proportional container lock
                  </span>
                </div>
              </AspectRatio>
            </div>
          </div>
        </SpecimenSection>

        {/* 40. Collapsible & Accordion */}
        <SpecimenSection
          id="comp-collapsible-accordion"
          title="Collapsible (Disclosure) & Accordion"
          description="Standalone single-item disclosure and grouped multi-section accordion."
          unboxed
        >
          <div className="space-y-6">
            <Collapsible
              title="Single Disclosure (Collapsible)"
              subtitle="Manages one independent expand/collapse panel."
              defaultOpen
            >
              Unlike a grouped Accordion, a standalone Collapsible toggles an
              individual metadata or configuration panel without coordinating
              sibling panels.
            </Collapsible>

            <Accordion
              items={[
                {
                  id: 'acc-1',
                  title: 'Single Source of Truth Tokens',
                  meta: 'src/index.css',
                  content:
                    'All colors, typography scales, and radii live inside :root and .dark CSS variables.',
                },
                {
                  id: 'acc-2',
                  title: 'Zero Heavy Shadows',
                  meta: '1px Borders',
                  content:
                    'Hierarchy is defined with crisp 1px borders, subtle surface steps, and generous whitespace.',
                },
                {
                  id: 'acc-3',
                  title: 'GitHub Pages Static Compatible',
                  meta: 'base: "./"',
                  content:
                    'Built with relative asset URLs so deployment works on any repository subpath.',
                },
              ]}
            />
          </div>
        </SpecimenSection>

        {/* 41. MasonryGrid */}
        <SpecimenSection
          id="comp-masonry"
          title="Masonry Grid"
          description="Staggered multi-column layout preserving natural variable card heights."
          unboxed
        >
          <MasonryGrid>
            {MASONRY_NOTES.map((note) => (
              <MasonryItem key={note.id}>
                <h3 className="font-display text-sm font-semibold text-ink-strong">
                  {note.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-ink-muted">
                  {note.body}
                </p>
              </MasonryItem>
            ))}
          </MasonryGrid>
        </SpecimenSection>

        {/* 42. Split Pane & Sticky Header Frame */}
        <SpecimenSection
          id="comp-split-sticky"
          title="Resizable Split Pane & Sticky Header Frame"
          description="Draggable dual-pane divider and nested sticky header layout shell."
          unboxed
        >
          <div className="space-y-8">
            <SplitPane
              left={
                <div className="space-y-1">
                  <p className="font-display text-sm font-semibold text-ink-strong">
                    Left Pane
                  </p>
                  <p className="text-xs text-ink-muted">
                    Drag the center divider horizontally to resize both panels.
                  </p>
                </div>
              }
              right={
                <div className="space-y-1">
                  <p className="font-display text-sm font-semibold text-ink-strong">
                    Right Pane
                  </p>
                  <p className="text-xs text-ink-muted">
                    Fluidly expands to fill the remaining width.
                  </p>
                </div>
              }
            />

            <StickyHeaderFrame />
          </div>
        </SpecimenSection>

        {/* 43. Carousel, Empty State & Card */}
        <SpecimenSection
          id="comp-carousel-empty"
          title="Carousel, Empty State & Card"
          description="Horizontal overflow slider, empty placeholder frame, and structured single-elevation card."
          unboxed
        >
          <div className="space-y-10">
            <HorizontalSlider itemStepPx={280}>
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <div
                  key={idx}
                  className="w-64 shrink-0 rounded-xl border border-line bg-surface p-6 space-y-2"
                >
                  <StatusBadge variant="bordered">Item 0{idx}</StatusBadge>
                  <h3 className="font-display text-sm font-semibold text-ink-strong pt-1">
                    Carousel Slide {idx}
                  </h3>
                  <p className="text-xs text-ink-subtle leading-5">
                    Scrolls smoothly with overflow-aware external 36px
                    navigation chevrons.
                  </p>
                </div>
              ))}
            </HorizontalSlider>

            <Grid cols={2}>
              <EmptyState
                icon={<FolderOpen size={18} strokeWidth={1.75} />}
                title="No Records Found"
                description="Create a new item or adjust your filters to populate this workspace."
                actionLabel="Create Item"
                onAction={() => onToast({ title: 'Empty state CTA clicked' })}
              />

              <Card
                title="Structured Card"
                subtitle="Header, body, and footer slots."
                action={<StatusBadge variant="bordered">v1.0</StatusBadge>}
                footer={
                  <>
                    <span className="font-mono text-2xs tabular-nums text-ink-faint">
                      Updated today
                    </span>
                    <Button variant="outline" size="sm">
                      Inspect
                    </Button>
                  </>
                }
              >
                <p className="text-xs leading-relaxed text-ink-muted">
                  Clean single-elevation surface framed by a 1px hairline border
                  without heavy shadows or nested card boxes.
                </p>
              </Card>
            </Grid>
          </div>
        </SpecimenSection>

        {/* 44. Image Viewer / Lightbox */}
        <SpecimenSection
          id="comp-lightbox"
          title="Image Viewer / Lightbox"
          description="Click any plate to open the full-screen zoomable gallery overlay with keyboard navigation."
          unboxed
        >
          <ImageViewer />
        </SpecimenSection>

        {/* 45. Video & Audio Player */}
        <SpecimenSection
          id="comp-media-player"
          title="Video & Audio Media Player"
          description="Custom monochrome playback controls, timeline scrubber, mute toggle, and speed switcher."
          unboxed
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <MediaPlayer mode="video" title="Architectural Motion Study" />
            <MediaPlayer mode="audio" title="Design System Walkthrough (Audio)" />
          </div>
        </SpecimenSection>

        {/* 46. Onboarding Tour & Form Fieldset */}
        <SpecimenSection
          id="comp-tour-form"
          title="Onboarding Tour Spotlight & Form Fieldset"
          description="Guided spotlight walkthrough overlay and structured fieldset wrapper with character counter."
          unboxed
        >
          <div className="space-y-6">
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-ink-strong">
                    Interactive Feature Walkthrough
                  </p>
                  <p className="text-xs text-ink-subtle">
                    Dims the viewport and highlights components step-by-step.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Compass size={14} strokeWidth={1.75} />}
                  onClick={() => setTourOpen(true)}
                >
                  Start Spotlight Tour
                </Button>
              </div>
            </Card>

            <FormFieldset
              legend="Profile Summary Fieldset"
              description="Coordinates label, helper text, character limit counter, and validation."
              charCount={fieldsetBio.length}
              maxLength={80}
              error={
                fieldsetBio.length > 80
                  ? 'Exceeded maximum 80 characters.'
                  : undefined
              }
            >
              <TextArea
                id="fieldset-bio"
                value={fieldsetBio}
                onChange={(e) => setFieldsetBio(e.target.value)}
                rows={2}
              />
            </FormFieldset>
          </div>
        </SpecimenSection>
      </div>

      {/* Categorized Sticky Table of Contents (Desktop) */}
      <aside
        aria-label="Table of contents"
        className="hidden lg:block w-60 shrink-0 sticky top-10 max-h-[calc(100vh-7rem)] overflow-y-auto custom-scrollbar pr-2"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
            On this page
          </span>
          <span className="font-mono text-2xs tabular-nums text-ink-faint">
            {SHOWCASE_ANCHORS.length}
          </span>
        </div>

        <nav className="space-y-5">
          {TOC_GROUPS.map((group) => (
            <div key={group.category} className="space-y-1.5">
              <p className="font-mono text-2xs uppercase tracking-wider text-ink-faint">
                {group.category}
              </p>
              <div className="border-l border-line space-y-0.5">
                {group.items.map((item) => {
                  const active = item.id === activeAnchor;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={[
                        'block w-full text-left pl-3 py-1 text-xs truncate transition-colors cursor-pointer -ml-px border-l-2',
                        active
                          ? 'border-line-focus text-ink-strong font-medium'
                          : 'border-transparent text-ink-subtle hover:text-ink-strong',
                      ].join(' ')}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* Modals, Drawers & Tour */}
      <Modal
        open={modalSize !== null}
        onClose={() => setModalSize(null)}
        size={modalSize ?? 'lg'}
        title={
          modalSize === '2xl'
            ? 'Wide Modal Dialog (max-w-2xl)'
            : 'Confirmation Dialog (max-w-lg)'
        }
        subtitle="Press Esc or click outside to dismiss."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalSize(null)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setModalSize(null);
                onToast({ title: 'Confirmed modal dialog' });
              }}
            >
              Confirm
            </Button>
          </>
        }
      >
        <p>
          Centered monochrome modal surface with blurred backdrop and keyboard
          dismissal.
        </p>
      </Modal>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        size="lg"
        title="Delete Resource?"
        subtitle="This action cannot be undone."
        footer={
          <>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setConfirmOpen(false);
                onToast({ title: 'Resource deleted', tone: 'danger' });
              }}
            >
              Delete Permanently
            </Button>
          </>
        }
      >
        <AlertBanner
          mode="danger"
          description="Confirming will permanently remove the selected record and linked metadata."
        />
      </Modal>

      <Drawer
        open={drawerSide !== null}
        onClose={() => setDrawerSide(null)}
        side={drawerSide ?? 'right'}
        title={`Drawer (${drawerSide ?? 'right'})`}
        subtitle="Secondary workflow panel."
        footer={
          <Button
            variant="primary"
            size="sm"
            onClick={() => setDrawerSide(null)}
          >
            Close
          </Button>
        }
      >
        <p className="text-xs leading-relaxed text-ink-muted">
          Supports right, left, and bottom edge anchoring with Esc and backdrop
          dismissal.
        </p>
      </Drawer>

      <OnboardingTour
        open={tourOpen}
        onClose={() => setTourOpen(false)}
        steps={[
          {
            targetId: 'comp-rich-editor',
            title: 'Block-Based Rich Editor',
            description:
              'Format headings, checklists, quotes, and trigger slash commands directly inside blocks.',
          },
          {
            targetId: 'comp-signature',
            title: 'Canvas Signature Pad',
            description:
              'Supports mouse, pen, and touch signatures with PNG capture.',
          },
          {
            targetId: 'comp-lightbox',
            title: 'Zoomable Lightbox Gallery',
            description:
              'Click any thumbnail to inspect plates full-screen with keyboard arrow navigation.',
          },
        ]}
      />
    </div>
  );
}
