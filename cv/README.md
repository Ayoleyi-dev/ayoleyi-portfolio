# CVs

The editable sources for the four CVs. Each HTML file is rendered to a PDF in `public/`, which is what the site's download buttons link to.

| Source | Output | Focus |
|---|---|---|
| `data-analytics.html` | `public/Ayoleyi_Data_Analytics_CV.pdf` | **Primary**, data analyst roles |
| `comprehensive.html` | `public/Ayoleyi_Comprehensive_CV.pdf` | Everything, data-led |
| `bioinformatics.html` | `public/Ayoleyi_Bioinformatics_CADD_CV.pdf` | CADD / research roles |
| `web-development.html` | `public/Ayoleyi_Web_Development_CV.pdf` | Web / frontend roles |

`cv.css` holds the shared styling (fonts, spacing, page margins) for all four.

## Updating a CV

1. Edit the `.html` file. Each job or project is one `<div class="item">` block; copy an existing one as a template.
2. Preview it by opening the file in a browser.
3. From the repo root, run:
   ```bash
   npm run cv                         # rebuild all four
   node cv/build.mjs data-analytics.html   # or just one
   ```
4. Open the PDF and check it is still **one page**. If it spills over, shorten a bullet or merge two. Avoid shrinking the font below 10pt.

## Notes

- The build uses Microsoft Edge or Google Chrome in headless mode. If neither is found, set `BROWSER` to the browser's path.
- Never edit the PDFs directly; they get overwritten on the next build.
- Contact details are in the `<header>` of every file. If your phone, email or links change, update all four.
