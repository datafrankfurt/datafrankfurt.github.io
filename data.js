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

    // The explorable graph. Columns left to right; each node sits in one column.
    // kind is shown above the node's title in the detail panel.
    graph: {
      columns: ["Public sources", "Raw zone", "Curated zone", "Knowledge Catalog"],
      nodes: [
        { id: "eba",   col: 0, label: "EBA Transparency Exercise 2025", kind: "Public source",
          body: "Bank-level capital, leverage, P&L and balance sheet for about 120 EU banks, reference dates September 2024 to June 2025." },
        { id: "gleif", col: 0, label: "GLEIF LEI data", kind: "Public source · CC0",
          body: "Legal names, legal forms, addresses, registration status and parent relationships for the same banks." },
        { id: "esef",  col: 0, label: "ESEF annual reports", kind: "Public source",
          body: "IFRS consolidated statements from the listed banks' annual reports, as xBRL-JSON from filings.xbrl.org." },

        { id: "gcs",   col: 1, label: "Cloud Storage bucket", kind: "Raw zone",
          body: "Every file exactly as delivered, kept for audit and reprocessing." },
        { id: "raw",   col: 1, label: "finance_raw", code: true, kind: "Raw zone · BigQuery",
          body: "The landed files as tables, every column a string. Typing and cleaning happen on the way to the curated zone." },

        { id: "dim",   col: 2, label: "dim_reporting_entity", code: true, kind: "Curated · Public",
          body: "One row per LEI: the EBA bank list enriched with GLEIF legal name, legal form, addresses, registration status and ultimate parent." },
        { id: "fct",   col: 2, label: "fct_supervisory_metric", code: true, kind: "Curated · Public",
          body: "One row per bank, period, item and breakdown. Typed EBA facts: amounts in EUR million, ratios as fractions." },
        { id: "item",  col: 2, label: "dim_supervisory_item", code: true, kind: "Curated · Public",
          body: "The dictionary of EBA item codes, with the unit of each." },
        { id: "kpi",   col: 2, label: "rpt_bank_capital_kpis", code: true, kind: "Curated · Internal",
          body: "One row per bank and reference date: CET1, Tier 1, total capital and leverage ratios, TREA, total assets and P&L." },
        { id: "arf",   col: 2, label: "fct_annual_report_fact", code: true, kind: "Curated · Public",
          body: "Numeric facts from each listed bank's latest ESEF annual report." },
        { id: "bs",    col: 2, label: "rpt_bank_balance_sheet", code: true, kind: "Curated · Public",
          body: "Headline IFRS balance sheet and P&L per bank and fiscal year, with the EBA total assets alongside to reconcile the two sources." },
        { id: "cov",   col: 2, label: "client_coverage", code: true, kind: "Curated · Restricted · synthetic",
          body: "A synthetic internal table: relationship manager, internal rating and credit limit per bank. Its sensitive columns are protected by policy tags." },

        { id: "glossary", col: 3, label: "Business glossary", kind: "Knowledge Catalog",
          body: "24 terms in 5 categories, such as CET1 ratio, TREA, leverage ratio, total equity and LEI, with CRR, IFRS and ISO references. 38 links connect terms to the columns they define." },
        { id: "aspects",  col: 3, label: "Ownership aspects", kind: "Knowledge Catalog",
          body: "Owner, steward, source, refresh, classification, regulation, retention and licence on every table. Critical data elements are flagged per column, BCBS 239 style." },
        { id: "policy",   col: 3, label: "Policy tags", kind: "Knowledge Catalog",
          body: "A four-level classification: Public, Internal, Confidential, Restricted. The top two are enforced per column, so the same query is denied to an analyst and returns rows for a steward." },
        { id: "dq",       col: 3, label: "Quality scans", kind: "Knowledge Catalog",
          body: "26 rules in 4 scans: keys, formats, referential integrity, the capital stack, the CRR 4.5% minimum, the accounting identity and a cross-source reconciliation. Data profiles too." },
        { id: "lineage",  col: 3, label: "Lineage", kind: "Knowledge Catalog",
          body: "Captured automatically for every SQL transformation, from the raw files to each curated table." }
      ],
      // data flows (solid lines)
      edges: [
        ["eba", "gcs"], ["gleif", "gcs"], ["esef", "gcs"], ["gcs", "raw"],
        ["raw", "dim"], ["raw", "fct"], ["raw", "arf"],
        ["fct", "item"], ["fct", "kpi"], ["dim", "kpi"], ["dim", "cov"],
        ["arf", "bs"], ["dim", "bs"], ["kpi", "bs"]
      ],
      // governance links (dashed lines)
      links: [
        ["dim", "glossary"], ["kpi", "glossary"], ["fct", "glossary"], ["bs", "glossary"],
        ["dim", "aspects"], ["fct", "aspects"], ["kpi", "aspects"], ["bs", "aspects"], ["cov", "aspects"],
        ["cov", "policy"],
        ["dim", "dq"], ["fct", "dq"], ["kpi", "dq"], ["bs", "dq"],
        ["dim", "lineage"], ["fct", "lineage"], ["kpi", "lineage"], ["bs", "lineage"]
      ]
    },

    // Topics above the graph: each one lights up its part of the graph
    capabilities: [
      { title: "Zones",          nodes: ["gcs", "raw", "dim", "fct", "item", "kpi", "arf", "bs", "cov"],
        body: "One Dataplex lake for the finance domain: a raw zone keeps data as delivered, a curated zone holds typed, documented tables." },
      { title: "Glossary",       nodes: ["glossary", "dim", "fct", "kpi", "bs"],
        body: "24 business terms with regulatory references, each linked to the columns that implement it, so a CET1 ratio means the same thing everywhere." },
      { title: "Ownership",      nodes: ["aspects", "dim", "fct", "kpi", "bs", "cov"],
        body: "Every table says who owns it, who looks after it, where it comes from, how often it refreshes and which regulation applies." },
      { title: "Access control", nodes: ["policy", "cov"],
        body: "Confidential and Restricted columns are protected by policy tags. The demo runs one query as an analyst (denied) and as a steward (allowed)." },
      { title: "Data quality",   nodes: ["dq", "dim", "fct", "kpi", "bs"],
        body: "26 rules check completeness, validity, uniqueness, consistency and regulatory minimums, and reconcile the annual reports with the EBA data." },
      { title: "Lineage",        nodes: ["eba", "gleif", "esef", "gcs", "raw", "dim", "fct", "kpi", "arf", "bs", "lineage"],
        body: "Every figure can be traced back to the file it came from. Terraform, SQL and YAML live in Git, so each change is reviewable." }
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
