# metehantech-portal

The front page of **https://metehantech.com**: the MetehanTech portal that links to every site and
service under the domain. The portfolio itself lives at https://portfolio.metehantech.com
([MetehanQF.github.io](https://github.com/MetehanQF/MetehanQF.github.io)).

Plain HTML, CSS and JavaScript with no build step, served by GitHub Pages.
English and Turkish, light and dark theme.

## Structure

```
index.html            page skeleton
assets/js/data.js     all content: sites, lab text, translations (EN + TR)
assets/js/main.js     rendering, system map, live status, language and theme switching
assets/css/style.css  design (tokens shared with the portfolio)
assets/css/fonts.css  self-hosted fonts (Inter, Space Grotesk, JetBrains Mono — SIL OFL 1.1)
assets/img/           logo, avatar, social preview
```

## Editing

Everything visible on the page lives in [`assets/js/data.js`](assets/js/data.js).

- **Add or change a site:** edit its entry in `sites` and list its id in one of the `groups`.
  Each group is one row of cards and one column of the system map, which has room for three sites
  per column.
- **Self-hosted sites** (`kind: 'hosted'`) show a live state. `service` names the entry in the
  Control Center's service list that the card follows; without it the card follows the Control
  Center itself.

## Live status

The hero pill, the map dots and the Lab section read `https://status.metehantech.com/api/status`
once a minute. Browsers allow that cross-origin read only when the response carries
`Access-Control-Allow-Origin: https://metehantech.com`. Without the header the page still works
and shows "Status unknown".

## Local preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. The live status needs the header above, so a local preview shows
"Status unknown".
