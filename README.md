# Living Cities Dashboard — GitHub Pages edition

This is **release 2026.12.08.4**, published December 8, 2026. Every page displays this release number and a bilingual overview linking to the contribution section, source review and simulator. Internal page links carry the release version to avoid reusing an older cached HTML page. The dashboard opens at `index.html`; the equity simulator and opportunity planner are included in the same folder. The finished website needs no npm install, Python service or build command on GitHub Pages.

Publication target: **https://centerforwealthequity.github.io/trump-accounts-dashboard/**. The repository's Actions tab records the deployment status. Copying this folder alone does not publish a website.

## What changed in this release

- **Current information for all three funding sources:** family and friends shows more than $1 billion (December 1). Updated national deposit aggregates for federal seed funding and philanthropy are explicitly undisclosed. Treasury fiscal-period evidence and the confirmed individual Dell payment are shown as separate context. The October 7 chart uses a dated historical table, replacing the old amount cards. The Treasury AFR citation now points to physical page 22, printed page 21.

- **Clear current family figure:** more than $1 billion, reported December 1, is displayed prominently. The complete October 7 chart, including its older $600 million family figure, is collapsed inside a clearly dated historical section. Its original figures are preserved.

- **Visible release identity:** the dashboard, simulator and planner show the same release number, with English/Spanish release information and clear publication versus data-reporting dates. `dashboard-release.json` records the release identity. The saved financial data and source-review timestamps are unchanged from the preceding December 8 release.

- **Updated public figures:** the December 1 White House report supports more than $9 billion in contributions, more than $1 billion from family and friends, and more than 100 companies committed. Each figure keeps its qualifier, source and reporting date. The October 7 funding-source breakdown remains a separate historical report.
- **Contribution and payment timeline:** cash gifts, stock commitments and employer benefits show their eligibility, announcement/deposit dates and known payment status. A stock commitment is not converted into cash received. Missing aggregate commitments or paid amounts remain undisclosed rather than estimated.
- **Source review with evidence:** the dashboard shows which claims were confirmed, which pages were only reached and which requests failed. The included GitHub Actions workflow can check approved official sources and propose changes for a maintainer to review.

The existing design, illustrations, company directory, six simulator plans, English/Spanish interface, themes, presentations and browser-saved planner are retained.

## Publish the folder when you are ready

1. Create an empty repository on GitHub. Choose a public repository if you use GitHub Free.
2. Open it in GitHub Desktop and clone it to your computer.
3. Copy **all the contents of this folder** into the cloned repository. `index.html`, `assets`, `opportunity-data`, `scripts`, `.github` and `.nojekyll` must be directly inside the repository. Keep the items whose names begin with a dot. Do not upload the ZIP or an extra containing folder as the website.
4. Commit the files to `main`, then click **Push origin** in GitHub Desktop. All files are sent together.
5. On GitHub, open **Settings → Pages**. Select **Deploy from a branch**, then **main** and **/(root)**. Save. GitHub displays the live website link after deployment finishes.

The website uses relative asset paths, so your repository name does not need to be inserted into the JavaScript. It works under a repository path, a user-site root or a custom domain.

GitHub Pages setup: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## What the December 8 checks establish

The source review ran on **December 8, 2026 at 11:28 a.m. Eastern**. All **eight national claims** remain supported by their original dated reports. The latest national contribution/account report remains December 1. The package includes **30 saved source checks**.

The broader review reached **21 pages**, confirmed **8 of 8 national claims**, proposed **no metric changes**, found **one newer report**, and recorded **one failed request** to the SpaceX investor index. The SpaceX announcement article itself was reached. The December 7 IRS filing-season reminder was reviewed and reiterates eligibility without publishing new national figures or donor payment totals. The review remains marked **Some sources need attention** because a successful claim verification does not mean every additional request succeeded.

Donor benefits and payment statuses were rechecked on December 8. A review date does not imply a new donation or payment. No newer employer-wide paid aggregate or replacement state enrollment table was found. State figures remain historical Forms 4547 processed before July 30, 2026; the automated national-claims parser does not independently re-verify that table.

These are saved checks, not a promise that all sources are reachable now. A report date belongs to the source publication; a check date records when the monitor examined it. Packaging or reloading the website does not make a figure newer.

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
