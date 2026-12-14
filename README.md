# Living Cities Dashboard — GitHub Pages edition

This is **release 2026.12.14.4**, published December 14, 2026. Every page displays this release number and a bilingual overview linking to the contribution section, source review and simulator. Internal page links carry the release version to avoid reusing an older cached HTML page. The dashboard opens at `index.html`; the equity simulator and opportunity planner are included in the same folder. The finished website needs no npm install, Python service or build command on GitHub Pages.

Publication target: **https://centerforwealthequity.github.io/trump-accounts-dashboard/**. The repository's Actions tab records the deployment status. Copying this folder alone does not publish a website.

## What changed on December 14

Play, pause and replay the [overview](https://centerforwealthequity.github.io/trump-accounts-dashboard/?release=2026.12.14.4#overview-how-it-works), the [money chart](https://centerforwealthequity.github.io/trump-accounts-dashboard/equity-simulator/?release=2026.12.14.4#watch-money-change) and the [account journey](https://centerforwealthequity.github.io/trump-accounts-dashboard/equity-simulator/?release=2026.12.14.4#how-it-works). Moving the slider pauses at that age. Reduced motion in Themes keeps the controls usable without transitions.

[Funding by source](https://centerforwealthequity.github.io/trump-accounts-dashboard/?release=2026.12.14.4#funding-sources) now shows three amounts in English and Spanish. [Treasury](https://home.treasury.gov/system/files/266/Treasury-FY-2026-AFR.pdf#page=23) issued about $2 billion through September 30. The December 1 White House report records more than $1 billion from family and friends and $6.25 billion from Michael and Susan Dell alone. The figures cover different groups and dates, so do not add them together.

[Open the contribution timeline](https://centerforwealthequity.github.io/trump-accounts-dashboard/?release=2026.12.14.4#funding-payment-timeline) to see all **11 gifts** in English or Spanish. The timeline opens automatically from this link. It stays collapsed on a regular visit.

- [Daniel Loeb](https://x.com/DanielSLoeb1/status/2128932971625226620) reported that his family foundation deposited **$1 million** across children’s accounts in Brooklyn ZIP code 11213. He reported the total on December 4. The per-child amount and transfer date remain unknown.
- [Gwynne Shotwell](https://x.com/Gwynne_Shotwell/status/2131174571458146524) reported on December 10 that she and Robert had begun transferring their SpaceX shares. The timeline shows **Share transfers underway**. The final delivery count remains unknown. SpaceX and Elon Musk made separate pledges.
- [Tom Brown and Michelle Valentine](https://x.com/NotTomBrown/status/2131402783832056235) announced one Anthropic share per eligible child. [Brown clarified](https://x.com/NotTomBrown/status/2131451785198141859) that the gift covers American children born from 2022 through 2026 regardless of ZIP code. The announcement does not confirm delivery.
- The company directory now includes publication dates for BlackRock’s employee match, enrollment grant and fund selection. The review covered 13 profiles and 18 distinct sources. No company-wide payment total was identified in those sources.

The state links now carry the selected state into the opportunity planner and back to the dashboard. The release number and state code travel as separate parameters.

The dashboard keeps individual gifts separate from national figures to avoid double counting. The [December 1 national report](https://www.whitehouse.gov/releases/2026/12/trump-accounts-top-9-billion-as-millions-of-american-children-gain-a-financial-head-start/) still supports more than $9 billion in deposits, including more than $1 billion from friends and family. The October 7 funding breakdown remains available as a historical reference.

## Publish the folder when you are ready

1. Create an empty repository on GitHub. Choose a public repository if you use GitHub Free.
2. Open it in GitHub Desktop and clone it to your computer.
3. Copy **all the contents of this folder** into the cloned repository. `index.html`, `assets`, `opportunity-data`, `scripts`, `.github` and `.nojekyll` must be directly inside the repository. Keep the items whose names begin with a dot. Do not upload the ZIP or an extra containing folder as the website.
4. Commit the files to `main`, then click **Push origin** in GitHub Desktop. All files are sent together.
5. On GitHub, open **Settings → Pages**. Select **Deploy from a branch**, then **main** and **/(root)**. Save. GitHub displays the live website link after deployment finishes.

The website uses relative asset paths, so your repository name does not need to be inserted into the JavaScript. It works under a repository path, a user-site root or a custom domain.

GitHub Pages setup: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Scope of the December 14 review

The automated review reached **21 of 22 requested pages** and confirmed all **eight tracked national figures**. Six come from the December 1 report and two describe the October 7 breakdown. No numeric changes were proposed. The SpaceX investor news index returned HTTP 403. Its specific corporate announcement and the separate donor statements were readable. The source review panel records that limitation.

All **51 historical entries** matched the [Federal Register table](https://www.govinfo.gov/content/pkg/FR-2026-09-30/html/2026-20026.htm). These are approximate electronic Forms 4547 processed before July 30, 2026. Watch the cutoff date when using the table.

The detailed review in [source-audit.json](source-audit.json) identifies the sources and dates. The simulator, tax guidance, financial reports, Census and directory reviews retain their earlier dates. The planner still uses its labeled 2024 Census data. No individual school or employer contact information was recertified.

## Optional daily source-review workflow

`.github/workflows/source-review.yml` runs on GitHub Actions, independently of the static website. Its schedule is **14:23 UTC daily**: 9:23 a.m. Eastern during standard time and 10:23 a.m. during daylight time. It can also be started manually from the repository's Actions tab.

The workflow uses Node 24 and the two included runtime scripts. It needs no npm installation or secret API key. GitHub supplies the job's temporary token. The job requests repository-content and pull-request write permissions so it can create a review branch and PR. Repository policy must allow Actions to create pull requests; the owner can configure that in **Settings → Actions → General → Workflow permissions**.

The check reads `monitor-snapshot.json`, `funding-ledger.json`, `check-history.json` and `source-review.json` from the repository root. Proposed changes are written to a separate `codex/source-review-…` branch. A proposed snapshot and its history entry share the same check timestamp; the history retains up to 30 entries. A proposed family milestone is also kept consistent with the funding ledger. **No proposed figure is merged or published automatically.** A maintainer must inspect the source dates, excerpts, qualifiers and payment status, then merge the PR before GitHub Pages serves the approved update.

When no metric changes or new reports are found, the workflow keeps its evidence in the run's **official-source-review** artifact. It does not commit a new timestamp to the live site just because a check ran. Failed or ambiguous requests retain the approved figures. Newly found donor or stock announcements require manual review; the parser does not infer a paid amount or stock valuation.

To run an evidence-only check from the hosting repository root:

```sh
node scripts/source-review.mjs --site-dir .
```

This refreshes the review report and `.source-review` evidence locally while retaining approved figures. The `--prepare-pr` option is for a separate review branch. In the editable authoring project, public JSON files live under `public`, so use `--site-dir public` there.

Two regression checks are included for maintainers:

```sh
node scripts/check-source-review.mjs
node scripts/check-source-review-cli.mjs
```

## Audio, calculations and saved plans

The simulator and live presentation use the current selected plan and edited amounts. Live English/Spanish narration uses voices available in the visitor's browser or device. Changing the plan, amounts or language stops outdated narration. If a matching voice is unavailable, the page explains that and retains the current written explanation. The original local app's Python/Piper service cannot run on GitHub Pages. Recorded English video sound, captions and posters are included.

Personal shortlists, notes, follow-ups and pilot results stay in the current browser. They are not shared across devices; use the app's exports for a backup. This edition has no sign-in API or shared team database.

## Folder guide

| Item | Purpose |
| --- | --- |
| `index.html` | Dashboard home page |
| `equity-simulator/` | Interactive simulator |
| `opportunity-planner/` | Opportunity planner |
| `program-monitor/` | Additional dashboard entry |
| `assets/` and `visuals/` | Finished styles, JavaScript and illustrations |
| `opportunity-data/` | Public planner datasets and source audits |
| `monitor-snapshot.json` | Approved public figures and saved check details |
| `check-history.json` | Saved source-check history |
| `funding-ledger.json` | Reviewed contribution/payment timeline and family milestone |
| `source-review.json` | Automated national source review |
| `source-audit.json` | Dated evidence for donors, company profiles, state figures and related references |
| `equity-lesson-*` | Current recorded examples, posters and captions |
| `scripts/` | Two source-review runtime scripts and two regression checks |
| `.github/workflows/source-review.yml` | Review-only automation for GitHub Actions |
| `.nojekyll` | Serves the finished website files directly |

Keep the folder contents together. The ZIP is for transfer; extract it before adding the contents to your repository. Data-only updates read from the public JSON files do not require rebuilding the website. Design, simulator-code or compiled company-copy changes require rebuilding the separate authoring project.

## If something looks wrong

- **GitHub shows this README instead of the dashboard:** open the website link from Settings → Pages. The repository's Code tab displays files and its README.
- **The website returns 404:** confirm `index.html` is directly in the repository root and Pages uses `main` and `/(root)`. Wait for deployment to finish.
- **The ZIP will not upload in the browser:** extract it and use GitHub Desktop. Uploading the ZIP alone does not install its contents as the website.
- **The automation cannot open a PR:** inspect the Actions log and repository workflow permissions. A rejected PR request does not merge or publish data.
- **Audio is silent or no Spanish voice appears:** choose an available voice for that language, or use the written explanation. Device/browser support varies.

This is an independent presentation of public data, not an official U.S. government website. Simulations are conditional scenarios, not forecasts or guaranteed investment returns.
