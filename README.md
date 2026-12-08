# REE Mastery Studio

Offline-first Philippine REE Board Exam reviewer (`1,522` Python-verified questions across `26` packs + `16` rendered Study Guides), ready to deploy for free on **Cloudflare Pages + Cloudflare D1 (SQLite)** with automatic updates on every `git push`.

## 1. Use Offline (Zero Setup)
Double-click `index.html` in any modern browser. Everything works 100% offline with local browser storage.

## 2. Deploy Anywhere for Free (GitHub + Cloudflare Pages + D1 SQLite)

### Step A — Push This Folder to a New GitHub Repo
1. Create a new empty repository on GitHub (e.g., `ree-mastery-studio` — Private or Public both work on Cloudflare's Free Plan).
2. Run inside `REE_Reviewer_App`:
   ```powershell
   git remote add origin https://github.com/<YOUR-USERNAME>/ree-mastery-studio.git
   git push -u origin main
   ```

### Step B — Connect GitHub to Cloudflare Pages (Auto-Deploy on Every Push)
1. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) (Free Plan).
2. Go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick your `ree-mastery-studio` GitHub repository.
4. Use these exact build settings:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `.` *(or leave empty)*
5. Click **Save and Deploy**. Every future `git push` automatically updates your live site!

### Step C — Attach Free Cloudflare D1 (SQLite) for Cross-Device Sync
1. In the Cloudflare Dashboard, go to **Storage & Databases → D1 SQL database → Create**.
2. Name it `ree-mastery-db` and click **Create**.
3. Go back to **Workers & Pages → `ree-mastery-studio` → Settings → Bindings → Add → D1 database**:
   - **Variable name:** `DB` *(must be uppercase `DB`)*
   - **D1 database:** `ree-mastery-db`
   - Save for **Production** (and optionally Preview).
4. Trigger one redeploy (**Deployments → Retry deployment** or push any commit).
   - You do **not** even need to run SQL migrations manually — the `/api/sync` Pages Function automatically creates the SQLite tables on the first visit! *(You can also run `migrations/0001_init.sql` via the D1 Console or Wrangler anytime.)*
5. Open your live `.pages.dev` link on your phone or laptop → click **Settings → Cloud Sync (SQLite)** → type any personal passphrase (6+ characters) → click **Connect & Sync**. Use the same passphrase on every device to sync your scores, exam history, missed items, and custom question sets automatically!

### Optional Extra Privacy Lock
In **Settings → Variables and Secrets** on Cloudflare Pages, you can add a Secret named `ACCESS_CODE`. When set, only requests carrying that exact passphrase can read or write your D1 SQLite database.

## 3. Updating Later
Whenever new question packs or study guides are added to `REE_Reviewer_App`, just run:
```powershell
git add .
git commit -m "Add new review pack"
git push
```
Cloudflare Pages automatically builds and publishes the update within ~30 seconds.
