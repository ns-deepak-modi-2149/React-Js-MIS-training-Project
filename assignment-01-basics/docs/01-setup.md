# Part 1 — Setting up the Development Environment

## Task 1: Installing Node.js and npm

npm (Node Package Manager) ships with Node.js, so installing Node installs both.

### Steps followed (Windows)

1. Open <https://nodejs.org> and download the **LTS** (Long-Term Support) Windows installer (`.msi`, 64-bit).
   LTS is chosen over "Current" because it is the stable line recommended for projects.
2. Run the installer and accept the defaults:
   - Accept the licence agreement.
   - Keep the default install path `C:\Program Files\nodejs\`.
   - Keep **"Add to PATH"** checked so `node` and `npm` work from any terminal.
   - (Optional) tick "Automatically install the necessary tools" — only needed for native add-ons.
3. Click **Install** → **Finish**.
4. Close and re-open the terminal (PowerShell / Command Prompt / VS Code terminal) so the new PATH is picked up.
5. Verify the installation:

   ```bash
   node -v     # e.g. v22.x.x
   npm -v      # e.g. 10.x.x
   ```

   Both commands print a version number, which confirms Node.js and npm are installed and on the PATH.

### Alternative (recommended for teams): a version manager

When different projects need different Node versions, a version manager avoids reinstalling:

```bash
# Windows: nvm-windows (https://github.com/coreybutler/nvm-windows)
nvm install lts
nvm use lts

# macOS / Linux: nvm (https://github.com/nvm-sh/nvm)
nvm install --lts
nvm use --lts
```

### Environment used for this project

| Tool | Version |
|------|---------|
| Node.js | 22.x LTS |
| npm | 10.x |
| react / react-dom | 19.x |
| react-scripts (Create React App) | 5.0.1 |

---

## Task 2: Creating the React App

```bash
npx create-react-app my-react-app
cd my-react-app
npm start
```

(For submission the project was then placed in the `assignment-01-basics` folder of the
`react-js-training` repository.)

**Why `my-react-app` and not `MyReactApp`?**
npm package names cannot contain capital letters, so `npx create-react-app MyReactApp` fails with
*"name can no longer contain capital letters"*. The project folder/package is therefore
`my-react-app`, and the **app itself is branded "MyReactApp"** (page title, `manifest.json`, and the
main heading).

### Verifying the project was created successfully

1. `create-react-app` finished with **"Success! Created my-react-app"** and created an initial git commit.
2. `npm start` opened <http://localhost:3000> and the app rendered with no errors in the browser console.
3. `npm test` — all test suites pass.
4. `npm run build` — "Compiled successfully" and a production bundle was produced in `build/`.

### Clean-up after scaffolding

Unused boilerplate was removed to keep the codebase focused:
`logo.svg`, `reportWebVitals.js` (and the `web-vitals` dependency), the default `App.test.js`,
and the default `App.css` styles.

> **Note:** Create React App is used here because the assessment asks for it. For new production
> projects the React team now recommends a framework (e.g. Next.js) or a build tool such as **Vite**
> (`npm create vite@latest`), since CRA is no longer actively maintained. The component and hook code
> in this repo works unchanged in either setup.
