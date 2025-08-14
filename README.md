# Open Chemistry Platform (Deploy-Ready)

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-site-id/deploy-status)](https://app.netlify.com/sites/your-site-name/deploys)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/YOUR_GITHUB_USER/YOUR_REPO)

> Educational platform for literature discovery, reaction condition Q&A, molecule drawing, and spectral preview. No experimental procedures or hazardous instructions are provided.

## One-click Backend (Render Blueprint)
Click **Deploy to Render** and select the `backend` folder:
- Render will build & run a FastAPI service on the free plan.

## One-click Frontend (Netlify)
Click **Deploy to Netlify** to build the React app on the free plan.

## Auto-linking Frontend to Backend
Frontend queries `/.netlify/functions/backend-url` which:
- Returns `BACKEND_URL` if set in Netlify env; otherwise
- Uses `RENDER_SERVICE_ID` + `RENDER_API_KEY` to fetch your backend public URL from Render.

### Netlify env (Site → Settings → Environment):
- `BACKEND_URL` = `https://YOUR_BACKEND.onrender.com` (recommended)
- or
- `RENDER_SERVICE_ID` = from Render service settings
- `RENDER_API_KEY` = your Render API token

### Render (optional env):
- `UNPAYWALL_EMAIL` = you@example.com
- `OCP_CACHE_DB` = /tmp/ocp_cache.sqlite
- `OCP_CACHE_TTL` = 604800

## Local quick start (optional)
Backend:
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 10000
```
Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Pages
- **Home** — overview & disclaimer
- **Reaction Q&A** — enter reactants/reagents/conditions → get predicted outcomes + diagram (educational)
- **Molecule Drawer** — Ketcher-based drawing; copy SMILES to clipboard
- **Spectra Upload** — Upload JCAMP (.jdx) to preview contents

## License
MIT
