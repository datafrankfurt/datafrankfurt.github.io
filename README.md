# datafrankfurt.de

The website of Data Frankfurt, Eduardo Garcia's portfolio of data projects and writing. It's served by GitHub Pages at https://datafrankfurt.de, with no build step.

## Editing the site

Everything shown on the home page lives in **`data.js`**:

- **Add a project**: copy one of the entries in `projects`, change the text and URL, and set `area` to the section it belongs in. Add a screenshot to `assets/` and point `image` at it, or set `glyph` for a small drawing instead.
- **Add or reorder a section**: edit `areas`. Sections appear in the order listed; an area with no projects is hidden.
- **Add a LinkedIn post**: add an entry to `posts` (there's a commented example in the file). The "First posts are on their way" note disappears once there is one.
- **Change the intro or contact links**: edit `site`.

Commit to `main` and GitHub Pages republishes in about a minute.

## Files

- `index.html` – page layout: header, intro, projects, writing, contact, footer
- `styles.css` – look and feel (colours, type and spacing from the DataFrankfurt design system, light and dark)
- `site.js` – fills the page from `data.js` and enlarges screenshots on click
- `impressum.html` – legal notice (required for German sites)
- `assets/logo-tile.svg`, `favicon.svg` – the Data FFM. tile
- `CNAME` – tells GitHub Pages to serve the site on datafrankfurt.de
