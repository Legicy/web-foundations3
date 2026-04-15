## Demo App (MiniBook)

Simple Facebook-style feed for teaching server + client concepts.

### Features
- **Bun** native server ([Bun.serve](https://bun.com/docs/runtime/http/server)), [bun:sqlite](https://bun.com/docs/runtime/sqlite), [Bun.password](https://bun.com/docs/api/hashing), [cookies](https://bun.com/docs/runtime/http/cookies)
- Login via demo account
- Create posts, reply, like
- Tailwind UI with light/dark mode

### Setup
1. Install [Bun](https://bun.sh) (no npm dependencies).
2. Start the server:
   - `bun run dev` or `bun --watch server.js`
3. Open `http://localhost:3000`

### Demo account
- Username: `demo`
- Password: `password` (override with `DEMO_PASSWORD`)

### Environment
Copy `.env.example` to `.env` if you want to customize values.

### Deploy on Render

This app uses **Bun** (`bun run start`) and SQLite. Render’s [Node runtime](https://docs.render.com/docs/native-runtimes) includes **Bun** when you set a Bun version (e.g. `.bun-version`) or add a lockfile—see [Setting your Bun version](https://docs.render.com/docs/bun-version).

1. **Connect the repo** in the [Render Dashboard](https://dashboard.render.com/) and use **Blueprint** (or create a **Web Service** manually).
2. **Whole workshop vs. this app alone:** To deploy the full workshop repo, use the root `render.yaml` and set Render’s **Root Directory** to the workshop `demo-app/` (or to this exercise folder if that matches how you host it). To deploy **only** MiniBook, put this folder in its own repo and set **Root Directory** to `.`.
3. **Build command:** `bun install`  
   **Start command:** `bun run start`
4. **Environment:** Render sets `PORT` automatically. Optionally set `DEMO_PASSWORD` in the dashboard.
5. **SQLite persistence:** The filesystem on a web service is [ephemeral](https://docs.render.com/deploys#ephemeral-filesystem) unless you attach a **persistent disk** (paid plans). Without a disk, `demo.sqlite` is recreated when the instance restarts. To keep the DB across deploys:
   - Add a disk (e.g. mount path `/data`) in the service settings.
   - Set `DB_PATH=/data/demo.sqlite` (or another path under the mount).
6. **Uploaded avatars** live under `public/uploads/` in the app tree; they are also lost on redeploy unless you store them on a disk or external storage (e.g. R2/S3). For a teaching demo, ephemeral data is often fine.

If you are not using Blueprints, create a **Web Service**, choose **Node**, set **Root Directory** to `.` when this MiniBook tree is the repo root, and use the build/start commands above.
