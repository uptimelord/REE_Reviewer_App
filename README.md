# REE Mastery Studio

Offline-first Philippine REE Board Exam reviewer (`4,266` verified questions across `47` packs + `18` rendered Study Guides + private `Resources` library with `Start_REE_Studio.bat` portable server), configured for **Cloudflare Workers Static Assets + Cloudflare D1 (SQLite)** on the Free Plan with automatic deploys on every `git push`.

## 1. Use Offline (Zero Setup)
Double-click `index.html` in any modern browser (or launch `Start_REE_Studio.bat` for full PDF.js / HTTP Range video & search support). Everything works 100% offline with local browser storage.

The home page counts down to the April 26–27, 2027 REE board exam in Philippine time. It shows the exam day during boards and returns to the current date afterward.

Under **Your progress**, select **Goal** to change the default 94% weighted mastery target. Choose a value from 1% to 100% with up to two decimal places.

**Practice activity** counts each question once per local day. Select a date to see how many you got right on your first try. Skips don't count. Older sessions with incomplete records show **Partial history**. Both the calendar and goal are included in progress backups and cloud sync. Clearing progress keeps your goal.

## 2. Live Deployment (Cloudflare Workers + D1 SQLite)
- **Worker config:** `wrangler.jsonc` (`main: "src/worker.js"`, static assets served from `.`, `.assetsignore` excludes server/config files, `/api/*` routed to Worker).
- **SQLite database:** Bound as `DB` (Cloudflare D1). The Worker automatically creates the tables on the first request. The schema is also in `migrations/0001_init.sql` and `migrations/0002_practice_activity.sql`.
- **Cross-device sync:** Open your live `.workers.dev` URL on any phone, tablet, or laptop → click **`Cloud Sync`** in the top bar → enter the same personal passphrase (`6+` characters) on each device → click **`Connect & sync`**.
- **Optional extra privacy lock:** Add a Worker Secret named `ACCESS_CODE` in Cloudflare Dashboard (**Settings → Variables and Secrets**) so only requests carrying that exact passphrase can read or write your D1 database.

## 3. Updating Anytime
Add or edit question packs or study guides, then push:
```powershell
git add .
git commit -m "Update reviewer content"
git push
```
Cloudflare Workers Builds automatically deploys every push within ~30 seconds.

## Reusing study guide blocks

Each file in `study_guides/` adds a guide to `window.REE_STUDY_GUIDES`. Give each section a unique `id`, a `heading`, an optional `lead`, and an ordered `blocks` array. The library finds topics by section heading, block title, table caption, formula label, and glossary term.

Copy any of these entries into a section's `blocks` array. Omit fields you don't need.

```js
[
  {
    type: "concept",
    title: "Average speed",
    body: "Use the total distance and the total elapsed time.",
    formulas: [{
      label: "Speed",
      eq: "v = \\frac{d}{t}",
      vars: [["$d$", "distance"], ["$t$", "elapsed time"]],
      steps: ["Add up the distances.", "Divide by the total time."],
      variations: ["Rearrange to find distance with $d = vt$."],
      example: "A 60 km trip in 2 hours averages 30 km/h.",
      trap: "Include stops in the elapsed time."
    }]
  },
  { type: "table", caption: "Units", headers: ["Quantity", "Unit"], rows: [["Time", "s"]] },
  { type: "alert", title: "Check units", body: "Convert minutes to seconds before using m/s." },
  { type: "deepcuts", title: "Key terms", items: [
    { term: "Speed", meaning: "Distance per unit time", application: "Trip planning", twist: "Speed has no direction." }
  ] }
]
```

Set `problemFirst: true` on the guide to enable both layouts. Add `problem`, `answer`, and optional `walkthrough` to a formula, concept, or table. The reader and print view share the renderers in `createGuideBlocks` in `app.js`. Register new block types in its `blocks` map.

## Notebook reading

Notebook mode opens to the contents and page 1 on wide screens, then shows facing pages. It switches to one page on smaller screens. Choose Single page to keep one page on a wide screen or Scroll to read the whole guide continuously. The browser remembers your choice.

Use the arrows, swipe, or select a page number. Each section starts with its full heading. On later pages, select the small section number to jump back to that heading. Printing includes all sections and solutions in every layout.

The notebook uses the same blocks as the scrolling reader. Each block gets a page. Formula groups and glossary lists get one page per entry, with their parent heading retained. Add new groups to `collectPages` in `guide-notebook.js` if they need the same treatment. The margin markers and ruling are screen styles in `guide-notebook.css`.
