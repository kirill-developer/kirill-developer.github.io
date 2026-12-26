/**
 * Portfolio case-study dataset (verified public facts & URLs only).
 * @typedef {{ value: string, label: string }} ProjectMetric
 * @typedef {{ label: string, url: string, external: boolean }} ProjectLink
 * @typedef {{
 *   badge: string,
 *   title: string,
 *   subtitle: string,
 *   status: string,
 *   problem: string,
 *   approach: string,
 *   impact: string,
 *   metrics: ProjectMetric[],
 *   stack: string[],
 *   links: ProjectLink[]
 * }} ProjectEntry
 */

/** @type {Record<string, ProjectEntry>} */
export const PROJECTS = {
  ektacore: {
    badge: 'AI · Founder',
    title: 'EktaCore',
    subtitle: 'Forensic AI deepfake detection — Android app, B2B API & MCP server',
    status: 'Active Product',
    problem:
      'Synthetic media and deepfakes expose enterprises, media teams, and regulated organizations to fraud, evidentiary disputes, and emerging EU AI Act Article 50 transparency obligations.',
    approach:
      'Architected a CPU-fast forensic AI detection platform delivered across an Android app, a B2B API, and an open MCP server—producing explainable detection results and signed audit receipts without requiring heavy GPU clusters.',
    impact:
      'Selected for Google for Startups Immersion EMEA 2026 (powered by Antler) and accepted to Google Cloud Startup School: Gemma & Open Models (Q4 2026). Equips technical and compliance teams with verifiable, auditable deepfake screening built for practical deployment and EU AI Act Article 50 workflows.',
    metrics: [
      { value: 'CPU-Fast', label: 'Inference Profile' },
      { value: 'Art. 50', label: 'EU AI Act Workflows' },
      { value: '3 Surfaces', label: 'App · API · MCP' },
      { value: 'Signed', label: 'Audit Receipts' }
    ],
    stack: [
      'Forensic AI',
      'Android App',
      'B2B API',
      'MCP Server',
      'Explainable AI',
      'Signed Audit Receipts'
    ],
    links: [
      { label: 'Visit EktaCore', url: 'https://ektacore.com/', external: true },
      { label: 'MCP Server Repo', url: 'https://github.com/EktaCore/mcp-server', external: true }
    ]
  },

  'token0-watchdog': {
    badge: 'AI · Open Source',
    title: 'Token0 Watchdog',
    subtitle: 'First-token log-odds gating & multi-policy local LLM watchdog',
    status: 'Open Source · Benchmarked',
    problem:
      'Evaluating high-volume security logs with local LLMs using chain-of-thought (CoT) reasoning is slow and token-heavy, making multi-policy enforcement impractical on modest local hardware.',
    approach:
      'Implemented first-token log-odds gating inside a multi-policy local LLM watchdog powered by Ollama, benchmarked against a CoT baseline on the Exp 07 held-out security log test split (n=1,500, 10 active policies).',
    impact:
      'Delivered 2.66x faster evaluation and 86.7% fewer completion tokens while raising Policy F1 and lowering hard-negative false positives. Contributed upstream via pull request to Google Gemma’s gembassy repository.',
    metrics: [
      { value: '2.66x', label: 'Faster vs CoT (905.7s vs 2,407.7s)' },
      { value: '86.7%', label: 'Fewer Tokens (4,368 vs 32,923)' },
      { value: '79.0%', label: 'Policy F1 (vs 77.2% CoT)' },
      { value: '48.0%', label: 'Hard-Neg FPR (vs 55.0% CoT)' },
      { value: '151', label: 'Tests Passing' },
      { value: 'n=1,500', label: 'Held-Out Split · 10 Policies' }
    ],
    stack: [
      'Python',
      'Ollama',
      'Local LLMs',
      'Log-Odds Gating',
      'Multi-Policy Triage',
      'Automated Test Suite'
    ],
    links: [
      { label: 'Read Technical Post', url: './blog/nonattention-token0-watchdog.html', external: false },
      { label: 'GitHub Repository', url: 'https://github.com/kirill-developer/token0-watchdog', external: true },
      { label: 'Upstream PR (gembassy #3)', url: 'https://github.com/google-gemma/gembassy/pull/3', external: true }
    ]
  },

  'subsea-ai': {
    badge: 'AI · Industrial',
    title: 'Subsea AI Well Planning Platform',
    subtitle: 'Multi-source agentic well planning & economics screening',
    status: 'In Development',
    problem:
      'Offshore well screening across the North Sea relies on disparate public regulatory sources, slowing early-stage drilling forecasts and economic feasibility reviews.',
    approach:
      'Developing a multi-source agentic system integrating live Norwegian (SODIR) and UK (NSTA) regulatory datasets to support probabilistic drilling forecasts and geospatial well economics screening.',
    impact:
      'Brings regulatory retrieval, probabilistic analysis, and interactive engineering review together in a single workflow for faster cross-border concept screening.',
    metrics: [
      { value: '2 Regulators', label: 'Live SODIR (NO) & NSTA (UK)' },
      { value: 'Agentic', label: 'LangGraph Orchestration' },
      { value: 'PostGIS', label: 'Geospatial Screening' },
      { value: 'In Dev', label: 'Current Stage' }
    ],
    stack: [
      'Python',
      'LangGraph',
      'Chainlit',
      'Supabase',
      'PostGIS',
      'SODIR Data',
      'NSTA Data'
    ],
    links: [
      { label: 'GitHub Profile', url: 'https://github.com/kirill-developer', external: true }
    ]
  },

  'manhattan-traffic': {
    badge: 'Data · Cloud',
    title: 'NYC Congestion Pricing Pipeline',
    subtitle: 'Automated cloud data pipeline across 110 NYC checkpoints',
    status: 'Live Pipeline & Dashboard',
    problem:
      'Monitoring NYC Congestion Pricing requires consistent, automated ingestion and data quality assurance across 110 Manhattan entry checkpoints south of 60th Street.',
    approach:
      'Built an automated cloud data pipeline extracting from the MTA OData v4 API via dlt into GCS Parquet storage, transforming in BigQuery with dbt data quality and governance checks, orchestrated by Airflow DAGs and provisioned through Terraform IaC.',
    impact:
      'Provides reliable, governed congestion-entry analytics surfaced in an interactive Looker Studio dashboard for transparent operational visibility.',
    metrics: [
      { value: '110', label: 'Checkpoints South of 60th St' },
      { value: 'OData v4', label: 'Automated MTA Extraction' },
      { value: 'dbt', label: 'Quality & Governance Checks' },
      { value: 'IaC', label: 'Terraform · Airflow · BigQuery' }
    ],
    stack: [
      'dlt',
      'MTA OData v4 API',
      'GCS Parquet',
      'BigQuery',
      'dbt',
      'Airflow',
      'Terraform',
      'Looker Studio'
    ],
    links: [
      { label: 'Pipeline Repository', url: 'https://github.com/kirill-developer/mta-crz-entries-pipeline', external: true },
      { label: 'Looker Studio Dashboard', url: 'https://lookerstudio.google.com/s/gF6UXDJmAm0', external: true }
    ]
  },

  superrender: {
    badge: 'Data · Frontend',
    title: 'SuperRender',
    subtitle: 'High-scale browser data visualization engine',
    status: 'MVP',
    problem:
      'Dense operational and analytical datasets often cause browser charting interfaces to stutter, freeze the main thread, and degrade interactive exploration.',
    approach:
      'Engineered an MVP browser visualization engine using React, TypeScript, Web Workers, and ECharts to offload heavy data preparation off the main thread.',
    impact:
      'Renders 100K+ data points smoothly at 60fps directly in the browser, enabling responsive inspection of large operational and analytical datasets.',
    metrics: [
      { value: '100K+', label: 'Data Points Rendered' },
      { value: '60fps', label: 'Smooth Frame Rate' },
      { value: 'Workers', label: 'Off-Main-Thread Compute' },
      { value: 'MVP', label: 'Release Stage' }
    ],
    stack: [
      'React',
      'TypeScript',
      'Web Workers',
      'ECharts'
    ],
    links: [
      { label: 'Live Demo', url: 'https://superrender.vercel.app', external: true }
    ]
  },

  'triz-ventures': {
    badge: 'Ventures · TRIZ',
    title: 'Systematic Innovation & Venture Portfolio',
    subtitle: 'TRIZ Advanced Practitioner, Marine Garden AS & Moonwalk Tomorrow AS',
    status: 'Portfolio & Track Record',
    problem:
      'Complex industrial challenges and early-stage deep-tech ventures frequently stall when technical innovation is disconnected from structured problem-solving and commercial execution.',
    approach:
      'Applied TRIZ systematic innovation (Advanced Practitioner, ICGTC 2019) across 11+ engineering and innovation case studies—including offshore crane fiber-rope ARIZ, subsea fish farming, and offshore wind value conflict—alongside venture studio execution at Moonwalk Tomorrow AS (with NTNU & Innovation Norway) and Marine Garden AS.',
    impact:
      'Co-built and launched 4 startups through Moonwalk Tomorrow AS (Pawa tech, Marine Garden, Mocean One, Majiko). Marine Garden AS earned Nordic Top 50 Impact recognition with EU Horizon 2020, Innovation Norway, and Skattefunn support.',
    metrics: [
      { value: '11+', label: 'TRIZ Case Studies' },
      { value: '4 Startups', label: 'Moonwalk Tomorrow AS' },
      { value: 'Top 50', label: 'Nordic Impact (Marine Garden)' },
      { value: 'ICGTC 2019', label: 'Advanced Practitioner' }
    ],
    stack: [
      'TRIZ / ARIZ',
      'Venture Studio',
      'EU Horizon 2020',
      'Innovation Norway',
      'Skattefunn',
      'Industrial Innovation'
    ],
    links: [
      { label: 'Project References', url: 'https://kirillizmikov.com/project-references/', external: true }
    ]
  }
};
