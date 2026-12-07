export const APP_NAME = 'UI';

export const THEME_STORAGE_KEY = 'paperink_theme';

export interface TocEntry {
  id: string;
  label: string;
}

export interface TocGroup {
  category: string;
  items: TocEntry[];
}

export const TOC_GROUPS: TocGroup[] = [
  {
    category: 'Inputs & Controls',
    items: [
      { id: 'comp-buttons', label: 'Buttons & Loading' },
      { id: 'comp-icon-split-fab', label: 'Icon, Split & FAB' },
      { id: 'comp-toggle-group', label: 'Toggle Button Group' },
      { id: 'comp-text-inputs', label: 'Text, Password & Textarea' },
      { id: 'comp-copy-field', label: 'Copy Field' },
      { id: 'comp-search', label: 'Search Input' },
      { id: 'comp-number-rating', label: 'Number Stepper & Rating' },
      { id: 'comp-pin', label: 'Verification Pin Input' },
      { id: 'comp-selection', label: 'Checkboxes, Radios & Switches' },
      { id: 'comp-select-multi', label: 'Select & Multi-Select' },
      { id: 'comp-combobox', label: 'Combobox Autocomplete' },
      { id: 'comp-calendar', label: 'Inline Calendar' },
      { id: 'comp-pickers', label: 'Date, Time & Color Pickers' },
      { id: 'comp-slider-upload', label: 'Range Slider & File Upload' },
    ],
  },
  {
    category: 'Rich Content & Editors',
    items: [
      { id: 'comp-rich-editor', label: 'Rich Text Editor (WYSIWYG)' },
      { id: 'comp-markdown-editor', label: 'Markdown Editor' },
      { id: 'comp-mentions', label: 'Mentions & Tag Input' },
    ],
  },
  {
    category: 'Specialized Inputs',
    items: [
      { id: 'comp-phone-currency', label: 'Phone & Currency Inputs' },
      { id: 'comp-signature', label: 'Signature Pad' },
      { id: 'comp-sortable', label: 'Sortable Drag & Drop List' },
    ],
  },
  {
    category: 'Navigation & Menus',
    items: [
      { id: 'comp-navbar-sidebar', label: 'Navbar & Embedded Sidebar' },
      { id: 'comp-breadcrumbs', label: 'Breadcrumbs' },
      { id: 'comp-tabs-segmented', label: 'Tabs & Segmented Control' },
      { id: 'comp-pagination-stepper', label: 'Pagination & Stepper' },
      { id: 'comp-command-kbd', label: 'Command Menu & Keycaps' },
      { id: 'comp-dropdown-context', label: 'Dropdown & Context Menu' },
    ],
  },
  {
    category: 'Data Display',
    items: [
      { id: 'comp-table', label: 'Data Table' },
      { id: 'comp-tree', label: 'Tree View' },
      { id: 'comp-stats', label: 'Stat Cards & Sparklines' },
      { id: 'comp-charts', label: 'Bar, Line & Progress Ring' },
      { id: 'comp-feed-timeline', label: 'Activity Feed & Timeline' },
      { id: 'comp-badges-avatars', label: 'Badges, Chips & Avatars' },
      { id: 'comp-description-code', label: 'Description List & Code Block' },
    ],
  },
  {
    category: 'Feedback & Overlays',
    items: [
      { id: 'comp-modals', label: 'Modals & Alert Dialogs' },
      { id: 'comp-drawers', label: 'Drawers & Bottom Sheets' },
      { id: 'comp-alerts-toasts', label: 'Alert Banners & Toasts' },
      { id: 'comp-tooltip-popover', label: 'Tooltip, Popover & Hover Card' },
      { id: 'comp-loaders', label: 'Spinners, Meter & Skeletons' },
    ],
  },
  {
    category: 'Structural & Layout',
    items: [
      { id: 'comp-scroll-aspect', label: 'Scroll Area & Aspect Ratio' },
      { id: 'comp-collapsible-accordion', label: 'Collapsible & Accordion' },
      { id: 'comp-masonry', label: 'Masonry Grid' },
      { id: 'comp-split-sticky', label: 'Split Pane & Sticky Header' },
      { id: 'comp-carousel-empty', label: 'Carousel, Empty State & Card' },
    ],
  },
  {
    category: 'Interactive & Media',
    items: [
      { id: 'comp-lightbox', label: 'Image Viewer / Lightbox' },
      { id: 'comp-media-player', label: 'Video & Audio Player' },
      { id: 'comp-tour-form', label: 'Onboarding Tour & Fieldset' },
    ],
  },
  {
    category: 'Site Sections & Page Patterns',
    items: [
      { id: 'comp-site-announcements', label: 'Announcement & Cookie Bars' },
      { id: 'comp-site-header', label: 'Site Header & Mega Menu' },
      { id: 'comp-site-hero', label: 'Hero Section' },
      { id: 'comp-site-bento', label: 'Feature Bento & Logo Cloud' },
      { id: 'comp-site-pricing', label: 'Pricing Table' },
      { id: 'comp-site-comparison', label: 'Plan Comparison Matrix' },
      { id: 'comp-site-testimonials', label: 'Testimonials Grid' },
      { id: 'comp-site-faq', label: 'FAQ Section' },
      { id: 'comp-site-footer', label: 'Site Footer & Newsletter' },
      { id: 'comp-site-auth', label: 'Sign In & Sign Up Auth' },
      { id: 'comp-site-settings', label: 'Settings & Profile Panel' },
      { id: 'comp-site-comments', label: 'Comment & Chat Thread' },
      { id: 'comp-site-notifications', label: 'Notification Center / Inbox' },
      { id: 'comp-site-checkout', label: 'Checkout & Invoice Summary' },
      { id: 'comp-site-tokens', label: 'Color & Typography Tokens' },
      { id: 'comp-site-errors', label: 'Error & Status Pages (404 / 503)' },
    ],
  },
];

export const SHOWCASE_ANCHORS: TocEntry[] = TOC_GROUPS.flatMap(
  (group) => group.items,
);

export const TOC_TITLE_BY_ID: Record<string, string> = Object.fromEntries(
  SHOWCASE_ANCHORS.map((item) => [item.id, item.label]),
);
