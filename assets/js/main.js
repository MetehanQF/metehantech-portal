(function () {
  'use strict';

  const D = window.PORTAL;
  const I18N = window.I18N;
  if (!D || !I18N) return;

  const root = document.documentElement;
  const params = new URLSearchParams(location.search);
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ } }
  };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));
  const ext = 'target="_blank" rel="noopener"';

  /* ------------------------------------------------------------------ icons */
  const ICONS = {
    github: '<svg class="fill" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
    linkedin: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    activity: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>',
    crown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4.5 4.5 0 0 1-.5-8.97A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
  };

  /* --------------------------------------------------------------- language */
  function pickLang() {
    const q = params.get('lang');
    if (q === 'tr' || q === 'en') return q;
    const saved = store.get('lang');
    if (saved === 'tr' || saved === 'en') return saved;
    return (navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en';
  }
  let lang = pickLang();

  function t(key) {
    const v = I18N[lang] && I18N[lang][key];
    if (v != null) return v;
    return I18N.en[key] != null ? I18N.en[key] : key;
  }
  // Picks the current language from { en, tr }; strings and arrays pass through.
  function L(v) {
    if (v && typeof v === 'object' && !Array.isArray(v)) return v[lang] != null ? v[lang] : v.en;
    return v;
  }

  /* ------------------------------------------------------------------ theme */
  const mqDark = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => {
    const forced = root.getAttribute('data-theme');
    return forced ? forced === 'dark' : mqDark.matches;
  };
  function syncThemeUi() {
    const btn = $('#theme-toggle');
    if (btn) btn.setAttribute('aria-label', t(isDark() ? 'theme.toLight' : 'theme.toDark'));
    if (root.hasAttribute('data-theme')) {
      const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
      $$('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', bg));
    }
  }

  /* ------------------------------------------------------------ static text */
  function applyStatic() {
    root.lang = lang;
    document.title = t('meta.title');
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
      });
    });
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $$('[data-site]').forEach((a) => {
      const site = D.sites[a.dataset.site];
      if (site) a.href = site.url;
    });

    $('#focus-list').innerHTML = L(D.focus).map((f) => `<li>${esc(f)}</li>`).join('');
    syncThemeUi();
  }

  /* ------------------------------------------------------------ live status */
  // state: 'checking' until the first answer, then 'ok' or 'error'.
  const live = { state: 'checking', data: null };

  function summary() {
    const d = live.data;
    if (!d) return null;
    const services = Array.isArray(d.services) ? d.services : [];
    const devices = Array.isArray(d.devices) ? d.devices : [];
    return {
      services,
      up: services.filter((s) => s.operational).length,
      total: services.length,
      devUp: devices.filter((x) => x.online).length,
      devTotal: devices.length,
      primary: devices.find((x) => /primary/i.test(x.kind || '')) || devices[0],
      updated: Date.parse(d.updated_at) || null
    };
  }

  // Overall level for the pill and the map: 'checking', 'ok', 'partial' or 'error'.
  function level() {
    if (live.state !== 'ok') return live.state;
    const s = summary();
    return s.total && s.up < s.total ? 'partial' : 'ok';
  }

  // Card state of a self-hosted site: 'live', 'down', 'checking' or 'unknown'.
  function siteState(site) {
    if (live.state === 'checking') return 'checking';
    if (live.state !== 'ok') return 'unknown';
    if (!site.service) return 'live'; // the Control Center itself answered
    const svc = summary().services.find((s) => s.name === site.service);
    if (!svc) return 'unknown';
    return svc.operational ? 'live' : 'down';
  }

  // The API reports uptime as "1d 5h"; Turkish uses g (gün), sa (saat) and dk (dakika).
  const localUptime = (u) => (lang !== 'tr' ? String(u) : String(u)
    .replace(/(\d+)\s*d\b/g, '$1g').replace(/(\d+)\s*h\b/g, '$1sa').replace(/(\d+)\s*m\b/g, '$1dk'));

  const clock = (ms) => new Date(ms).toLocaleTimeString(lang === 'tr' ? 'tr-TR' : 'en-GB', { hour: '2-digit', minute: '2-digit' });

  function renderLive() {
    const s = summary();
    const lv = level();

    const pill = $('#status-pill');
    pill.dataset.state = lv;
    $('#status-pill-text').textContent = s
      ? fill(t(lv === 'partial' ? 'status.partial' : 'status.ok'), { up: s.up, total: s.total })
      : t(lv === 'checking' ? 'status.checking' : 'status.error');

    const mapLive = $('#map-live');
    mapLive.dataset.state = lv;
    mapLive.textContent = s ? `${s.up}/${s.total}` : (lv === 'checking' ? '…' : '—');

    $$('[data-dot]').forEach((c) => c.setAttribute('data-state', siteState(D.sites[c.dataset.dot])));
    $$('[data-state-for]').forEach((el) => {
      const st = siteState(D.sites[el.dataset.stateFor]);
      el.dataset.state = st;
      el.textContent = t(`state.${st}`);
    });

    const dash = '—';
    const readouts = [
      ['lab.devices', s ? `${s.devUp}/${s.devTotal}` : dash],
      ['lab.servicesUp', s ? `${s.up}/${s.total}` : dash],
      ['lab.uptime', s && s.primary && s.primary.uptime ? localUptime(s.primary.uptime) : dash],
      ['lab.updated', s && s.updated ? clock(s.updated) : dash]
    ];
    $('#readouts').innerHTML = readouts.map(([key, value]) => `
      <div class="readout"><span>${esc(t(key))}</span><strong>${esc(value)}</strong></div>`).join('');

    $('#services').innerHTML = s
      ? s.services.map((x) => `<li data-state="${x.operational ? 'live' : 'down'}">${esc(x.name)}</li>`).join('')
      : '';
    const note = $('#lab-note');
    note.hidden = Boolean(s);
    note.textContent = s ? '' : t(lv === 'checking' ? 'lab.loading' : 'lab.error');
  }

  async function loadStatus() {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl && setTimeout(() => ctrl.abort(), 8000);
    try {
      const res = await fetch(D.statusApi, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data || !Array.isArray(data.services)) throw new Error('unexpected payload');
      live.state = 'ok';
      live.data = data;
    } catch (e) {
      // A failed refresh keeps the last good reading; its "Updated" time shows its age.
      if (!live.data) live.state = 'error';
    } finally {
      clearTimeout(timer);
    }
    renderLive();
  }

  /* -------------------------------------------------------------- system map */
  const MAP = {
    w: 560, h: 396, nodeW: 172, nodeH: 52, rows: [40, 172, 304],
    leftX: 4, rightX: 384,
    hub: { x: 225, y: 128, w: 110, h: 140 },
    pins: [158, 198, 238]
  };

  // From a hub pin to the middle of a node: out of the pin, a 45° bend, the vertical run, another bend, in.
  function tracePath(side, i) {
    const pin = MAP.pins[i];
    const cy = MAP.rows[i] + MAP.nodeH / 2;
    const s = side === 'left' ? -1 : 1;
    const x0 = side === 'left' ? MAP.hub.x : MAP.hub.x + MAP.hub.w;
    const x1 = side === 'left' ? MAP.leftX + MAP.nodeW : MAP.rightX;
    if (pin === cy) return `M${x0} ${pin}H${x1}`;
    const dy = cy > pin ? 1 : -1;
    const a = x0 + s * 19;
    const b = a + s * 8;
    const c = b + s * 8;
    return `M${x0} ${pin}H${a}L${b} ${pin + dy * 8}V${cy - dy * 8}L${c} ${cy}H${x1}`;
  }

  function mapNode(id, side, i) {
    const site = D.sites[id];
    const x = side === 'left' ? MAP.leftX : MAP.rightX;
    const y = MAP.rows[i];
    const path = tracePath(side, i);
    const icon = (ICONS[site.icon] || '').replace('<svg', `<svg x="${x + 13}" y="${y + 14}" width="24" height="24"`);
    // A negative begin starts every signal mid-flight, so none waits at the SVG origin.
    const phase = (i * 0.5 + (side === 'left' ? 0 : 0.25)).toFixed(2);
    const dot = site.kind === 'hosted'
      ? `<circle class="map__dot" data-dot="${id}" cx="${x + MAP.nodeW - 13}" cy="${y + 13}" r="4"/>`
      : '';
    return `
      <a class="map__node" href="${esc(site.url)}" tabindex="-1"${site.kind === 'external' ? ` ${ext}` : ''}>
        <path class="map__trace" d="${path}"/>
        <circle class="map__signal" r="2.6">
          <animateMotion dur="2.8s" begin="-${phase}s" repeatCount="indefinite" path="${path}"/>
        </circle>
        <circle class="map__pad" cx="${side === 'left' ? x + MAP.nodeW : x}" cy="${y + MAP.nodeH / 2}" r="3.2"/>
        <rect class="map__box" x="${x}" y="${y}" width="${MAP.nodeW}" height="${MAP.nodeH}" rx="12"/>
        <g class="map__icon">${icon}</g>
        <text class="map__name" x="${x + 46}" y="${y + 31}">${esc(L(site.short || site.title))}</text>
        ${dot}
      </a>`;
  }

  function renderMap() {
    const { w, h, hub } = MAP;
    const [left, right] = D.groups;
    const pins = [];
    for (let x = hub.x + 13; x < hub.x + hub.w; x += 17) {
      pins.push(`M${x} ${hub.y}v-8M${x} ${hub.y + hub.h}v8`);
    }
    MAP.pins.forEach((y) => pins.push(`M${hub.x} ${y}h-6M${hub.x + hub.w} ${y}h6`));
    const cx = hub.x + hub.w / 2;

    $('#map').innerHTML = `
      <svg class="map__svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(t('map.title'))}">
        <text class="map__caption" x="${MAP.leftX}" y="22">${esc(L(left.title))}</text>
        <text class="map__caption" x="${MAP.rightX + MAP.nodeW}" y="22" text-anchor="end">${esc(L(right.title))}</text>
        ${left.sites.map((id, i) => mapNode(id, 'left', i)).join('')}
        ${right.sites.map((id, i) => mapNode(id, 'right', i)).join('')}
        <path class="map__pins" d="${pins.join('')}"/>
        <rect class="map__chip" x="${hub.x}" y="${hub.y}" width="${hub.w}" height="${hub.h}" rx="10"/>
        <circle class="map__pin1" cx="${hub.x + 11}" cy="${hub.y + 11}" r="2.5"/>
        <text class="map__chip-sub" x="${cx}" y="${hub.y + 58}" text-anchor="middle">MT-01</text>
        <text class="map__chip-name" x="${cx}" y="${hub.y + 78}" text-anchor="middle">METEHANTECH</text>
        <text class="map__chip-host" x="${cx}" y="${hub.y + 96}" text-anchor="middle">metehantech.com</text>
      </svg>`;
  }

  /* ------------------------------------------------------------------ sites */
  function siteCard(id) {
    const site = D.sites[id];
    const target = site.kind === 'external' ? ` ${ext}` : '';
    let badge = '';
    if (site.badge === 'cv') badge = `<span class="site__badge site__badge--accent">${esc(t('badge.cv'))}</span>`;
    if (site.badge === 'private') badge = `<span class="site__badge">${ICONS.lock}${esc(t('badge.private'))}</span>`;
    const tags = (site.tags || []).map((x) => `<li class="tag">${esc(L(x))}</li>`).join('');
    const state = site.kind === 'hosted'
      ? `<span class="state" data-state-for="${id}"></span>`
      : `<span class="state state--static">${esc(t(site.kind === 'pages' ? 'kind.pages' : 'kind.external'))}</span>`;

    return `
      <article class="site${site.featured ? ' site--featured' : ''}${badge ? ' site--badged' : ''}">
        <div class="site__head">
          <span class="site__icon">${ICONS[site.icon] || ''}</span>
          <div class="site__id">
            <h4 class="site__title"><a href="${esc(site.url)}"${target}>${esc(L(site.title))}</a></h4>
            <p class="site__host">${esc(site.host)}</p>
          </div>
          ${badge}
        </div>
        <p class="site__desc">${esc(L(site.desc))}</p>
        ${tags ? `<ul class="tags">${tags}</ul>` : ''}
        <div class="site__foot">
          ${state}
          <span class="site__go">${esc(t(site.badge === 'private' ? 'card.signIn' : 'card.open'))}${ICONS.arrow}</span>
        </div>
      </article>`;
  }

  function renderSystems() {
    $('#groups').innerHTML = D.groups.map((g) => `
      <div class="group">
        <h3 class="group__title">${esc(L(g.title))}</h3>
        <div class="grid grid--sites">${g.sites.map(siteCard).join('')}</div>
      </div>`).join('');
  }

  function renderLab() {
    $('#flow').innerHTML = D.flow.map((f) => `<li>${esc(L(f))}</li>`).join('');
    $('#stack').innerHTML = D.stack.map((s) => `<li class="tag">${esc(s)}</li>`).join('');
  }

  /* --------------------------------------------------------------- navigation */
  function setupNav() {
    const nav = $('#nav');
    const links = $('#nav-links');
    const menuBtn = $('#menu-toggle');

    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setMenu = (open) => {
      links.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
    links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', (e) => {
      if (links.classList.contains('is-open') && !nav.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
    });

    // Highlight the section currently in view.
    if ('IntersectionObserver' in window) {
      const map = new Map();
      $$('.nav__links a[href^="#"]').forEach((a) => {
        const section = $(a.getAttribute('href'));
        if (section) map.set(section, a);
      });
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          map.forEach((a) => a.classList.remove('is-active'));
          map.get(e.target).classList.add('is-active');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      map.forEach((_, section) => spy.observe(section));
    }
  }

  /* ---------------------------------------------------------------- controls */
  function setupControls() {
    $$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      store.set('lang', lang);
      if (params.has('lang')) {
        params.set('lang', lang);
        history.replaceState(null, '', `?${params.toString()}${location.hash}`);
      }
      render();
    }));

    $('#theme-toggle').addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store.set('theme', next);
      syncThemeUi();
    });
    if (mqDark.addEventListener) mqDark.addEventListener('change', syncThemeUi);
  }

  /* -------------------------------------------------------------------- boot */
  function render() {
    applyStatic();
    renderMap();
    renderSystems();
    renderLab();
    renderLive();
  }

  $('#year').textContent = String(new Date().getFullYear());
  render();
  setupNav();
  setupControls();
  loadStatus();
  setInterval(() => { if (document.visibilityState === 'visible') loadStatus(); }, 60000);
})();
