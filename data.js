/*
  Everything shown on datafrankfurt.de lives here. Edit this file to change the site.

  site      – name, intro text and the links in the header and contact section
  areas     – the project sections, in the order they appear on the page
  projects  – one entry per project; `area` says which section it goes in
  posts     – LinkedIn posts for the Writing section (newest first)

  A project can show a screenshot (image + alt). Without one it shows a small
  drawing instead: glyph = "network" | "bars" | "line" | "flow" | "grid" | "matrix".
  `figure` adds an extra captioned screenshot under the card.
*/

window.SITE = {
  site: {
    name: "Data Frankfurt",
    owner: "Eduardo Garcia",
    location: "Frankfurt am Main",
    headline: "Projects, experiments and writing about data, from Frankfurt am Main.",
    // Legal notice, linked from the footer and the contact section
    impressum: "https://versteckmich.de/datafrankfurt/impressum",
    intro: "I like turning messy data into something people can see and use: sports networks, portfolio simulators, data contracts. This is where it all lives.",
    links: [
      { label: "LinkedIn", handle: "eduardo-at-datafrankfurt", url: "https://www.linkedin.com/in/eduardo-at-datafrankfurt/" },
      { label: "GitHub",   handle: "datafrankfurt",           url: "https://github.com/datafrankfurt" }
    ]
  },

  areas: [
    { id: "sports",   title: "Sports analytics",    caption: "Basketball, networks and play-by-play data" },
    { id: "finance",  title: "Finance & investing", caption: "Portfolios, risk and simulation" },
    { id: "products", title: "Data products & AI",  caption: "Tools built for teams that run on data" },
    { id: "lab",      title: "Experiments",         caption: "Small things built out of curiosity" }
  ],

  projects: [
    // ---- Sports analytics ------------------------------------------------
    { id: "knicks", area: "sports", featured: true,
      image: "assets/knicks-hero.jpg", alt: "The Network Is The Offense: Knicks assist network over the app's title",
      title: "The Network Is The Offense",
      body: "Every made basket of the Knicks' 2026 playoff run, mapped as an assist network: node size is points scored, every edge is a pass that became a bucket.",
      tags: ["NBA", "Network analysis", "Cloud Run"],
      url: "https://knicks-playoff-run-362940142596.europe-west3.run.app/",
      cta: "Open the app",
      figure: { image: "assets/knicks-series.jpg", alt: "Round 1 summary: Knicks beat Atlanta 4-2",
                caption: "Round 1: four rounds, one pattern" } },

    // ---- Finance ---------------------------------------------------------
    { id: "portopt", area: "finance",
      image: "assets/portfolio-frontier.png", alt: "Scatter of simulated portfolios by risk and return: a star marks the mix with the most growth per unit of risk, a horizontal line what the S&P 500 grew, a vertical line the lowest risk found",
      title: "Portfolio optimisation",
      body: "Can 20 assets beat the index? Apple, Costco, gold, oil, water and more, split 10,000 ways to find the mix with the most growth for the least risk. Re-simulated every trading day on five years of prices and compared with the S&P 500. Try your own split.",
      tags: ["Optimisation", "20 assets", "Cloud Run", "Daily refresh"],
      url: "https://portfolio-optimization-362940142596.europe-west3.run.app/",
      cta: "Open the app" },

    { id: "portsim", area: "finance", glyph: "line",
      title: "Portfolio simulator",
      body: "A notebook for simulating how a stock portfolio could perform.",
      tags: ["Simulation", "Jupyter"],
      url: "https://github.com/egarcia00/Portfolio_Simulator" },

    // ---- Data products & AI ----------------------------------------------
    { id: "dch", area: "products",
      image: "assets/datacontracthub.jpg", alt: "DataContractHub demo page: Automate data contracts at scale with AI",
      title: "DataContractHub",
      body: "A multi-agent AI system that drafts and manages ODCS-compliant data contracts. Built for a hackathon.",
      tags: ["AI agents", "Data contracts"],
      url: "https://github.com/egarcia00/DataContractHub" },

    { id: "crm", area: "products",
      image: "assets/crm.jpg", alt: "Streamlit CRM dashboard with customer list and assets-under-management timeline",
      title: "Streamlit CRM",
      body: "A CRM dashboard with assets-under-management timelines, customer comments and a Snowflake-ready data layer.",
      tags: ["Streamlit", "Snowflake"],
      url: "https://github.com/egarcia00/StreamlitCRM" },

    // ---- Experiments -----------------------------------------------------
    { id: "gametheory", area: "lab", glyph: "matrix",
      title: "Game theory simulations",
      body: "Game theory simulations in a notebook, inspired by Veritasium's video on the topic.",
      tags: ["Simulation", "Jupyter"],
      url: "https://github.com/egarcia00/GameTheory_Veritasium" },

    { id: "nodo", area: "lab", glyph: "grid",
      title: "Nodo & Company website",
      body: "The website for Nodo and Company.",
      tags: ["Web"],
      url: "https://github.com/egarcia00/nodo-and-company-website" }
  ],

  // ---- Writing -------------------------------------------------------------
  // Example post:
  // { title: "Post title", date: "2026-11-20", body: "One or two lines about the post.",
  //   url: "https://www.linkedin.com/posts/..." },
  posts: [],
  writing: {
    caption: "Posts I publish on LinkedIn",
    empty: "First posts are on their way. I write about data projects on LinkedIn, and new posts will be listed here.",
    url: "https://www.linkedin.com/in/eduardo-at-datafrankfurt/recent-activity/all/",
    cta: "Read my posts on LinkedIn"
  }
};
