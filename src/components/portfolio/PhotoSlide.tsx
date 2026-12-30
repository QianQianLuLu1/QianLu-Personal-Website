import { useEffect, useLayoutEffect, useRef, useState, type Ref, type TouchEvent } from 'react';
import { animate, motion, useIsPresent, useMotionValue } from 'framer-motion';
import type { Photo } from '../../lib/photoTypes';
import { useImageLoaded } from './hooks/use-image-loaded';
import { curve, duration, motionDistance, motionSeconds, SPRING_INTERACT } from './lib/motion';
import PhotoPicture from './PhotoPicture';

export interface SlideMove {
  direction: number;
  speed: number;
}

interface Props {
  photo: Photo;
  alt: string;
  error: string;
  move: SlideMove;
  current: boolean;
  visible: boolean;
  previewRef?: Ref<HTMLDivElement>;
  onReady: (photo: Photo) => void;
  motionEnabled: boolean;
  onStep?: (delta: number, speed: number) => void;
}

/** 每张照片拥有自己的加载与手势状态。迟到的高清图不会覆盖下一张。 */
export default function PhotoSlide({ photo, alt, error, move: slideMove, current, visible, previewRef, onReady, motionEnabled, onStep }: Props) {
  const { direction, speed } = slideMove;
  const present = useIsPresent();
  const preview = photo.sizes['2k'];
  const full = photo.sizes['4k'];
  const [previewFailed, setPreviewFailed] = useState(false);
  const [fullFailed, setFullFailed] = useState(false);
  const low = useImageLoaded(() => setPreviewFailed(true));
  const high = useImageLoaded(() => setFullFailed(true));
  const hasPreview = preview.src !== full.src;
  const failed = fullFailed && (!hasPreview || previewFailed);
  const ready = high.loaded || low.loaded || failed;
  const touch = useRef<{
    x: number; y: number; time: number; width: number; origin: number;
    sampleX: number; sampleTime: number; velocity: number;
  } | null>(null);
  const x = useMotionValue(0);

  // Only a still-selected slide may retire the last decoded picture.
  useLayoutEffect(() => {
    if (ready && present && current) onReady(photo);
  }, [ready, present, current, photo, onReady]);

  useEffect(() => {
    if (!motionEnabled) x.jump(0);
    else if (present && !current && x.get()) {
      const recovery = animate(x, 0, SPRING_INTERACT);
      return () => recovery.stop();
    }
  }, [motionEnabled, present, current, x]);

  useEffect(() => {
    const cancelDrag = () => {
      if (!touch.current) return;
      touch.current = null;
      x.jump(0);
    };
    window.addEventListener('resize', cancelDrag);
    window.addEventListener('blur', cancelDrag);
    return () => {
      window.removeEventListener('resize', cancelDrag);
      window.removeEventListener('blur', cancelDrag);
    };
  }, [x]);

  function reset() {
    touch.current = null;
    if (x.get() !== 0) {
      if (motionEnabled) animate(x, 0, SPRING_INTERACT);
      else x.jump(0);
    }
  }

  function start(event: TouchEvent) {
    const point = event.touches[0];
    if (!onStep || !point || event.touches.length !== 1 || (window.visualViewport?.scale ?? 1) > 1) {
      reset();
      return;
    }
    const width = event.currentTarget.clientWidth;
    x.stop();
    touch.current = {
      x: point.clientX, y: point.clientY, time: event.timeStamp, width, origin: x.get(),
      sampleX: point.clientX, sampleTime: event.timeStamp, velocity: 0,
    };
  }

  function move(event: TouchEvent) {
    const point = event.touches[0];
    if (!touch.current) return;
    if (!point || event.touches.length !== 1 || (window.visualViewport?.scale ?? 1) > 1) return reset();
    const dx = point.clientX - touch.current.x;
    const dy = point.clientY - touch.current.y;
    if (Math.abs(dy) > Math.max(10, Math.abs(dx))) return reset();
    const elapsed = event.timeStamp - touch.current.sampleTime;
    if (elapsed >= 12) {
      const speed = (point.clientX - touch.current.sampleX) / elapsed;
      touch.current.velocity = speed * .7 + touch.current.velocity * .3;
      touch.current.sampleX = point.clientX;
      touch.current.sampleTime = event.timeStamp;
    }
    if (motionEnabled && Math.abs(dx) > 4) {
      // 起步跟手，接近取景框宽度的三成时逐渐增加阻力。中断回弹时从当前位置继续。
      const limit = Math.min(176, touch.current.width * .3);
      const origin = Math.atanh(Math.max(-.99, Math.min(.99, touch.current.origin / limit)));
      x.jump(limit * Math.tanh(origin + dx / limit));
    }
  }

  function end(event: TouchEvent) {
    const point = event.changedTouches[0];
    if (!point || !touch.current || event.touches.length || (window.visualViewport?.scale ?? 1) > 1) return reset();
    const dx = point.clientX - touch.current.x;
    const dy = point.clientY - touch.current.y;
    // 松手时的速度决定换片节奏。拖远后停住或折返，不再沿用起步时的速度。
    const sampled = touch.current.sampleTime > touch.current.time;
    const velocity = sampled ? touch.current.velocity : dx / Math.max(1, event.timeStamp - touch.current.time);
    const speed = event.timeStamp - touch.current.sampleTime > 100 ? 0 : Math.max(0, velocity * Math.sign(dx));
    const threshold = Math.min(72, Math.max(44, touch.current.width * .14));
    if (Math.abs(dx) < threshold * (speed > .55 ? .7 : 1) || Math.abs(dx) < 1.5 * Math.abs(dy)) return reset();
    touch.current = null;
    onStep?.(dx < 0 ? 1 : -1, Math.min(speed, 1));
  }

  const travel = motionEnabled ? motionDistance(32 + speed * 12) : 0;
  const entrance = { x: direction * travel, opacity: 0 };
  return (
    <motion.div
      className="viewer-slide"
      data-slide-id={photo.id}
      custom={slideMove}
      style={{ x, pointerEvents: present && current ? 'auto' : 'none' }}
      aria-hidden={!present || !visible}
      initial={motionEnabled ? entrance : false}
      animate={visible ? { x: 0, opacity: 1 } : entrance}
      exit="leave"
      variants={{
        // 若退场中立即折返，出现层可能已不再提供 custom。
        leave: (step: SlideMove = slideMove) => ({
          x: motionEnabled ? x.get() - step.direction * travel : 0, opacity: 0,
          transition: { duration: motionEnabled && (ready || previewRef) ? motionSeconds(duration.exit) : 0, ease: curve.swap },
        }),
      }}
      transition={{
        duration: motionEnabled ? motionSeconds(duration.base - (duration.base - duration.fast) * speed) : 0,
        ease: curve.enter,
      }}
      onTouchStart={start} onTouchMove={move} onTouchEnd={end} onTouchCancel={reset}
    >
      {failed && !previewRef ? <p role="status" className="p-4 text-center text-sm">{error}</p> : (
        <div role="img" aria-label={alt} aria-busy={!high.loaded && !low.loaded}>
          {previewRef && <div ref={previewRef} className="viewer-preview" aria-hidden="true" />}
          {!high.loaded && !low.loaded && <span className="viewer-placeholder" aria-hidden="true" />}
          {hasPreview && !previewFailed && (
            <PhotoPicture variant={preview} alt="" draggable={false} ref={low.ref}
              className="viewer-layer" data-ready={low.loaded} onLoad={low.onLoad}
              decoding="async" onError={() => setPreviewFailed(true)} />
          )}
          {!fullFailed && (
            <PhotoPicture variant={full} alt="" draggable={false} ref={high.ref}
              className="viewer-layer" data-ready={high.loaded} data-upgrade={low.loaded || undefined} onLoad={high.onLoad}
              decoding="async" onError={() => setFullFailed(true)} />
          )}
        </div>
      )}
    </motion.div>
  );
}
