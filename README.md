# Food Risk Check

A responsive, browser-based educational prototype for reviewing packaged-food labels against a locally saved profile. It provides ingredient matching and explanations. It cannot establish that a food is safe, diagnose allergies or replace professional advice.

## Run locally

Use Node.js 24.

```sh
npm ci
npm test
npm run test:ocr
npm run build
npm run dev
```

Open the local address printed by Vite. The production output is in `dist/`. GitHub Pages deployment remains configured through the existing Actions workflow.

## Using the app

1. Open **Profile** and select allergies, diet, health preferences and medicines. Changes are saved on this device. Avoid entering sensitive medical details on shared devices.
2. Open **Scan**, upload a label or use the camera picker on supported phones. Adjust the crop to include the complete ingredient list and allergen statements. Contrast enhancement is optional.
3. Extract the text, review it against the original packaging, and correct any errors before checking. Manual entry and a sample label are available if scanning fails.
4. Review the verdict, individual findings, unknown ingredients and reference links. Alternative ideas are filtered against the selected profile using the same limited ingredient engine. Check each actual product label and cross-contact warning.
5. **History** stores up to 20 label texts and verdicts in browser local storage. It can be cleared from that screen. Photos are processed locally and are not stored by the app.

## OCR

Tesseract.js runs in a browser worker. The English model, worker and WebAssembly core are served from `public/ocr/` and load when scanning is requested. No external OCR service or API key is needed. The app requires a modern browser with WebAssembly and canvas support. The initial scan loads several megabytes of assets. Camera capture depends on the device and browser.

The bundled model is the `4.0.0_best_int` file from [@tesseract.js-data/eng 1.0.0](https://www.npmjs.com/package/@tesseract.js-data/eng). The package identifies its license as MIT. The worker and core were copied from the installed Tesseract.js 6 and tesseract.js-core 6 packages. Their license files are included alongside the assets.

`npm run test:ocr` runs real Tesseract recognition against a synthetic image using the local English model. It checks for rice, milk and sesame. This exercises Node recognition with the same model, and does not measure browser or phone performance. Browser camera, crop and OCR testing on real packaging remains necessary. Accuracy may degrade with glare, curved packaging, small type or non-English labels.

## Ingredient and risk limitations

The knowledge base in `src/data/ingredients.json` is small and curated. It includes selected Indian ingredient names, sesame and mustard, and distinguishes peanuts from tree nuts. Existing profiles using the old combined nut selection are migrated on load. Oats are treated as a possible gluten cross-contact concern. Wheat and gluten selections are separate.

The rule engine remains deterministic. It checks known ingredients, declared allergens, possible cross-contact, dietary origin and a small set of general food and medicine cautions. Unknown ingredients are surfaced for review. The score uses prototype weights and is not clinically validated. Medicine rules cover broad groups and may not apply to a specific medicine. Ask a pharmacist or clinician about individual interactions. Nutrition guidance requires actual serving sizes and nutrient amounts, which this app does not calculate.

References for general guidance include [FDA food allergen labels](https://www.fda.gov/consumers/consumer-updates/have-food-allergies-read-label), [Canadian food allergen labelling](https://inspection.canada.ca/en/food-labels/labelling/industry/food-allergen-labelling), [American Diabetes Association label guidance](https://diabetes.org/food-nutrition/reading-food-labels/making-sense-food-labels) and [American Heart Association sodium guidance](https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/managing-high-blood-pressure-medications). These references do not validate the prototype’s scoring or every individual mapping. Further expert review of mappings, fuzzy matches, and medicine rules is needed before any clinical or consumer deployment.

The supplied Kaggle datasets were not imported. Their pages did not expose readable data through the available web view. Review their licenses, schemas and provenance before using a downloaded copy. No dataset coverage or accuracy claims are made.

## Evaluate labels

Prepare a JSON array following `docs/evaluation-example.json`. Each record contains an ID, the actual extracted text, human-verified canonical ingredient names, human-verified allergen keys, and optionally OCR elapsed milliseconds. Use the knowledge-base names and allergen keys consistently. Record possible cross-contact separately in your annotation notes and include it in the expected allergen set when evaluating the combined detector.

```sh
npm run evaluate -- docs/evaluation-example.json
```

The command reports per-label and aggregate true positives, false positives and false negatives, plus micro precision and recall. Ingredients and allergens are compared as unique sets. The allergen metric includes possible allergens. Analysis time is measured locally, and OCR time is reported only when supplied. The included example is synthetic.

For the planned 20–30 real labels, collect varied products and lighting conditions, retain the original photos with consent, transcribe each label independently, record OCR time on the test device, and compare the extracted text with the annotations. Keep a held-out set for checking future changes. Real-label evaluation and clinical validation remain outstanding.

## Project structure

- `src/components/` contains the scanner, photo review, profile and report screens.
- `src/logic/` contains OCR preparation, parsing, matching, assessment and evaluation.
- `src/data/` contains the ingredient knowledge base and rules.
- `tests/` contains automated tests and the synthetic OCR fixture.

