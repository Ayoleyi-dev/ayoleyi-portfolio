import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

const GH = 'https://github.com/Ayoleyi-dev';
const MA = 'https://ayoleyi-dev.github.io/Marvelous-Ascent';

const projects = [
  {
    title: 'Jumia Phone Price Model',
    description:
      'Predicts Nigerian smartphone listing prices from specifications parsed out of seller-written titles, on 1,890 phones I scraped and cleaned myself. Validated with GroupKFold grouped by model family, so no handset leaks between training and test. Gradient boosting cuts mean absolute error 43.4% below a brand-median baseline (₦155,936 vs ₦275,623; R² 0.819 on log price). The README documents where it breaks: premium phones carry R² of −0.19, and within-band ranking is poor.',
    tags: ['Python', 'scikit-learn', 'GroupKFold', 'Regex parsing', 'Pytest'],
    mediaType: 'image',
    mediaSrc: '/images/model_vs_baseline.png',
    github: `${GH}/Jumia-Phone-Market-Webscraping-EDA#predicting-listing-prices`,
  },
  {
    title: 'My Musical DNA: Cross-Platform Streaming Analytics',
    description:
      "End-to-end analytics engineering on my own listening history: 61,568 records from Spotify's Extended Streaming History and a Google Takeout of YouTube Music. A Python ETL loads a SQLite star schema built from its DDL, with separate fact tables because YouTube logs no play duration. 43 automated checks reconcile every raw row (zero unaccounted) and block personal data from the published folder. Only aggregates go public. The analysis found seven alternating platform eras rather than one migration, and showed that featured credits add 39.3 hours to Juice WRLD's 95.9 as lead artist. I then used the results to choose earbuds from a nine-entry shortlist.",
    tags: ['Python', 'SQL / SQLite', 'Data modelling', 'pandas', 'Pytest'],
    mediaType: 'image',
    mediaSrc: '/images/musical_dna_overview.png',
    github: `${GH}/My_Musical_DNA-_ANALYSIS`,
    links: [
      {
        label: 'Read Case Study →',
        href: `${GH}/My_Musical_DNA-_ANALYSIS/blob/main/reports/executive_summary.md`,
      },
    ],
  },
  {
    title: 'Dangote Cement: Financial Modelling & Valuation',
    description:
      "Independent equity research on Dangote Cement (NGX: DANGCEM) from audited FY2023–FY2025 statements. I reconciled the accounts, built three linked FY2026–2030 forecast scenarios, and valued the business with a DCF and peer multiples against BUA Cement and Lafarge Africa. The methods disagree sharply (DCF base ₦389.64 per share vs peer P/E ₦1,472.27), so I didn't average them into a price target; the report explains why and what needs calibrating first. Every figure reproduces from Python scripts with built-in checks.",
    tags: ['Python', 'Financial modelling', 'DCF', 'Power BI', 'DAX'],
    mediaType: 'valuation',
    github: `${GH}/Dangote-Cement-Financial-Modelling-Equity-Valuation-`,
    links: [
      {
        label: 'Read Research Report →',
        href: `${GH}/Dangote-Cement-Financial-Modelling-Equity-Valuation-/blob/main/reports/DANGCEM_Equity_Research_Case_Study_2026-10-08.md`,
      },
    ],
  },
  {
    title: 'Hytale Player & Server Analytics',
    description:
      'Player and server analytics built on two deliberately separate data tracks. A reproducible synthetic dataset (600 players, 6,923 sessions) for designing DAU, retention-cohort and feature-usage analysis at scale, and real telemetry from a Java collector I wrote and ran on my own Hytale server, capturing sessions, concurrency, JVM memory and tick time. Player IDs are pseudonymised, every load passes data-quality checks, and a provenance page states what each dataset can and cannot prove.',
    tags: ['Python', 'SQL / SQLite', 'Streamlit', 'Plotly', 'Java'],
    mediaType: 'image',
    mediaSrc: '/images/hytale_synthetic_overview.png',
    github: `${GH}/Hytale-Data-Analysis-Project`,
    links: [{ label: 'Live Dashboard →', href: 'https://hytale-analytics-ayoleyi.streamlit.app' }],
  },
  {
    title: 'Public Health Data Warehouse & Analytics',
    description:
      'A star-schema warehouse in SQL Server, built on a synthetic hospital dataset I generated so no real patient data is exposed. It enforces keys, range and date checks, runs data-quality queries for nulls, duplicates and orphan records, includes a validated patient-intake stored procedure, and feeds a Power BI dashboard on consultation volume, cost and length of stay.',
    tags: ['SQL Server', 'T-SQL', 'Data modelling', 'Power BI'],
    mediaType: 'video',
    mediaSrc: '/videos/powerbi-demo.mp4',
    github: `${GH}/Public-Health-Data-Warehouse-Analytics-Pipeline`,
    links: [{ label: 'Read Case Study →', href: 'https://opposite-cloudberry-e53.notion.site/10facf464a654c9b9279d566b35c2cfb' }],
  },
  {
    title: 'AI Homology Modeling & HTVS Docking',
    description:
      'High-throughput virtual screening of 88 plant compounds against the Shigella dysenteriae ipaH virulence factor, using an ESMFold-predicted structure (mean pLDDT 89.95). Sanguinarine bound at −8.3 kcal/mol against −6.6 for the ciprofloxacin baseline, with favourable ADME-Tox results. Written up as a manuscript.',
    tags: ['Python', 'ESMFold', 'AutoDock Vina', 'RDKit'],
    mediaType: 'image',
    mediaSrc: '/images/Figure_2_Sanguinarine_3D.png',
    github: `${GH}/Ai-Homology-Modeling`,
    links: [
      {
        label: 'Read Manuscript →',
        href: `${GH}/Ai-Homology-Modeling/blob/main/DOCS/Manuscript%20-%20Homology%20Modeling%20and%20Molecular%20Docking%20Analysis%20of%20the%20Shigella%20dysenteriae%20ipaH%20Protein.%20Ayoleyi.docx`,
      },
    ],
  },
];

