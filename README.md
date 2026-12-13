# KUET MTE 2k24

Fast, multi-page student portal for **KUET Mechatronics Engineering (2k24)**—ready for **GitHub + Vercel**.

## Easy Content Editing (Separate Files per Section)
- **`assets/campus-data.js`**: Add new `{ title, description, image, pinned }` objects to the **bottom** of `CAMPUS_EVENTS` (the last-added post shows **first**). Set `pinned: true` on 1–2 posts to keep them pinned at the top.
- **`assets/mates-data.js`**: Edit student names, rolls, Imgur photos, Facebook links, or emails in `STUDENTS`.
- **`assets/sys-log-data.js`**: Add or update CR / ACR terms in `SYS_LOG_ENTRIES`.
- **`assets/home-data.js`**: Edit Home page hero text, memory blocks, and core cards.
- **`assets/soon-data.js`**: Edit the Coming Soon section text.

## Deploy to Vercel via GitHub
```bash
git init
git add .
git commit -m "feat: KUET MTE 2k24 portal"
git branch -M main
git remote add origin https://github.com/<your-username>/kuet-mte-2k24.git
git push -u origin main
```
Import the repo at [vercel.com/new](https://vercel.com/new) (Framework Preset: **Other**) and click **Deploy**.
