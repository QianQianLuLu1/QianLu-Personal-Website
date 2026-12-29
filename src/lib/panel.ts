import { duration, easing, motionDistance, motionMs } from '../components/portfolio/lib/motion';

const playing = new WeakMap<HTMLElement, Animation>();

/** 每个元素只有一个有效的过渡。打断旧过渡不会运行它的收尾回调。 */
export function playFrames(panel: HTMLElement, frames: Keyframe[], ms: number, ease: Parameters<typeof easing>[0], done?: () => void) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  stopPanel(panel);
  if (reduce.matches || !panel.animate || ms <= 0) {
    done?.();
    return;
  }
  const animation = panel.animate(frames, { duration: motionMs(ms), easing: easing(ease), fill: 'both' });
  playing.set(panel, animation);

  const settle = () => {
    reduce.removeEventListener('change', settle);
    if (playing.get(panel) !== animation) return;
    playing.delete(panel);
    animation.cancel();
    done?.();
  };
  reduce.addEventListener('change', settle, { once: true });
  animation.onfinish = animation.oncancel = settle;
}

export function stopPanel(panel: HTMLElement) {
  playing.get(panel)?.cancel();
  playing.delete(panel);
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
export function resizePanel(panel: HTMLElement, update?: () => void, previousHeight?: number) {
  const start = previousHeight && !playing.has(panel) ? previousHeight + 'px' : getComputedStyle(panel).height;
  stopPanel(panel);
  update?.();
  const end = getComputedStyle(panel).height;
  const delta = Math.abs(parseFloat(start) - parseFloat(end));
  if (delta >= 1 && delta < window.innerHeight) {
    const mask = previousHeight ? { overflow: 'clip' } : {};
    playFrames(panel, [{ ...mask, height: start }, { ...mask, height: end }],
      previousHeight ? duration.base : duration.fast, 'ui');
  }
  return parseFloat(end);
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
  if (axis === 'x' ? Math.abs(dy) > 4 : Math.abs(dy) > innerHeight / 2) return;
  const start = axis === 'x'
    ? 'translateX(' + dx + 'px) scaleX(' + from.width / to.width + ')'
    : 'translateY(' + dy + 'px) scaleY(' + from.height / to.height + ')';
  playFrames(marker, [{ transform: start }, { transform: 'none' }],
    axis === 'x' ? duration.base : duration.fast, 'enter');
}
