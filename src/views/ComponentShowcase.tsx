import { useState, type ReactNode } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bookmark,
  Check,
  Command,
  Download,
  FolderOpen,
  Plus,
  Settings,
  Trash2,
} from 'lucide-react';
import {
  Accordion,
  AlertBanner,
  Avatar,
  AvatarGroup,
  BarChart,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  Chip,
  CodeBlock,
  ColorPicker,
  Combobox,
  ContextMenuArea,
  DataTable,
  DatePicker,
  Divider,
  Drawer,
  EmptyState,
  FileUpload,
  FloatingActionButton,
  Grid,
  HorizontalSlider,
  IconButton,
  Kbd,
  LineChart,
  ListFeed,
  Modal,
  MultiSelect,
  NumberInput,
  Pagination,
  PasswordInput,
  PinInput,
  Popover,
  ProgressBar,
  ProgressRing,
  RadioGroup,
  RangeSlider,
  Rating,
  SearchInput,
  SegmentedControl,
  SelectDropdown,
  Skeleton,
  Spinner,
  SplitButton,
  SplitPane,
  StatCard,
  StatusBadge,
  Stepper,
  Tabs,
  TextArea,
  TextInput,
  TimePicker,
  Timeline,
  ToggleGroup,
  ToggleSwitch,
  Tooltip,
  TopNavbar,
  type DrawerSide,
  type TableRowRecord,
  type ToastItem,
} from '../components/ui';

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
    <section id={id} className="scroll-mt-20 space-y-5">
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

