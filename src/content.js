// Every word and number on the site lives here. Each claim must match the linked work.
const GH = 'https://github.com/Ayoleyi-dev';
const MA = 'https://ayoleyi-dev.github.io/Marvelous-Ascent';

// For business owners rather than recruiters: what I build, and how to reach me on WhatsApp.
export const businessPage = `${MA}/ayoleyi.html`;

export const email = 'ayoleyi05@gmail.com';
export const mainCv = '/Ayoleyi_Data_Analytics_CV.pdf';

export const profiles = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ayoleyi-gbenga-ayodeji-aa99b6395/' },
  { label: 'GitHub', href: GH },
  { label: 'WhatsApp', href: 'https://wa.me/qr/YK522NYXDRYLI1' },
  { label: 'X', href: 'https://x.com/AYOLEYING' },
];

export const cvs = [
  { label: 'Data analyst', href: mainCv },
  { label: 'Web development', href: '/Ayoleyi_Web_Development_CV.pdf' },
  { label: 'Bioinformatics', href: '/Ayoleyi_Bioinformatics_CADD_CV.pdf' },
  { label: 'Everything on one page', href: '/Ayoleyi_Comprehensive_CV.pdf' },
];

// The main projects, grouped by `group`. `chart` picks a chart in components/Charts.jsx.
export const projects = [
  {
    id: 'shigella',
    group: 'Bioinformatics & health',
    chart: 'shigella',
    finding: '88 plant compounds, screened by computer. Sanguinarine scored tighter than the antibiotic.',
    name: 'Shigella ipaH virtual screening, built with ESMFold, AutoDock Vina and RDKit',
    summary:
      'I modelled the ipaH invasion protein with ESMFold, then docked 88 West African and global plant compounds into one pocket. Sanguinarine scored \u22128.3 kcal/mol, against \u22126.6 for the ciprofloxacin control.',
    limit: 'These are predicted scores on a predicted structure, not lab results.',
    checked:
      'BLASTn identified the gene with an E-value of 0, and the ESMFold structure averaged 89.95 out of 100 for confidence. Ciprofloxacin was docked first to find the pocket, then every compound was energy-minimised and docked into the same 25 \u00c5 box. Sanguinarine and coptisine broke none of Lipinski\u2019s rules. Heavier compounds scored better across the library (r = \u22120.49), so part of the gap is bulk rather than fit, and the next step would be a lab assay.',
    links: [
      { label: 'Manuscript', href: `${GH}/Ai-Homology-Modeling/blob/main/DOCS/Manuscript%20-%20Homology%20Modeling%20and%20Molecular%20Docking%20Analysis%20of%20the%20Shigella%20dysenteriae%20ipaH%20Protein.%20Ayoleyi.docx` },
      { label: 'Code', href: `${GH}/Ai-Homology-Modeling` },
    ],
  },
  {
    id: 'bromate',
    group: 'Bioinformatics & health',
    chart: 'bromate',
    finding: 'Banned in 2003, bromate is still in 62% of loaves. The noodles’ real problem is salt, not cancer.',
    name: 'Dietary exposure assessment of Nigerian bread and instant noodles, built with Python and pandas',
    summary:
      'Everyone warns about “GMO bread” and cancer-causing Indomie. I checked 100 published lab measurements and photographed an actual Nigerian noodle pack instead. The rumours mostly fell apart — the real risks are an illegal baking chemical still turning up in Benin City bread, and a single ₦400 pack using 94% of a day’s salt.',
    limit: 'The bread figures are an upper estimate from one city, not a nationwide count.',
    checked:
      'Bromate gives a safety buffer — a margin of exposure — of 11 to 434 against the 10,000 that regulators want, depending on whether you take a typical loaf or the sample mean, and a typical or heavy bread eater. Bread intake is measured from GHS-Panel Wave 5 rather than assumed. The bromate reference dose is provisional, so the ordering is solid and the exact figures are not. Margin-of-exposure and percentage-of-limit results are reported side by side and never combined, because they rest on different assumptions. My extraction of the source table reproduces exactly the 15 samples above 10 µg/g that the paper’s own discussion reports. Sixteen limitations were registered before the results were finalised, each named against the claim it threatens; four were later closed by obtaining primary data, including photographing a Nigerian pack after foreign retailer listings disagreed with each other. The pack declares salt rather than sodium, so sodium is derived at ×0.3934 and checked back against the label’s own printed daily value. Two discrepancies in the source table could not be put to its authors - the paper, the journal page and the repository copy all carry no reachable contact address - so both are reported unresolved; a sensitivity analysis shows neither affects the result.',
    links: [
      { label: 'Read the case study', href: '/work/bromate-bread-noodles.html' },
      { label: 'View the code', href: `${GH}/bromate-acrylamide-exposure-study` },
    ],
  },
  {
    id: 'jumia',
    group: 'Data projects',
    chart: 'jumia',
    finding: 'Predicting phone prices with 43% less error',
    name: 'Jumia phone price model, built with Python and scikit-learn',
    summary:
      'On average my model misses the real price by ₦155,936. Going by the brand’s median price misses by ₦275,623. I scraped and cleaned the 1,890 listings behind it myself.',
    limit: 'It struggles with premium phones.',
    checked:
      'Phones are grouped by model family, so the model is only ever tested on handsets it has never seen. R² is 0.819 on log price, but −0.19 for the most expensive quarter, and it is poor at ranking phones of similar price. A simpler ridge model had a slightly lower average miss (₦154,171) and did worse on the other four measures.',
    links: [{ label: 'View the code', href: `${GH}/Jumia-Phone-Market-Webscraping-EDA#predicting-listing-prices` }],
  },
  {
    id: 'dangote',
    group: 'Data projects',
    chart: 'dangote',
    finding: 'Two ways to value Dangote Cement, with answers 3.8 times apart',
    name: 'Equity research, built with Python, with DAX measures for Power BI',
    summary:
      'A cash-flow forecast puts a share at ₦390. Comparing the company with BUA Cement and Lafarge Africa puts it at ₦1,472. I reported the gap instead of averaging it into a price target.',
    limit: 'These are model outputs from an independent case study, not investment advice.',
    checked:
      'I reconciled the audited FY2023 to FY2025 statements, then built three linked forecasts for FY2026 to FY2030. Every figure can be reproduced from Python scripts with built-in checks. The forecast depends heavily on a provisional discount rate and the comparison uses only two companies, so both need more work before anyone relies on them.',
    links: [
      { label: 'Read the report', href: `${GH}/Dangote-Cement-Financial-Modelling-Equity-Valuation-/blob/main/reports/DANGCEM_Equity_Research_Case_Study_2026-10-08.md` },
      { label: 'View the code', href: `${GH}/Dangote-Cement-Financial-Modelling-Equity-Valuation-` },
    ],
  },
  {
    id: 'music',
    group: 'Data projects',
    chart: 'music',
    finding: 'I didn’t switch music apps once. The lead changed hands six times.',
    name: 'My Musical DNA, built with Python, SQL and SQLite',
    summary:
      'I modelled 61,568 records of my own listening on Spotify and YouTube Music. Month by month, they show seven alternating spells instead of one clean move. I ran it to settle a purchase, and the mix pointed to Anker’s Soundcore Liberty 4 Pro at ₦143,000 over the cheaper Liberty 5.',
    limit: 'YouTube doesn’t log play time, so the two apps are never added together.',
    checked:
      '43 automated checks account for every raw row and stop personal data from reaching the published folder. Each app has its own fact table in a SQLite star schema, because one records time and the other doesn’t. Only totals are public.',
    links: [
      { label: 'Read the summary', href: `${GH}/My_Musical_DNA-_ANALYSIS/blob/main/reports/executive_summary.md` },
      { label: 'View the code', href: `${GH}/My_Musical_DNA-_ANALYSIS` },
    ],
  },
  {
    id: 'tracker',
    group: 'Data projects',
    chart: 'tracker',
    finding: 'A shop owner can see who owes them, and where the money went',
    name: 'Money tracker for small shops, built with JavaScript',
    summary:
      'It turns a week of sales, expenses and a stock count into one page. In the sample week, a bakery took ₦685,800 and kept ₦264,300. It also shows ₦78,800 to follow up: two unpaid balances, and 14 meat pies missing from the count. Add a sale in your own name and watch it change.',
    limit: 'The bakery is made up, and the page is a demo that saves nothing.',
    checked:
      'An Excel version of the same week gives the same totals. Browser tests add sales, part payments, expenses and wrong entries, then compare every figure and the size of every chart slice with the expected answer, from small phones to laptops. What people type is never sent or saved.',
    links: [
      { label: 'Try the money tracker', href: `${MA}/money-tracker.html` },
      { label: 'View the code', href: `${GH}/Marvelous-Ascent/blob/main/money-tracker.js` },
    ],
  },
];

