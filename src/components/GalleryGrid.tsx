import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import GalleryCard from './portfolio/GalleryCard';
import AnimatedNumber from './portfolio/animated-number';
import PhotoViewer from './portfolio/PhotoViewer';
import { Button } from './portfolio/ui/button';
import { EmptyIllustration, EmptyState } from './portfolio/ui/empty-state';
import { useMotionTier } from './portfolio/hooks/use-motion-tier';
import { curve, duration, motionSeconds, SPRING_INTERACT } from './portfolio/lib/motion';
import { playFrames, stopPanel } from '../lib/panel';
import { filterPhotos, photoCountLead, photoFilters, type GalleryLabels } from '../lib/photos';
import type { Photo, PhotoCategory } from '../lib/photoTypes';
import type { Lang } from '../i18n/ui';

export type { Photo, PhotoSizes, PhotoSource, PhotoVariant } from '../lib/photoTypes';

interface Props {
  photos: Photo[];
  lang: Lang;
  labels: GalleryLabels;
  reading: { href: string; label: string };
}

export default function GalleryGrid({ photos, lang, labels, reading }: Props) {
  const fullMotion = useMotionTier() === 'full';
  const opener = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<PhotoCategory | 'all'>('all');
  const [filterTrack, setFilterTrack] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const positions = useRef(new Map<HTMLElement, DOMRect>());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [failed, setFailed] = useState(() => new Set<string>());

  const available = photos.filter(photo => !failed.has(photo.id));
  const filters = photoFilters(available);
  // 最后一张缩略图损坏时也不能把访客留在空分类。
  const category = filters.some(([key]) => key === selected) ? selected : 'all';
  const visible = filterPhotos(available, category);
  // 直达链接的缩略图可能在水合前失败。仍让灯箱尝试这张照片的高清版本。
  const slides = activeId && failed.has(activeId)
    ? filterPhotos(photos.filter(photo => photo.id === activeId || !failed.has(photo.id)), category)
    : visible;
  const activeIndex = slides.findIndex(photo => photo.id === activeId);

  function selectFilter(key: typeof selected, button: HTMLButtonElement) {
    if (category === key) return;
    const before = positions.current;
    before.clear();
    if (fullMotion) {
      const active = button.parentElement?.querySelector<HTMLElement>('[aria-pressed="true"]');
      // 只在同一排沿用共享底色。换行时重建，避免从其它选项文字上扫过。
      if (active && active.offsetTop !== button.offsetTop) setFilterTrack(track => track + 1);
      grid.current?.querySelectorAll<HTMLElement>('button:not([inert])').forEach(card => {
        before.set(card, card.getBoundingClientRect());
      });
    }
    setSelected(key);
  }

  // 多列瀑布流无法从数组下标预测距离。先批量测量新位置，再移动留在附近的照片。
  // 外层交给 AnimatePresence 负责进退，内层独立变换，不改变按钮自身的按压和焦点。
  useLayoutEffect(() => {
    const before = positions.current;
    if (!before.size) return;
    const moves: { card: HTMLElement; dx: number; dy: number }[] = [];
    before.forEach((_, card) => stopPanel(card));
    before.forEach((rect, card) => {
      if (!fullMotion || !card.isConnected || card.inert) return;
      const next = card.getBoundingClientRect();
      if (next.bottom <= 0 || next.top >= innerHeight) return;
      const dx = rect.left - next.left, dy = rect.top - next.top;
      if (Math.abs(dx) + Math.abs(dy) > 1) moves.push({ card, dx, dy });
    });
    before.clear();
    for (const { card, dx, dy } of moves) {
      if (Math.abs(dy) > innerHeight / 2 || Math.abs(dx) > innerWidth / 2) {
        playFrames(card, [{ opacity: 0 }, { opacity: 1 }], duration.base, 'enter');
      } else {
        playFrames(card, [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }],
          duration.travel, 'enter');
      }
    }
  }, [category, fullMotion]);

  useEffect(() => {
    const readLink = () => {
      opener.current = null;
      const id = new URLSearchParams(location.hash.slice(1)).get('photo');
      if (id && photos.some(photo => photo.id === id)) {
        setSelected('all');
        setActiveId(id);
      } else setActiveId(null);
    };
    readLink();
    window.addEventListener('hashchange', readLink);
    return () => window.removeEventListener('hashchange', readLink);
  }, [photos]);

  // 连按时按顺序累积翻页，只将最终显示的作品写回当前历史记录。
  function step(delta: number) {
    setActiveId(current => {
      const index = slides.findIndex(photo => photo.id === current);
      if (index < 0) return current;
      return slides[(index + delta + slides.length) % slides.length]!.id;
    });
  }
  useLayoutEffect(() => {
    if (!activeId) return;
    const hash = '#photo=' + encodeURIComponent(activeId);
    if (location.hash !== hash) history.replaceState(history.state, '', location.pathname + location.search + hash);
  }, [activeId]);

  function close() {
    setActiveId(null);
    history.replaceState(history.state, '', location.pathname + location.search);
  }

  const options: [PhotoCategory | 'all', number][] = [['all', available.length], ...filters];
  return (
    <>
      <div className="mt-10 mb-9 text-center sm:mt-12 sm:mb-12">
        <h1 tabIndex={-1} className="text-ink text-title mb-4 font-semibold">{labels.title}</h1>
        <p className="text-ink/65 text-lead mx-auto max-w-2xl text-balance">
          {available.length ? <><AnimatedNumber value={available.length} />{' '}{photoCountLead(labels, available.length)}</> : labels.lead}
        </p>
      </div>
      {!available.length && (
        <EmptyState
          illustration={<EmptyIllustration />}
          className="glass-tier2 glass-float rounded-card"
          title={failed.size ? labels.unavailable : labels.empty}
          action={<Button asChild size="lg" variant="outline">
            <a href={reading.href}><BookOpen aria-hidden="true" />{reading.label}</a>
          </Button>}
        />
      )}
      {filters.length > 0 && (
        <div className="mb-8 flex flex-wrap justify-center gap-2 sm:mb-12" role="group" aria-label={labels.filter} data-gallery-filters="">
          {options.map(([key, count]) => (
            <Button key={key} type="button" size="lg" variant="outline"
              className="gallery-filter isolate gap-2 px-4 sm:px-5" data-category={key}
              aria-pressed={category === key} onClick={event => selectFilter(key, event.currentTarget)}>
              {category === key && <motion.span
                layoutId={fullMotion ? 'gallery-filter-' + filterTrack : undefined}
                transition={SPRING_INTERACT}
                aria-hidden="true" className="pointer-events-none absolute -inset-px -z-10 rounded-full bg-clay/15"
              />}
              {key === 'all' ? labels.all : labels.categories[key]}
              <span className="text-xs tabular-nums opacity-80">{count}</span>
            </Button>
          ))}
          <span className="sr-only" role="status">{labels.results.replace('{count}', String(visible.length))}</span>
        </div>
      )}
      {visible.length > 0 && <div ref={grid} className="relative columns-1 gap-6 sm:columns-2 sm:gap-8 lg:columns-3 xl:columns-4" data-gallery-grid="">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map(photo => (
            <motion.div
              key={photo.id}
              data-enter-card=""
              data-photo-id={photo.id}
              data-photo-title={photo.title}
              className="break-inside-avoid"
              initial={fullMotion ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: fullMotion ? motionSeconds(duration.exit) : 0, ease: curve.ui } }}
              transition={{ duration: fullMotion ? motionSeconds(duration.base) : 0, ease: curve.enter }}
            >
              <GalleryCard
                photo={photo}
                label={labels.cardAria.replace('{title}', photo.title)}
                alt={labels.alt.replace('{title}', photo.title)}
                onOpen={button => {
                  opener.current = button;
                  setActiveId(photo.id);
                }}
                onError={() => {
                  setFailed(current => current.has(photo.id) ? current : new Set(current).add(photo.id));
                }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>}
      {activeIndex >= 0 && (
        <PhotoViewer
          photo={slides[activeIndex]!} index={activeIndex} count={slides.length} lang={lang} labels={labels}
          opener={opener.current}
          onClose={close}
          onStep={step}
        />
      )}
    </>
  );
}
