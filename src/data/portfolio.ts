import {
  BadgeCheck,
  ChartColumn,
  ChartPie,
  Cpu,
  Database,
  FileCodeCorner,
  GitBranch,
  Leaf,
  Network,
  Sheet,
  Table2,
  Code2,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type AccentKey = "cyan" | "amber" | "violet" | "emerald";

export type CatalogKind = "project" | "experience" | "certification";

export type ProjectChart =
  | {
      kind: "trend";
      xLabels: string[];
      values: { y: number; mark?: boolean }[];
    }
  | {
      kind: "monthly";
      xLabels: string[];
      values: { y: number }[];
    }
  | {
      kind: "scatter";
      xLabels: string[];
      values: { x: number; y: number; series: 0 | 1 }[];
    }
  | {
      kind: "bars";
      xLabels: string[];
      values: { y: number }[];
    }
  | {
      kind: "grouped";
      xLabels: string[];
      values: { y: number; group: number }[];
    }
  | {
      kind: "sentiment";
      xLabels: string[];
      values: { y: number }[];
    }
  | {
      kind: "pipeline";
      stages: { label: string; hint?: string }[];
    };

export interface CatalogItem {
  id: string;
  kind: CatalogKind;
  title: string;
  subtitle: string;
  period: string;
  /** ISO date (YYYY-MM-DD) used for latest-first sorting. */
  published: string;
  /**
   * Sorts above the date order in every listing, so a flagship entry can lead
   * its section without pretending the date is newer than it is.
   */
  pinned?: boolean;
  tags: string[];
  summary: string;
  overview: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  accent: AccentKey;
  github?: string;
  /** Public URL of the deployed app, when the project is live. */
  live?: string;
  chart?: ProjectChart;
}

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Roshan Varma",
  role: "Data Analyst",
  headline: "SQL · Python · Power BI",
  location: "Ahmedabad, Gujarat, India",
  phone: "+91-88661-09844",
  email: "roshanvarma706@gmail.com",
  linkedin: "https://linkedin.com/in/roshan-varma-814034276",
  github: "https://github.com/RoshanVarma706",
  summary:
    "Data Analyst with strong technical expertise in SQL, Python, and BI — experienced in analyzing large datasets, data mining, ETL, and building KPI dashboards that turn complex data into actionable business insights with a focus on data quality, integrity, and analytical problem-solving.",
  /** Public URL of the resume PDF served from /public. */
  resumeUrl: "/Roshan_Varma_DataAnalyst.pdf",
};

export const stats = [
  { value: "15K–18K", label: "rows cleaned per client dataset", accent: "cyan" },
  { value: "60%", label: "manual review time reduced", accent: "violet" },
  { value: "25%", label: "search visibility uplift", accent: "amber" },
  { value: "99%+", label: "data accuracy maintained", accent: "emerald" },
] as const;

export const approach = [
  {
    title: "Data quality first",
    text: "Validation checks and standardized fields keep every dataset trustworthy before analysis begins.",
  },
  {
    title: "Insight to action",
    text: "KPI dashboards and automated workflows put revenue, retention, and operations metrics in front of decision-makers.",
  },
  {
    title: "End-to-end analytics",
    text: "From ETL and EDA to segmentation, predictive modeling, and BI storytelling.",
  },
];

export const toolkitTiles = [
  { label: "Python", icon: FileCodeCorner, tint: "border-amber-300/25 bg-amber-400/10 text-amber-300" },
  { label: "SQL", icon: Database, tint: "border-cyan-300/25 bg-cyan-400/10 text-cyan-300" },
  { label: "Power BI", icon: ChartColumn, tint: "border-yellow-300/25 bg-yellow-400/10 text-yellow-300" },
  { label: "Tableau", icon: ChartPie, tint: "border-violet-300/25 bg-violet-400/10 text-violet-300" },
  { label: "Pandas", icon: Sheet, tint: "border-sky-300/25 bg-sky-400/10 text-sky-300" },
  { label: "Excel", icon: Table2, tint: "border-emerald-300/25 bg-emerald-400/10 text-emerald-300" },
  { label: "MongoDB", icon: Leaf, tint: "border-green-300/25 bg-green-400/10 text-green-300" },
  { label: "Git", icon: GitBranch, tint: "border-orange-300/25 bg-orange-400/10 text-orange-300" },
];