// Live products and client-facing builds. `github` is optional: leave it out when the repo is private.
const products = [
  {
    title: 'GetStudyTools',
    description:
      'A free website of 25 study tools that I designed, built and run, made for students on cheap phones and slow data. It covers CGPA and admission aggregates, a timed JAMB mock, a reference checker, and 1,144 JAMB and WAEC practice questions that each explain their answer. Grading and admission rules for Nigeria, Ghana, the UK, the US and Canada link to the official page they came from, and where a university publishes no formula the site says so instead of guessing. There are no accounts, and what students type stays on their device unless they ask to look a source up. Over 230 unit tests and an automated browser run-through check it. It launched in December 2026, so I make no traffic claims yet.',
    tags: ['Astro', 'TypeScript', 'Node test runner', 'Playwright', 'Cloudflare'],
    mediaType: 'image',
    mediaSrc: '/images/getstudytools_home.webp',
    links: [
      { label: 'Open the Live Site →', href: 'https://getstudytools.com' },
      { label: 'Read Case Study →', href: `${MA}/work/getstudytools.html` },
    ],
  },
  {
    title: 'SonofIAM: Art Portfolio & Shop',
    description:
      'The live website I built for SonofIAM, a digital artist and illustrator. An exhibition-style homepage leads into a gallery of more than 200 works and a shop for prints and digital downloads. The print checkout never trusts the browser: the server sets each price, saves the order, then checks the Paystack payment against it, including through a signed webhook, before anything goes to fulfilment. Visitors choose whether analytics can count them, and 39 automated tests cover orders, analytics and newsletter sign-ups.',
    tags: ['JavaScript', 'Node.js', 'Paystack', 'Redis', 'Vercel'],
    mediaType: 'image',
    mediaSrc: '/images/sonofiam_home.webp',
    caption: 'Artwork © SonofIAM.',
    links: [
      { label: 'Open the Live Site →', href: 'https://www.sonofiam.com' },
      { label: 'Read Case Study →', href: `${MA}/work/sonofiam.html` },
    ],
  },
  {
    title: 'Suprema Livestock Platform (Working Demo)',
    description:
      'A working demo for Suprema Livestock & Genetics in Lagos: a customer storefront, a tablet reception kiosk and a staff dashboard that share one set of records. A FastAPI and SQLite backend computes every price and enforces the rules, such as one reservation per animal and stock that can never go negative. Without a backend, the same rules run in the browser, which is how the public demo works. Each staff role, from owner to farm worker, gets its own panels and KPIs. All animals, customers, orders and figures are sample data, and payments are simulated.',
    tags: ['Python', 'FastAPI', 'SQLite', 'JavaScript', 'Chart.js'],
    mediaType: 'image',
    mediaSrc: '/images/suprema_command.webp',
    caption: 'Suprema Command, the staff dashboard. Every figure is sample data.',
    github: `${GH}/suprema-platform`,
    links: [
      { label: 'Open the Live Demo →', href: 'https://ayoleyi-dev.github.io/suprema-platform/' },
      { label: 'Read Case Study →', href: `${MA}/work/suprema.html` },
    ],
  },
];

const moreProjects = [
  {
    title: 'Lagos Life Product Analytics',
    text: 'Product analytics case study: hand-coded public feedback plus a fully synthetic player simulation with D1/D7 cohorts, in a Python + SQLite pipeline and Streamlit dashboard.',
    tags: ['Python', 'SQLite', 'Streamlit'],
    href: `${GH}/Lagos-life-analytics-review-`,
  },
  {
    title: 'AI Document Extraction QA Validator',
    text: 'Validates AI-extracted invoice JSON against a JSON Schema and business rules: line-item maths, totals reconciliation and duplicate IDs, with severity levels and batch quality metrics.',
    tags: ['Python', 'JSON Schema', 'Pytest'],
    href: `${GH}/AI-Document-Extraction-QA-Validator`,
  },
  {
    title: 'PII Data Privacy & Quality Pipeline',
    text: 'Validates synthetic customer records, then removes, masks or pseudonymises identifying fields before analysis. Failed checks are logged by field and rule, never with the raw personal value.',
    tags: ['Python', 'HMAC-SHA256', 'Pytest'],
    href: `${GH}/PII-Data-Privacy-QA-Pipeline`,
  },
  {
    title: 'COVID-19 Nigeria Power BI Dashboard',
    text: 'Cleaned mixed date formats and geographic anomalies in Excel and Power Query, then built a map, trend and KPI dashboard.',
    tags: ['Power BI', 'Power Query', 'Excel'],
    href: `${GH}/COVID-19-Nigeria-PowerBI-Dashboard`,
  },
];

