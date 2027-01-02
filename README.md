# Ifra Moin — personal portfolio
A dark, developer-inspired, responsive static GitHub Pages portfolio. No backend, build system, paid API or npm dependencies.

## Update the existing GitHub Pages site
1. Extract the ZIP and open the extracted directory.
2. Go to https://github.com/IfraMoin/iframoin.github.io and select the main branch.
3. Use **Add file → Upload files**. Upload the files INSIDE the extracted directory (including the assets directory), not the directory containing index.html. Overwrite the existing matching files.
4. Commit the changes. The existing Pages configuration stays unchanged. Check Actions for the deploy, then refresh https://iframoin.github.io/.
5. If updating from a local clone, copy the extracted contents into the repository root, then run `git add .`, `git commit -m "Redesign personal portfolio"`, and `git push`.

## Preview in Windows VS Code
Open the extracted directory in VS Code. Double-click index.html, or run:
```powershell
py -m http.server 8000
```
Open http://localhost:8000. Ctrl+C stops the server.

## Customise
- index.html: profile, case studies, project, grouped technical skills, dissertation, technical note, background.
- config.js: GitHub and LinkedIn (from your CV), email, CV path, verified project repository URLs. Empty repo URLs remain hidden; add the actual public URL when available.
- styles.css: colours/layout.
- assets: existing public CV and preview, unchanged. The CV still includes its original work and coursework; only the website's featured content was curated. Replace both the PDF and image if you later revise your CV.
- Keep professional contributions at a high level and check employer disclosure policies. The multimodal health assistant is a developed system; no production deployment or validated performance metrics are claimed.
- DataPilot's browser demo uses 10 fictional rows and JavaScript, not an LLM, DuckDB or the Python verification pipeline. The 45 previously passing tests included mocked LLM responses; live-model evaluation is pending.
- Do not add planned projects, fabricated metrics or unverified repository links. The visual project gallery includes two original experimental figures from the MSc report (Figure 3.3 and Figure 5.2), not recreated or newly measured results. The accompanying copyright notice is included; verify any applicable publication restrictions before you publish.

## Included
Dark landing page, image-led selected projects, three high-level professional architecture diagrams, data-driven DataPilot result charts, two original dissertation figures, a technical note, education, awards, a dedicated six-category technical skills section and CV/contact links. The portfolio uses system font fallbacks and local image assets; no external font, image or framework dependencies. No headshot, synthetic employer metrics or fabricated research results are included.
