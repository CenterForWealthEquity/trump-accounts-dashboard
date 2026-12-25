# Living Cities Dashboard — GitHub Pages edition

[Open the dashboard](https://centerforwealthequity.github.io/trump-accounts-dashboard/?release=2026.12.25.2) · Release **2026.12.25.2** · December 25, 2026

The folder includes the English and Spanish dashboard, equity simulator and opportunity planner. GitHub Pages serves the compiled files directly.

## December 25 update

[Trump Accounts reported on December 22](https://trumpaccounts.gov/news/10-million-trump-accounts-claimed/) that contributions exceeded $13 billion. More than 70 million children had accounts and families had claimed over 10 million accounts. The [December 21 White House report](https://www.whitehouse.gov/releases/2026/12/trump-accounts-top-13-billion-as-president-trump-urges-parents-to-claim-their-childrens-accounts-today/) identified over 30 million accounts with funds. Families can claim an account after it receives money. The two counts can overlap.

[Funding by source](https://centerforwealthequity.github.io/trump-accounts-dashboard/?release=2026.12.25.2#funding-sources) shows the latest amounts Treasury Secretary Scott Bessent described on December 21. He cited about $2.4 billion in federal seed contributions, more than $1.5 billion from family and friends and over $6.5 billion from philanthropists. The rounded figures and lower bounds cannot establish an exact remainder or an employer total. See the [White House recording](https://www.whitehouse.gov/videos/president-trump-makes-an-announcement-on-trump-accounts/) and the [transcript of the remarks](https://www.rev.com/transcripts/trump-speaks-on-trump-accounts-at-mar-a-lago). The October 7 chart remains available under historical figures.

[The donor timeline](https://centerforwealthequity.github.io/trump-accounts-dashboard/?release=2026.12.25.2#funding-payment-timeline) distinguishes nine gifts with reported deposits from two pledges. Deposits can cover only part of a gift. [SpaceX reported](https://ir.spacex.com/updates/releases-details/2026/SpaceX-Shares-Now-in-the-Hands-of-9-2-Million-American-Children-2026-uB7Rhg_vGQ/default.aspx) that SpaceX and Elon Musk each gave one share to the same 9.2 million accounts in the first distribution. The Shotwells donated shares separately.

The directory now covers 19 organizations. The new entries are Businessolver, Gift of College, Everfi, Fannie Mae, Freddie Mac and Uber. Some organizations help administer benefits. A match offered to workers does not establish what a company has paid.

## Publish the folder when you are ready

1. Create an empty repository on GitHub. Choose a public repository if you use GitHub Free.
2. Open it in GitHub Desktop and clone it to your computer.
3. Copy **all the contents of this folder** into the cloned repository. `index.html`, `assets`, `opportunity-data`, `scripts`, `.github` and `.nojekyll` must be directly inside the repository. Keep the items whose names begin with a dot. Do not upload the ZIP or an extra containing folder as the website.
4. Commit the files to `main`, then click **Push origin** in GitHub Desktop. All files are sent together.
5. On GitHub, open **Settings → Pages**. Select **Deploy from a branch**, then **main** and **/(root)**. Save. GitHub displays the live website link after deployment finishes.

The website uses relative asset paths, so your repository name does not need to be inserted into the JavaScript. It works under a repository path, a user-site root or a custom domain.

GitHub Pages setup: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Scope of the December 25 review

The automated check reached 25 of 27 pages and confirmed six national figures. Two SpaceX pages returned HTTP 403. The issuer's announcements were checked separately. The three funding amounts from Treasury's remarks were checked against two transcripts because the White House video page does not contain the spoken amounts in its text.

The 51 state and D.C. rows matched [Table 2 in the Federal Register](https://www.govinfo.gov/content/pkg/FR-2026-09-30/html/2026-20026.htm). It measures electronic forms processed before July 30, 2026. The fiscal, tax, simulator, Census and local contact records retain their original review dates. [Download the review record](https://centerforwealthequity.github.io/trump-accounts-dashboard/source-audit.json).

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