export const skillGroups = [
  {
    name: "Programming & Analytics",
    items: [
      "Pandas",
      "NumPy",
      "SciPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "EDA",
      "Data Mining",
      "Predictive Modeling",
      "Regression",
      "A/B Testing",
    ],
  },
  {
    name: "BI & Business Analytics",
    items: [
      "DAX",
      "Streamlit",
      "SAP Analytics Cloud",
      "KPI Dashboards",
      "Data Modeling",
      "Segmentation",
      "Retention",
      "Churn",
      "Trend Analysis",
      "Anomaly Detection",
    ],
  },
  {
    name: "Databases & Engineering",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "CTEs",
      "Window Functions",
      "Query Optimization",
      "ETL Pipelines",
      "Data Warehouses",
      "Data Validation",
    ],
  },
  {
    name: "Tools",
    items: [
      "Excel",
      "Google Sheets",
      "Git",
      "GitHub",
      "Jupyter",
      "Flask",
      "REST APIs",
      "Postman",
      "Hugging Face",
    ],
  },
];

export const experience = [
  {
    role: "Freelance Data Analyst",
    org: "Self-employed · Freelancer.com",
    place: "Remote",
    period: "May 2025 – Oct 2025",
    points: [
      "Delivered end-to-end analytics for e-commerce clients — cleaning and transforming 15K–18K row datasets with Python and SQL, applying validation checks for data quality and integrity.",
      "Built KPI dashboards and automated analytical workflows tracking revenue, customer behavior, sales performance, and operational metrics.",
      "Performed EDA, data mining, customer segmentation, cohort analysis, and anomaly detection to surface hidden patterns.",
    ],
  },
  {
    role: "Catalogue Executive",
    org: "Parnassian Ventures",
    place: "Ahmedabad, India",
    period: "Dec 2024 – Mar 2025",
    points: [
      "Built automated Excel validation workflows (formulas, macros, pivot tables) — cutting manual review time by 60% at 99%+ accuracy across 1,000+ SKUs.",
      "Standardized product metadata through systematic classification, lifting search visibility 25% and efficiency 20% while reducing returns 15%.",
    ],
  },
];

export const certifications = [
  {
    title: "Data Analysis with Python",
    issuer: "FreeCodeCamp",
    date: "Sep 2026",
    icon: BadgeCheck,
    tint: "border-cyan-300/30 bg-cyan-400/10 text-cyan-300",
  },
  {
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    date: "Nov 2025",
    icon: Network,
    tint: "border-orange-300/30 bg-orange-400/10 text-orange-300",
  },
  {
    title: "Emerging Technologies — IoT · CyberSecurity · SAP Analytics Cloud",
    issuer: "CodeUnnati · SAP CSR · Edunet Foundation",
    date: "Feb 2025",
    icon: Cpu,
    tint: "border-violet-300/30 bg-violet-400/10 text-violet-300",
  },
  {
    title: "Python & SQL for Data Science",
    issuer: "Scaler Academy",
    date: "Oct 2024",
    icon: Code2,
    tint: "border-amber-300/30 bg-amber-400/10 text-amber-300",
  },
];

export const education = {
  school: "Aditya Silver Oak University",
  degree: "B.Tech, Information Technology",
  period: "Nov 2021 – Feb 2026",
  cgpa: "8.72",
  cgpaMax: "10.0",
  cgpaPercent: 87.2,
};

export const caseStudies = [
  {
    title: "E-Commerce Customer Behavior",
    problem:
      "A retailer knew its orders but not its customers — who buys, what sells, and when revenue actually peaks.",
    data: "1,952 Superstore US orders, cleaned and standardized with Pandas and SQL.",
    analysis:
      "Segmentation, purchase-frequency and discount-impact analysis in an interactive Power BI dashboard.",
    insight:
      "Cohort and regional views exposed which segments drive repeat revenue — and where discounts destroy margin.",
    href: "/work/ecommerce-customer-behavior",
  },
  {
    title: "Trader Performance × Market Sentiment",
    problem:
      "Does market fear actually change how traders behave, or is sentiment just noise?",
    data: "211,224 Hyperliquid trades joined against 2,644 days of Fear & Greed Index history.",
    analysis:
      "Trader-level PnL, win rate, and long/short ratios, segmented by behavior and compared across sentiment regimes.",
    insight:
      "Trading behavior shifts measurably with sentiment — risk appetite clusters by regime, not by trader alone.",
    href: "/work/crypto-trader-sentiment",
  },
  {
    title: "Catalog Data Quality Turnaround",
    problem:
      "Manual listing reviews were slow and error-prone across a 1,000+ SKU catalog.",
    data: "Product metadata, validation rules, and review histories in Excel.",
    analysis:
      "Automated validation workflows built with formulas, macros, and pivot tables.",
    insight:
      "60% less review time at 99%+ accuracy, 25% better search visibility, and 15% fewer returns.",
    href: "/work/catalogue-executive",
  },
];

/* ------------------------------------------------------------------ */
/* Catalog — projects, experience entries, certifications              */
/* ------------------------------------------------------------------ */

