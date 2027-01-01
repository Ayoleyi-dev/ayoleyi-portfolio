# Ayoleyi Gbenga-Ayodeji Marvelous — Portfolio

Personal portfolio site and CVs. Live at **https://ayoleyi-portfolio.vercel.app**.
Built with React, Vite and Tailwind CSS. Vercel deploys automatically on every push to `main`.

## Quick start

```bash
npm install        # first time only
npm run dev        # local site at http://localhost:5173
npm run build      # production build, then writes the page into its HTML (run before pushing to catch errors)
npm run lint       # code checks
npm run cv         # rebuild the four CV PDFs from cv/*.html
```

## Structure

```text
├── index.html              Page title, search and social-preview tags
├── src/
│   ├── content.js          All words, numbers and links except the headline and charts (start here)
│   ├── index.css           Colours, fonts and shared styles
│   ├── App.jsx             Section order: Hero → Work → Websites → More work → Experience → Contact
│   └── components/
│       ├── Hero.jsx        Portrait, headline, current role, CV button
│       ├── Work.jsx        The main projects, in the groups set by `group` in content.js
│       ├── Charts.jsx      Their charts, with the figures in the code
│       ├── GuessPrice.jsx  The "Guess a phone's price" game
│       └── ...             Nav, Websites, MoreWork, Experience, Contact, Links
├── public/                 Served as-is from the site root
│   ├── Ayoleyi_*_CV.pdf    The four downloadable CVs (generated — don't edit directly)
│   ├── data/phones.json    The 20 phones in the game, from the Jumia model's out-of-fold predictions
│   ├── fonts/              Ysabeau and Hanken Grotesk, cut down to the characters used
│   ├── images/             Project images and profile photo
│   ├── videos/             Project demo videos
│   └── work/               Long-form case studies as standalone HTML (not part of the React app)
├── vercel.json             Addresses end in `/`, and the case study's old `.html` address leads to the new one
├── scripts/prerender.mjs   Runs after the build, so the page shows before its script loads, or without it
└── cv/                     Editable CV sources (see cv/README.md)
```

## Common updates

| I want to… | Edit |
|---|---|
| Add or change a job | `roles` in `src/content.js`, newest first |
| Add or change a project | `projects` (each needs a `group` and a chart in `Charts.jsx`), `websites` or `moreWork` (each needs a `group`) in `src/content.js` |
| Update the GetStudyTools counts (tools, tests) | `websites` in `src/content.js`, and the web development and comprehensive CVs |
| Use a new symbol or accented letter | The fonts only hold basic Latin and ₦, so anything else shows in a fallback font |
| Add a website image | Put it in `public/images/`, then set `image` and `size` in `websites`. It needs a `.webp` and a `.jpg` with the same name, because iPhones before iOS 14 can't show WebP |
| Add a long-form case study | A standalone page at `public/work/<name>/index.html`, so its address is `/work/<name>/` with no `.html`. It is served as-is, outside the React build, so it inlines its own copy of the design tokens from `src/index.css` — if you change a colour or font there, update the case studies too. Link it from the project's `links` in `content.js`. |
| Change headline / current role | `src/components/Hero.jsx` |
| Change the picture shown when the link is shared | `public/images/share.jpg`, 1200 × 630. Keep the face and words in the middle 600 px, because some apps crop it to a square. Give a new picture a new file name, since apps remember the old one |
| Change the Google / LinkedIn preview text | the three `description` tags in `index.html` |
| Update a CV | `cv/*.html`, then `npm run cv` |

**Keep the site and CVs in sync:** when a job or project changes, update both `src/content.js` and the matching `cv/*.html` files in the same commit.

## Publishing workflow

1. Make edits and check them with `npm run dev`.
2. If you touched a CV, run `npm run cv` and open the PDF in `public/` to check it is still one page.
3. Run `npm run build` to make sure nothing is broken.
4. Commit and push to `main`; Vercel redeploys in a minute or two.

## Old phones

The site has to open on iPhones back to iOS 12. `vite.config.js` sets that, and turns Tailwind's `@layer` styles into plain ones, because iPhones before iOS 15.4 ignore everything inside `@layer` and show a blank-looking page. Keep both settings when upgrading Vite or Tailwind.

## Content rules

- Every claim on the site and CVs should be backed by the linked repo — interviewers click through.
- Label synthetic or simulated data as such.
- Don't publish employer-confidential numbers (e.g. She Drives rider counts or investor figures).
