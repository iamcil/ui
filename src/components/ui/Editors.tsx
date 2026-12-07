import { useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  AtSign,
  Bold,
  Check,
  CheckSquare,
  Code,
  Hash,
  Heading2,
  Italic,
  List,
  Plus,
  Quote,
  Trash2,
  Type,
} from 'lucide-react';
import { SegmentedControl } from './SegmentedControl';
import { Chip } from './DataDisplay';

/* ── RichTextEditor (Block-based WYSIWYG + Toolbar + Slash Commands) ──────── */

export type RichBlockType =
  | 'paragraph'
  | 'heading'
  | 'bullet'
  | 'todo'
  | 'quote'
  | 'code';

export interface RichBlock {
  id: string;
  type: RichBlockType;
  text: string;
  bold?: boolean;
  italic?: boolean;
  checked?: boolean;
}

const SLASH_OPTIONS: Array<{
  type: RichBlockType;
  label: string;
  hint: string;
  icon: ReactNode;
}> = [
  {
    type: 'paragraph',
    label: 'Text',
    hint: 'Plain body paragraph',
    icon: <Type size={14} strokeWidth={1.75} />,
  },
  {
    type: 'heading',
    label: 'Heading',
    hint: 'Section display title',
    icon: <Heading2 size={14} strokeWidth={1.75} />,
  },
  {
    type: 'bullet',
    label: 'Bulleted List',
    hint: 'Unordered list item',
    icon: <List size={14} strokeWidth={1.75} />,
  },
  {
    type: 'todo',
    label: 'Checklist',
    hint: 'Interactive task item',
    icon: <CheckSquare size={14} strokeWidth={1.75} />,
  },
  {
    type: 'quote',
    label: 'Blockquote',
    hint: 'Indented callout text',
    icon: <Quote size={14} strokeWidth={1.75} />,
  },
  {
    type: 'code',
    label: 'Code Block',
    hint: 'Monospace snippet',
    icon: <Code size={14} strokeWidth={1.75} />,
  },
];

const DEFAULT_BLOCKS: RichBlock[] = [
  {
    id: 'b1',
    type: 'heading',
    text: 'Architecture Specification',
  },
  {
    id: 'b2',
    type: 'paragraph',
    text: 'Type "/" inside any block to open slash commands, or use the toolbar above to format blocks.',
  },
  {
    id: 'b3',
    type: 'todo',
    text: 'Verify monochrome Light and Dark contrast tokens',
    checked: true,
  },
  {
    id: 'b4',
    type: 'quote',
    text: 'Define hierarchy using crisp 1px borders and generous whitespace.',
  },
];

