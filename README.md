# Ring Schedule — Revision 2

A weekly boxing training schedule, from beginner to advanced. Static site, no build step, no framework — just HTML, CSS, and JS.

**Live demo:** none yet — see deployment steps below.

## What's inside

Three sections, switchable from the top nav:

**Programs**
- **Three training levels** (Blue / Gold / Red corner): Beginner, Intermediate, Advanced
- Each level has a full **Monday–Sunday weekly template** with workout type, duration, focus, and drills
- **Progress tracking** — tap the stamp on any day to mark it complete. Saved in your browser (`localStorage`), so it's private to you and persists between visits
- **Weekly scorecard** showing rounds completed vs. total training days
- **Reset Week** button to clear progress and start a new week

**Move Library** *(new in Revision 2)*
- A reference set of ~30 drills across Punches, Defense, Footwork, Conditioning, and Core & Strength
- Each drill has a small **looping animated icon** (a CSS-animated stick figure) showing the shape of the movement, plus a one-line explanation
- Filter by category or search by name

**Plan My Week** *(new in Revision 2)*
- A 7-day planner — add any drill from the library to any day
- Saved in your browser (`localStorage`), separate from the Programs progress
- **Clear Plan** button to wipe it and start fresh

## File structure

```
boxing-schedule/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Run it locally

No build tools needed. Either:

- Open `index.html` directly in a browser, or
- Serve it locally, e.g. `python3 -m http.server` from this folder, then visit `http://localhost:8000`

## Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g. `ring-schedule`).
2. Push this folder's contents to the repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Ring Schedule"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In the repo on GitHub: **Settings → Pages → Build and deployment → Source**, select **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. GitHub will publish the site at `https://<your-username>.github.io/<your-repo>/` within a minute or two.

## Customizing the schedule

All workout content lives in one place: the `SCHEDULE` object at the top of `js/app.js`. Each level has a `days` array of 7 entries (`day`, `type`, `duration`, `focus`, `items`). Edit the text there to adjust exercises, durations, or add your own notes — no other file needs to change.

## Notes

- This is a general training template, not medical or coaching advice. Check with a doctor before starting a new program, and train sparring or high-intensity days with a qualified coach.
- Progress data is stored only in the visiting browser's `localStorage` — there's no backend or account system, so it won't sync across devices.
