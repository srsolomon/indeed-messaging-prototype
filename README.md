# Indeed Messaging Prototype (Recruiter + Candidate)

Interactive frontend prototype exploring a two-sided messaging experience for **Recruiters** and **Candidates** on Indeed-style workflows.

## Live Demo

- **Demo:** [https://srsolomon.github.io/indeed-messaging-prototype/](https://srsolomon.github.io/indeed-messaging-prototype/)
- **Repo:** [https://github.com/srsolomon/indeed-messaging-prototype](https://github.com/srsolomon/indeed-messaging-prototype)

---

## What This Project Is

A **high-fidelity interactive prototype** built from Figma concepts and refined during implementation.

It demonstrates:

- Shared conversation state across two roles
- Recruiter 3-pane messaging layout
- Candidate mobile messaging flow
- Status-driven behavior (`Awaiting`, `Interested`, `Declined`, `Scheduled`)
- Role-dependent composer locking/unlocking
- Scheduling and decline-survey modal interactions

---

## Demo Guide (Self-Serve)

1. Open the live demo
2. Use the **Role Toggle** to switch between `Recruiter` and `Candidate`
3. Explore the interaction paths:
   - **Golden path:** Awaiting → Interested → Schedule → Scheduled
   - **Decline path:** Awaiting → Declined → decline reason surfaced + recruiter composer locked
   - **Cancel/Reschedule:** from Scheduled, recruiter or candidate can cancel or reschedule the interview

---

## Features Included

- **Role switch + shared state** — one conversation model rendered through two role perspectives
- **Recruiter desktop view** — thread list, active thread, candidate summary pane
- **Candidate mobile view** — invite, response actions, status feedback
- **Job opportunity card variants** — contextual cards for opportunity and follow-up states
- **Status system** — `Awaiting`, `Interested`, `Declined`, `Scheduled`
- **Modals** — interview scheduling (mock slots), decline survey
- **Messaging rules** — role/state-aware composer behavior
- **Interaction polish** — loading feedback, status cues, disabled state messaging

---

## Design + Build Workflow

Built with an AI-assisted workflow focused on speed and quality:

- **Figma MCP** — design context extraction, screen/node inspection, token and component structure grounding
- **Cursor** — UI structure and state wiring, component scaffolding, fast iteration loops
- **Claude Code** — bug bashing, state transition logic, edge-case review

AI tools accelerated delivery; product decisions and UX tradeoffs were manually curated.

---

## Tech Stack

- Vanilla HTML, CSS, JavaScript (no framework, no build step)
- GitHub Pages deployment

---

## Architecture

- `index.html` — semantic layout and modal markup
- `styles.css` — UI styling, status chips/banners, skeleton animation, modal presentation
- `app.js` — state machine and rendering logic
  - Maintains app state (`role`, `status`, `declineReason`, `messages`)
  - Derives controls and banner copy from state
  - Applies guarded transitions for golden and decline paths
  - Handles fake send delay and keyboard modal behavior

---

## What Reviewers Should Look For

- Clarity of two-sided interaction model
- Coherent status transitions
- Role-based behavior rules
- Realistic prototype constraints and documented tradeoffs
- End-to-end narrative quality over raw screen count

---

## Known Gaps

- Some edge states from original design exploration are not implemented
- Production concerns (auth, persistence, realtime, analytics) are intentionally out of scope
- State resets on page refresh (no backend)

---

## Run Locally

1. Clone the repo
2. Open `index.html` in a browser

Or use a local static server:

```bash
python3 -m http.server 4173
```

Then browse to [http://localhost:4173](http://localhost:4173).
