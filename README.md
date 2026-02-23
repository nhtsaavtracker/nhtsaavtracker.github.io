# NHTSA ADS Incident Tracker

Simple web app that loads NHTSA autonomous vehicle (ADS) incident data and shows it by Reporting Entity.

## How to run (recommended)

Browsers block direct requests to the NHTSA CSV (CORS). Use the included local server so the app can load the data:

1. Open a terminal in this folder.
2. Run: `node server.js`
3. In your browser, go to: **http://localhost:3000**
4. Click **Pull Latest NHTSA Data**.

Requires Node.js 18+ (for built-in `fetch`).

## Data in the repo (shared across the team)

When you run the app with the server and successfully pull NHTSA data, the CSV is saved into the project as:

- **`data/nhtsa-ads-incidents.csv`** – latest incident data
- **`data/last-pull-date.txt`** – date of that pull (yyyy-mm-dd)

The app uses this in two ways:

1. **On load** – If the server is running, the app first tries to load from `data/nhtsa-ads-incidents.csv`. Anyone who clones the repo and runs the server gets the same dataset without pulling again.
2. **When a pull fails** – If the live NHTSA request fails, the app falls back to the saved file in `data/`, then to the browser’s localStorage.

To share data with others:

1. Run the app with the server and click **Pull Latest NHTSA Data** so the pull succeeds at least once.
2. Commit and push the **`data/`** folder (including `nhtsa-ads-incidents.csv` and `last-pull-date.txt`).
3. Others can pull the repo and run the server; they’ll see the same data from the repo until someone runs a new successful pull and commits again.

## Push to an online repo (e.g. GitHub)

1. **Initialize git and make the first commit** (if you haven’t already):
   ```bash
   cd /path/to/nhtsaavtracker
   git init
   git add .
   git commit -m "Initial commit: NHTSA ADS incident tracker"
   ```

2. **Create a new repo on GitHub** (or GitLab, etc.):  
   Go to [github.com/new](https://github.com/new), create a repository (e.g. `nhtsaavtracker`), and **do not** add a README or .gitignore (you already have them).

3. **Add the remote and push** (replace `YOUR_USERNAME` and `YOUR_REPO` with your repo path):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```

4. **Optional – deploy**: You can later host the app (e.g. on Railway, Render, or a small VPS) by running `node server.js` and pointing the service at this repo.
