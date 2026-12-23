# metehantech-portal

The front page of **https://metehantech.com**: who I am, what I am working on right now, and links
to everything else. The portfolio itself lives at https://portfolio.metehantech.com
([MetehanQF.github.io](https://github.com/MetehanQF/MetehanQF.github.io)).

Plain HTML, CSS and JavaScript with no build step, served by GitHub Pages.
English and Turkish, light and dark theme.

## Structure

```
index.html            page skeleton
assets/js/data.js     all content: links, "working on", translations (EN + TR)
assets/js/main.js     rendering, GitHub feed, live status, language and theme switching
assets/css/style.css  design (tokens shared with the portfolio)
assets/css/fonts.css  self-hosted fonts (Inter, Space Grotesk, JetBrains Mono — SIL OFL 1.1)
assets/img/           logo, avatar, social preview
```

## Editing

Everything visible on the page lives in [`assets/js/data.js`](assets/js/data.js).

- **Working on:** the `now` list. The first entry also appears in the "Right now" card.
- **Links:** edit an entry in `sites` and list its id in one of the `groups`. Self-hosted sites
  (`kind: 'hosted'`) show a live state; `service` names the Control Center service the card follows.

## Live data

- **GitHub feed:** public events of the `github` account, one line per repository with its latest
  commit message. The browser calls the GitHub API directly (60 unauthenticated calls an hour per
  visitor), keeps the event list for ten minutes per tab and keeps commit messages for good.
- **Home lab:** `https://status.metehantech.com/api/status`, read once a minute. Browsers allow
  that cross-origin read only when the response carries
  `Access-Control-Allow-Origin: https://metehantech.com`. Without it the page shows "Unavailable".

## Local preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. The live status needs the header above, so a local preview shows
"Unavailable" for the home lab.
