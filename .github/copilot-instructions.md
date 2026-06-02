## Quick orientation for AI coding agents

This repository contains three small projects under the same workspace root:
- `calculator-app/` — TypeScript + Vite frontend (UI for a calculator)
- `fastapi_app/` — minimal FastAPI service (single endpoint)
- top-level Java example (`Hello.java`)

Target: help a human dev get the app running, make safe changes, and follow project conventions.

Important files and why they matter
- `calculator-app/package.json` — contains scripts: `dev` (vite), `build`, `preview`, and `test` (jest). Use this to start the frontend.
- `calculator-app/src/index.html` (or `calculator-app/index.html`) — Vite entry; ensure an index exists at the project root inside `calculator-app` so Vite serves correctly.
- `calculator-app/src/index.ts`, `calculator-app/src/components/Calculator.ts`, `calculator-app/src/utils/math.ts`, `calculator-app/src/styles.css` — core frontend source. Use these to find UI logic, math helpers, and styling.
- `fastapi_app/main.py` — single FastAPI app; use a Python virtualenv and `uvicorn` to run.
- `Hello.java` — small Java program at repository root; compile with `javac` and run with `java`.

How to run (developer workflows)
- Frontend (local dev with Vite):
  - cd `calculator-app`
  - `npm install` (if not yet installed)
  - `npm run dev` (runs `vite`) or `npx vite`
  - Open the system browser at the Vite URL (usually `http://localhost:5173`). Do NOT use VS Code's restricted webview — it will raise `chrome-error://chromewebdata`.

- Backend (FastAPI):
  - cd `fastapi_app`
  - `python3 -m venv .venv && source .venv/bin/activate`
  - `pip install -r requirements.txt` (or `pip install fastapi uvicorn[standard]` if requirements missing)
  - `python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000`
  - Test: `curl http://127.0.0.1:8000/` and open `http://127.0.0.1:8000/docs`.

- Java example:
  - cd repository root (where `Hello.java` lives)
  - `javac Hello.java`
  - `java Hello` (or `java Hello 2 + 3` for single-expression evaluation if implemented)

Project-specific conventions and patterns
- The frontend uses Vite + TypeScript. The app expects a top-level `index.html` inside `calculator-app/` that loads `/src/index.ts` via `<script type="module">`.
- `package.json` in `calculator-app` should contain a `dev` script that runs `vite` — if missing, add via `npm set-script dev "vite"`.
- Tests use Jest + ts-jest. Run `npm test` from `calculator-app`.
- Python backend is purposely minimal and isolated in `fastapi_app/`. Prefer using a virtualenv per project.

Integration points and gotchas
- The frontend and backend are loosely coupled (no automatic proxy). If you need CORS or proxying, either:
  - add a Vite proxy in `vite.config.*` to forward `/api` to the FastAPI host, or
  - enable CORS in FastAPI for local dev.
- Vite serves from `calculator-app` root — if `index.html` is missing the dev server will run but the page will be blank/404. Ensure `index.html` exists and references `/src/index.ts`.
- Don't run npm commands from the repository root; run them inside `calculator-app` (where `package.json` lives). ENOENT errors for `package.json` come from wrong working dir.

Examples (concrete snippets)
- Start frontend:
  - `cd /Users/jana/Desktop/Java/calculator-app && npm install && npm run dev`
- Add dev script from terminal (if missing):
  - `cd calculator-app && npm set-script dev "vite"`
- Create FastAPI files quickly:
  - `main.py` minimal example:
    ```py
    from fastapi import FastAPI
    app = FastAPI()
    @app.get('/')
    def read_root():
        return {'message': 'Hello from FastAPI'}
    ```

What an AI agent should do when making edits
- Keep changes scoped to one project at a time (frontend vs backend vs Java). Update or create `package-lock.json` / `package.json` only inside `calculator-app`.
- When changing CSS or TS files, prefer non-breaking visual tweaks and note how Vite hot-reloads. Mention commands to restart dev server if necessary.
- If adding a new dependency, update `package.json` and prefer using `npm install <pkg> --save(-dev)` from inside `calculator-app`.

Where to look for follow-up information
- `calculator-app/package.json` — scripts and devDependencies.
- `calculator-app/src/` — primary UI logic and styles.
- `fastapi_app/main.py` and `fastapi_app/requirements.txt` — backend.
- top-level `Hello.java` — Java example.

If anything here is unclear, tell me which area (frontend, backend, or Java) and I will expand examples or add exact file edits/commands.