export const websites = [
  {
    name: 'GetStudyTools',
    image: '/images/getstudytools_home.webp',
    size: [1280, 800],
    alt: 'GetStudyTools home page, with a list of study tools and a worked CGPA example',
    summary:
      '25 free study tools for students on cheap phones and slow data. There’s no sign-up, and what they type stays on their device unless they look up a source.',
    more: 'Grading and admission rules link to the official page they came from. Where a university publishes no formula, the site says so. Over 230 unit tests and an automated browser run-through check it. It launched in December 2026, so I make no traffic claims yet.',
    links: [
      { label: 'Visit the site', href: 'https://getstudytools.com' },
      { label: 'Read the case study', href: `${MA}/work/getstudytools.html` },
    ],
  },
  {
    name: 'SonofIAM',
    image: '/images/sonofiam_home.webp',
    size: [1280, 800],
    alt: 'SonofIAM home page, showing framed artwork in a dark gallery',
    summary:
      'A gallery and shop for a digital artist, with more than 200 works. The server sets every print price and checks each Paystack payment before an order goes out.',
    more: 'Payments are confirmed against the saved order, including through a signed webhook. Visitors choose whether analytics can count them. 39 automated tests cover orders, analytics and newsletter sign-ups.',
    credit: 'Artwork © SonofIAM',
    links: [
      { label: 'Visit the site', href: 'https://www.sonofiam.com' },
      { label: 'Read the case study', href: `${MA}/work/sonofiam.html` },
    ],
  },
  {
    name: 'Suprema livestock platform',
    image: '/images/suprema_command.webp',
    size: [1280, 720],
    alt: 'The Suprema staff dashboard, showing animals on site, revenue and live orders',
    summary:
      'Working prototype of a storefront, reception kiosk and staff dashboard built with FastAPI, SQLite and JavaScript. Sample data and simulated payments.',
    more: 'One service sets every price and booking rule on the server, so the storefront, the kiosk and the dashboard can never disagree about what something costs. 26 automated tests cover the API.',
    links: [
      { label: 'Demo', href: 'https://ayoleyi-dev.github.io/suprema-platform/' },
      { label: 'Case study', href: `${MA}/work/suprema.html` },
      { label: 'Code', href: `${GH}/suprema-platform` },
    ],
  },
];