export function RichTextEditor({
  initialBlocks = DEFAULT_BLOCKS,
}: {
  initialBlocks?: RichBlock[];
}) {
  const [blocks, setBlocks] = useState<RichBlock[]>(initialBlocks);
  const [activeId, setActiveId] = useState<string>(initialBlocks[0]?.id ?? 'b1');
  const [slashBlockId, setSlashBlockId] = useState<string | null>(null);
  const blockRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const activeBlock = blocks.find((b) => b.id === activeId) ?? blocks[0];

  const updateBlock = (id: string, patch: Partial<RichBlock>) => {
    setBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    );
  };

  const addBlockAfter = (afterId: string, type: RichBlockType = 'paragraph') => {
    const newId = `blk-${Date.now()}`;
    setBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === afterId);
      const next = [...prev];
      next.splice(idx + 1, 0, { id: newId, type, text: '', checked: false });
      return next;
    });
    setActiveId(newId);
    requestAnimationFrame(() => blockRefs.current[newId]?.focus());
  };

  const removeBlock = (id: string) => {
    setBlocks((prev) => {
      if (prev.length <= 1) return prev;
      const idx = prev.findIndex((b) => b.id === id);
      const next = prev.filter((b) => b.id !== id);
      const fallback = next[Math.max(0, idx - 1)];
      if (fallback) {
        setActiveId(fallback.id);
        requestAnimationFrame(() => blockRefs.current[fallback.id]?.focus());
      }
      return next;
    });
  };

  const handleKeyDown = (
    block: RichBlock,
    e: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (slashBlockId === block.id) {
        setSlashBlockId(null);
        return;
      }
      addBlockAfter(block.id, block.type === 'bullet' || block.type === 'todo' ? block.type : 'paragraph');
    } else if (e.key === 'Backspace' && block.text === '' && blocks.length > 1) {
      e.preventDefault();
      setSlashBlockId(null);
      removeBlock(block.id);
    } else if (e.key === 'Escape' && slashBlockId) {
      e.stopPropagation();
      setSlashBlockId(null);
    }
  };

  return (
    <div className="rounded-xl border border-line bg-surface overflow-visible">
      {/* Toolbar */}
      <div className="px-3 py-2 border-b border-line bg-faint rounded-t-xl flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          {SLASH_OPTIONS.map((opt) => {
            const isActiveType = activeBlock?.type === opt.type;
            return (
              <button
                key={opt.type}
                type="button"
                title={opt.label}
                onClick={() =>
                  activeBlock && updateBlock(activeBlock.id, { type: opt.type })
                }
                className={[
                  'h-7 px-2 rounded-md text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer',
                  isActiveType
                    ? 'bg-hover-strong text-ink-strong font-medium'
                    : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
                ].join(' ')}
              >
                {opt.icon}
                <span className="hidden sm:inline">{opt.label}</span>
              </button>
            );
          })}

          <span className="h-4 w-px bg-line mx-1" aria-hidden="true" />

          <button
            type="button"
            aria-label="Toggle bold"
            onClick={() =>
              activeBlock &&
              updateBlock(activeBlock.id, { bold: !activeBlock.bold })
            }
            className={[
              'h-7 w-7 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer',
              activeBlock?.bold
                ? 'bg-accent text-accent-fg'
                : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
            ].join(' ')}
          >
            <Bold size={13} strokeWidth={1.75} />
          </button>

          <button
            type="button"
            aria-label="Toggle italic"
            onClick={() =>
              activeBlock &&
              updateBlock(activeBlock.id, { italic: !activeBlock.italic })
            }
            className={[
              'h-7 w-7 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer',
              activeBlock?.italic
                ? 'bg-accent text-accent-fg'
                : 'text-ink-muted hover:bg-hover hover:text-ink-strong',
            ].join(' ')}
          >
            <Italic size={13} strokeWidth={1.75} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => activeBlock && addBlockAfter(activeBlock.id)}
          className="h-7 px-2.5 rounded-md border border-line bg-surface hover:bg-hover text-xs text-ink-strong inline-flex items-center gap-1 cursor-pointer"
        >
          <Plus size={12} strokeWidth={1.75} />
          <span>Add Block</span>
        </button>
      </div>

      {/* Blocks */}
      <div className="p-5 space-y-2.5">
        {blocks.map((block) => {
          const isSlashOpen = slashBlockId === block.id;
          return (
            <div key={block.id} className="relative group flex items-start gap-2.5">
              {block.type === 'bullet' ? (
                <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-ink-strong shrink-0 ml-1" />
              ) : block.type === 'todo' ? (
                <button
                  type="button"
                  aria-label="Toggle checklist item"
                  onClick={() =>
                    updateBlock(block.id, { checked: !block.checked })
                  }
                  className={[
                    'mt-1.5 h-4 w-4 rounded-xs border inline-flex items-center justify-center shrink-0 cursor-pointer',
                    block.checked
                      ? 'bg-accent border-transparent text-accent-fg'
                      : 'bg-surface border-line-strong text-transparent',
                  ].join(' ')}
                >
                  {block.checked ? <Check size={11} strokeWidth={2.25} /> : null}
                </button>
              ) : block.type === 'quote' ? (
                <span className="w-0.5 self-stretch bg-line-focus rounded-full shrink-0" />
              ) : null}

              <input
                ref={(el) => {
                  blockRefs.current[block.id] = el;
                }}
                type="text"
                value={block.text}
                placeholder="Type '/' for commands..."
                onFocus={() => setActiveId(block.id)}
                onKeyDown={(e) => handleKeyDown(block, e)}
                onChange={(e) => {
                  const val = e.target.value;
                  updateBlock(block.id, { text: val });
                  setSlashBlockId(val === '/' ? block.id : null);
                }}
                className={[
                  'flex-1 bg-transparent focus:outline-none py-1',
                  block.type === 'heading'
                    ? 'font-display text-lg font-semibold text-ink-strong tracking-tight'
                    : block.type === 'code'
                      ? 'font-mono text-xs px-3 py-2 rounded-lg bg-subtle border border-line text-ink-secondary'
                      : block.type === 'quote'
                        ? 'text-sm text-ink-muted italic'
                        : 'text-sm text-ink-primary',
                  block.bold ? 'font-semibold' : '',
                  block.italic ? 'italic' : '',
                  block.type === 'todo' && block.checked
                    ? 'line-through text-ink-faint'
                    : '',
                ].join(' ')}
              />

              {blocks.length > 1 ? (
                <button
                  type="button"
                  aria-label="Remove block"
                  onClick={() => removeBlock(block.id)}
                  className="opacity-0 group-hover:opacity-100 focus:opacity-100 h-6 w-6 mt-1 rounded-sm inline-flex items-center justify-center text-ink-faint hover:bg-hover hover:text-ink-strong transition-opacity cursor-pointer"
                >
                  <Trash2 size={12} strokeWidth={1.75} />
                </button>
              ) : null}

              {/* Slash Command Popover */}
              {isSlashOpen ? (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-1 z-40 w-64 p-1.5 rounded-lg border border-line bg-surface-glass backdrop-blur-md space-y-0.5"
                >
                  <p className="px-2 py-1 font-mono text-2xs uppercase tracking-wider text-ink-faint">
                    Turn into block
                  </p>
                  {SLASH_OPTIONS.map((opt) => (
                    <button
                      key={opt.type}
                      type="button"
                      onClick={() => {
                        updateBlock(block.id, { type: opt.type, text: '' });
                        setSlashBlockId(null);
                        blockRefs.current[block.id]?.focus();
                      }}
                      className="w-full px-2.5 py-2 rounded-md text-left hover:bg-hover flex items-center gap-2.5 cursor-pointer"
                    >
                      <span className="text-ink-muted shrink-0">{opt.icon}</span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-ink-strong">
                          {opt.label}
                        </span>
                        <span className="block text-2xs text-ink-subtle">
                          {opt.hint}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── MarkdownEditor (Split / Write / Preview) ─────────────────────────────── */

function renderInlineMarkdown(text: string): ReactNode[] {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-ink-strong">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded-xs bg-subtle border border-line font-mono text-xs text-ink-strong"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function SafeMarkdownPreview({ source }: { source: string }) {
  const lines = source.split('\n');
  const elements: ReactNode[] = [];
  let inCode = false;
  let codeBuffer: string[] = [];

  lines.forEach((line, idx) => {
    if (line.trim().startsWith('```')) {
      if (!inCode) {
        inCode = true;
        codeBuffer = [];
      } else {
        elements.push(
          <pre
            key={`code-${idx}`}
            className="p-3 rounded-lg border border-line bg-subtle font-mono text-xs overflow-x-auto text-ink-secondary"
          >
            <code>{codeBuffer.join('\n')}</code>
          </pre>,
        );
        inCode = false;
      }
      return;
    }

    if (inCode) {
      codeBuffer.push(line);
      return;
    }

    if (line.startsWith('### ')) {
      elements.push(
        <h4
          key={idx}
          className="font-display text-sm font-semibold text-ink-strong pt-1"
        >
          {renderInlineMarkdown(line.slice(4))}
        </h4>,
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h3
          key={idx}
          className="font-display text-base font-semibold text-ink-strong pt-1"
        >
          {renderInlineMarkdown(line.slice(3))}
        </h3>,
      );
    } else if (line.startsWith('# ')) {
      elements.push(
        <h2
          key={idx}
          className="font-display text-xl font-bold text-ink-strong tracking-tight"
        >
          {renderInlineMarkdown(line.slice(2))}
        </h2>,
      );
    } else if (line.startsWith('> ')) {
      elements.push(
        <blockquote
          key={idx}
          className="pl-3 border-l-2 border-line-strong text-xs italic text-ink-muted"
        >
          {renderInlineMarkdown(line.slice(2))}
        </blockquote>,
      );
    } else if (line.startsWith('- ')) {
      elements.push(
        <div key={idx} className="flex items-start gap-2 text-sm text-ink-secondary">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-ink-strong shrink-0" />
          <span>{renderInlineMarkdown(line.slice(2))}</span>
        </div>,
      );
    } else if (line.trim() === '') {
      elements.push(<div key={idx} className="h-2" />);
    } else {
      elements.push(
        <p key={idx} className="text-sm leading-6 text-ink-secondary">
          {renderInlineMarkdown(line)}
        </p>,
      );
    }
  });

  return <div className="space-y-2">{elements}</div>;
}

const DEFAULT_MARKDOWN = `# Release Notes
Monochrome **Paper & Ink** preview with *safe* inline formatting and \`tabular-nums\`.

- Supports headings, lists, blockquotes, and code fences
- Switch between Split, Write, and Preview modes

> All styles stay synchronized across Light and Dark themes.`;

export function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(DEFAULT_MARKDOWN);
  const [mode, setMode] = useState<'split' | 'write' | 'preview'>('split');

  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden">
      <div className="px-4 py-2.5 border-b border-line bg-faint flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-ink-muted">README.md</span>
        <SegmentedControl
          value={mode}
          onChange={setMode}
          options={[
            { value: 'split', label: 'Split' },
            { value: 'write', label: 'Write' },
            { value: 'preview', label: 'Preview' },
          ]}
        />
      </div>

      <div
        className={
          mode === 'split'
            ? 'grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-line'
            : ''
        }
      >
        {mode === 'write' || mode === 'split' ? (
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            aria-label="Markdown source"
            className="w-full min-h-60 p-4 bg-subtle font-mono text-xs leading-6 text-ink focus:outline-none resize-y"
          />
        ) : null}

        {mode === 'preview' || mode === 'split' ? (
          <div className="p-5 min-h-60 overflow-auto">
            <SafeMarkdownPreview source={markdown} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ── MentionsInput (@users & #tags) ───────────────────────────────────────── */

const MENTION_USERS = ['mina', 'alex', 'kiran', 'zed'];
const MENTION_TAGS = ['monochrome', 'tokens', 'a11y', 'release'];

export function MentionsInput() {
  const [text, setText] = useState(
    'Assigning @mina to audit #tokens and #a11y before release.',
  );
  const [trigger, setTrigger] = useState<{
    symbol: '@' | '#';
    query: string;
  } | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const suggestions = useMemo(() => {
    if (!trigger) return [];
    const pool = trigger.symbol === '@' ? MENTION_USERS : MENTION_TAGS;
    return pool.filter((item) =>
      item.toLowerCase().includes(trigger.query.toLowerCase()),
    );
  }, [trigger]);

  const extractedTokens = useMemo(() => {
    const matches = text.match(/([@#][a-zA-Z0-9_-]+)/g) ?? [];
    return Array.from(new Set(matches));
  }, [text]);

  const handleChange = (val: string) => {
    setText(val);
    const match = val.match(/(?:^|\s)([@#])([a-zA-Z0-9_-]*)$/);
    if (match) {
      setTrigger({ symbol: match[1] as '@' | '#', query: match[2] });
    } else {
      setTrigger(null);
    }
  };

  const insertToken = (symbol: '@' | '#', item: string) => {
    if (trigger) {
      const replaced = text.replace(
        new RegExp(`([@#])${trigger.query}$`),
        `${symbol}${item} `,
      );
      setText(replaced);
    } else {
      const spacer = text.length > 0 && !text.endsWith(' ') ? ' ' : '';
      setText(`${text}${spacer}${symbol}${item} `);
    }
    setTrigger(null);
    inputRef.current?.focus();
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-ink-muted">
          Type <code className="font-mono">@</code> for users or{' '}
          <code className="font-mono">#</code> for tags
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              const spacer = text.length > 0 && !text.endsWith(' ') ? ' ' : '';
              setText(`${text}${spacer}@`);
              setTrigger({ symbol: '@', query: '' });
              inputRef.current?.focus();
            }}
            className="h-7 px-2 rounded-md border border-line bg-surface hover:bg-hover font-mono text-2xs text-ink-secondary inline-flex items-center gap-1 cursor-pointer"
          >
            <AtSign size={12} strokeWidth={1.75} />
            <span>Mention</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const spacer = text.length > 0 && !text.endsWith(' ') ? ' ' : '';
              setText(`${text}${spacer}#`);
              setTrigger({ symbol: '#', query: '' });
              inputRef.current?.focus();
            }}
            className="h-7 px-2 rounded-md border border-line bg-surface hover:bg-hover font-mono text-2xs text-ink-secondary inline-flex items-center gap-1 cursor-pointer"
          >
            <Hash size={12} strokeWidth={1.75} />
            <span>Tag</span>
          </button>
        </div>
      </div>

      <div className="relative">
        <textarea
          ref={inputRef}
          rows={3}
          value={text}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && trigger) {
              e.stopPropagation();
              setTrigger(null);
            }
          }}
          placeholder="Write a note with @mentions or #tags..."
          className="w-full p-3 rounded-lg border border-line bg-subtle text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-line-focus"
        />

        {trigger && suggestions.length > 0 ? (
          <ul
            role="listbox"
            className="absolute left-0 top-full mt-1.5 z-40 w-56 p-1 rounded-lg border border-line bg-surface-glass backdrop-blur-md"
          >
            {suggestions.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => insertToken(trigger.symbol, item)}
                  className="w-full px-2.5 py-2 rounded-md text-left font-mono text-xs text-ink-strong hover:bg-hover flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {trigger.symbol}
                    {item}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {extractedTokens.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-2xs text-ink-faint mr-1">
            Detected:
          </span>
          {extractedTokens.map((tok) => (
            <Chip key={tok} label={tok} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
