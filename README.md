# Living Cities Dashboard — GitHub Pages edition

This folder is ready to host. It contains the finished website, not a server project. **No npm install, Python service or build command is needed on GitHub.**

The dashboard opens at `index.html`. Its internal folders also contain the equity simulator, opportunity planner, English/Spanish interface, illustrations, presentations and public reference datasets. Keep the folder contents together.

## Publish in five steps

1. Create an empty repository on GitHub. Choose a public repository if you use GitHub Free.
2. Open that repository in GitHub Desktop and clone it to your computer.
3. Copy **all the contents of this folder** into the cloned repository. `index.html`, `assets`, `opportunity-data` and `.nojekyll` must be directly inside the repository. Keep `.nojekyll` even though its name starts with a dot. Do not put the ZIP file or an extra containing folder in the repository.
4. In GitHub Desktop, commit the files to `main`, then click **Push origin**. This sends the whole project together; you do not need to upload files individually.
5. On GitHub, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/(root)**. Click **Save**. When deployment finishes, GitHub displays the website link on that page.

This package uses relative asset paths and works under your chosen repository name. It also works at a user-site root or a custom domain. You do not need to change a repository name inside the JavaScript.

GitHub instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## What works

- Public-data dashboard, sources, contribution graphics and company directory.
- Interactive equity simulator, all six funding plans, editable amounts, projections and live explanations.
- English and Spanish interface, themes and presentations.
- Three recorded English videos with captions and posters.
- Opportunity planner, state/directory filters, browser-saved shortlist, notes, follow-ups and exports.

## How this hosted edition handles data and audio

**Public figures are a saved snapshot.** The snapshot was exported for this release on November 28, 2026. Its original saved source check is November 16, 2026. Individual metrics keep their own reporting dates; this release does not claim a new source review. The included history contains 29 saved checks. GitHub Pages does not run the original daily source collector. Use **View sources** to inspect the saved evidence.

**Live narration uses your browser's voices.** The spoken explanation is generated from the selected plan, amounts and language. Changes stop outdated narration. Your device must provide a voice in the selected language. If it does not, the page explains that and keeps the current written explanation available. The local app's Python/Piper voice service cannot run on GitHub Pages. Recorded video sound is included in the videos.

**Plans and notes are stored in the current browser.** They are not shared between devices. Use the app's exports to keep a backup. This edition has no shared team database, sign-in service or server API.

## Folder guide

| Item | Purpose |
| --- | --- |
| `index.html` | Dashboard home page |
| `equity-simulator/` | Interactive simulator |
| `opportunity-planner/` | Opportunity planner |
| `program-monitor/` | Additional dashboard entry |
| `assets/` | Finished JavaScript and styles |
| `visuals/` | Dashboard illustrations |
| `opportunity-data/` | Public planner datasets and audits |
| `monitor-snapshot.json` | Saved public figures and source-check details |
| `check-history.json` | Saved source-check history |
| `equity-lesson-*` | Current recorded examples, posters and captions |
| `.nojekyll` | Tells GitHub Pages to serve the finished files directly |

The ZIP is for transferring the folder. Extract it before copying its contents into your repository. Changing a saved public data file does not update compiled company copy or simulator code; design or code changes require rebuilding the separate authoring project.

## If something looks wrong

- **GitHub displays this README instead of the app:** open the website link from Settings → Pages. A repository's Code tab displays source files and its README.
- **The website shows 404:** confirm Pages uses `main` and `/(root)`, and that `index.html` is directly in the repository root. Wait for the Pages deployment to complete.
- **The ZIP cannot upload through the browser:** extract it and use GitHub Desktop as described above. Do not upload the ZIP as the website.
- **Audio is silent or no Spanish voice is listed:** select an available voice for the chosen language, or use the written explanation. Browser/device voice support varies.

This is an independent presentation of public data, not an official U.S. government website. Simulations are conditional scenarios, not forecasts or guaranteed investment returns.
