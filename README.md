# Install the approved PLAY-BIO website

This release includes the final Recipes for Playing Alongside Growth page, all six original sketches and the supplied printable PDF. The original published Google Sheet drives the publication catalogue, detail pages and homepage. The material/tool inventory retains its separate refresh workflow.

## Update an existing checkout

1. Download PLAY-BIO-approved-update.zip if you already have the complete older PLAY-BIO-website-source.zip installed. If you have only the original workflows.zip, the smaller earlier redesign overlay, or no previous copy, download PLAY-BIO-approved-full.zip instead.
2. Start from the latest copy of the website repository. Make a review branch or a backup before copying. The website root is the folder containing index.html, CNAME, assets, images and pdfs.
3. Extract the selected ZIP into a temporary folder. Copy its contents into the website root. Merge the assets, images and pdfs folders and replace matching files. Keep the directory structure. Copy individual files into existing folders if your file manager offers only to replace an entire folder. Do not copy the ZIP or its enclosing folder as a new subdirectory.
4. Retire the three obsolete files listed below if present. Leave locally added files and newer sheet-managed inventory data in place. The update ZIP deliberately omits unchanged files. When copying the full package over an existing repository, retain a more recent assets/js/inventory-data.js from that repository.
5. For a fresh install, include the hidden .github/workflows/update-inventory.yml and the matching scripts/update-inventory.mjs supplied in the full package. The workflow retains its existing quarter-hour schedule. The update ZIP assumes those two files are already installed in these positions. Keep the existing domain in CNAME and your Pages publishing settings.
6. Preview the site. From the website root run python3 -m http.server 8000 (on Windows, py -m http.server 8000 also works). Open http://localhost:8000/ in a browser. Use an HTTP preview so the publication feed can fetch its published CSV.
7. Open Publications. Check that the sheet entries appear and try search, Details and PDF. Open Play tools → Recipes for Playing Alongside Growth, expand all six recipes and download the three-page PDF. Check inventory.html and test the search and shelf selection. Check the header and footer on a narrow screen.
8. Commit the changed and new files, including all images and the printable PDF, plus the deletions. Push your review branch, inspect the changes, and merge when ready. Your existing GitHub Pages deployment will publish through its configured branch or workflow.

## Files to replace

- `README.md`
- `assets/css/concept.css`
- `assets/js/site.js`
- `index.html`
- `inventory.html`
- `potentials.html`
- `project.html`
- `publications.html`
- `shroomcards.html`
- `study.html`
- `tools.html`

## Files to add at these exact paths

- `assets/js/publication-feed.js`
- `assets/js/tool-cards.js`
- `design-abstractions.html`
- `images/2024-design-abstractions.webp`
- `images/2025-roles-pursposes-mth.webp`
- `images/2026-playing-alongside.webp`
- `images/cards.webp`
- `images/centre.png`
- `images/favicon.png`
- `images/gfl.png`
- `images/recipe-1.webp`
- `images/recipe-2.webp`
- `images/recipe-3.webp`
- `images/recipe-4.webp`
- `images/recipe-5.webp`
- `images/recipe-6.webp`
- `images/tuni.png`
- `pdfs/Cards_ForWebsitePrint.pdf`
- `publication.html`
- `roles-and-purposes.html`

## Files to retire

- `assets/css/publications.css`
- `assets/js/featured-paper.js`
- `contact.html`

The contact details are now in the footer. The shared publication feed supersedes featured-paper.js. The catalogue layout is in concept.css.

## Where future edits go

- Publications: edit the existing published Google Sheet. A new row appears automatically on the homepage and catalogue and has a detail page. Give each new row a stable, unique ID. Keep images and PDFs at the paths specified in the sheet. The site includes a saved fallback for times when the sheet is unreachable.
- Tools: edit TOOLS at the top of assets/js/site.js. The homepage and tools.html render the same records. The existing public detail URLs are shroomcards.html and potentials.html.
- Recipes: edit potentials.html, images/recipe-1.webp through images/recipe-6.webp, and pdfs/Cards_ForWebsitePrint.pdf. The first recipe image also supplies the tool thumbnail.
- Design: assets/css/concept.css controls the shared layout, responsive behaviour, colour highlights and footer logo proportions. Preserve the supplied logo aspect ratios.
- Inventory: continue editing the inventory sheet. See INVENTORY_SETUP.md for the refresh workflow.
