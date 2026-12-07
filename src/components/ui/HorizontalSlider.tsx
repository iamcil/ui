import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IconButton } from './IconButton';

export interface HorizontalSliderProps {
  children: ReactNode;
  className?: string;
  itemStepPx?: number;
}

export function HorizontalSlider({
  children,
  className = '',
  itemStepPx = 320,
}: HorizontalSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(maxScroll - el.scrollLeft > 2);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(el);

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      observer.disconnect();
    };
  }, [updateScrollState, children]);

  const scrollByDirection = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * itemStepPx, behavior: 'smooth' });
  };

  return (
    <div className={['relative', className].filter(Boolean).join(' ')}>
      {canScrollLeft ? (
        <div className="absolute left-2 lg:-left-11 top-1/2 -translate-y-1/2 z-10">
          <IconButton
            variant="surface"
            size="lg"
            radius="lg"
            label="Scroll left"
            onClick={() => scrollByDirection(-1)}
          >
            <ChevronLeft size={16} strokeWidth={1.75} />
          </IconButton>
        </div>
      ) : null}

      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth"
      >
        {children}
      </div>

      {canScrollRight ? (
        <div className="absolute right-2 lg:-right-11 top-1/2 -translate-y-1/2 z-10">
          <IconButton
            variant="surface"
            size="lg"
            radius="lg"
            label="Scroll right"
            onClick={() => scrollByDirection(1)}
          >
            <ChevronRight size={16} strokeWidth={1.75} />
          </IconButton>
        </div>
      ) : null}
    </div>
  );
}
