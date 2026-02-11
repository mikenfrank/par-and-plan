# Par & Plan — The Garage Pro

Custom indoor golf simulator consultancy landing page.

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## Deploy to Vercel (Free)

### 1. Push to GitHub
- Go to [github.com/new](https://github.com/new) and create a repo called `par-and-plan`
- Upload all these files (drag & drop works), or use git:

```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/par-and-plan.git
git push -u origin main
```

### 2. Deploy on Vercel
- Go to [vercel.com](https://vercel.com) → Sign up with GitHub
- Click **"Add New Project"** → Import your `par-and-plan` repo
- Vercel auto-detects Vite — just click **Deploy**
- Your site is live at `par-and-plan.vercel.app` in ~60 seconds

### 3. Connect Your Custom Domain
- In Vercel: **Project Settings → Domains → Add**
- Type your domain (e.g. `parandplan.com`)
- Vercel shows you DNS records — add them in your domain registrar (Namecheap, Google Domains, etc.)
- SSL is automatic. Done.

## Build for Production

```bash
npm run build
```

Output goes to `dist/` folder.