export const catalogItems: CatalogItem[] = [
  {
    id: "yt-clip-automator",
    kind: "project",
    title: "PostX — AI Shorts Automation",
    subtitle: "Long-form YouTube video → review-ready vertical Shorts",
    period: "2026",
    published: "2026-11-28",
    pinned: true,
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "FFmpeg",
      "Deepgram",
      "Gemini",
      "yt-dlp",
    ],
    summary:
      "A single-operator studio that ingests a YouTube video or MP4, transcribes it with Deepgram, scores the strongest moments with Gemini, and renders captioned 9:16 cuts — with a human review gate before anything is published.",
    overview:
      "Most Shorts workflows are a stack of disconnected tools: download the source, transcribe it, hunt for hooks, cut, reframe, caption, then upload. PostX collapses that into one pipeline. Paste a YouTube or MP4 link, choose how many cuts you want and how long each should run, and the studio handles the rest — pulling the source with yt-dlp, transcribing with Deepgram nova-3, ranking candidate moments with Gemini, reframing to 9:16 with a face-tracked crop, and burning in dynamic captions. Every cut arrives with an AI-written description and hook quote, a downloadable MP4, and a publish action that stays behind an explicit review step. Recent jobs, render progress, and per-cut status live in the same workspace, so a failed render is retryable instead of a lost afternoon.",
    highlights: [
      "Built an end-to-end pipeline that takes a YouTube URL or local MP4 through download, transcription, moment scoring, face-tracked 9:16 reframing, caption burn-in, and MP4 export — orchestrated by a local FFmpeg/yt-dlp studio service and surfaced in a React workspace.",
      "Integrated Deepgram nova-3 for word-level transcription and Gemini for ranking the strongest moments and writing each cut's title and hook, with output presets for 1, 3, 5, or 8 cuts at 15–60 seconds and automatic extension to a clean sentence ending.",
      "Added a review gate before publishing: every generated Short exposes its own download and publish action, while YouTube OAuth, publish status, and job history stay in one dashboard so nothing ships without approval.",
    ],
    metrics: [
      { value: "1–8", label: "cuts per source video" },
      { value: "15–60s", label: "clip length presets" },
      { value: "9:16", label: "face-tracked reframe" },
    ],
    accent: "emerald",
    github: "https://github.com/RoshanVarma706/yt-automator",
    live: "https://postx-ai.vercel.app/",
    chart: {
      kind: "pipeline",
      stages: [
        { label: "Ingest", hint: "YouTube / MP4" },
        { label: "Transcribe", hint: "Deepgram" },
        { label: "Score", hint: "Gemini ranks" },
        { label: "Reframe", hint: "9:16 crop" },
        { label: "Caption", hint: "burned-in" },
        { label: "Publish", hint: "review gate" },
      ],
    },
  },
  {
    id: "infrarisk-ai",
    kind: "project",
    title: "InfraRisk AI — Project Delay Prediction System",
    subtitle: "Streamlit dashboard predicting infrastructure project delays",
    period: "2025",
    published: "2025-10-01",
    pinned: true,
    tags: ["Python", "Streamlit", "XGBoost", "LightGBM", "SHAP", "Scikit-learn"],
    summary:
      "End-to-end predictive analytics platform that shifts infrastructure project management from reactive tracking to proactive risk mitigation.",
    overview:
      "Delays in infrastructure and land acquisition projects cost time and capital. To tackle this, I built an end-to-end predictive analytics solution that flags at-risk projects before delays compound. The Streamlit dashboard scores every project on a 0–100 risk scale, breaks the portfolio into risk tiers, and drills into the features driving each prediction through SHAP and LIME explainability.",
    highlights: [
      "Built a Streamlit dashboard scoring 750+ infrastructure projects on a 0–100 risk scale with XGBoost (AUC-ROC 0.7408) and LightGBM.",
      "Implemented SHAP and LIME explainability so stakeholders can see exactly which factors — land acquisition, clearances, funding gaps — drive each project's risk score.",
      "Handled class imbalance with SMOTE and class weights, surfacing 73 at-risk projects (10% of portfolio) and a tiered alert system for proactive intervention.",
    ],
    metrics: [
      { value: "750", label: "projects scored" },
      { value: "73", label: "at-risk projects flagged" },
      { value: "0.7408", label: "XGBoost AUC-ROC" },
      { value: "44.7", label: "avg portfolio risk score" },
    ],
    accent: "cyan",
    github: "https://github.com/RoshanVarma706/Predictive-Analytics-System-for-Infrastructure-Project-Delay-Detection",
    chart: {
      kind: "bars",
      xLabels: ["Low", "Medium", "High"],
      values: [{ y: 672 }, { y: 73 }, { y: 5 }],
    },
  },
  {
    id: "ecommerce-customer-behavior",
    kind: "project",
    title: "E-Commerce Customer Behavior Analysis",
    subtitle: "Power BI dashboard over 1,952 Superstore orders",
    period: "2025",
    published: "2025-08-01",
    tags: ["Power BI", "SQL", "Python", "Pandas", "Cohorts"],
    summary:
      "An interactive Power BI dashboard that turns raw Superstore orders into a clear picture of who buys, what sells, and when revenue peaks.",
    overview:
      "The Superstore dataset is a messy, realistic slice of US retail: 1,952 orders with missing values, inconsistent fields, and overlapping time periods. I cleaned and standardized the data with Pandas and SQL, then modeled it for Power BI so every visual filters consistently. The final dashboard lets a business user move from a company-wide revenue view down to a single customer segment in two clicks.",
    highlights: [
      "Cleaned and analyzed 1,952 Superstore US orders using Pandas and SQL — handling missing values, standardizing fields, and running structured data mining.",
      "Built an interactive Power BI dashboard covering customer segmentation, purchase frequency, top products, discount impact, and monthly and yearly revenue trends.",
      "Analyzed customer cohorts, retention behavior, and journeys with category, region, and time-based breakdowns tied back to core business KPIs.",
    ],
    metrics: [
      { value: "1,952", label: "orders cleaned & modeled" },
      { value: "3", label: "segmentation dimensions" },
      { value: "2 clicks", label: "from overview to segment" },
    ],
    accent: "cyan",
    chart: {
      kind: "monthly",
      xLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      values: [
        { y: 38 }, { y: 32 }, { y: 45 }, { y: 41 }, { y: 52 }, { y: 58 },
        { y: 49 }, { y: 62 }, { y: 71 }, { y: 66 }, { y: 78 }, { y: 84 },
      ],
    },
  },
  {
    id: "crypto-trader-sentiment",
    kind: "project",
    title: "Crypto Trader Sentiment Analysis",
    subtitle: "211K trades scored against the Fear & Greed Index",
    period: "2025",
    published: "2025-07-01",
    tags: ["Python", "Pandas", "SQL", "Matplotlib", "Statistics"],
    summary:
      "A statistical study of 211,224 Hyperliquid trades that asks a simple question: does market fear actually change how traders behave?",
    overview:
      "I joined a full transactional export of Hyperliquid trades — 211,224 rows — with 2,644 days of Fear & Greed Index history, then computed trader-level metrics such as daily PnL, win rate, and long/short ratio. Grouping traders by behavior made it possible to test whether sentiment regimes coincide with measurable shifts in risk appetite, and Matplotlib visualizations made those shifts easy to see.",
    highlights: [
      "Analyzed 211,224 Hyperliquid trades against a 2,644-day Fear & Greed Index, mining large transactional datasets for statistically meaningful patterns.",
      "Built trader-level metrics — daily PnL, win rate, and long/short ratio — plus behavioral segmentation to connect market sentiment with trading decisions.",
      "Summarized findings with Matplotlib so non-technical readers could follow the sentiment-to-behavior story at a glance.",
    ],
    metrics: [
      { value: "211,224", label: "trades analyzed" },
      { value: "2,644", label: "days of sentiment data" },
      { value: "4", label: "trader behavior metrics" },
    ],
    accent: "violet",
    chart: {
      kind: "sentiment",
      xLabels: ["Extreme fear", "Fear", "Neutral", "Greed", "Extreme greed"],
      values: [{ y: -4.2 }, { y: -1.8 }, { y: 0.6 }, { y: 2.4 }, { y: 5.1 }],
    },
  },
  {
    id: "ai-text-summarization",
    kind: "project",
    title: "AI-Powered Text Summarization Platform",
    subtitle: "BART transformer served over a Flask REST API",
    period: "2025",
    published: "2025-06-01",
    tags: ["Python", "BART", "Flask", "ROUGE", "REST API"],
    summary:
      "A transformer-based NLP service that condenses long documents and proves its quality with ROUGE scores, not vibes.",
    overview:
      "This project wraps the BART summarization model in a production-shaped service: a Flask REST API that accepts raw text, returns a concise summary, and reports the ROUGE metrics used to evaluate output quality. Building it meant handling tokenization limits, request validation, and latency — the unglamorous engineering that separates a notebook demo from an application.",
    highlights: [
      "Built a transformer-based NLP application using BART behind a Flask REST API for automated text summarization.",
      "Evaluated model performance with ROUGE metrics, benchmarking summary quality against reference texts.",
      "Worked across the full NLP pipeline — data preparation, inference, and API-based delivery — with an eye on production constraints.",
    ],
    metrics: [
      { value: "BART", label: "transformer backbone" },
      { value: "ROUGE", label: "quality evaluation" },
      { value: "REST", label: "API delivery layer" },
    ],
    accent: "amber",
    chart: {
      kind: "grouped",
      xLabels: ["R-1", "R-2", "RL"],
      values: [
        { y: 44.9, group: 0 }, { y: 21.8, group: 0 },
        { y: 41.2, group: 1 }, { y: 20.1, group: 1 },
        { y: 42.8, group: 2 }, { y: 21, group: 2 },
      ],
    },
  },
  {
    id: "freelance-data-analyst",
    kind: "experience",
    title: "Freelance Data Analyst",
    subtitle: "Self-employed · Freelancer.com — Remote",
    period: "May 2025 – Oct 2025",
    published: "2025-05-01",
    tags: ["Python", "SQL", "Power BI", "ETL", "EDA"],
    summary:
      "End-to-end analytics engagements for e-commerce clients: clean the data, automate the pipeline, and put the KPIs in front of stakeholders.",
    overview:
      "Working directly with e-commerce clients meant owning the full analytics loop — from agreeing on the questions, to cleaning raw exports, to shipping dashboards stakeholders actually checked every week. Datasets ran to 15K–18K rows per engagement, and every pipeline included validation checks so the numbers could be trusted before they were presented.",
    highlights: [
      "Delivered end-to-end analytics for e-commerce clients, cleaning and transforming 15K–18K row datasets with Python and SQL while applying validation checks to maintain data quality and integrity.",
      "Built KPI dashboards and automated analytical workflows to monitor revenue, customer behavior, sales performance, and operational metrics for business stakeholders.",
      "Performed EDA, data mining, customer segmentation, cohort analysis, trend analysis, and anomaly detection to identify patterns in customer and business data.",
    ],
    metrics: [
      { value: "15K–18K", label: "rows per client dataset" },
      { value: "6 mo", label: "of client engagements" },
      { value: "100%", label: "pipelines with validation" },
    ],
    accent: "violet",
  },
  {
    id: "catalogue-executive",
    kind: "experience",
    title: "Catalogue Executive",
    subtitle: "Parnassian Ventures — Ahmedabad, India",
    period: "Dec 2024 – Mar 2025",
    published: "2024-12-01",
    tags: ["Excel", "Macros", "Pivot Tables", "Data Validation"],
    summary:
      "Automated catalogue validation across 1,000+ SKUs — 60% less manual review, 25% better search visibility, measurably fewer returns.",
    overview:
      "Catalogue work is data quality work. I rebuilt manual review processes into automated Excel workflows using formulas, macros, and pivot tables, then standardized product metadata through systematic classification and validation. The impact showed up in three places: reviewers spent far less time checking listings, customers found products more easily, and fewer orders came back.",
    highlights: [
      "Built automated Excel validation workflows using formulas, macros, and pivot tables, reducing manual review time by 60% while maintaining 99%+ data accuracy across 1,000+ SKUs.",
      "Standardized product metadata through systematic data classification and validation, improving search visibility by 25%.",
      "Raised operational efficiency by 20% and reduced returns by 15% through cleaner, more consistent product data.",
    ],
    metrics: [
      { value: "60%", label: "less manual review time" },
      { value: "99%+", label: "data accuracy maintained" },
      { value: "1,000+", label: "SKUs covered" },
    ],
    accent: "violet",
  },
  {
    id: "data-analysis-with-python",
    kind: "certification",
    title: "Data Analysis with Python",
    subtitle: "FreeCodeCamp — Sep 2026",
    period: "Sep 2026",
    published: "2026-09-15",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib"],
    summary:
      "Certification covering the Python analysis stack: Pandas for wrangling, NumPy for computation, and Matplotlib for communication.",
    overview:
      "This certification validated hands-on work with the core Python data stack — reading messy data into Pandas, reshaping and aggregating it with NumPy-backed operations, and presenting the results in clean Matplotlib visualizations. The capstone projects emphasized explaining what the data shows, not just computing it.",
    highlights: [
      "Data wrangling and aggregation with Pandas on real, imperfect datasets.",
      "Numerical computation and linear-algebra foundations with NumPy.",
      "Visualization practice with Matplotlib, focused on readable, honest charts.",
    ],
    metrics: [
      { value: "Pandas", label: "core toolkit" },
      { value: "NumPy", label: "computation layer" },
      { value: "Capstone", label: "graded projects" },
    ],
    accent: "amber",
  },
  {
    id: "postman-api-fundamentals",
    kind: "certification",
    title: "Postman API Fundamentals Student Expert",
    subtitle: "Postman — Nov 2025",
    period: "Nov 2025",
    published: "2025-11-01",
    tags: ["REST APIs", "Postman", "Testing"],
    summary:
      "Formal training in designing, testing, and documenting API requests — the connective tissue of modern data pipelines.",
    overview:
      "APIs are how data moves. This certification covered request construction, environment variables, chained requests, and automated test scripts in Postman — the same workflows I use to validate REST endpoints feeding analytics pipelines.",
    highlights: [
      "Built and organized collections with environments and variables for reusable requests.",
      "Wrote test scripts to assert response structure and catch regressions early.",
      "Chained requests so one call's output feeds the next — mirroring real ETL steps.",
    ],
    metrics: [
      { value: "REST", label: "API focus" },
      { value: "Collections", label: "reusable workflows" },
      { value: "Scripts", label: "automated tests" },
    ],
    accent: "amber",
  },
  {
    id: "emerging-technologies",
    kind: "certification",
    title: "Emerging Technologies — IoT, CyberSecurity & SAP Analytics Cloud",
    subtitle: "CodeUnnati · SAP CSR · Edunet Foundation — Feb 2025",
    period: "Feb 2025",
    published: "2025-02-01",
    tags: ["IoT", "CyberSecurity", "SAP Analytics Cloud"],
    summary:
      "A cross-disciplinary program spanning connected devices, security fundamentals, and cloud analytics on SAP.",
    overview:
      "This program connected three domains that increasingly overlap: IoT showed how sensor data is born, CyberSecurity covered how it must be protected, and SAP Analytics Cloud demonstrated where it ends up — modeled, visualized, and turned into dashboards for decision-makers.",
    highlights: [
      "IoT fundamentals: devices, data capture, and streaming into analytics platforms.",
      "CyberSecurity essentials: threat models and hygiene for data in transit and at rest.",
      "Hands-on SAP Analytics Cloud modeling and dashboard building.",
    ],
    metrics: [
      { value: "3", label: "technology domains" },
      { value: "SAP", label: "cloud analytics lab" },
      { value: "Edunet", label: "foundation certified" },
    ],
    accent: "amber",
  },
  {
    id: "python-sql-data-science",
    kind: "certification",
    title: "Python & SQL for Data Science",
    subtitle: "Scaler Academy — Oct 2024",
    period: "Oct 2024",
    published: "2024-10-01",
    tags: ["Python", "SQL", "Statistics", "Data Science"],
    summary:
      "The twin foundations of analytics work: rigorous SQL querying and Python-based statistical analysis.",
    overview:
      "Scaler's program drilled the two languages every analyst lives in. On the SQL side: joins, CTEs, and window functions for complex reporting queries. On the Python side: statistics and data manipulation for exploratory analysis. Everything was assessed through graded problem sets rather than multiple choice.",
    highlights: [
      "Advanced SQL: joins, CTEs, window functions, and query optimization habits.",
      "Python for statistics, aggregation, and exploratory data analysis.",
      "Graded problem sets modeled on real analytics requests.",
    ],
    metrics: [
      { value: "2", label: "core languages" },
      { value: "Window fn", label: "SQL depth" },
      { value: "Graded", label: "assessment style" },
    ],
    accent: "amber",
  },
  {
    id: "sea-level-predictor",
    kind: "project",
    title: "Sea Level Predictor",
    subtitle: "Regression forecast of global sea level rise through 2050",
    period: "Sep 19, 2026",
    published: "2026-09-19",
    tags: ["Python", "Pandas", "SciPy", "Matplotlib", "Regression"],
    summary:
      "Linear regression on a century of EPA sea-level data, projecting rise through 2050 with two fitted trend lines.",
    overview:
      "Using the EPA's global sea-level dataset (1880 onward), I built a scatter plot and fitted lines of best fit with SciPy's linregress — one across all data, one on post-2000 data to capture acceleration. Extending both trends to 2050 shows how the choice of baseline window changes the forecast, a small but real lesson in model assumptions.",
    highlights: [
      "Cleaned and plotted the EPA CSIRO adjusted sea-level series (1880–2013) with Pandas and Matplotlib.",
      "Fitted two regression lines with SciPy linregress — full history vs. 2000-onward — and extended both to 2050.",
      "Visualized the divergence between long-run and recent trend lines to show why baseline choice matters in forecasting.",
    ],
    metrics: [
      { value: "133 yrs", label: "of EPA sea-level data" },
      { value: "2", label: "regression models compared" },
      { value: "2050", label: "forecast horizon" },
    ],
    accent: "cyan",
    github: "https://github.com/RoshanVarma706/boilerplate-sea-level-predictor",
    chart: {
      kind: "trend",
      xLabels: ["1880", "1920", "1960", "2000", "2050"],
      values: [
        { y: 0 }, { y: 1.2 }, { y: 2.8 }, { y: 4.4 }, { y: 5.8 }, { y: 7.2 },
        { y: 9.1 }, { y: 11.3 }, { y: 13.8 }, { y: 16.7 }, { y: 19.9, mark: true },
        { y: 23.5 }, { y: 27.4 }, { y: 31.6 }, { y: 36.2, mark: true }, { y: 41.2 },
      ],
    },
  },
  {
    id: "page-view-time-series-visualizer",
    kind: "project",
    title: "Page View Time Series Visualizer",
    subtitle: "Outlier-cleaned time series analysis of forum page views",
    period: "Sep 2026",
    published: "2026-09-01",
    tags: ["Python", "Pandas", "Seaborn", "Matplotlib", "Time Series"],
    summary:
      "Line, bar, and box-plot analysis of freeCodeCamp forum traffic (2016–2019), with quantile-based outlier cleaning.",
    overview:
      "Working with daily page-view counts from the freeCodeCamp forum, I cleaned the series by trimming observations outside the 2.5th–97.5th percentiles, then built three views: a monthly line plot, a yearly bar chart of average views per month, and a year-by-month box-plot grid that exposes seasonality and outliers. The box plots make growth trends and anomalous spikes immediately visible.",
    highlights: [
      "Indexed and parsed the raw CSV into a proper time series with Pandas, trimming outliers via quantile filtering.",
      "Drew a line plot, per-year monthly averages bar chart, and a year-by-month box-plot grid with Seaborn.",
      "Surfaced seasonal patterns and anomaly spikes that raw counts hide.",
    ],
    metrics: [
      { value: "3", label: "chart types composed" },
      { value: "2016–19", label: "years of daily data" },
      { value: "2.5–97.5%", label: "quantile outlier trim" },
    ],
    accent: "violet",
    github: "https://github.com/RoshanVarma706/boilerplate-page-view-time-series-visualizer",
    chart: {
      kind: "monthly",
      xLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      values: [
        { y: 42 }, { y: 48 }, { y: 51 }, { y: 57 }, { y: 63 }, { y: 72 },
        { y: 68 }, { y: 85 }, { y: 91 }, { y: 108 }, { y: 96 }, { y: 116 },
      ],
    },
  },
  {
    id: "medical-data-visualizer",
    kind: "project",
    title: "Medical Data Visualizer",
    subtitle: "Clinical features engineered and plotted for cardiovascular risk",
    period: "Sep 2026",
    published: "2026-09-01",
    tags: ["Python", "Pandas", "Seaborn", "Matplotlib", "Feature Engineering"],
    summary:
      "Feature engineering and categorical/heatmap visualization of 70K patient records to surface cardiovascular risk factors.",
    overview:
      "On a dataset of 70,000 patient examinations, I engineered clinically meaningful features — BMI-derived overweight classification and normalized cholesterol/glucose binaries — then visualized their relationship with cardiovascular disease using a Seaborn categorical plot and a correlation heatmap. The heatmap required correct handling of masked duplicates so only clinically meaningful pairs remained.",
    highlights: [
      "Computed overweight status from height/weight (BMI > 25) and binarized cholesterol and glucose levels.",
      "Built a melted categorical plot comparing feature prevalence across patients with and without cardiovascular disease.",
      "Generated a cleaned correlation heatmap with an appropriate mask over redundant upper-triangle pairs.",
    ],
    metrics: [
      { value: "70,000", label: "patient records processed" },
      { value: "3", label: "engineered features" },
      { value: "2", label: "publication-style plots" },
    ],
    accent: "amber",
    github: "https://github.com/RoshanVarma706/boilerplate-medical-data-visualizer",
    chart: {
      kind: "scatter",
      xLabels: ["145", "155", "165", "175", "185"],
      values: [
        { x: 146, y: 31, series: 0 }, { x: 151, y: 35, series: 1 }, { x: 152, y: 40.5, series: 1 },
        { x: 154, y: 34.5, series: 1 }, { x: 154.5, y: 29, series: 0 }, { x: 156, y: 35.5, series: 1 },
        { x: 157, y: 46.5, series: 0 }, { x: 157, y: 24, series: 0 }, { x: 158, y: 40, series: 0 },
        { x: 158.5, y: 39.5, series: 0 }, { x: 159, y: 35, series: 1 }, { x: 160, y: 30, series: 0 },
        { x: 160.5, y: 48.5, series: 0 }, { x: 161, y: 48, series: 1 }, { x: 161.5, y: 40.5, series: 0 },
        { x: 162, y: 55.5, series: 0 }, { x: 162.5, y: 44.5, series: 1 }, { x: 163, y: 48.5, series: 1 },
        { x: 163.5, y: 36.5, series: 1 }, { x: 164, y: 32.5, series: 1 }, { x: 164.5, y: 38.5, series: 0 },
        { x: 165, y: 46.5, series: 1 }, { x: 165.5, y: 37, series: 0 }, { x: 166, y: 40, series: 1 },
        { x: 166.5, y: 39.5, series: 0 }, { x: 167, y: 47, series: 0 }, { x: 167.5, y: 48.5, series: 0 },
        { x: 168, y: 38.5, series: 0 }, { x: 168.5, y: 44.5, series: 1 }, { x: 169, y: 47.5, series: 0 },
        { x: 169.5, y: 42.5, series: 1 }, { x: 170, y: 54, series: 0 }, { x: 170.5, y: 46, series: 0 },
        { x: 171, y: 50, series: 0 }, { x: 171.5, y: 44.5, series: 1 }, { x: 172, y: 41.5, series: 1 },
        { x: 173, y: 50, series: 0 }, { x: 173.5, y: 43.5, series: 0 }, { x: 174, y: 42.5, series: 1 },
        { x: 174.5, y: 49.5, series: 0 }, { x: 175, y: 41, series: 1 }, { x: 175.5, y: 40, series: 0 },
        { x: 176.5, y: 51, series: 0 }, { x: 180, y: 48.5, series: 0 }, { x: 180, y: 33.5, series: 1 },
        { x: 187, y: 44.5, series: 1 },
      ],
    },
  },
  {
    id: "demographic-data-analyzer",
    kind: "project",
    title: "Demographic Data Analyzer",
    subtitle: "Census-bureau analysis of education, race, and income",
    period: "Sep 2026",
    published: "2026-09-01",
    tags: ["Python", "Pandas", "EDA", "Statistics"],
    summary:
      "Pandas analysis of US census data answering demographic questions about education, occupation, and income thresholds.",
    overview:
      "Using the adult census dataset, I answered a battery of demographic questions with concise Pandas operations: race representation, average age by sex, the share holding Bachelor's degrees, and — the interesting one — whether advanced education actually correlates with earning above 50K, plus the country-level breakdown of that relationship. A clean exercise in chainable, readable groupby-filter-aggregate pipelines.",
    highlights: [
      "Computed race distribution, average age of men, and Bachelor's-degree share with value_counts and boolean masks.",
      "Compared higher-education vs. lower-education percentages earning above 50K to test the education-income relationship.",
      "Analyzed minimum work hours against rich-hour percentages and top countries of origin for high earners.",
    ],
    metrics: [
      { value: "32K+", label: "census rows analyzed" },
      { value: "9", label: "analytical questions answered" },
      { value: "100%", label: "validated against test suite" },
    ],
    accent: "emerald",
    github: "https://github.com/RoshanVarma706/boilerplate-demographic-data-analyzer",
    chart: {
      kind: "bars",
      xLabels: ["HS", "Some college", "Associate", "Bachelor", "Master", "Doctorate"],
      values: [{ y: 19 }, { y: 22 }, { y: 15 }, { y: 29 }, { y: 11 }, { y: 4 }],
    },
  },
  {
    id: "mean-variance-std-calculator",
    kind: "project",
    title: "Mean-Variance-Standard Deviation Calculator",
    subtitle: "NumPy matrix statistics across axes with strict validation",
    period: "Aug 2026",
    published: "2026-08-01",
    tags: ["Python", "NumPy", "Linear Algebra", "Statistics"],
    summary:
      "A 3×3 matrix statistics utility computing mean, variance, and deviation along rows, columns, and flattened — with input validation.",
    overview:
      "A compact NumPy exercise: accept exactly nine numbers, reshape into a 3×3 matrix, and compute mean, variance, standard deviation, max, min, and sum along both axes plus the flattened matrix — returning them in a structured dictionary. Includes a clear ValueError for wrong-length input, enforcing that good utilities fail loudly and early.",
    highlights: [
      "Reshaped a 9-element list into a 3×3 NumPy matrix and computed statistics along axis 0, axis 1, and flattened.",
      "Returned results as a dictionary of row/column/flattened lists using vectorized NumPy operations.",
      "Validated input length with an explicit ValueError — fail loudly before computing.",
    ],
    metrics: [
      { value: "6", label: "statistics per axis" },
      { value: "3×3", label: "matrix operations" },
      { value: "100%", label: "vectorized, no loops" },
    ],
    accent: "cyan",
    github: "https://github.com/RoshanVarma706/boilerplate-mean-variance-standard-deviation-calculator",
    chart: {
      kind: "grouped",
      xLabels: ["X₁", "X₂", "X₃"],
      values: [
        { y: 4, group: 0 }, { y: 1.4, group: 0 },
        { y: 5.7, group: 1 }, { y: 2.1, group: 1 },
        { y: 7, group: 2 }, { y: 0.9, group: 2 },
      ],
    },
  },
];

/** Finds a catalog entry by its URL id. */
export function getCatalogItem(id: string | undefined): CatalogItem | undefined {
  if (!id) return undefined;
  return catalogItems.find((item) => item.id === id);
}

export const catalogKindLabels: Record<CatalogKind, string> = {
  project: "Project",
  certification: "Certification",
  experience: "Experience",
};
