# Indeed Messaging Prototype

Simple front-end prototype for messaging workflow transitions between recruiter and candidate roles.

## Live Demo

- Local demo: open `index.html` directly in a browser.
- Hosted demo (after deployment): `https://<your-github-username>.github.io/indeed-messaging-prototype/`

## Features Covered

- Role toggle between Recruiter and Candidate.
- Golden path end-to-end: `Awaiting -> Interested -> Scheduled`.
- Decline path end-to-end with required decline reason.
- Recruiter sees locked composer after candidate decline.
- Status chips, banners, and timestamps for transition visibility.
- Fake send delay with loading skeleton on outgoing messages.
- Keyboard basics in decline modal:
  - `Esc` closes modal.
  - `Tab`/`Shift+Tab` cycles focus inside the modal.

## Architecture

- `index.html`: semantic layout and modal markup.
- `styles.css`: UI styling, status chips/banners, skeleton animation, and modal presentation.
- `app.js`: small state machine and rendering logic.
  - Maintains app state (`role`, `status`, `declineReason`, `messages`).
  - Derives controls and banner copy from state.
  - Applies guarded transitions for golden and decline paths.
  - Handles fake send delay and keyboard modal behavior.

## Tradeoffs

- No backend persistence; state resets on refresh.
- Minimal vanilla JavaScript instead of framework for speed and clarity.
- Simple timing-based fake delay instead of true async transport simulation.
- Focus management covers essentials but is intentionally narrow to this single modal flow.

## Run Locally

1. Clone repository.
2. Open `index.html` in browser.

Optional (recommended) local static server:

```bash
python3 -m http.server 4173
```

Then browse to [http://localhost:4173](http://localhost:4173).

## GitHub Pages Deployment

### Option A: Deploy from `main` branch (no build step)

1. Push repository to GitHub.
2. In GitHub repo settings, open **Pages**.
3. Set source to:
   - Branch: `main`
   - Folder: `/ (root)`
4. Save and wait for publish.
5. Visit generated URL:
   `https://<your-github-username>.github.io/indeed-messaging-prototype/`

### Option B: GitHub Actions Pages workflow

Use this if you prefer workflow-based deploys:

1. In **Settings -> Pages**, set source to **GitHub Actions**.
2. Add `.github/workflows/pages.yml` that uploads current static files.
3. Push to `main` and monitor Actions until Pages deploy succeeds.
