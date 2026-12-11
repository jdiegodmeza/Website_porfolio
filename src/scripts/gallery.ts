// Filter pills (synced to ?filter=) + accessible lightbox for the gallery.

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

export function initGallery() {
  const grid = document.querySelector<HTMLElement>('[data-gallery]');
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  if (!grid || !dialog) return;

  const tiles = [...grid.querySelectorAll<HTMLLIElement>('li')];
  const pills = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const status = document.querySelector<HTMLElement>('[data-filter-status]');

  // ---------- Mobile balance ----------
  // On 2 columns, an odd number of tall photos leaves one alone in the last row:
  // show that one full width so the grid ends flush.
  const mobile = matchMedia('(max-width: 767px)');
  const balance = () => {
    tiles.forEach((t) => t.classList.remove('tile--fill'));
    if (!mobile.matches) return;
    const talls = tiles.filter((t) => !t.hidden && t.classList.contains('tile--tall'));
    if (talls.length % 2) talls[talls.length - 1].classList.add('tile--fill');
  };
  mobile.addEventListener('change', balance);

  // ---------- Filters ----------
  const valid = new Set(pills.map((p) => p.dataset.filter));
  const applyFilter = (id: string, updateUrl: boolean) => {
    if (!valid.has(id)) id = 'all';
    pills.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.filter === id)));
    let shown = 0;
    tiles.forEach((t) => {
      const show = id === 'all' || t.dataset.category === id;
      t.hidden = !show;
      if (show) shown++;
    });
    balance();
    if (status) status.textContent = `Showing ${shown} ${shown === 1 ? 'photo' : 'photos'}`;
    if (updateUrl) {
      const url = new URL(location.href);
      if (id === 'all') url.searchParams.delete('filter');
      else url.searchParams.set('filter', id);
      history.replaceState(history.state, '', url);
    }
  };
  pills.forEach((p) => p.addEventListener('click', () => applyFilter(p.dataset.filter!, true)));
  const initial = new URLSearchParams(location.search).get('filter');
  if (initial) applyFilter(initial, false);
  else balance();

  // Light deterrent only: no right-click "save image" or drag on gallery images.
  const block = (e: Event) => { if ((e.target as Element).tagName === 'IMG') e.preventDefault(); };
  [grid, dialog].forEach((el) => {
    el.addEventListener('contextmenu', block);
    el.addEventListener('dragstart', block);
  });

  // ---------- Lightbox ----------
  const img = dialog.querySelector<HTMLImageElement>('[data-lb-img]')!;
  const avif = dialog.querySelector<HTMLSourceElement>('[data-lb-avif]')!;
  const webp = dialog.querySelector<HTMLSourceElement>('[data-lb-webp]')!;
  const caption = dialog.querySelector<HTMLElement>('[data-lb-caption]')!;
  const count = dialog.querySelector<HTMLElement>('[data-lb-count]')!;
  const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-prev]')!;
  const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-next]')!;
  let list: HTMLButtonElement[] = [];
  let current = 0;
  let opener: HTMLElement | null = null;

  const visibleButtons = () =>
    tiles.filter((t) => !t.hidden).map((t) => t.querySelector<HTMLButtonElement>('button')!);

  const show = (i: number) => {
    current = (i + list.length) % list.length;
    const d = list[current].dataset;
    avif.srcset = d.avif!;
    webp.srcset = d.webp!;
    img.src = d.src!;
    img.width = Number(d.w);
    img.height = Number(d.h);
    img.alt = d.alt!;
    caption.textContent = d.caption!;
    count.textContent = `${current + 1} / ${list.length}`;
    const single = list.length < 2;
    prevBtn.hidden = single;
    nextBtn.hidden = single;
    // Warm the cache for the next photo.
    const n = list[(current + 1) % list.length]?.dataset;
    if (n && !single) { const pre = new Image(); pre.sizes = '100vw'; pre.srcset = n.webp!; }
  };

  const open = (btn: HTMLButtonElement) => {
    list = visibleButtons();
    opener = btn;
    show(list.indexOf(btn));
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    dialog.querySelector<HTMLButtonElement>('[data-lb-close]')!.focus();
  };
  const close = () => dialog.close();

  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    // Return focus to the photo now on screen, so keyboard users don't lose their place.
    (list[current] ?? opener)?.focus();
  });

  grid.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('button[data-index]');
    if (btn) open(btn);
  });
  prevBtn.addEventListener('click', () => show(current - 1));
  nextBtn.addEventListener('click', () => show(current + 1));
  dialog.querySelector('[data-lb-close]')!.addEventListener('click', close);
  // Click on the dark area (not the photo or buttons) closes.
  dialog.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (t === dialog || t.matches('[data-stage]')) close();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    else if (e.key === 'Tab') {
      // Keep focus inside the viewer.
      const f = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => !el.hidden);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    // Esc is handled natively by <dialog>.
  });

  // Swipe left/right on touch screens.
  let x0: number | null = null, y0 = 0;
  dialog.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) { x0 = null; return; }
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  dialog.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
}
