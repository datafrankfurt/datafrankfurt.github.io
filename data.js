/*
  Everything shown on datafrankfurt.de lives here. Edit this file to change the site.

  site     – name, intro text and the links in the header and contact section
  feature  – the one featured project: summary, key numbers, links, what it shows,
             how the data flows, and its sources
  posts    – LinkedIn posts for the Writing section (newest first)
*/

window.SITE = {
  site: {
    name: "Data Frankfurt",
    owner: "Eduardo Garcia",
    location: "Frankfurt am Main",
    headline: "Data governance on Google Cloud, built on real European banking data.",
    // Legal notice, linked from the footer and the contact section
    impressum: "https://versteckmich.de/datafrankfurt/impressum",
    intro: "Banks have to know where every figure comes from, what it means and who is responsible for it. I build the setup that makes that possible: ownership, definitions, classification, access control, data quality and lineage, all as code.",
    links: [
      { label: "LinkedIn", handle: "eduardo-at-datafrankfurt", url: "https://www.linkedin.com/in/eduardo-at-datafrankfurt/" },
      { label: "GitHub",   handle: "datafrankfurt",           url: "https://github.com/datafrankfurt" }
    ]
  },

  feature: {
    id: "lakehouse",
    eyebrow: "Google Cloud · Knowledge Catalog (Dataplex) · BigQuery · Terraform",
    title: "A governed lakehouse for EU banking data",
    summary: "A small, complete and reproducible data governance setup on real European supervisory data: the governance work a bank needs before any analytics or AI project. It builds from scratch in Frankfurt (europe-west3) in about 30 minutes and costs a few euros.",

    // Shown in the hero and at the top of the project
    facts: [
      { value: "~120", label: "EU banks" },
      { value: "24",   label: "Glossary terms" },
      { value: "26",   label: "Quality rules" }
    ],

    links: [
      { label: "View on GitHub",  url: "https://github.com/datafrankfurt/dataplex-governed-lakehouse", primary: true },
      { label: "EU bank lookup app", url: "https://datafrankfurt.de/dataplex-governed-lakehouse/" },
      { label: "Read the case study", url: "https://github.com/datafrankfurt/dataplex-governed-lakehouse/blob/main/docs/case-study.md" }
    ],

    // What it demonstrates
    capabilities: [
      { title: "Domain and zones",  body: "A Dataplex lake for the finance domain, with a raw zone for files as delivered and a curated zone for typed, documented tables." },
      { title: "Business glossary", body: "24 terms such as CET1 ratio, TREA, leverage ratio and LEI, with CRR, IFRS and ISO references, each linked to the columns that implement it." },
      { title: "Ownership",         body: "Owner, steward, source, refresh, classification, regulation and retention on every table. Critical data elements flagged per column, BCBS 239 style." },
      { title: "Access control",    body: "A four-level classification. Confidential and Restricted columns are enforced with policy tags: the same query is denied to an analyst and allowed for a steward." },
      { title: "Data quality",      body: "26 rules in 4 scans: keys, formats, referential integrity, the capital stack, the CRR minimum, the accounting identity and a cross-source reconciliation." },
      { title: "Lineage, as code",  body: "Automatic lineage from raw files to curated tables. Terraform, SQL and YAML in Git, so every change to a definition, rule or permission is reviewable." }
    ],

    // How the data flows (left to right)
    flow: [
      { title: "Public sources", items: ["EBA Transparency Exercise 2025", "GLEIF LEI reference data", "ESEF annual reports"] },
      { title: "Raw zone",       items: ["Cloud Storage: files as delivered", "BigQuery finance_raw"] },
      { title: "Curated zone",   items: ["dim_reporting_entity", "fct_supervisory_metric", "rpt_bank_capital_kpis", "rpt_bank_balance_sheet", "client_coverage (synthetic, protected)"] },
      { title: "Knowledge Catalog", items: ["Glossary", "Governance and CDE aspects", "Policy tags", "Quality and profile scans", "Lineage"] }
    ],

    sources: [
      { name: "EBA EU-wide Transparency Exercise 2025", note: "Capital, leverage, P&L and balance sheet of about 120 EU banks", url: "https://www.eba.europa.eu/risk-and-data-analysis/risk-analysis/eu-wide-transparency-exercise" },
      { name: "GLEIF LEI data", note: "Legal names, legal forms, addresses and parent relationships (CC0)", url: "https://www.gleif.org/en/lei-data/gleif-golden-copy" },
      { name: "ESEF annual financial reports", note: "IFRS balance sheets of the listed banks, via filings.xbrl.org", url: "https://filings.xbrl.org/docs/about" }
    ],
    sourcesNote: "The internal client table is synthetic: placeholder names, example.com e-mails and generated ratings. It contains no real bank-internal information."
  },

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
