// 毫秒是唯一时间单位。服务端将同一套数值注入 CSS，Framer Motion 在调用处换算为秒。
export const duration = {
  step: 44, press: 90, exit: 150, fast: 170, base: 240, travel: 340, image: 480, slow: 600,
} as const;

const compact = '(max-width: 767.98px), (pointer: coarse)';
const compactTime = (ms: number) => Math.round(ms * .82);
const compactDistance = .65;
const compactScreen = typeof window === 'undefined' ? undefined : window.matchMedia(compact);

export function motionMs(ms: number) {
  return compactScreen?.matches ? compactTime(ms) : ms;
}

export function motionSeconds(ms: number) {
  return motionMs(ms) / 1000;
}

/** 只缩短装饰性位移。跟手拖动、锚点、共享元素始终使用实际坐标。 */
export function motionDistance(px: number) {
  return compactScreen?.matches ? Math.round(px * compactDistance) : px;
}

export const curve = {
  ui: [0.2, 0.8, 0.2, 1],
  enter: [0.22, 1, 0.36, 1],
  swap: [0.4, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
} satisfies Record<string, [number, number, number, number]>;

export function easing(name: keyof typeof curve) {
  return 'cubic-bezier(' + curve[name].join(',') + ')';
}

function times(compact = false) {
  return Object.entries(duration).map(([name, value]) =>
    '--duration-' + name + ':' + (compact ? compactTime(value) : value) + 'ms'
  ).join(';');
}

export const motionStyles = ':root{--motion-distance:1;' + times() + ';' +
  Object.keys(curve).map(name => '--motion-' + name + ':' + easing(name as keyof typeof curve)).join(';') +
  '}@media ' + compact + '{:root{--motion-distance:' + compactDistance + ';' + times(true) + '}}';

export const SPRING_INTERACT = { type: 'spring', stiffness: 380, damping: 35, mass: 0.85 } as const;
