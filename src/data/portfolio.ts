import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  BarChart3,
  Cpu,
  Database,
  FileCode2,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Leaf,
  PieChart,
  Table2,
  Terminal,
} from "lucide-react";

export type AccentKey = "cyan" | "amber" | "violet" | "emerald";

export const profile = {
  name: "Roshan Varma",
  role: "Data Analyst",
  headline: "SQL · Python · Power BI",
  tagline:
    "I transform complex datasets into clear, decision-ready business insights.",
  location: "Ahmedabad, Gujarat, India",
  phone: "+91-88661-09844",
  email: "roshanvarma706@gmail.com",
  linkedin: "https://linkedin.com/in/roshan-varma-814034276",
  // TODO: add your GitHub profile URL here, e.g. "https://github.com/your-username"
  github: "",
  summary:
    "Data Analyst with strong technical expertise in SQL, Python, and BI — experienced in analyzing large datasets, data mining, ETL, and building KPI dashboards that turn complex data into actionable business insights with a focus on data quality, integrity, and analytical problem-solving.",
};

export type Stat = { value: string; label: string; accent: AccentKey };

export const stats: Stat[] = [
  { value: "15K–18K", label: "rows cleaned per client dataset", accent: "cyan" },
  { value: "60%", label: "manual review time reduced", accent: "violet" },
  { value: "25%", label: "search visibility uplift", accent: "amber" },
  { value: "99%+", label: "data accuracy maintained", accent: "emerald" },
];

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

export type ToolkitTile = { label: string; icon: LucideIcon; tint: string };

export const toolkitTiles: ToolkitTile[] = [
  { label: "Python", icon: FileCode2, tint: "border-amber-300/25 bg-amber-400/10 text-amber-300" },
  { label: "SQL", icon: Database, tint: "border-cyan-300/25 bg-cyan-400/10 text-cyan-300" },
  { label: "Power BI", icon: BarChart3, tint: "border-yellow-300/25 bg-yellow-400/10 text-yellow-300" },
  { label: "Tableau", icon: PieChart, tint: "border-violet-300/25 bg-violet-400/10 text-violet-300" },
  { label: "Pandas", icon: Table2, tint: "border-sky-300/25 bg-sky-400/10 text-sky-300" },
  { label: "Excel", icon: FileSpreadsheet, tint: "border-emerald-300/25 bg-emerald-400/10 text-emerald-300" },
  { label: "MongoDB", icon: Leaf, tint: "border-green-300/25 bg-green-400/10 text-green-300" },
  { label: "Git", icon: GitBranch, tint: "border-orange-300/25 bg-orange-400/10 text-orange-300" },
];

export type SkillGroup = { name: string; items: string[] };

export const skillGroups: SkillGroup[] = [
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

export type Job = {
  role: string;
  org: string;
  place: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [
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

export type ProjectVisualKind = "orders" | "sentiment" | "nlp";
export type Project = {
  title: string;
  stack: string[];
  visual: ProjectVisualKind;
  highlights: string[];
};

export const projects: Project[] = [
  {
    title: "E-Commerce Customer Behavior Analysis",
    stack: ["Power BI", "SQL", "Python"],
    visual: "orders",
    highlights: [
      "Cleaned & analyzed 1,952 Superstore US orders with Pandas + SQL — missing values, standardization, data mining.",
      "Interactive Power BI dashboard: segmentation, purchase frequency, top products, discount impact, revenue trends.",
    ],
  },
  {
    title: "Crypto Trader Sentiment Analysis",
    stack: ["Python", "Pandas", "SQL", "Matplotlib"],
    visual: "sentiment",
    highlights: [
      "Analyzed 211,224 Hyperliquid trades against a 2,644-day Fear & Greed Index across large transactional datasets.",
      "Trader-level metrics: daily PnL, win rate, long/short ratio, behavioral segmentation vs market sentiment.",
    ],
  },
  {
    title: "AI-Powered Text Summarization Platform",
    stack: ["Python", "BART", "Flask", "ROUGE"],
    visual: "nlp",
    highlights: [
      "Transformer NLP app (BART + Flask REST API) for automated summarization, evaluated with ROUGE metrics.",
      "Hands-on with NLP data pipelines, API-based production systems, and model performance evaluation.",
    ],
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  icon: LucideIcon;
  tint: string;
};

export const certifications: Certification[] = [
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
    icon: Globe,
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
    icon: Terminal,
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