// Illustrative value per share (₦) by method, from the Dangote Cement repo README.
const valuation = [
  { method: 'DCF downside', value: 228.68, kind: 'dcf' },
  { method: 'DCF base', value: 389.64, kind: 'dcf' },
  { method: 'DCF upside', value: 497.04, kind: 'dcf' },
  { method: 'Peer P/E', value: 1472.27, kind: 'peer' },
  { method: 'Peer EV/EBITDA', value: 1792.57, kind: 'peer' },
];

const naira = (v) => `₦${v.toLocaleString('en-NG', { maximumFractionDigits: 0 })}`;

const ValuationChart = () => (
  <div className="flex flex-col h-full min-h-[300px] p-4">
    <div className="text-slate-300 text-sm font-semibold">Value per share by method</div>
    <div className="text-slate-500 text-xs mb-2">
      <span className="text-emerald-400">■</span> DCF scenarios &nbsp; <span className="text-sky-400">■</span> Peer multiples &nbsp;· not averaged into a target
    </div>
    <div className="flex-grow">
      <ResponsiveContainer width="100%" height="100%" minHeight={240}>
        <BarChart data={valuation} layout="vertical" margin={{ top: 4, right: 56, bottom: 4, left: 8 }}>
          <XAxis type="number" hide domain={[0, 2000]} />
          <YAxis type="category" dataKey="method" width={110} tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: 'rgba(148,163,184,0.08)' }}
            formatter={(v) => [naira(v), 'Value per share']}
            contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8, color: '#e2e8f0' }}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={22} isAnimationActive={false}>
            {valuation.map((d) => (
              <Cell key={d.method} fill={d.kind === 'dcf' ? '#34d399' : '#38bdf8'} />
            ))}
            <LabelList dataKey="value" position="right" formatter={naira} fill="#cbd5e1" fontSize={12} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
);

const ProjectCard = ({ proj }) => (
  <div className="flex flex-col lg:flex-row gap-8 bg-slate-900/50 p-6 md:p-8 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-colors">
    {/* Media */}
    <div className="w-full lg:w-1/2 bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex flex-col justify-center">
      {proj.mediaType === 'video' && (
        <video src={proj.mediaSrc} autoPlay loop muted playsInline className="w-full h-full object-contain" />
      )}
      {proj.mediaType === 'image' && (
        <img src={proj.mediaSrc} alt={`${proj.title} visualization`} loading="lazy" className="w-full h-full object-contain" />
      )}
      {proj.mediaType === 'valuation' && <ValuationChart />}
      {proj.caption && <p className="px-4 py-3 text-slate-500 text-xs">{proj.caption}</p>}
    </div>

    {/* Content */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center gap-4">
      <h4 className="text-2xl font-bold text-slate-100">{proj.title}</h4>
      <p className="text-slate-400 leading-relaxed">{proj.description}</p>
      <div className="flex flex-wrap gap-2 mt-2">
        {proj.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 bg-slate-800 text-emerald-400 text-xs font-mono rounded-full">
            {tag}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6">
        {proj.github && (
          <a href={proj.github} target="_blank" rel="noreferrer" className="text-sm font-bold text-slate-300 hover:text-white flex items-center gap-2">
            <GitHubIcon />
            Source Code
          </a>
        )}
        {proj.links?.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-sm font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-2">
            {l.label}
          </a>
        ))}
      </div>
    </div>
  </div>
);

const Projects = () => {
  return (
    <section id="projects" className="flex flex-col gap-10">
      <h3 className="text-3xl font-bold text-slate-100 border-b border-slate-800 pb-4">Featured Analytics & Research</h3>
      <div className="grid grid-cols-1 gap-16">
        {projects.map((proj) => (
          <ProjectCard key={proj.title} proj={proj} />
        ))}
      </div>

      <h3 className="text-3xl font-bold text-slate-100 border-b border-slate-800 pb-4 mt-10">Products & Web Builds</h3>
      <div className="grid grid-cols-1 gap-16">
        {products.map((proj) => (
          <ProjectCard key={proj.title} proj={proj} />
        ))}
      </div>

      <h4 className="text-xl font-bold text-slate-200 mt-6">More Projects</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {moreProjects.map((p) => (
          <a
            key={p.title}
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="group p-5 bg-slate-900/40 rounded-xl border border-slate-800 hover:border-emerald-500/40 transition-colors flex flex-col gap-3"
          >
            <span className="font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">{p.title}</span>
            <span className="text-slate-400 text-sm leading-relaxed flex-grow">{p.text}</span>
            <span className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="px-2 py-0.5 bg-slate-800 text-emerald-400 text-[11px] font-mono rounded-full">{t}</span>
              ))}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
