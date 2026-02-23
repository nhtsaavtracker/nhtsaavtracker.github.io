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

## Pushing changes to GitHub (workflow)

Pushing is **not** automatic. After you edit the code (or data), run these in the project folder to update GitHub:

```bash
cd /path/to/nhtsaavtracker
git status                    # optional: see what changed
git add .                     # stage all changes (or git add <file> for specific files)
git commit -m "Short note describing the change"
git push
```

- **`git add .`** – stages every changed file. Use `git add index.html` (etc.) to stage only certain files.
- **`git commit -m "..."`** – saves a snapshot with your message. You must commit before pushing.
- **`git push`** – uploads your commits to GitHub. Nothing is sent to GitHub until you run this.

If you use an IDE (e.g. VS Code, Cursor), you can use its Source Control / Git UI to stage, commit, and push instead of the terminal. Deployments (e.g. Render) often **auto-deploy** when you push to the connected branch (e.g. `main`), but the push itself is always something you trigger.

## Push to an online repo (e.g. GitHub) — first-time setup

1. **Initialize git and make the first commit** (if you haven’t already):
   ```bash
   cd /path/to/nhtsaavtracker
   git init
   git add .
   git commit -m "Initial commit: NHTSA ADS incident tracker"
   ```

2. **Create a new repo on GitHub** (or GitLab, etc.):  
   Go to [github.com/new](https://github.com/new), create a repository (e.g. `nhtsaavtracker`), and **do not** add a README or .gitignore (you already have them).

3. **Add the remote and push** (replace `YOUR_USERNAME` and `YOUR_REPO` with your repo path).

   GitHub does **not** accept your account password for Git. Use one of these:

   **Option A – Personal Access Token (HTTPS)**  
   1. On GitHub: **Settings → Developer settings → Personal access tokens → Tokens (classic)** → Generate new token.  
   2. Give it a name, check **repo**, then Generate. Copy the token (you won’t see it again).  
   3. Use the token as the password when Git asks:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```
   When prompted for **Password**, paste the token (not your GitHub password).

   **Option B – SSH (no password prompt after setup)**  
   1. [Add an SSH key to your GitHub account](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/adding-a-new-ssh-key-to-your-github-account) if you haven’t.  
   2. Use the SSH remote instead:
   ```bash
   git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```

## Move to a new GitHub repo (or new account)

To push this project to a **new** GitHub repo (e.g. under a different account), keep your existing commits and only change where `origin` points:

1. **Create the new repo on GitHub** (while logged into the **new** account):  
   [github.com/new](https://github.com/new) → name it (e.g. `nhtsaavtracker`) → **do not** add a README or .gitignore → **Create repository**.

2. **In your project folder**, switch the remote to the new repo and push (use the new account’s username and repo name):
   ```bash
   cd /path/to/nhtsaavtracker
   git remote set-url origin https://github.com/NEW_USERNAME/NEW_REPO.git
   git push -u origin main
   ```
   Or with SSH:
   ```bash
   git remote set-url origin git@github.com:NEW_USERNAME/NEW_REPO.git
   git push -u origin main
   ```

3. **Sign in as the new account** when Git asks (HTTPS: use a [Personal Access Token](https://github.com/settings/tokens) for the **new** account as the password; SSH: use an SSH key [added to the new account](https://github.com/settings/keys)).

4. **Optional:** To remove the old repo from the remote list entirely and add the new one by name:
   ```bash
   git remote remove origin
   git remote add origin https://github.com/NEW_USERNAME/NEW_REPO.git
   git push -u origin main
   ```

After this, `git push` and `git pull` use the new repo. If the app is deployed (e.g. Render), reconnect the service to the new repo in the hosting dashboard.

## Deploy online (open it in a browser via a URL)

To host the app so anyone can open it at a link (e.g. `https://your-app.onrender.com`), use a free hosting service.

### Option 1: Render (free tier)

1. Go to **[render.com](https://render.com)** and sign up (or log in with GitHub).
2. Click **New +** → **Web Service**.
3. Connect your GitHub account if needed, then select your **nhtsaavtracker** repo.
4. Configure:
   - **Name:** e.g. `nhtsaavtracker`
   - **Runtime:** Node
   - **Build Command:** leave empty (or `npm install` if you add a package.json later)
   - **Start Command:** `node server.js`
   - **Instance type:** Free
5. Click **Create Web Service**. Render will build and deploy. When it’s done, you’ll get a URL like `https://nhtsaavtracker.onrender.com`.
6. Open that URL in your browser. The app will load the CSV from the repo; use **Pull Latest NHTSA Data** to refresh when you want.

**Note:** On the free tier the app may spin down after inactivity; the first visit after a while can take a few seconds to wake up.

### Option 2: Railway

1. Go to **[railway.app](https://railway.app)** and sign up with GitHub.
2. **New Project** → **Deploy from GitHub repo** → choose **nhtsaavtracker**.
3. After the repo is linked, open **Settings** for the service, add a **Start Command**: `node server.js`.
4. Under **Settings** → **Networking** → **Generate Domain** to get a public URL. Open it in your browser.
