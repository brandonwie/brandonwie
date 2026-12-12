# brandonwie - Progress

## Milestones

- [x] Project initialized with 3B integration
- [x] GitHub profile README elegance overhaul
- [x] AWS Certified AI Practitioner exam passed (2026-07-24; credential issued Aug 2026)
- [x] Film-strip profile redesign (2026-12-03)
- [x] Seoul skyline and four interactive project links (2026-12-13)

## Session Log

### 2026-12-13

- Drew the skyline and train in SVG with a separate composition for narrow
  screens. Documented the [artwork and build steps](tools/art/README.md).
- Added AI wire to the project grid and linked two engineering notes. Grouped
  activity, study plans, and credentials in expandable sections.
- Checked GitHub's rendered Markdown in light and dark themes. Rebuilt the
  contribution cards and verified that all three synced sections stayed intact.

### 2026-12-04

- Reviewed the rebuilt page with independent reviewers and applied the findings
  they confirmed.
- Corrected the Codex HUD line: the footer is an experimental mode, so the line
  now says what every mode does. Rewrote the professional goal from its source.
- Added a phone cut of the header: a poster with a readable year scale for
  narrow screens.
- Set the contribution card in the header's typeface and gave it the header's
  film geometry. A dependency-free script fills the card in the workflow.
- Stated the card's scope in the text above it, tidied two alt texts, and
  centered the three frames.
- Corrected the AI Practitioner milestone: the credential is issued.
- Ran a second independent review and applied the findings it confirmed.
- Added a phone cut of the contribution card. The card script now writes both
  cards and stops with an error when a count does not fit.
- Changed the rule that picks the phone cuts. It follows the width of the
  README column, so a tablet whose sidebar makes the column narrow gets the
  phone cuts too.
- Corrected four synced lines against their evidence: one pull request
  summary, the name and schools of one certificate, the order of the Training
  list, and the name of the second AWS exam.
- Ran the commit hooks over the whole repository. They removed one blank line
  from the end of two generator files; the generated images did not change.
- Updated the account bio beside the README. It now describes current work.
- Brought the profile sync skill and its sources in line with the page, so
  the next sync keeps the corrected lines.
- Left the answers posted to type-challenges out of the issue count of the
  contribution card, and said so in the caption.
- The card workflow now writes the two counts into the alt text of the card,
  because the digits in the image are outlines.
- Removed the duplicate website link from the account's social links, and
  deleted the unused branch of the retired 3D workflow.
- Corrected the target term on the About page of brandonwie.dev, so it matches
  this page.

### 2026-12-03

- Redesigned the profile around public projects and engineering notes.
- Checked the learning goals, credentials, and contribution records against their sources.
- Replaced the broken activity card with public GitHub contribution counts.
- Rebuilt the page as a strip of film. The header is an animated motion study:
  a walking figure goes from solid exposures to joints and lines to a detection
  frame, above a scale from film school to AI.
- Drew three film-frame cards for B3, Crucio, and Codex HUD, and restyled the
  contribution card and the contribution snake to match.
- Brought the introduction up to date with current work and removed
  earlier-role content.
- Marked the three synced spans with `sync-profile` comments, so section
  headings no longer anchor the sync.

### 2026-07-24

- Moved AWS AI Practitioner from active certification goals to completed.
- Recorded the exam pass without inventing a credential URL.
- Left a credential-pending marker for the follow-up update.

### 2026-04-25

- Replaced the 3D contribution chart workflow with `Platane/snk@v3.5.0`
- Swapped README contribution media from `output-3d-contrib` day/night SVGs to
  `output-snake` light/dark snake SVGs
- Removed the unused `conf/github-profile-3d-contrib.json` config
- Rebasing was required before push because GitHub stats automation had advanced
  `origin/main`

### 2026-03-15 (session 2)

- Pinned `github-profile-3d-contrib` action to v0.9.2 (was `@latest` — supply chain risk)
- Enabled `workflow_dispatch` for manual 3D chart triggers
- Added `paths-ignore` to skip 3D rebuild on markdown-only pushes
- Replaced external Hi.gif CDN image with Unicode 👋 emoji
- Unified LinkedIn badge to shields.io `for-the-badge` style
- Added completion dates to 3 Coursera certifications (sourced from 3B credentials index)

### 2026-03-15

- Added OSS contributions section (2 merged PRs, 6 issue reports)
- Reviewed entire profile for elegance improvements (section-by-section)
- Restructured README: 147 → 91 lines, 10 → 7 sections
- Removed: Learning Platforms, trophy card, WakaTime, recent activity feed, footer
- Merged: "Things I work with daily" + "Previously worked with" → "Tech Stack"
- Flattened: Goals section (removed H3 sub-headers and checkboxes)
- Moved LinkedIn/Blog links from footer to Who Am I section
- Deleted `waka-readme.yml` and `update-readme.yml` workflows
- Evaluated 6 popular GitHub profile plugins (Streak Stats, Typing SVG, etc.) — skipped all

### 2026-02-24

- Initialized project with /init-3b
- Self-deployed github-readme-stats via GitHub Actions workflow
  (`github-stats.yml`) to avoid public Vercel instance rate limits
- Updated README to reference local `./profile/stats.svg` instead of external
  API
- Switched trophy card from single-row (`column=-1`) to default 6-column layout
- Verified WakaTime workflow is already self-contained (no changes needed)
