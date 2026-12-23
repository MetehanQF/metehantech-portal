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

  /* ------------------------------------------------------------- formatting */
  const locale = () => (lang === 'tr' ? 'tr-TR' : 'en-GB');

  function ago(ms) {
    const sec = (ms - Date.now()) / 1000;
    const abs = Math.abs(sec);
    const rtf = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' });
    if (abs < 60) return rtf.format(Math.round(sec), 'second');
    if (abs < 3600) return rtf.format(Math.round(sec / 60), 'minute');
    if (abs < 86400) return rtf.format(Math.round(sec / 3600), 'hour');
    if (abs < 7 * 86400) return rtf.format(Math.round(sec / 86400), 'day');
    if (abs < 30 * 86400) return rtf.format(Math.round(sec / (7 * 86400)), 'week');
    if (abs < 365 * 86400) return rtf.format(Math.round(sec / (30 * 86400)), 'month');
    return rtf.format(Math.round(sec / (365 * 86400)), 'year');
  }

  const clock = (ms, opts) => new Date(ms).toLocaleTimeString(locale(), Object.assign({ hour: '2-digit', minute: '2-digit' }, opts));

  // The API reports uptime as "1d 5h"; Turkish uses g (gün), sa (saat) and dk (dakika).
  const localUptime = (u) => (lang !== 'tr' ? String(u) : String(u)
    .replace(/(\d+)\s*d\b/g, '$1g').replace(/(\d+)\s*h\b/g, '$1sa').replace(/(\d+)\s*m\b/g, '$1dk'));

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
    syncThemeUi();
  }

  function renderHero() {
    const s = D.sites;
    $('#hero-cta').innerHTML = `
      <a class="btn btn--primary" href="${esc(s.portfolio.url)}">${esc(t('hero.portfolio'))}${ICONS.arrow}</a>
      <a class="btn" href="${esc(s.portfolio.url)}#contact">${esc(t('hero.contact'))}</a>
      <a class="btn btn--icon" href="${esc(s.github.url)}" ${ext} aria-label="GitHub">${ICONS.github}</a>
      <a class="btn btn--icon" href="${esc(s.linkedin.url)}" ${ext} aria-label="LinkedIn">${ICONS.linkedin}</a>`;
    $('#focus-list').innerHTML = L(D.focus).map((f) => `<li>${esc(f)}</li>`).join('');
  }

  /* ------------------------------------------------------------ lab status */
  // state: 'checking' until the first answer, then 'ok' or 'error'.
  const lab = { state: 'checking', data: null };

  function labSummary() {
    const d = lab.data;
    if (!d) return null;
    const services = Array.isArray(d.services) ? d.services : [];
    const devices = Array.isArray(d.devices) ? d.devices : [];
    return {
      services,
      up: services.filter((x) => x.operational).length,
      total: services.length,
      devUp: devices.filter((x) => x.online).length,
      devTotal: devices.length,
      primary: devices.find((x) => /primary/i.test(x.kind || '')) || devices[0],
      updated: Date.parse(d.updated_at) || null
    };
  }

  // 'checking', 'ok', 'partial' or 'error'.
  function labLevel() {
    if (lab.state !== 'ok') return lab.state;
    const s = labSummary();
    return s.total && s.up < s.total ? 'partial' : 'ok';
  }

  // Card state of a self-hosted site: 'live', 'down', 'checking' or 'unknown'.
  function siteState(site) {
    if (lab.state === 'checking') return 'checking';
    if (lab.state !== 'ok') return 'unknown';
    if (!site.service) return 'live'; // the Control Center itself answered
    const svc = labSummary().services.find((x) => x.name === site.service);
    if (!svc) return 'unknown';
    return svc.operational ? 'live' : 'down';
  }

  function labLine() {
    const s = labSummary();
    const lv = labLevel();
    if (!s) return t(lv === 'checking' ? 'card.loading' : 'card.none');
    return fill(t(lv === 'partial' ? 'lab.partial' : 'lab.ok'), { up: s.up, total: s.total });
  }

  function renderLab() {
    const s = labSummary();
    const dash = '—';
    const readouts = [
      ['lab.devices', s ? `${s.devUp}/${s.devTotal}` : dash],
      ['lab.services', s ? `${s.up}/${s.total}` : dash],
      ['lab.uptime', s && s.primary && s.primary.uptime ? localUptime(s.primary.uptime) : dash],
      ['lab.updated', s && s.updated ? clock(s.updated) : dash]
    ];
    $('#readouts').innerHTML = readouts.map(([key, value]) => `
      <div class="readout"><span>${esc(t(key))}</span><strong>${esc(value)}</strong></div>`).join('');
    const note = $('#lab-note');
    note.hidden = Boolean(s);
    note.textContent = s ? '' : t(lab.state === 'checking' ? 'lab.loading' : 'lab.error');

    $$('[data-state-for]').forEach((el) => {
      const st = siteState(D.sites[el.dataset.stateFor]);
      el.dataset.state = st;
      el.textContent = t(`state.${st}`);
    });
    renderCard();
  }

  async function getJson(url, timeout) {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl && setTimeout(() => ctrl.abort(), timeout || 8000);
    try {
      const res = await fetch(url, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function loadLab() {
    try {
      const data = await getJson(D.statusApi);
      if (!data || !Array.isArray(data.services)) throw new Error('unexpected payload');
      lab.state = 'ok';
      lab.data = data;
    } catch (e) {
      // A failed refresh keeps the last good reading; its "Updated" time shows its age.
      if (!lab.data) lab.state = 'error';
    }
    renderLab();
  }

  /* ---------------------------------------------------------- GitHub feed */
  // Unauthenticated GitHub API calls are limited to 60 an hour per visitor, so the event list is
  // kept for ten minutes per tab and commit messages (fixed for a given SHA) are kept for good.
  const GH_API = 'https://api.github.com';
  const gh = { state: 'checking', items: [] };

  const session = {
    get(key) { try { return JSON.parse(sessionStorage.getItem(key)); } catch (e) { return null; } },
    set(key, value) { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* unavailable */ } }
  };
  const commitCache = (() => {
    let map = {};
    try { map = JSON.parse(store.get('gh-commits')) || {}; } catch (e) { map = {}; }
    return {
      get: (sha) => map[sha],
      set(sha, msg) {
        map[sha] = msg;
        const keys = Object.keys(map);
        if (keys.length > 60) keys.slice(0, keys.length - 60).forEach((k) => delete map[k]);
        store.set('gh-commits', JSON.stringify(map));
      }
    };
  })();

  // One line per repository, newest first. The line shows the most telling thing that happened
  // there: the latest commit message if there was a push, otherwise a release, a tag, a branch,
  // the fork itself, or a plain "updated".
  const RANK = { push: 6, release: 5, tag: 4, branch: 3, public: 2, fork: 1, update: 0 };

  function toItems(events) {
    const me = D.github.toLowerCase();
    const repos = new Map();
    events
      .slice()
      .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
      .forEach((e) => {
        const p = e.payload || {};
        let repo = e.repo && e.repo.name;
        if (!repo) return;
        const ev = { at: Date.parse(e.created_at), url: `https://github.com/${repo}` };
        if (e.type === 'PushEvent') {
          const commits = Array.isArray(p.commits) ? p.commits : [];
          ev.kind = 'push';
          ev.n = p.distinct_size || p.size || commits.length || 0;
          ev.sha = p.head || (commits.length ? commits[commits.length - 1].sha : null);
          ev.msg = commits.length ? commits[commits.length - 1].message : null;
          if (ev.sha) ev.url = `https://github.com/${repo}/commit/${ev.sha}`;
        } else if (e.type === 'CreateEvent') {
          // The default branch appearing says nothing beyond "something happened here".
          const isDefault = p.ref_type === 'repository' || (p.ref_type === 'branch' && p.ref === p.master_branch);
          ev.kind = isDefault ? 'update' : p.ref_type === 'tag' ? 'tag' : 'branch';
          ev.ref = p.ref;
          ev.desc = p.description || null;
        } else if (e.type === 'ForkEvent' && p.forkee) {
          ev.kind = 'fork';
          ev.from = repo;
          repo = p.forkee.full_name || repo;
          ev.url = p.forkee.html_url || `https://github.com/${repo}`;
        } else if (e.type === 'ReleaseEvent' && p.release) {
          ev.kind = 'release';
          ev.ref = p.release.tag_name;
          ev.url = p.release.html_url || ev.url;
        } else if (e.type === 'PublicEvent') {
          ev.kind = 'public';
        } else {
          return;
        }
        if (!repo.toLowerCase().startsWith(`${me}/`)) return;

        let item = repos.get(repo);
        if (!item) {
          item = { repo, at: ev.at, ev: null, from: null, desc: null };
          repos.set(repo, item);
        }
        if (ev.from) item.from = ev.from;
        if (ev.desc && !item.desc) item.desc = ev.desc;
        // Events arrive newest first, so the first one of the best kind wins.
        if (!item.ev || RANK[ev.kind] > RANK[item.ev.kind]) item.ev = ev;
      });
    return Array.from(repos.values()).slice(0, 6).map((x) => Object.assign({}, x.ev, {
      repo: x.repo, at: x.at, from: x.from, desc: x.desc, own: true
    }));
  }

  async function loadFeed() {
    const cached = session.get('gh-events');
    let events = cached && Date.now() - cached.at < 600000 ? cached.events : null;
    try {
      if (!events) {
        events = await getJson(`${GH_API}/users/${encodeURIComponent(D.github)}/events/public?per_page=40`, 10000);
        if (!Array.isArray(events)) throw new Error('unexpected payload');
        session.set('gh-events', { at: Date.now(), events });
      }
      gh.items = toItems(events);
      gh.state = 'ok';
    } catch (e) {
      gh.state = 'error';
    }
    renderFeed();
    renderCard();
    if (gh.state === 'ok') loadMessages();
  }

  // The events API no longer lists commits in a push, so each message comes from the commit itself.
  async function loadMessages() {
    const pending = gh.items.filter((x) => x.kind === 'push' && !x.msg && x.sha);
    pending.forEach((x) => { x.msg = commitCache.get(x.sha) || null; });
    renderFeed();
    renderCard();
    await Promise.all(pending.filter((x) => !x.msg).map(async (x) => {
      try {
        const c = await getJson(`${GH_API}/repos/${x.repo}/commits/${x.sha}`, 10000);
        if (c && c.commit && c.commit.message) {
          x.msg = c.commit.message;
          commitCache.set(x.sha, x.msg);
        }
      } catch (e) { /* keep the generic line */ }
    }));
    renderFeed();
    renderCard();
  }

  const repoName = (item) => (item.own ? item.repo.split('/')[1] : item.repo);

  function itemText(x) {
    if (x.kind === 'push') {
      if (x.msg) return x.msg.split('\n')[0];
      return x.n > 1 ? fill(t('feed.push'), { n: x.n }) : t('feed.pushOne');
    }
    return fill(t(`feed.${x.kind}`), { ref: x.ref || '' });
  }

  const FEED_ICONS = {
    push: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M3 12h5.5M15.5 12H21"/></svg>',
    branch: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="7" r="2"/><path d="M6 7v10M18 9c0 5-6 4-11.5 8.5"/></svg>',
    tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
    release: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
    public: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
  };
  FEED_ICONS.fork = FEED_ICONS.branch;
  FEED_ICONS.update = FEED_ICONS.push;

  function renderFeed() {
    const list = $('#feed');
    const note = $('#feed-note');
    const all = `<a class="link" href="https://github.com/${esc(D.github)}" ${ext}>${esc(t('feed.all'))}${ICONS.arrow}</a>`;
    if (gh.state !== 'ok' || !gh.items.length) {
      list.innerHTML = '';
      const key = gh.state === 'checking' ? 'feed.loading' : gh.state === 'error' ? 'feed.error' : 'feed.empty';
      note.innerHTML = `${esc(t(key))} ${gh.state === 'checking' ? '' : all}`;
      return;
    }
    list.innerHTML = gh.items.map((x) => {
      const sub = x.from ? fill(t('feed.forkOf'), { repo: x.from }) : x.desc;
      return `
        <li class="feed__item" data-kind="${x.kind}">
          <span class="feed__icon">${FEED_ICONS[x.kind] || FEED_ICONS.push}</span>
          <div class="feed__body">
            <a class="feed__text" href="${esc(x.url)}" ${ext}>${esc(itemText(x))}</a>
            ${sub ? `<p class="feed__sub">${esc(sub)}</p>` : ''}
            <p class="feed__meta"><span class="feed__repo">${esc(repoName(x))}</span><time datetime="${new Date(x.at).toISOString()}">${esc(ago(x.at))}</time></p>
          </div>
        </li>`;
    }).join('');
    note.innerHTML = all;
  }

  /* ------------------------------------------------------- "Right now" card */
  function renderCard() {
    const now = D.now[0];
    const push = gh.items.find((x) => x.kind === 'push');
    let commit = esc(t(gh.state === 'checking' ? 'card.loading' : 'card.none'));
    if (push) {
      commit = `<a href="${esc(push.url)}" ${ext}>${esc(repoName(push))}</a><span class="now-card__sub">${esc(ago(push.at))}</span>`;
    } else if (gh.state === 'ok') {
      commit = esc(t('feed.empty'));
    }
    const rows = [
      ['time', 'card.time', `<span id="card-clock">${esc(clock(Date.now(), { timeZone: D.timeZone }))}</span><span class="now-card__sub">GMT+3</span>`],
      ['working', 'card.working', now ? `<a href="${esc(now.url)}" ${ext}>${esc(L(now.short || now.title))}</a>` : '—'],
      ['commit', 'card.commit', commit],
      ['lab', 'card.lab', `<span class="dot" data-state="${labLevel()}"></span>${esc(labLine())}`]
    ];
    $('#now-rows').innerHTML = rows.map(([id, key, value]) => `
      <div class="now-card__row" data-row="${id}"><dt>${esc(t(key))}</dt><dd>${value}</dd></div>`).join('');
  }

  function tickClock() {
    const opts = { timeZone: D.timeZone };
    $('#clock').textContent = new Date().toLocaleDateString(locale(), Object.assign({ weekday: 'long', day: 'numeric', month: 'long' }, opts));
    const el = $('#card-clock');
    if (el) el.textContent = clock(Date.now(), opts);
  }

  /* ------------------------------------------------------------ now & links */
  function renderNow() {
    $('#now-list').innerHTML = D.now.map((n) => `
      <li class="now-item">
        <a class="now-item__title" href="${esc(n.url)}" ${ext}>${esc(L(n.title))}</a>
        <p>${esc(L(n.text))}</p>
      </li>`).join('');
  }

  function siteCard(id) {
    const site = D.sites[id];
    const target = site.kind === 'external' ? ` ${ext}` : '';
    const badge = site.private ? `<span class="site__badge">${ICONS.lock}${esc(t('badge.private'))}</span>` : '';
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
        <div class="site__foot">
          ${state}
          <span class="site__go">${esc(t(site.private ? 'site.signIn' : 'site.open'))}${ICONS.arrow}</span>
        </div>
      </article>`;
  }

  function renderLinks() {
    $('#groups').innerHTML = D.groups.map((g) => `
      <div class="group">
        <h3 class="group__title">${esc(L(g.title))}</h3>
        <div class="grid grid--sites">${g.sites.map(siteCard).join('')}</div>
      </div>`).join('');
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
    renderHero();
    renderNow();
    renderLinks();
    renderFeed();
    renderLab();
    tickClock();
  }

  $('#year').textContent = String(new Date().getFullYear());
  render();
  setupNav();
  setupControls();
  loadLab();
  loadFeed();
  setInterval(tickClock, 15000);
  setInterval(() => { if (document.visibilityState === 'visible') loadLab(); }, 60000);
})();
