# REE Mastery Studio

Offline-first Philippine REE Board Exam reviewer (`1,522` Python-verified questions across `26` packs + `16` rendered Study Guides), configured for **Cloudflare Workers Static Assets + Cloudflare D1 (SQLite)** on the Free Plan with automatic deploys on every `git push`.

## 1. Use Offline (Zero Setup)
Double-click `index.html` in any modern browser. Everything works 100% offline with local browser storage.

## 2. Live Deployment (Cloudflare Workers + D1 SQLite)
- **Worker config:** `wrangler.jsonc` (`main: "src/worker.js"`, static assets served from `.`, `.assetsignore` excludes server/config files, `/api/*` routed to Worker).
- **SQLite database:** Bound as `DB` (Cloudflare D1). The Worker automatically creates all SQLite tables (`CREATE TABLE IF NOT EXISTS`) on the first request (`migrations/0001_init.sql` also holds the schema).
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
