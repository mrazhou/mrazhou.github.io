# Qing Zhou — Academic Homepage

[Homepage](https://mrazhou.github.io/) · [Google Scholar](https://scholar.google.com/citations?user=DyI5gRcAAAAJ) · [GitHub @mrazhou](https://github.com/mrazhou)

My research focuses on efficient AI and Earth observation. This site brings together my papers, research code and academic updates. GitHub Pages serves the static site without a build step. A separate Cloudflare Worker powers the visitor map.

## Contents

| Section | What it holds |
| --- | --- |
| About | Position, affiliation, advisor, and the two lines of my research |
| Research Topics | Shortcuts to papers on Efficient AI, Remote Sensing and MLLMs |
| News | Recent acceptances, awards and milestones |
| Selected Works | Four papers with figures and one-paragraph results |
| All Publications | Filterable publication list, BibTeX copying and links to available code |
| Honors & Service | Award, reviewing, and code releases |
| Visitors | Page views by country or region on a dotted world map |

## Profile links and citations

The GitHub link opens [@mrazhou](https://github.com/mrazhou) directly. Individual papers link to their code repositories where available.

The [citation workflow](.github/workflows/metrics.yml) runs daily at 22:23 UTC and can also be triggered manually. It saves the Google Scholar citation count and date in `assets/metrics.json` and `assets/metrics.js`. If Scholar is unavailable, the last successful count stays visible. Hover over the citation count to see the snapshot date.

## Editing

Open index.html directly to preview the page. The visual styles live in assets/academic-glass.css and the interactions in assets/academic-glass.js. The header, favicon and footer use assets/qz.svg. The two affiliation seals share the [official iOPEN image](https://iopen.nwpu.edu.cn/images/logo3.png).

Add papers under the corresponding year in All Publications. Use a unique permanent paper ID and space-separated data-topics values (efficiency, remote, mllm, vision, generation). The title, authors, venue and links supply the BibTeX fields. Add each selected work to the selected lookup in academic-glass.js. Verify citations against the original publication before release.

Equal contributions use the equal class. The corresponding and project-leader styles are reserved for explicitly confirmed roles. Add the matching legend only when that role is used.

## Visitor map

The point grid in assets/atlas.js comes from [Natural Earth 1:110m country polygons](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/). Regions too small for a grid point are still listed. The permanent marker shows the home institution.

The map, tooltips, region list and published snapshot combine CN, HK, MO and TW under China. This grouping preserves the total page views.

The map works offline. The Cloudflare Worker stores aggregate page views by country or region in D1. It does not store IP addresses, visitor identifiers or event logs in the application database. Page views include repeat visits and may include automated traffic. Cloudflare processes incoming requests.

The [snapshot workflow](.github/workflows/visitors.yml) reads totals every six hours using GET, validates them against the previous totals and commits changes to [assets/visitors.json](assets/visitors.json). It checks the published file and requests a Pages rebuild if needed. Run it manually from Actions to refresh sooner. If the Worker is unavailable or returns incomplete data, the previous file stays in place.

The page loads the same-origin snapshot alongside the live request and displays the newer totals without adding them together. Visitors who cannot reach the Worker can see saved totals, but their visit cannot be recorded if the request never reaches the Worker. If both sources fail, the base map and home marker remain visible.

Only the production site https://mrazhou.github.io sends browser requests to the Worker. DNT and GPC requests read totals without incrementing them. No tracking runs in local previews. Clear the atlas section's data-endpoint to disable live requests.

To redeploy the Worker, run `npx wrangler deploy` from visitor-counter in the authorized account. For a new installation, create a D1 database, update the COUNTS binding in wrangler.toml and run `CREATE TABLE IF NOT EXISTS views (region TEXT PRIMARY KEY, total INTEGER NOT NULL);` in the D1 console before deploying. Update the allowed origin, frontend hostname and data-endpoint (Worker URL plus /views) for the new site.

## Deployment

GitHub Pages publishes the root of the `main` branch. Deploy changes to the visitor Worker separately.

```bash
git add index.html
git commit -m "update publications"
git push
```

## License

Text and figures © Qing Zhou. The layout may be reused; please replace the content.
