# Living Cities Dashboard — GitHub Pages edition

This is **release 2026.12.11.2**, published December 11, 2026. Every page displays this release number and a bilingual overview linking to the contribution section, source review and simulator. Internal page links carry the release version to avoid reusing an older cached HTML page. The dashboard opens at `index.html`; the equity simulator and opportunity planner are included in the same folder. The finished website needs no npm install, Python service or build command on GitHub Pages.

Publication target: **https://centerforwealthequity.github.io/trump-accounts-dashboard/**. The repository's Actions tab records the deployment status. Copying this folder alone does not publish a website.

## What changed in this release

- **December 11 source review:** eight of eight national claims remain supported. No new national figures, funding-source split or employer paid aggregate were found. Each value keeps its original reporting date; December 11 is the check date.
- **Ten donor records:** Slootman now shows deposits reported on November 19. Added the previously omitted Gerstner and Dalio gifts and Tom and Michelle Brown's December 11 Anthropic-stock announcement. Musk's conditional June 2027 personal-match timing is recorded. Unknown aggregate amounts and unconfirmed deliveries stay unknown; gifts are not added to national totals again.
- **All thirteen participating companies reviewed:** Robinhood's employee match and Vanguard's alternate-fund role are now included. Benefits, aggregate commitments and amounts actually paid remain distinct.
- **Census release status corrected:** 2025 SAIPE was released December 10. The planner retains its labeled 2024 dataset pending a validated import that reconciles district boundaries and identifiers. ACS one-year and five-year release statuses are shown separately.
- **Current funding cards:** family and friends remains more than $1 billion (December 1). Updated federal deposit and nationwide philanthropic aggregates remain undisclosed. Treasury fiscal-period evidence and the individual Dell payment stay separate. October 7 figures remain in the collapsed historical table/chart.
- **Clear release identity:** the dashboard, simulator and planner show this release number, and navigation keeps the current release version. Release dates, check dates and publication dates are distinct.

The established design, illustrations, company directory, six simulator plans, English/Spanish interface, themes, presentations and browser-saved planner are retained.

## Publish the folder when you are ready

1. Create an empty repository on GitHub. Choose a public repository if you use GitHub Free.
2. Open it in GitHub Desktop and clone it to your computer.
3. Copy **all the contents of this folder** into the cloned repository. `index.html`, `assets`, `opportunity-data`, `scripts`, `.github` and `.nojekyll` must be directly inside the repository. Keep the items whose names begin with a dot. Do not upload the ZIP or an extra containing folder as the website.
4. Commit the files to `main`, then click **Push origin** in GitHub Desktop. All files are sent together.
5. On GitHub, open **Settings → Pages**. Select **Deploy from a branch**, then **main** and **/(root)**. Save. GitHub displays the live website link after deployment finishes.

The website uses relative asset paths, so your repository name does not need to be inserted into the JavaScript. It works under a repository path, a user-site root or a custom domain.

GitHub Pages setup: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## What the December 11 checks establish

The automated review ran on **December 11, 2026 at 11:07 a.m. Eastern**. It reached **21 of 22 requested pages**, confirmed **8 of 8 national claims**, and proposed **no numeric changes**. The latest national contribution/account report remains **December 1**. The package includes **30 saved checks** and matching snapshot/history timestamps. The expanded primary-source review is included in `source-audit.json` and linked from the source panel.

The SpaceX investor index returned HTTP 403. The previously failed Slootman announcement now loads. The saved review remains marked **Some sources need attention**. An article being reachable is not itself a claim verification. Specific SpaceX and donor primary statements were reviewed separately, including the original Brown and Musk posts.

A manual review checked ten donor records against twelve distinct primary sources and thirteen company records against eighteen distinct sources. Undated administrator pages do not establish publication dates. Gerstner's stated October 13 completion date has no explicit year, so a full event date is not inferred. Per-child gifts do not establish aggregate amounts. No new stock-delivery confirmation was found.

No newer employer-wide paid aggregate or replacement state enrollment table was found. All 51 saved jurisdiction rows were compared with the freshly retrieved Federal Register table and matched. They remain historical electronic Forms 4547 processed before July 30, 2026. This manual comparison is recorded separately from the automated national-claims scan.

All six simulator evidence descriptions and the withdrawal summary remain supported. The FDIC audit matched all 288 stored bank FTE figures to their original June 30 quarter; September 30 is now available but is not silently substituted. NCES source downloads are available. CareerOneStop download and WDB/AJC endpoints failed DNS resolution, so existing dated directory snapshots are retained. Individual directory contacts, school websites, inbox delivery and phone response were not recertified.

A report date belongs to the source publication; a check date records when it was examined. Packaging or reloading the website does not make a figure newer.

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
| `source-review.json` | Latest included broader source review |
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
