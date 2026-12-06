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

## Structure

```
.
├── index.html          # everything: markup, styles, content
├── assets/
│   ├── avatar.png      # portrait
│   ├── wechat.jpg      # WeChat QR code
│   └── figs/           # figures for the selected papers
└── README.md
```

Images are stored locally rather than hot-linked, so the page renders offline and does not break when a third-party host changes.

## Editing

All text lives directly in `index.html`, organised by section comments such as `<!-- ---------- News ---------- -->`.

- **Add a news item** — a new `<li>` inside `<ul class="news">`, following `<span class="d">YYYY.MM</span>` plus one sentence, newest first.
- **Add a paper** — a new `<li>` inside the `<ol class="fulllist">` of the corresponding year. Numbering is automatic (CSS counters), so inserting a line renumbers the rest.
- **Add a selected paper** — copy a `<div class="pub">` block: figure on the left, then title, authors, venue badges, one-paragraph result, and `Paper` / `Code` links.
- **Change colours** — the four design tokens sit at the top of the `<style>` block: `--ink`, `--accent`, `--gold`, `--line`.

## Deployment

Served by GitHub Pages from the `main` branch root. A push to `main` republishes the site within a minute.

```bash
git add -A
git commit -m "update publications"
git push
```

## License

Text and figures © Qing Zhou. The layout may be reused; please replace the content.