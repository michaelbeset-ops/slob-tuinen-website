// Alle interactie van de site in gewone JavaScript, zonder framework.
// Elk onderdeel zoekt zijn eigen data-attributen en doet niets als die
// er op de pagina niet zijn.

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel) as NodeListOf<T>);

/* ---------- Mobiel menu ---------- */
function setMenu(btn: HTMLElement, open: boolean) {
  const menu = document.getElementById(btn.dataset.menuOpen!);
  if (!menu) return;
  menu.hidden = !open;
  btn.setAttribute('aria-label', open ? 'Sluit menu' : 'Open menu');
  if (btn.hasAttribute('aria-expanded')) btn.setAttribute('aria-expanded', String(open));
  btn.querySelector('[data-icon-closed]')?.classList.toggle('hidden', open);
  btn.querySelector('[data-icon-open]')?.classList.toggle('hidden', !open);
}
const menuButtons = $$('[data-menu-open]');
menuButtons.forEach((btn) => {
  btn.addEventListener('click', () => setMenu(btn, document.getElementById(btn.dataset.menuOpen!)?.hidden ?? false));
});
$$('[data-menu]').forEach((menu) => {
  const btn = menuButtons.find((b) => b.dataset.menuOpen === menu.id);
  if (!btn) return;
  $$('[data-menu-close], [data-menu-link]', menu).forEach((el) => el.addEventListener('click', () => setMenu(btn, false)));
});

/* ---------- Sticky menubalk op de homepage ---------- */
const sticky = document.querySelector<HTMLElement>('[data-sticky-nav]');
if (sticky) {
  const stickyBtn = sticky.querySelector<HTMLElement>('[data-menu-open]');
  const focusables = $$('a, button', sticky);
  let shown = false;
  const onScroll = () => {
    const past = window.scrollY > window.innerHeight * 0.85;
    if (past === shown) return;
    shown = past;
    sticky.classList.toggle('translate-y-0', past);
    sticky.classList.toggle('-translate-y-full', !past);
    sticky.setAttribute('aria-hidden', String(!past));
    focusables.forEach((el) => el.setAttribute('tabindex', past ? '0' : '-1'));
    if (!past && stickyBtn) setMenu(stickyBtn, false);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- Carrousels (diensten mobiel, projecten, reviews) ---------- */
$$('[data-carousel]').forEach((root) => {
  const track = root.querySelector<HTMLElement>('[data-track]');
  if (!track) return;
  const items = Array.from(track.children) as HTMLElement[];
  const dots = $$('[data-dot]', root);
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-next]');
  let active = 0;

  const render = () => {
    dots.forEach((d, i) => {
      const on = d.dataset.on!.split(' ');
      const off = d.dataset.off!.split(' ');
      d.classList.remove(...(i === active ? off : on));
      d.classList.add(...(i === active ? on : off));
    });
    if (prev) prev.disabled = active === 0;
    if (next) next.disabled = active === items.length - 1;
  };
  const go = (i: number) => {
    const clamped = Math.max(0, Math.min(i, items.length - 1));
    track.scrollTo({ left: items[clamped].offsetLeft, behavior: 'smooth' });
    active = clamped;
    render();
  };
  track.addEventListener('scroll', () => {
    let nearest = 0;
    let min = Infinity;
    items.forEach((child, i) => {
      const dist = Math.abs(child.offsetLeft - track.scrollLeft);
      if (dist < min) { min = dist; nearest = i; }
    });
    if (nearest !== active) { active = nearest; render(); }
  }, { passive: true });
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  prev?.addEventListener('click', () => go(active - 1));
  next?.addEventListener('click', () => go(active + 1));
});

/* ---------- Google Maps pas laden na toestemming ---------- */
const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* negeer */ } },
};
$$('[data-map]').forEach((wrap) => {
  const load = () => {
    if (wrap.querySelector('iframe')) return;
    const iframe = document.createElement('iframe');
    iframe.title = 'Locatie Slob Tuinen in Leerdam';
    iframe.src = wrap.dataset.map!;
    iframe.className = 'size-full grayscale';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    wrap.replaceChildren(iframe);
  };
  const check = () => {
    if (store.get('cookie_consent') === 'accepted' || store.get('maps_consent') === 'accepted') load();
  };
  check();
  window.addEventListener('slob-cookie-accepted', check);
  wrap.querySelector('[data-map-load]')?.addEventListener('click', () => {
    store.set('maps_consent', 'accepted');
    load();
  });
});

/* ---------- Cookiemelding ---------- */
const banner = document.querySelector<HTMLElement>('[data-cookie-banner]');
if (banner) {
  $$('[data-cookie]', banner).forEach((btn) =>
    btn.addEventListener('click', () => {
      const keuze = btn.dataset.cookie!;
      store.set('cookie_consent', keuze);
      if (keuze === 'accepted') window.dispatchEvent(new Event('slob-cookie-accepted'));
      banner.hidden = true;
    }),
  );
}

/* ---------- Contactformulier: opent de mailclient ---------- */
$$<HTMLFormElement>('[data-contact-form]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const naam = String(d.get('naam') ?? '');
    const subject = `Aanvraag via de website${naam ? ` – ${naam}` : ''}`;
    const body = `Naam: ${naam}\nE-mailadres: ${d.get('email') ?? ''}\n\n${d.get('bericht') ?? ''}`;
    window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