export const moreWork = [
  {
    group: 'Health & data pipelines',
    name: 'Public health data warehouse',
    text: 'A SQL Server star schema and Power BI dashboard on a synthetic hospital dataset, so no patient data is exposed.',
    tools: 'SQL Server, Power BI',
    links: [
      { label: 'Case study', href: 'https://opposite-cloudberry-e53.notion.site/10facf464a654c9b9279d566b35c2cfb' },
      { label: 'Video, 4 MB', href: '/videos/powerbi-demo.mp4' },
      { label: 'Code', href: `${GH}/Public-Health-Data-Warehouse-Analytics-Pipeline` },
    ],
  },
  {
    group: 'Health & data pipelines',
    name: 'COVID-19 Nigeria dashboard',
    text: 'Fixed mixed date formats and misplaced locations, then built a map and trend dashboard.',
    tools: 'Power BI, Power Query, Excel',
    links: [{ label: 'Code', href: `${GH}/COVID-19-Nigeria-PowerBI-Dashboard` }],
  },
  {
    group: 'Health & data pipelines',
    name: 'PII privacy and quality pipeline',
    text: 'Checks synthetic customer records, then removes or masks personal details before analysis.',
    tools: 'Python, Pytest',
    links: [{ label: 'Code', href: `${GH}/PII-Data-Privacy-QA-Pipeline` }],
  },
  {
    group: 'Health & data pipelines',
    name: 'AI document extraction checker',
    text: 'Checks AI-extracted invoices for wrong totals, bad line items and duplicate IDs.',
    tools: 'Python, JSON Schema',
    links: [{ label: 'Code', href: `${GH}/AI-Document-Extraction-QA-Validator` }],
  },
  {
    group: 'Product & game analytics',
    name: 'Hytale player and server analytics',
    text: 'Retention and usage analysis on synthetic players, kept apart from real readings taken by a collector I wrote for my own server.',
    tools: 'Python, SQLite, Streamlit, Java',
    links: [
      { label: 'Dashboard', href: 'https://hytale-analytics-ayoleyi.streamlit.app' },
      { label: 'Code', href: `${GH}/Hytale-Data-Analysis-Project` },
    ],
  },
  {
    group: 'Product & game analytics',
    name: 'Lagos Life product analytics',
    text: 'Coded public feedback, plus a retention method shown on a fully synthetic player simulation.',
    tools: 'Python, SQLite, Streamlit',
    links: [{ label: 'Code', href: `${GH}/Lagos-life-analytics-review-` }],
  },
];

// Newest first.
export const roles = [
  {
    role: 'Data analyst',
    org: 'She Drives',
    dates: 'Aug 2026 to now',
    text: 'Full-time and remote, at a women-focused ride-hailing startup. I clean and report the data, track rider activity and growth, and prepare numbers for investor updates.',
  },
  {
    role: 'Data analyst',
    org: 'Diams',
    dates: 'Aug to Oct 2026',
    text: 'Helped set up analytics from the ground up. The marketing analysis was used to improve the company’s strategy.',
  },
  {
    role: 'Assistant tutor, data analysis',
    org: 'ULSSA Skill Up, University of Lagos',
    dates: 'Apr to Aug 2026',
    text: 'Mentored 45 students through a 10-week Excel, SQL and Power BI course, with a 92% completion rate.',
  },
  {
    role: 'Data analyst consultant',
    org: 'Silver Lue',
    dates: 'Nov 2025 to 2026',
    text: 'Project-based. Turned campaign metrics into recommendations for better marketing.',
  },
  {
    role: 'Developer and data analyst',
    org: 'Sonofiam',
    dates: 'Apr 2025 to 2026',
    text: 'Project-based. Built the online store and ran the analysis behind its price ranges.',
  },
];

export const education = [
  'B.Sc. Biochemistry, University of Lagos, expected August 2027',
  'Certified Data Analyst, TechCrush',
];

