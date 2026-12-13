# KUET MTE 2k24

Fast, multi-page student portal for **KUET Mechatronics Engineering (2k24)**—ready for **GitHub + Vercel**.

## Easy Content Editing (`assets/data.js`)
- **Add Campus Event Images**: Add a `{ title, description, image }` object to `CAMPUS_EVENTS` in `assets/data.js`.
- **Add SYS_LOG Entries**: Add a `{ name, roll, role, start, end }` object to `SYS_LOG_ENTRIES` in `assets/data.js`.
- **Update Student Info**: Edit `STUDENTS` in `assets/data.js`.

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