export function ComponentShowcase({
  onToast,
  onOpenCommandMenu,
}: {
  onToast: ToastTrigger;
  onOpenCommandMenu: () => void;
}) {
  // Inputs
  const [toggleGroupVal, setToggleGroupVal] = useState<string[]>(['left']);
  const [textVal, setTextVal] = useState('');
  const [passwordVal, setPasswordVal] = useState('monochrome-2026');
  const [notesVal, setNotesVal] = useState('');
  const [searchVal, setSearchVal] = useState('');
  const [numberVal, setNumberVal] = useState(4);
  const [pinVal, setPinVal] = useState('4092');
  const [ratingVal, setRatingVal] = useState(4);

  // Selection
  const [checkA, setCheckA] = useState(true);
  const [checkB, setCheckB] = useState(false);
  const [radioVal, setRadioVal] = useState('comfortable');
  const [switchA, setSwitchA] = useState(true);
  const [switchB, setSwitchB] = useState(false);

  // Dropdowns & Pickers
  const [selectVal, setSelectVal] = useState('tsx');
  const [multiVal, setMultiVal] = useState<string[]>(['tokens', 'a11y']);
  const [comboVal, setComboVal] = useState<string>('command-menu');
  const [dateVal, setDateVal] = useState('2026-12-06');
  const [timeVal, setTimeVal] = useState('14:30');
  const [colorVal, setColorVal] = useState('#171717');
  const [rangeVal, setRangeVal] = useState(64);
  const [files, setFiles] = useState([
    { id: 'f1', name: 'tokens.css', size: 4280 },
  ]);

  // Navigation
  const [navId, setNavId] = useState('overview');
  const [crumbPath, setCrumbPath] = useState(['Root', 'Workspace', 'Components']);
  const [tabId, setTabId] = useState('preview');
  const [segId, setSegId] = useState('grid');
  const [page, setPage] = useState(2);
  const [step, setStep] = useState(1);

  // Data
  const [tableRows, setTableRows] = useState<TableRowRecord[]>(SAMPLE_TABLE_ROWS);
  const [chips, setChips] = useState(['monochrome', 'tabular-nums', 'wcag-aa']);
  const [newChip, setNewChip] = useState('');

  // Overlays & Feedback
  const [modalSize, setModalSize] = useState<'lg' | '2xl' | null>(null);
  const [drawerSide, setDrawerSide] = useState<DrawerSide | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [progressVal, setProgressVal] = useState(68);
  const [showSkeleton, setShowSkeleton] = useState(true);

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-12 sm:py-16 space-y-20">
      {/* Intro */}
      <header className="pb-10 border-b border-line space-y-3">
        <div className="flex items-center gap-2.5">
          <StatusBadge variant="bordered">Boilerplate</StatusBadge>
          <span className="font-mono text-2xs tabular-nums text-ink-subtle">
            Monochrome Paper &amp; Ink
          </span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-strong">
          Web UI Components
        </h1>
        <p className="text-base text-ink-muted max-w-2xl leading-relaxed">
          Reusable monochrome React &amp; Tailwind primitives with Light and
          Dark CSS variables, keyboard navigation, and accessible ARIA patterns.
        </p>
      </header>

      {/* 1. Buttons & FAB */}
      <SpecimenSection
        id="comp-buttons"
        title="Buttons, Split Buttons & FAB"
        description="Primary, secondary, outline, danger, icon, split dropdown, and floating action controls."
      >
        <div className="space-y-8">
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
          </div>

          <Divider label="Icon Buttons" />

          <div className="flex flex-wrap items-center gap-4">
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

          <Divider label="Split Buttons & FAB" />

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

      {/* 2. Toggle Group */}
      <SpecimenSection
        id="comp-toggle-group"
        title="Toggle Button Group"
        description="Connected multi-state toolbar buttons for formatting or alignment toggles."
      >
        <ToggleGroup
          label="Text Alignment"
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

      {/* 3. Text, Password & Textarea */}
      <SpecimenSection
        id="comp-text-inputs"
        title="Text Input, Password & Textarea"
        description="Standard single-line fields, password visibility toggles, and multi-line text areas."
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
              label="Password Field"
              value={passwordVal}
              onChange={(e) => setPasswordVal(e.target.value)}
            />
          </div>
          <TextArea
            id="sp-textarea"
            label="Multi-line Textarea"
            placeholder="Write architectural notes or descriptions..."
            value={notesVal}
            onChange={(e) => setNotesVal(e.target.value)}
          />
        </div>
      </SpecimenSection>

      {/* 4. Search Input */}
      <SpecimenSection
        id="comp-search"
        title="Search Bar"
        description="Global search input focusable anywhere by pressing / outside text fields."
      >
        <SearchInput
          value={searchVal}
          onChange={setSearchVal}
          placeholder="Press / to focus search..."
        />
      </SpecimenSection>

      {/* 5. Number Stepper, Pin Input & Rating */}
      <SpecimenSection
        id="comp-number-pin-rating"
        title="Number Stepper, Verification Pin & Rating"
        description="Numeric increment/decrement control, 6-digit OTP pin entry, and star rating."
      >
        <div className="space-y-8">
          <div className="flex flex-wrap items-start gap-10">
            <NumberInput
              label="Quantity Stepper"
              value={numberVal}
              min={0}
              max={24}
              onChange={setNumberVal}
            />
            <Rating
              label="Review Score"
              value={ratingVal}
              onChange={setRatingVal}
            />
          </div>

          <Divider />

          <PinInput
            label="Verification Code (supports paste & arrow keys)"
            length={6}
            value={pinVal}
            onChange={setPinVal}
          />
        </div>
      </SpecimenSection>

      {/* 6. Selection Controls */}
      <SpecimenSection
        id="comp-selection"
        title="Checkboxes, Radio Buttons & Toggle Switches"
        description="Multiple-choice checkboxes (with indeterminate state), radio groups, and switches."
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
              label="Indeterminate selection state"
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

      {/* 7. Dropdowns, Multi-Select & Combobox */}
      <SpecimenSection
        id="comp-selectors"
        title="Select Menu, Multi-Select & Combobox"
        description="Monochrome listbox dropdown, removable-chip multi-select, and type-to-filter autocomplete."
      >
        <div className="space-y-6">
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
            <Combobox
              label="Combobox Autocomplete"
              value={comboVal}
              onChange={setComboVal}
              placeholder="Type to filter..."
              options={[
                { value: 'accordion', label: 'Accordion' },
                { value: 'button', label: 'Button' },
                { value: 'command-menu', label: 'Command Menu' },
                { value: 'data-table', label: 'Data Table' },
                { value: 'drawer', label: 'Drawer' },
                { value: 'pin-input', label: 'Pin Input' },
              ]}
            />
          </div>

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

      {/* 8. Date, Time, Color & Range */}
      <SpecimenSection
        id="comp-pickers"
        title="Date Picker, Time Picker, Color Picker & Range Slider"
        description="Calendar popover, 30-minute slot selector, monochrome swatches, and linear range slider."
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
            <ColorPicker
              label="Color Picker"
              value={colorVal}
              onChange={setColorVal}
            />
            <RangeSlider
              label="Opacity / Scale"
              value={rangeVal}
              min={0}
              max={100}
              unit="%"
              onChange={setRangeVal}
            />
          </div>
        </div>
      </SpecimenSection>

      {/* 9. File Uploader */}
      <SpecimenSection
        id="comp-upload"
        title="File Uploader"
        description="Drag-and-drop or click dropzone listing attached files and sizes."
      >
        <FileUpload
          files={files}
          onAddFiles={(added) => setFiles((prev) => [...prev, ...added])}
          onRemoveFile={(id) =>
            setFiles((prev) => prev.filter((f) => f.id !== id))
          }
        />
      </SpecimenSection>

      {/* 10. Navbar & Breadcrumbs */}
      <SpecimenSection
        id="comp-navbar-breadcrumbs"
        title="Horizontal Navbar & Breadcrumbs"
        description="Top route bar and interactive hierarchical breadcrumb trail."
      >
        <div className="space-y-6">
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

          <div className="p-4 rounded-lg border border-line bg-faint flex items-center justify-between gap-4">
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
                Reset
              </Button>
            ) : null}
          </div>
        </div>
      </SpecimenSection>

      {/* 11. Tabs & Segmented Control */}
      <SpecimenSection
        id="comp-tabs-segmented"
        title="Tabs, Segmented Control & Command Menu"
        description="Underline tabs, monochrome segmented switcher, and Cmd+K / Ctrl+K command palette."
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

          <div className="flex flex-wrap items-center justify-between gap-4">
            <SegmentedControl
              value={segId}
              onChange={setSegId}
              options={[
                { value: 'grid', label: 'Grid' },
                { value: 'list', label: 'List' },
                { value: 'split', label: 'Split' },
              ]}
            />

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={onOpenCommandMenu}
                leftIcon={<Command size={13} strokeWidth={1.75} />}
              >
                Open Command Menu
              </Button>
            </div>
          </div>
        </div>
      </SpecimenSection>

      {/* 12. Pagination & Stepper */}
      <SpecimenSection
        id="comp-pagination-stepper"
        title="Pagination & Stepper"
        description="Multi-page dataset navigation and multi-step workflow wizard."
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
                { id: 's2', title: 'Primitives', subtitle: 'Build components' },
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

      {/* 13. Data Table */}
      <SpecimenSection
        id="comp-table"
        title="Data Table"
        description="Sortable columns, batch row selection, and double-click inline cell editing."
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

      {/* 14. Stat Cards */}
      <SpecimenSection
        id="comp-stats"
        title="Stat Cards"
        description="Monospace KPI tiles with delta badges and aligned tabular numerals."
        unboxed
      >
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
      </SpecimenSection>

      {/* 15. Charts & Progress Ring */}
      <SpecimenSection
        id="comp-charts"
        title="Charts & Progress Rings"
        description="Lightweight monochrome SVG bar charts, line graphs, and circular progress gauges."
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

      {/* 16. Activity Feed & Timeline */}
      <SpecimenSection
        id="comp-feed-timeline"
        title="Activity Feed & Timeline"
        description="Chronological list feed and vertical milestone timeline."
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

      {/* 17. Badges, Chips & Avatars */}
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

      {/* 18. Code Block */}
      <SpecimenSection
        id="comp-code"
        title="Code Block"
        description="Monospace snippet container with filename header and one-click clipboard copy."
        unboxed
      >
        <CodeBlock filename="ExampleDialog.tsx" language="tsx" code={SNIPPET_CODE} />
      </SpecimenSection>

      {/* 19. Modal & Context Menu */}
      <SpecimenSection
        id="comp-modals-context"
        title="Modal Dialog & Context Menu"
        description="Centered backdrop-blurred dialogs and right-click floating action menus."
      >
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={() => setModalSize('lg')}
            >
              Open Modal (lg)
            </Button>
            <Button
              variant="outline"
              onClick={() => setModalSize('2xl')}
            >
              Open Modal (2xl)
            </Button>
          </div>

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

      {/* 20. Drawers & Sheets */}
      <SpecimenSection
        id="comp-drawers"
        title="Drawers & Bottom Sheets"
        description="Slide-over secondary task panels anchored to right, left, or bottom edges."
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

      {/* 21. Alert Banners & Toasts */}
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

      {/* 22. Tooltip & Popover */}
      <SpecimenSection
        id="comp-tooltip-popover"
        title="Tooltip & Popover"
        description="Hover/focus tooltips and click-triggered glass surface popovers."
      >
        <div className="flex flex-wrap items-center gap-6 py-2">
          <Tooltip content="Shortcut: Cmd + S">
            <Button variant="outline">Hover or focus for Tooltip</Button>
          </Tooltip>

          <Popover
            trigger={<Button variant="secondary">Open Popover</Button>}
          >
            <div className="space-y-2">
              <p className="font-display text-xs font-semibold text-ink-strong">
                Monochrome Popover
              </p>
              <p className="text-xs text-ink-muted leading-5">
                Renders with --bg-surface-glass and backdrop blur; closes on
                outside click or Esc.
              </p>
            </div>
          </Popover>
        </div>
      </SpecimenSection>

      {/* 23. Loaders, Progress & Skeletons */}
      <SpecimenSection
        id="comp-loaders"
        title="Spinners, Progress Bar & Skeletons"
        description="Loading indicators, determinate progress tracks, and placeholder shapes."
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

          <div className="space-y-3 max-w-lg">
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
                onClick={() => setProgressVal((v) => Math.min(100, v + 15))}
              >
                +15%
              </Button>
            </div>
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
              <div className="p-5 rounded-lg border border-line bg-faint space-y-3">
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
              <div className="p-5 rounded-lg border border-line bg-faint flex items-center gap-3">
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

      {/* 24. Accordion & Split Pane */}
      <SpecimenSection
        id="comp-accordion-split"
        title="Accordion & Resizable Split Pane"
        description="Collapsible vertical disclosures and draggable two-pane container."
        unboxed
      >
        <div className="space-y-8">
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
        </div>
      </SpecimenSection>

      {/* 25. Carousel, Empty State & Card */}
      <SpecimenSection
        id="comp-carousel-empty"
        title="Carousel, Empty State & Card"
        description="Horizontal overflow slider with external chevrons, empty placeholder frame, and single-elevation card."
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
                  Scrolls smoothly with overflow-aware external 36px navigation
                  chevrons.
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

      {/* Modal Instance */}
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

      {/* Drawer Instance */}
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
    </div>
  );
}
