# Team guide (JavaScript version)
Stack: React + Vite (JavaScript, HTML, CSS), Tesseract.js, JSON data, browser storage, GitHub Pages. No server.
This replaces any earlier Streamlit/Python guide.

## Rules (give this file to your AI assistant first)
1. Read the existing code first. Extend it, do not rewrite it.
2. Edit only your own files. Ask the owner (GitHub Issue) for other changes.
3. No new library, TypeScript, server or paid API without team agreement.
4. Every change has a test; `npm test` and `npm run build` must pass.
5. Unrecognised text is never "safe". Every rule has a source a person has opened.
6. No AI/LLM in the risk decision.

## Setup
Install Node.js 24, Git, VS Code.

    git clone https://github.com/rk-Priyanshi/food-risk-check.git
    cd food-risk-check
    npm ci
    npm test
    npm run dev

For every task: `git switch main`, `git pull`, `git switch -c a/short-name`, work, test, commit, `git push -u origin HEAD`, open a Pull Request.

## Owners
| Role | Files |
|---|---|
| A: label reading | `src/logic/ocr.js`, `extract.js`, `normalize.js`, `tests/text.test.js` |
| B: data and risk | `src/data/*.json`, `src/logic/kb.js`, `risk.js`, `tests/risk.test.js` |
| C: screens and deploy | `src/components/`, `App.jsx`, `style.css`, `logic/pipeline.js`, `.github/` |

A and B: add new tests in your own test file, not in `logic.test.js`.

## Fixed shapes (do not change alone)
    imageToText(file) -> Promise<string>
    parseLabel(text) -> { ingredients, contains, mayContain }
    normalize(raw, aliases) -> { raw, names, method, score }
    analyze(text, profile) -> { level, score, findings, unknown, matches }
    profile = { allergens, diet, lactose, conditions, medicines }

## Tasks
### A
1. Photograph 20 real labels and type their exact text into `docs/eval/`.
2. Record how many ingredients are read correctly and the seconds taken on a phone.
3. Compare PaddleOCR.js (`@paddleocr/paddleocr-js`) with Tesseract.js. Switch only if clearly better; only `ocr.js` should change (new library needs team agreement).
4. Try image cleanup (crop, resize, contrast) in `ocr.js`; keep what improves results.
5. Reuse one OCR worker instead of creating one per photo.

### B
1. Verify every row in `ingredients.json`; grow it from A's labels.
2. Missing now: sesame, mustard, common pulses.
3. Sesame/mustard as allergens also need a change in C's `ProfileForm.jsx`.
4. Replace the two "General dietary caution" sources and check the others.
5. Write 30 label + profile + expected-result cases.

### C
1. Turn on Pages (Settings > Pages > Source: GitHub Actions) and check the live link on phones.
2. Close the profile section once a profile is saved; show a one-line summary.
3. Friendly labels (for example "MAOI antidepressant"), bigger tap areas.
4. Photo tips, image preview, sample-label button, reset button.
5. Show a progress message while the OCR engine downloads.

## Risk method
Level = worst single finding. Score = 100 x (0.40 allergy + 0.15 diet + 0.20 drug-food + 0.10 additive + 0.15 condition), HIGH = 1, MODERATE = 0.5. Weights are our own design choice, not clinical.
