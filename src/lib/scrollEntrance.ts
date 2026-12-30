import { duration, easing, motionDistance, motionMs } from '../components/portfolio/lib/motion';

/** 只编排从视口下缘首次进入的内容。正常文档始终可见，快速跳转时直接定位。 */
export function observeEntrances() {
  if (!document.documentElement.matches('[data-intro], [data-fresh]') ||
      !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  // 阅读列表始终静止。摄影之路只在图示层聚焦，阶段说明和其它正文跟随原生滚动。
  const targets = document.querySelectorAll('h2[data-reveal], [data-journey-art], [data-journey-photo]');
  if (!targets.length) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Map<Element, Animation>();
  const pending = new WeakSet<Element>();
  // 原生锚点滚动已经在引导视线，经过的卡片不再叠加入场。
  const root = document.documentElement;
  const jumpEvent = 'onscrollend' in document ? 'scrollend' : 'scroll';
  let timer: number;
  const finishJump = () => {
    clearTimeout(timer);
    document.removeEventListener(jumpEvent, trackJump);
    delete root.dataset.seeking;
  };
  const trackJump = () => {
    clearTimeout(timer);
    // 最后一批视口观察回调可能晚于 scrollend，旧引擎则按最后一次 scroll 收尾。
    timer = window.setTimeout(finishJump, duration.exit);
  };
  const onLink = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || !link.hash || link.target) return;
    root.dataset.seeking = '';
    for (const animation of active.values()) animation.cancel();
    clearTimeout(timer);
    // 同一位置重复激活锚点时，浏览器不会发送滚动事件。
    timer = window.setTimeout(finishJump, 2000);
    document.addEventListener(jumpEvent, trackJump, { passive: true });
  };
  const observer = new IntersectionObserver(entries => {
    let delay = 0;
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting && boundingClientRect.top >= innerHeight) {
        pending.add(target);
        continue;
      }
      observer.unobserve(target);
      if (!pending.has(target) || !isIntersecting || reduce.matches || document.hidden || root.hasAttribute('data-seeking') ||
          boundingClientRect.top < innerHeight * .55 || target.matches(':focus-within')) continue;

      const photo = target.hasAttribute('data-journey-photo');
      const artwork = target.getAttribute('data-journey-art');
      // 图片在自身画框内由略大回到原取景。慢图继续交给解码后的淡入，避免重复入场。
      if (photo && !target.matches('[data-ready="true"]')) continue;
      const frames: Keyframe[] = photo
        ? [{ transform: 'scale(1.04)' }, { transform: 'none' }]
        : artwork
          ? [{ opacity: .7, transform: artwork === 'gear' ? 'scale(.9) rotate(-22deg)' : 'scale(.9)' },
             { opacity: 1, transform: 'none' }]
          : [{ opacity: .78, transform: 'translateY(' + motionDistance(7) + 'px)' },
             { opacity: 1, transform: 'none' }];
      const animation = target.animate(frames, {
        duration: motionMs(photo ? duration.slow : artwork ? duration.image : duration.travel),
        easing: easing('enter'), delay: artwork ? motionMs(delay) : 0, fill: 'backwards',
      });
      if (artwork) delay = Math.min(delay + duration.step, duration.press);
      active.set(target, animation);
      animation.onfinish = animation.oncancel = () => active.delete(target);
    }
  });
  targets.forEach(target => observer.observe(target));

  const onFocus = (event: FocusEvent) => {
    for (const [element, animation] of active) {
      if (element.contains(event.target as Node)) animation.cancel();
    }
  };
  const stop = () => {
    finishJump();
    observer.disconnect();
    for (const animation of active.values()) animation.cancel();
    active.clear();
    document.removeEventListener('click', onLink);
    document.removeEventListener('focusin', onFocus);
    reduce.removeEventListener('change', stop);
  };
  document.addEventListener('click', onLink);
  document.addEventListener('focusin', onFocus);
  reduce.addEventListener('change', stop);
  window.addEventListener('pagehide', stop, { once: true });
}
