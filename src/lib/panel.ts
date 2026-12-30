import { duration, easing, motionDistance, motionMs, travelTime } from '../components/portfolio/lib/motion';

const playing = new WeakMap<HTMLElement, () => void>();

/** 每个元素只有一个有效的过渡。打断旧过渡不会运行它的收尾回调。 */
export function playFrames(panel: HTMLElement, frames: Keyframe[], ms: number, ease: Parameters<typeof easing>[0], done?: () => void) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  stopPanel(panel);
  if (reduce.matches || !panel.animate || ms <= 0) {
    done?.();
    return;
  }
  const animation = panel.animate(frames, { duration: motionMs(ms), easing: easing(ease), fill: 'both' });
  const cancel = () => {
    reduce.removeEventListener('change', settle);
    animation.onfinish = animation.oncancel = null;
    playing.delete(panel);
    animation.cancel();
  };
  const settle = () => {
    if (playing.get(panel) !== cancel) return;
    cancel();
    done?.();
  };
  playing.set(panel, cancel);
  reduce.addEventListener('change', settle, { once: true });
  animation.onfinish = animation.oncancel = settle;
}

export function stopPanel(panel: HTMLElement) {
  playing.get(panel)?.();
}

export function movePanel(
  panel: HTMLElement,
  open: boolean,
  { from = 'translateY(' + motionDistance(-7) + 'px) scale(.985)', travel = false, fold = false, done }: {
    from?: string;
    travel?: boolean;
    fold?: boolean;
    done?: () => void;
  } = {}
) {
  let interrupted: Keyframe | undefined;
  if (playing.has(panel)) {
    const { opacity, transform, height } = getComputedStyle(panel);
    interrupted = { opacity, transform, ...(fold && { height, overflow: 'clip' }) };
    stopPanel(panel);
  }
  const rest = { opacity: 1, transform: 'none', ...(fold && { height: panel.offsetHeight + 'px', overflow: 'clip' }) };
  const away = { opacity: 0, transform: from, ...(fold && { height: '0px', overflow: 'clip' }) };
  const start = interrupted ?? (open ? away : rest);
  const ms = travel ? (open ? duration.travel : duration.base) : (open ? duration.base : duration.exit);
  const distance = Math.abs(Number(start.opacity) - Number(open));
  playFrames(panel, [start, open ? rest : away], ms * Math.sqrt(distance), open ? 'enter' : 'swap', done);
}

/** 原生单选在 change 之前就换了内容，可以传入上一帧测得的自然高度。 */
export function resizePanel(
  panel: HTMLElement, update?: () => void, previousHeight?: number,
  afterMeasure?: (endHeight: number) => void
) {
  const start = previousHeight != null && !playing.has(panel) ? previousHeight + 'px' : getComputedStyle(panel).height;
  stopPanel(panel);
  update?.();
  const end = getComputedStyle(panel).height;
  // 列表重排与面板高度共享同一批布局读取，在高度动画写入之前测量子元素。
  afterMeasure?.(parseFloat(end));
  const delta = Math.abs(parseFloat(start) - parseFloat(end));
  if (delta >= 1 && delta < window.innerHeight) {
    const mask = previousHeight ? { overflow: 'clip' } : {};
    playFrames(panel, [{ ...mask, height: start }, { ...mask, height: end }],
      previousHeight ? duration.base : duration.fast, 'ui');
  }
  return parseFloat(end);
}

export type MotionPositions = Map<HTMLElement, { left: number; top: number }>;

/** 读取当前显示位置，包含上一次尚未结束的位移。 */
export function capturePositions(elements: Iterable<HTMLElement>): MotionPositions {
  const before: MotionPositions = new Map();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return before;
  for (const element of elements) {
    const { left, top, width, height } = element.getBoundingClientRect();
    if (width && height) before.set(element, { left, top });
  }
  return before;
}

/** FLIP 只移动新旧布局中都存在的项。增删项由调用处的过渡层处理。 */
export function moveRetained(
  before: MotionPositions,
  { axis = 'both', ms = duration.travel, bounds }: {
    axis?: 'both' | 'y'; ms?: number; bounds?: HTMLElement;
  } = {}
) {
  if (!before.size) return;
  for (const item of before.keys()) stopPanel(item);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const clip = bounds?.getBoundingClientRect();
  const top = Math.max(0, clip?.top ?? 0), left = Math.max(0, clip?.left ?? 0);
  const bottom = Math.min(innerHeight, clip?.bottom ?? innerHeight);
  const right = Math.min(innerWidth, clip?.right ?? innerWidth);
  const moves: { item: HTMLElement; dx: number; dy: number }[] = [];
  for (const [item, start] of before) {
    if (!item.isConnected || item.closest('[inert]')) continue;
    const rect = item.getBoundingClientRect();
    if (!rect.width || !rect.height || rect.bottom <= top || rect.top >= bottom ||
        rect.right <= left || rect.left >= right) continue;
    const dx = axis === 'y' ? 0 : start.left - rect.left;
    const dy = start.top - rect.top;
    if (Math.abs(dx) + Math.abs(dy) > 1) moves.push({ item, dx, dy });
  }
  for (const { item, dx, dy } of moves) {
    if (Math.abs(dy) > (bottom - top) / 2 || Math.abs(dx) > (right - left) / 2) {
      playFrames(item, [{ opacity: .35 }, { opacity: 1 }], Math.min(ms, duration.base), 'ui');
    } else {
      playFrames(item, [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }],
        travelTime(ms, Math.hypot(dx, dy), Math.min(320, (bottom - top) / 2)), 'enter');
    }
  }
}

/** 先把指示层移到新位置，再从上一帧的屏幕坐标衔接。跨行、长距离跳转不扫过无关项。 */
export function moveSelection(marker: HTMLElement, target: HTMLElement, axis: 'x' | 'y') {
  const from = marker.getBoundingClientRect();
  stopPanel(marker);
  target.append(marker);
  if (!from.width || !from.height) return;
  const to = marker.getBoundingClientRect();
  if (!to.width || !to.height) return;
  const dx = from.x - to.x + (from.width - to.width) / 2;
  const dy = from.y - to.y + (from.height - to.height) / 2;
  if (axis === 'x' ? Math.abs(dy) > 4 : Math.abs(dy) > innerHeight / 2) {
    playFrames(marker, [{ opacity: .4 }, { opacity: 1 }], duration.fast, 'ui');
    return;
  }
  const start = axis === 'x'
    ? 'translateX(' + dx + 'px) scaleX(' + from.width / to.width + ')'
    : 'translateY(' + dy + 'px) scaleY(' + from.height / to.height + ')';
  playFrames(marker, [{ transform: start }, { transform: 'none' }],
    axis === 'x' ? duration.base : duration.fast, 'enter');
}
