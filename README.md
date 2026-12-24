# Ayoleyi Gbenga-Ayodeji — Portfolio

Personal portfolio site and CVs. Live at **https://ayoleyi-portfolio.vercel.app**.
Built with React, Vite, Tailwind CSS, Framer Motion and Recharts. Vercel deploys automatically on every push to `main`.

## Quick start

```bash
npm install        # first time only
npm run dev        # local site at http://localhost:5173
npm run build      # production build (run before pushing to catch errors)
npm run lint       # code checks
npm run cv         # rebuild the four CV PDFs from cv/*.html
```

## Structure

```text
├── index.html              Page title, search and social-preview tags
├── src/
│   ├── App.jsx             Section order: Hero → Experience → Projects → Contact
│   └── components/
│       ├── Hero.jsx        Name, headline, current role, social links, CV buttons
│       ├── Experience.jsx  Work history timeline (edit the `roles` list at the top)
│       ├── Projects.jsx    Featured projects, products & web builds, "More Projects" (edit the lists at the top)
│       └── Contact.jsx     Closing call-to-action, CV downloads, social links
├── public/                 Served as-is from the site root
│   ├── Ayoleyi_*_CV.pdf    The four downloadable CVs (generated — don't edit directly)
│   ├── images/             Project images and profile photo
│   └── videos/             Project demo videos
└── cv/                     Editable CV sources (see cv/README.md)
```

## Common updates

| I want to… | Edit |
|---|---|
| Add or change a job | `roles` list in `src/components/Experience.jsx` — newest first; set `current: true` on the present role |
| Add or change a project | `projects` (big analytics cards), `products` (live sites and builds) or `moreProjects` (small cards) in `src/components/Projects.jsx` |
| Update the GetStudyTools counts (tools, questions, tests) | `products` in `Projects.jsx`, the hero in `Hero.jsx`, and the web development and comprehensive CVs |
| Add a project image | Put it in `public/images/`, then set `mediaSrc: '/images/your-file.png'` |
| Change headline / current role | `src/components/Hero.jsx` |
| Change the Google / LinkedIn preview text | the three `description` tags in `index.html` |
| Update a CV | `cv/*.html`, then `npm run cv` |

**Keep the site and CVs in sync:** when a job or project changes, update both `src/components/` and the matching `cv/*.html` files in the same commit.

## Publishing workflow

1. Make edits and check them with `npm run dev`.
2. If you touched a CV, run `npm run cv` and open the PDF in `public/` to check it is still one page.
3. Run `npm run build` to make sure nothing is broken.
4. Commit and push to `main`; Vercel redeploys in a minute or two.

## Content rules

- Every claim on the site and CVs should be backed by the linked repo — interviewers click through.
- Label synthetic or simulated data as such.
- Don't publish employer-confidential numbers (e.g. She Drives rider counts or investor figures).
