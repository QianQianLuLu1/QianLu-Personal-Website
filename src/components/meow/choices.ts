import { moveSelection, resizePanel, playFrames, stopPanel } from '../../lib/panel';
import { duration, motionDistance } from '../portfolio/lib/motion';
import { keepPreview } from '../portfolio/lib/photo-motion';

// 原生 radio 负责选中、键盘移动与无脚本显示。只在真实 change 时作过渡。
const groups = '.ms-picker, .ms-appearance fieldset, .ms-reference, [data-export-example]';
for (const group of document.querySelectorAll<HTMLElement>(groups)) {
  const picker = group.matches('.ms-picker');
  const output = picker ? group : group.querySelector<HTMLElement>('[aria-live]');
  let active = group.querySelector<HTMLInputElement>('input[type="radio"]:checked');
  if (!active) continue;
  const marker = picker || group.matches('fieldset:not([data-export-example])') ? document.createElement('i') : null;
  if (marker) {
    marker.className = 'ms-selection';
    marker.setAttribute('aria-hidden', 'true');
    active.closest('label')!.append(marker);
  }
  let height = output?.offsetHeight;
  if (output && typeof ResizeObserver !== 'undefined') {
    // 字体、断点和内嵌折叠区都可能改变下一次切换的起点。
    new ResizeObserver(() => { height = output.offsetHeight; }).observe(output);
  }
  let preview: { canvas: HTMLCanvasElement; events: AbortController } | undefined;
  const clearPreview = () => {
    if (!preview) return;
    preview.events.abort();
    stopPanel(preview.canvas);
    preview.canvas.remove();
    preview = undefined;
  };
  group.addEventListener('change', event => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.closest(groups) !== group) return;
    // 只切换本组，忽略面板内部独立的示例控件。导出示例的重复文件开关也会更新结果。
    if (input.name !== active!.name && !group.matches('[data-export-example]')) return;
    const previous = active!;
    if (input.type === 'radio') active = input;
    const current = active!;
    const label = current.closest('label')!;
    if (marker) moveSelection(marker, label, 'x');
    if (!output) return;
    height = resizePanel(output, undefined, height);
    const panelId = current.getAttribute('aria-controls') || current.getAttribute('aria-describedby');
    const selected = panelId ? document.getElementById(panelId) : output.querySelector<HTMLElement>('.' + current.value);
    if (!selected) return;
    const direction = Math.sign(label.offsetLeft - previous.closest('label')!.offsetLeft);
    const shift = picker ? 'translateX(' + direction * motionDistance(7) + 'px)' : 'translateY(3px)';
    playFrames(selected, [{ opacity: .66, transform: shift }, { opacity: 1, transform: 'none' }],
      picker ? duration.base : duration.fast, 'enter');

    // 面板已切换但下一张截图还未解码时，保留上一张的已显示像素。
    const fallback = preview?.canvas;
    clearPreview();
    const image = selected.querySelector('a[data-screenshot] img');
    if (!(image instanceof HTMLImageElement) || image.complete) return;
    const source = document.getElementById(previous.getAttribute('aria-controls') ?? '');
    const oldShot = source?.querySelector<HTMLElement>('[data-screenshot]');
    if (!oldShot) return;
    const canvas = keepPreview(image.parentElement!, oldShot) ?? fallback;
    if (!canvas) return;
    if (!canvas.isConnected) image.parentElement!.append(canvas);
    const events = new AbortController();
    preview = { canvas, events };
    const options = { once: true, signal: events.signal };
    // 懒加载图片刚解除隐藏时可能尚未选择 srcset，直接调用 decode() 会立即失败。
    image.addEventListener('load', async () => {
      try { await image.decode(); } catch { /* load 已成功，允许浏览器自行呈现 */ }
      if (events.signal.aborted) return;
      playFrames(canvas, [{ opacity: 1 }, { opacity: 0 }], duration.base, 'ui', clearPreview);
    }, options);
    image.addEventListener('error', clearPreview, options);
  });
}
