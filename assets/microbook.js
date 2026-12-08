// microbook: theme, sidebar, code copying, image zoom.
// Loaded in <head> without defer, so the saved theme and sidebar state apply before the first paint.

(() => {
  const root = document.documentElement;
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const narrow = matchMedia('(max-width: 50rem)');
  const storage = {
    get(key) { try { return localStorage.getItem(key) } catch {} },
    set(key, value) { try { value ? localStorage.setItem(key, value) : localStorage.removeItem(key) } catch {} },
  };

  root.dataset.theme = storage.get('microbook-theme') ?? '';
  root.classList.toggle('sidebar-hidden', storage.get('microbook-sidebar') === 'hidden');

  function toggleTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
    const theme = dark ? 'light' : 'dark';
    root.dataset.theme = theme === (systemDark.matches ? 'dark' : 'light') ? '' : theme; // back to the system theme
    storage.set('microbook-theme', root.dataset.theme);
    syncPictures();
  }

  // <picture><source media="(prefers-color-scheme: dark)"> follows the chosen theme too
  function syncPictures() {
    for (const source of document.querySelectorAll('source[media*="prefers-color-scheme"]')) {
      source.dataset.media ??= source.media;
      const theme = root.dataset.theme;
      source.media = theme ? (source.dataset.media.includes(theme) ? 'all' : 'not all') : source.dataset.media;
    }
  }

  function toggleSidebar() {
    if (narrow.matches) root.classList.toggle('sidebar-open');
    else storage.set('microbook-sidebar', root.classList.toggle('sidebar-hidden') ? 'hidden' : '');
  }

  let zoomed;

  function zoom(img) {
    img.classList.add('zoomed'); // first, as it lets the image out of scrolling containers, which may move it
    const rect = img.getBoundingClientRect();
    const width = root.clientWidth, height = root.clientHeight, margin = 16;
    const scale = Math.min((width - 2 * margin) / rect.width, (height - 2 * margin) / rect.height);
    const x = width / 2 - rect.left - rect.width / 2, y = height / 2 - rect.top - rect.height / 2;
    img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    zoomed = img;
  }

  function unzoom() {
    if (!zoomed) return;
    const img = zoomed;
    zoomed = null;
    img.style.transform = '';
    img.addEventListener('transitionend', () => zoomed !== img && img.classList.remove('zoomed'), { once: true });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) img.classList.remove('zoomed');
  }

  addEventListener('scroll', unzoom, { passive: true });
  addEventListener('resize', unzoom);
  addEventListener('keydown', e => e.key === 'Escape' && unzoom());
  addEventListener('click', e => {
    if (zoomed) return unzoom();
    const img = e.target.closest('main img');
    if (img && !img.closest('a') && !img.classList.contains('no-zoom')) zoom(img);
  });

  addEventListener('DOMContentLoaded', () => {
    document.querySelector('[data-action="sidebar"]')?.addEventListener('click', toggleSidebar);
    document.querySelector('[data-action="theme"]')?.addEventListener('click', toggleTheme);
    document.querySelector('body > main').addEventListener('click', () => root.classList.remove('sidebar-open'));
    syncPictures();

    // Search with Google within this site
    const site = document.querySelector('search [name="as_sitesearch"]');
    if (site && !site.value) site.value = location.host;

    const aside = document.querySelector('body > aside');
    // Display sidebar numbers inside their rows while retaining native list semantics
    const integer = value => value !== null && /^[\t\n\f\r ]*[+-]?\d/.test(value);
    const first = node => [...node.childNodes].find(child => child.nodeType === 1 || child.nodeType === 3 && child.textContent.trim());
    for (const list of aside?.querySelectorAll('ol') ?? []) {
      const items = [...list.children].filter(item => item.tagName === 'LI');
      let number = list.reversed && !integer(list.getAttribute('start')) ? items.length : list.start;
      for (const item of items) {
        if (integer(item.getAttribute('value'))) number = item.value;
        if (!item.matches(':has(> input[type="checkbox"]:first-child, > p:first-child > input[type="checkbox"]:first-child)')) {
          const initial = first(item);
          const paragraph = initial?.tagName === 'P' ? initial : null;
          const link = paragraph ? first(paragraph) : initial;
          const target = link?.tagName === 'A' ? link : paragraph ?? item;
          const marker = document.createElement('span');
          marker.dataset.sidebarNumber = '';
          marker.ariaHidden = 'true';
          marker.textContent = `${number}. `;
          target.prepend(marker);
          item.dataset.sidebarNumber = '';
        }
        number += list.reversed ? -1 : 1;
      }
      list.dataset.sidebarNumber = '';
      if (!list.hasAttribute('role')) list.setAttribute('role', 'list');
    }

    // Fit the sidebar below the visible part of the header
    const header = document.querySelector('body > header');
    if (aside && header) {
      const sizeSidebar = () => aside.style.setProperty('--header-visible', `${Math.max(0, header.getBoundingClientRect().bottom)}px`);
      sizeSidebar();
      addEventListener('scroll', sizeSidebar, { passive: true });
      addEventListener('resize', sizeSidebar);
      new ResizeObserver(sizeSidebar).observe(header, { box: 'border-box' });
    }

    // Keep the current page visible in a long sidebar
    const current = aside?.querySelector('[aria-current="page"]');
    if (current?.offsetTop + current?.offsetHeight > aside.clientHeight) aside.scrollTop = current.offsetTop - aside.clientHeight / 3;

    // Copy buttons for code blocks
    for (const code of document.querySelectorAll('main pre > code')) {
      const button = document.createElement('button');
      button.type = 'button';
      button.ariaLabel = 'Copy';
      button.onclick = () => navigator.clipboard.writeText(code.textContent).then(() => {
        button.classList.add('copied');
        setTimeout(() => button.classList.remove('copied'), 1500);
      });
      code.after(button);
    }

    // External link addresses are printed after the link text, unless the text already shows the address
    for (const a of document.querySelectorAll('main a[href^="http"]')) {
      if (!a.textContent.includes(a.host)) a.dataset.href = a.href;
    }
  });
})();
