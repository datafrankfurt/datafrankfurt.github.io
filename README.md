# datafrankfurt.de

The website of Data Frankfurt, Eduardo Garcia's site about data governance, with one featured project and writing. It's served by GitHub Pages at https://datafrankfurt.de, with no build step.

## Editing the site

Everything shown on the home page lives in **`data.js`**:

- **Change the featured project**: edit `feature`. It holds the summary, the three key numbers shown in the hero, the buttons and the data sources. The project is shown as a split screen: a text panel on the left and a clickable graph on the right.
  - `graph.nodes` are the boxes (`col` picks the column, `body` is the text shown when it's clicked), `graph.edges` are the data flows (solid lines) and `graph.links` the governance links (dashed, shown when something is picked).
  - `capabilities` are the "Explore" topics above the graph; `nodes` lists the boxes each topic lights up.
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
