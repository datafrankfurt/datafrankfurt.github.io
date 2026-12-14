# datafrankfurt.de

The website of Data Frankfurt, Eduardo Garcia's site about data governance, with one featured project and writing. It's served by GitHub Pages at https://datafrankfurt.de, with no build step.

## Editing the site

Everything shown on the home page lives in **`data.js`**:

- **Change the featured project**: edit `feature`. It holds the summary, the three key numbers shown in the hero, the buttons, the "What it demonstrates" list, the data flow stages and the data sources.
- **Add a LinkedIn post**: add an entry to `posts` (there's a commented example in the file). The "First posts are on their way" note disappears once there is one.
- **Change the intro or contact links**: edit `site`.

Commit to `main` and GitHub Pages republishes in about a minute.

## Files

- `index.html` – page layout: header, intro, featured project, writing, contact, footer
- `styles.css` – look and feel (colours, type and spacing from the DataFrankfurt design system, light and dark)
- `site.js` – fills the page from `data.js`
- `impressum.html` – legal notice (required for German sites)
- `assets/logo-tile.svg`, `favicon.svg` – the Data FFM. tile
- `CNAME` – tells GitHub Pages to serve the site on datafrankfurt.de
