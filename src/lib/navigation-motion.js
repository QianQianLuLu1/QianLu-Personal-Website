// BaseLayout 在 head 内联这段代码。流式 SSR 的 pagereveal 可能早于模块脚本。
(() => {
  if (!('onpagereveal' in window) || !window.navigation) return;
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const previews = '[data-preview-path], [data-preview-link]';
  const storageKey = 'qianlu.openers';
  let chosen;
  let release;

  // 一个详情可能同时出现在正文、侧栏和搜索中。不保存标题、查询词或滚动坐标。
  function recent() {
    try {
      const entries = JSON.parse(sessionStorage.getItem(storageKey) || '[]');
      if (Array.isArray(entries)) return entries;
    } catch {}
    return [];
  }

  function remember(key, item) {
    if (!key) return;
    const entries = recent().filter(entry => entry?.key !== key);
    if (item) entries.unshift({ key, ...item });
    try { sessionStorage.setItem(storageKey, JSON.stringify(entries.slice(0, 8))); } catch {}
  }

  function route(activation, entering) {
    const other = entering ? activation?.from : activation?.entry;
    if (!other?.url || activation.navigationType === 'reload') return;
    const url = new URL(other.url);
    if (url.origin !== location.origin) return;
    const traversing = activation.navigationType === 'traverse';
    const back = traversing && activation.from.index > activation.entry.index;
    if (location.hash || url.hash) {
      // 普通锚点始终交给浏览器定位。只有首页预览与图库灯箱之间可能配对。
      const gallery = location.hash ? location : url;
      const photo = /\/gallery\/$/.test(gallery.pathname) && new URLSearchParams(gallery.hash.slice(1)).get('photo');
      if (!photo || (location.hash && url.hash)) return;
      return { url, back, photo };
    }
    // 记录由打开详情的历史条目标识。回退时反过来使用同一条记录。
    const detail = entering !== back;
    const key = detail ? other.key : navigation.currentEntry?.key;
    const path = detail ? location.pathname : url.pathname;
    const saved = key && (entering || traversing) && recent().find(entry => entry?.key === key && entry.path === path);
    return { url, back, traversing, detail, key, path, saved };
  }

  // 只有真实共享入口才短暂等待正文。首访、换栏目、换语言和锚点均不阻塞。
  const initial = !reduce.matches && route(navigation.activation, true);
  if (initial?.photo || (initial?.saved && !(initial.traversing && initial.saved.search))) {
    const expect = document.createElement('link');
    expect.rel = 'expect';
    expect.href = '#site-footer';
    expect.setAttribute('blocking', 'render');
    document.head.append(expect);
    const clear = () => {
      clearTimeout(timer);
      observer?.disconnect();
      expect.remove();
    };
    // 回退要等列表里的实际入口。向前打开详情只需要标题和可选的封面节点。
    const observer = initial.detail ? new MutationObserver(() => {
      const header = document.querySelector('[data-detail]');
      if (header?.querySelector('[data-preview-title]')?.textContent.trim() &&
          (!initial.saved.cover || header.querySelector('[data-preview-cover]'))) clear();
    }) : null;
    observer?.observe(root, { childList: true, subtree: true });
    const timer = setTimeout(clear, 150);
    window.addEventListener('pagereveal', clear, { once: true });
  }

  document.addEventListener('click', event => {
    chosen = undefined;
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href]:not([download])');
    if (link && !link.target && link.origin === location.origin) chosen = link.closest(previews);
  }, true);

  function visible(element, clip) {
    if (!element || element.closest('[hidden], [inert], [data-closing]')) return false;
    const rect = element.getBoundingClientRect();
    const bounds = clip?.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.bottom > (bounds?.top ?? 0) &&
      rect.top < (bounds?.bottom ?? innerHeight) && rect.right > 0 && rect.left < innerWidth;
  }

  function pairPhoto({ url, photo }) {
    if (!location.hash) {
      const link = Array.from(document.querySelectorAll('[data-home-photo]')).find(link => link.href === url.href);
      return link?.querySelector('img');
    }
    // 翻页先更新地址，新图未解码时上一张仍在显示，不能把它配给新地址。
    const images = document.querySelectorAll('.photo-dialog[open] :is([data-photo-preview] img, .viewer-preview img, .viewer-slide[aria-hidden="false"] img[data-ready="true"])');
    const image = images[images.length - 1];
    return image?.closest('[data-slide-id]')?.dataset.slideId === photo ? image : undefined;
  }

  function pairItem({ detail, key, path, traversing, saved }, entering) {
    const opening = !entering && !traversing;
    // 搜索弹窗在 pagehide 关闭。回退时不把它错配给页面下方的同名文章。
    if (!opening && (!saved || (saved.search && traversing))) return;
    const candidates = detail ? [] : Array.from(document.querySelectorAll(previews)).filter(card =>
      new URL(card.dataset.previewPath || card.href, location.href).pathname === path);
    const target = detail ? document.querySelector('[data-detail]') :
      opening ? candidates.find(card => card === chosen) : candidates[saved.index];
    const dialog = document.querySelector('dialog[open]');
    const results = target?.closest('#search-dialog[open] #search-results');
    if ((dialog && !results) || !visible(target?.querySelector('[data-preview-title]'), results)) {
      if (opening) remember(key, null);
      return;
    }
    const cover = target.querySelector('[data-preview-cover]');
    const image = cover?.matches('img') ? cover : cover?.querySelector('img');
    // 源图必须已经可见。目标图加载中时，保留旧封面快照，让新图在原位接替。
    const pairedCover = !!((opening || saved.cover) && image && visible(cover) &&
      !cover.hasAttribute('data-image-error') && (image.complete ? image.naturalWidth : entering));
    if (opening) remember(key, { path, index: candidates.indexOf(target), cover: pairedCover, search: !!results });
    target.dataset.paired = '';
    if (pairedCover) target.dataset.pairedCover = image.complete ? 'ready' : 'pending';
    return target;
  }

  function pair(transition, activation, entering) {
    release?.();
    if (!transition) return;
    // 快速回退、普通锚点及减少动效都会跳过快照，此时 ready 会被拒绝。
    void transition.ready.catch(() => {});
    const info = route(activation, entering);
    if (reduce.matches || !info) return transition.skipTransition();
    const photo = info.photo && pairPhoto(info);
    if (info.photo && !visible(photo)) return transition.skipTransition();
    if (photo) photo.dataset.pairedPhoto = '';
    const item = !photo && pairItem(info, entering);
    if (entering) {
      delete root.dataset.intro;
      const switched = location.pathname.startsWith('/en/') !== info.url.pathname.startsWith('/en/');
      root.dataset.routeMotion = photo ? 'photo' : item ? (info.back ? 'return' : 'detail') :
        switched || info.back ? 'fade' : 'section';
    }
    const skip = () => transition.skipTransition();
    const clear = () => {
      if (release !== clear) return;
      release = undefined;
      reduce.removeEventListener('change', skip);
      delete root.dataset.routeMotion;
      if (photo) delete photo.dataset.pairedPhoto;
      if (item) {
        delete item.dataset.paired;
        delete item.dataset.pairedCover;
      }
    };
    release = clear;
    reduce.addEventListener('change', skip, { once: true });
    transition.finished.then(clear, clear);
  }

  window.addEventListener('pageswap', event => pair(event.viewTransition, event.activation, false));
  window.addEventListener('pagereveal', event => pair(event.viewTransition, navigation.activation, true));
})();
