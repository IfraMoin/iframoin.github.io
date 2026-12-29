# Ifra Moin — personal portfolio
A static, responsive GitHub Pages portfolio. No backend, build system, paid API, dependencies, or npm required.

## Preview in VS Code (Windows)
Open this folder in VS Code. Double-click `index.html` or use the VS Code Live Server extension. Alternatively run:
```powershell
py -m http.server 8000
```
Then open http://localhost:8000. Use Ctrl+C to stop the server.

## Customise before publishing
- Edit `index.html` to update the profile, experience, project descriptions, metrics, and education. Review the claims against your latest CV.
- Edit `config.js` to insert your actual public GitHub, LinkedIn, repository and CV links. Empty links are hidden, not broken. A public copy of your saved CV is included in assets/Ifra-Moin-CV.pdf (personal phone number removed; email retained). Replace the PDF and page-one preview image when your CV changes. Confirm you are comfortable publishing the email address in config.js (or clear it); the phone number is intentionally omitted.
- Change the palette in the CSS :root variables. The project visualisations are original conceptual diagrams, not screenshots or research results.
- The DataPilot demo uses browser JavaScript and the existing fictional fixture. It is NOT connected to an LLM, DuckDB, or the Python repository. The real repository's 45 tests passed previously using mocked local-model responses. Add actual live-model benchmark results once measured.
- The academic project's reports are CV-reported results, not independently replicated here. No unpublished confidential Gabit materials are included. Review employer disclosure policies before publishing work details.

## Publish on GitHub Pages
Create a public repository named your actual GitHub username followed by `.github.io` for a personal homepage, or `portfolio-website` for a project site.
Upload the files **inside** this folder to the repository root (index.html must be at the root). Include .nojekyll.
In the repository navigate to Settings → Pages, select Deploy from a branch, main, / (root), and save. Once GitHub finishes publishing, use the URL shown in Settings → Pages.
Git commands (from this directory after creating an empty repository):
```
git init
git add .
git commit -m "Launch personal portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```
Do not use the placeholder remote literally. Project source repositories remain separate: add their URLs to config.js when published.

## Features
Responsive single-page layout, accessible navigation, project category filtering, expandable case studies, compact recruiter view, print profile, interactive synthetic data demo, a dedicated CV section and PDF download/view links.
