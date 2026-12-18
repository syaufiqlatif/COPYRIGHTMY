# CopyrightMY
Malaysian Copyright Duration Calculator | Version 4.5

Concept and legal framework: Dr. Mohd Syaufiq Abdul Latif.
Independent educational and research project; not legal advice and not an official service or endorsement of any organisation.

## Use the calculator
Open the deployed website in a normal browser with JavaScript enabled. First select Malaysian work (default), foreign work, or not sure. For foreign works, the optional country, basis of qualification and verified foreign last day appear when relevant. The in-form UK example can fill and calculate a sample book. Then choose By category of work (seven work categories) or By category of right / special case (four choices: government/qualifying bodies, anonymous/pseudonymous publication, performers’ rights, equitable remuneration), then select the specific category, enter the requested dates or years, leave the status-check date at today or change it to another date, and press Calculate. For literary, musical or artistic works (including photographs), the number of authors defaults to one. Select 2–10 or More than 10 (up to 100), or Joint authors — number unknown. Enter each author’s status and death date, or use only the last surviving author’s details if known. The last surviving author determines the term. No names are required. Posthumous publication is covered by the publication question under literary, musical or artistic works; select First published after death to calculate under s 17(2). Choose Artistic work > Photograph for photographs; artistic subtypes are grouped under artistic works. The calculator counts the 50-year period from 1 January of the next year, with an explanation of the Berne Convention approach for section 17(1). The result shows an estimated term, provision, formula, explanation and cautions. BM/EN changes the language; the theme button toggles light/dark. Use Copy, Export TXT, or Print / PDF. The app runs locally without external scripts, server storage, or API keys. Foreign expiry is entered manually; where copyright subsists solely through the 1990 Regulations, Regulation 5 compares the Malaysian estimate and verified foreign last day and uses the earlier. Unknown origin, qualification or foreign expiry yields a conditional reference, not a definitive expiry. Independent qualification under the Act does not automatically trigger Regulation 5. Special government/performer/remuneration categories are not automatically compared.

## Publish on GitHub Pages
1. Sign in at https://github.com/new and create a **public** repository named `copyrightmy` (add README to initialise the main branch if desired).
2. Extract the ZIP. At the repository root, choose Add file > Upload files. Upload `index.html`, `engine.js`, `app.js`, `README.md`, `LEGAL-METHODOLOGY.md`, `TEST-RESULTS.txt` and `.nojekyll` (optional). Commit changes to `main`. Do not upload the ZIP itself or an enclosing folder. The tests folder is optional.
3. Open Settings > Pages. Under Build and deployment choose Deploy from a branch, then `main`, `/ (root)`, Save.
4. GitHub will display the URL when deployment succeeds. Open that exact URL in Safari/Chrome and test a film first published in 2000; expected last day 31 December 2050. Verify the URL before sharing it.
5. To grant ChatGPT repository access, use https://github.com/apps/chatgpt-codex-connector/installations/select_target and select the account and `copyrightmy` repository. The repository must exist first.

GitHub docs: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site and https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Maintain the application
`engine.js` contains pure calculation logic and bilingual messages. `app.js` handles form fields, translations, results, exports and theme. `index.html` contains the layout and CSS. Update the legal source and methodology when Act 332 changes. Run `node tests/engine.test.js` before publishing. Browser checks use Python Playwright + Chromium; change the executable path in `tests/browser_test.py` if needed. It embeds the same source scripts in a browser test document; no public host is tested. Physical iOS Safari and Android Chrome remain untested. Review the exact legal boundaries and historical rules with a legal expert.


