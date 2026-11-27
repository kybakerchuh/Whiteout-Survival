# Whiteout Survival: Algebra 1 OST

An arctic survival action game powered by real Ohio State Test (OST) Algebra 1 practice problems, 3D PBR characters & camp structures, and full offline/cloud mastery tracking.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Publish on GitHub Pages

1. Push this repository to GitHub (`main` or `master` branch).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included workflow builds `dist/` with relative asset paths (`base: './'`) and deploys automatically.

> **Optional Google Sign-In on GitHub Pages:** The game runs and saves OST mastery locally in any browser without signing in. To also enable Google Sign-In & Cloud Leaderboard on your `*.github.io` URL, add `<your-username>.github.io` under **Firebase Console → Authentication → Settings → Authorized domains**.
