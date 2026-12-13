# Qing Zhou — Academic Homepage

Source of my personal academic homepage: **https://mrazhou.github.io**

A single static page — no build step, no framework, no dependencies beyond a web font that degrades gracefully to system serif.

## Contents

| Section | What it holds |
| --- | --- |
| About | Position, affiliation, advisor, and the two lines of my research |
| Research Topics | Areas and sub-topics I work on |
| News | Recent acceptances, awards and milestones |
| Selected Works | Four papers with figures and one-paragraph results |
| All Publications | Full list, 2024–2027, with paper / code links where available |
| Honors & Service | Award, reviewing, and code releases |

## Editing

Open index.html directly to preview the page. The visual styles live in assets/academic-glass.css and the interactions in assets/academic-glass.js. The header, favicon and footer use assets/qz.svg. The two affiliation seals share the [official iOPEN image](https://iopen.nwpu.edu.cn/images/logo3.png).

Add papers under the corresponding year in All Publications. Use a unique permanent paper ID and space-separated data-topics values (efficiency, remote, mllm, vision, generation). The title, authors, venue and links supply the BibTeX fields. Add each selected work to the selected lookup in academic-glass.js. Verify citations against the original publication before release.

Equal contributions use the equal class. The corresponding and project-leader styles are reserved for explicitly confirmed roles. Add the matching legend only when that role is used.

## Visitor map

The point grid in assets/atlas.js comes from [Natural Earth 1:110m country polygons](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/). Regions too small for a grid point are still listed. The permanent marker shows the home institution.

The map works offline. The Cloudflare Worker stores aggregate page views by country or region in D1. It does not store IP addresses, visitor identifiers or event logs in the application database. Page views include repeat visits and may include automated traffic. Cloudflare processes incoming requests.

Only the production site https://mrazhou.github.io sends requests. DNT and GPC requests read totals without incrementing them. No tracking runs in local previews. Clear the atlas section's data-endpoint to disable requests.

To redeploy the Worker, run `npx wrangler deploy` from visitor-counter in the authorized account. For a new installation, create a D1 database, update the COUNTS binding in wrangler.toml and run `CREATE TABLE IF NOT EXISTS views (region TEXT PRIMARY KEY, total INTEGER NOT NULL);` in the D1 console before deploying. Update the allowed origin, frontend hostname and data-endpoint (Worker URL plus /views) for the new site.

## Deployment

Served by GitHub Pages from the `main` branch root. A push to `main` republishes the site within a minute.

```bash
git add -A
git commit -m "update publications"
git push
```

## License

Text and figures © Qing Zhou. The layout may be reused; please replace the content.
