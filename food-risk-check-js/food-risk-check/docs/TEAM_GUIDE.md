# Who owns what
- A: `src/logic/ocr.js`, `extract.js`, `normalize.js`
- B: `src/data/*.json`, `src/logic/kb.js`, `risk.js`
- C: `src/logic/pipeline.js`, `src/components/`, `App.jsx`, deployment

Rules: every change has a test; unrecognised text is never "safe"; every rule has a source you have opened.

# Next tasks
- A: measure OCR on 20 real labels; try image cleanup; handle "does not contain" (now a false HIGH).
- B: verify every data row; add sesame and mustard; replace the two placeholder sources.
- C: sample-label button, UI tests, test on real phones.
