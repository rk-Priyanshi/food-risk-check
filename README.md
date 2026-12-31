<div align="center">

# 🌿 Food Risk Check

### Know what's in your food. Understand what it means for you. Make safer food choices.

A personalized food-label assessment platform that turns complex ingredient lists into clear, actionable insights based on your allergies, dietary preferences, and health-related considerations.

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=20232A)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tesseract](https://img.shields.io/badge/OCR-Tesseract.js-18794E?style=for-the-badge)
![Node](https://img.shields.io/badge/Node.js-24-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

![Status](https://img.shields.io/badge/Project%20Status-Working%20Prototype-198754?style=flat-square)
![Architecture](https://img.shields.io/badge/Architecture-Client%20Side-0E7490?style=flat-square)
![Testing](https://img.shields.io/badge/Testing-Vitest-729B1B?style=flat-square)
![Deployment](https://img.shields.io/badge/Deployment-GitHub%20Pages%20Workflow-426B58?style=flat-square)

<br />

[Explore Features](#-key-features) ·
[How It Works](#-how-it-works) ·
[Application Preview](#-application-preview) ·
[Get Started](#-getting-started) ·
[Roadmap](#-development-roadmap)

</div>

---

## 🧭 Explore the Project

| Section | Explore |
|---|---|
| 🌱 Purpose | [The Problem](#-the-problem) · [Our Solution](#-our-solution) |
| ✨ Experience | [Key Features](#-key-features) · [Workflow](#-how-it-works) · [Preview](#-application-preview) |
| 🛠️ Engineering | [Technology Stack](#-technology-stack) · [Architecture](#-project-architecture) |
| 🚀 Development | [Getting Started](#-getting-started) · [Testing](#-testing-and-evaluation) |
| 🗺️ Direction | [Roadmap](#-development-roadmap) · [Future Vision](#-future-vision) |
| 🛡️ Responsibility | [Limitations and Responsible Use](#-limitations-and-responsible-use) |
| 🤝 Community | [Contributors](#-contributors) |

---

## 🌱 The Problem

Food labels contain valuable information, but understanding them can take time and careful attention.

| Challenge | Why it matters |
|---|---|
| **Confusing ingredient names** | Ingredients may appear under technical names, abbreviations, or regional names. |
| **Overlooked allergens** | A familiar-looking product may contain an ingredient or cross-contact warning relevant to an allergy. |
| **Individual differences** | The same ingredient can have different implications depending on a person's allergies, diet, or medicines. |
| **Limited personalization** | Nutrition panels provide useful quantities, while ingredient-level concerns often require additional interpretation. |

Food Risk Check explores a more approachable way to review this information.

---

## 💚 Our Solution

Food Risk Check combines **local label reading**, **ingredient normalization**, and a **profile-aware rules engine** in a responsive web application.

Users can review a photographed or manually entered ingredient list, correct any extraction errors, and see which recognized ingredients triggered a concern.

The application brings together three pieces of information:

- **The label** — ingredients and declared or possible allergens.
- **The profile** — selected allergies, dietary preferences, health considerations, and medicines.
- **The knowledge base** — curated ingredient mappings and explainable rules.

> **Designed for transparency:** Each finding identifies the relevant ingredient and explains the rule behind it. A result with no detected conflicts does not guarantee that a product is safe.

---

## ✨ Key Features

<div align="center">

| 📷 Label Scanner | 👤 Personal Profile |
|---|---|
| Upload a label image or use the camera picker on supported devices. Crop the image, adjust contrast, and review extracted text. | Select allergies, dietary restrictions, lactose intolerance, health preferences, and selected medicine groups. |
| **Local English OCR** | **Saved on this device** |

| 🔎 Ingredient Recognition | 🧩 Personalized Assessment |
|---|---|
| Normalize known ingredients, aliases, and selected additive codes using a curated knowledge base. | Compare recognized ingredients with the selected profile using deterministic rules. |
| **Aliases and fuzzy matching** | **Explainable findings** |

| 🚦 Clear Results | 🥣 Alternative Ideas |
|---|---|
| View a prominent verdict, grouped explanations, and ingredients that could not be recognized. | See selected alternative ingredient ideas filtered through the same profile-aware engine. |
| **Grouped risk categories** | **Check every product label** |

| 🕘 Assessment History | 📱 Responsive Experience |
|---|---|
| Reopen recent label texts and verdicts from local history. Clear the history when needed. | Navigate between Home, Scan, Profile, and History using a layout adapted for smaller screens. |
| **Up to 20 recent checks** | **Mobile-friendly layout** |

</div>

<details>
<summary><strong>🔬 Explore the scanner workflow</strong></summary>

<br />

1. Choose **Upload photo** or **Use camera**.
2. Review the original image.
3. Adjust the crop to include the full ingredient list and allergen statements.
4. Optionally enable contrast enhancement.
5. Select **Extract ingredients** to run Tesseract.js.
6. Review the extracted text and correct any errors.
7. Select **Check my risk** to run the existing assessment engine.

The scanner displays OCR progress and provides manual entry when recognition fails.

English OCR assets are bundled with the application. Scanning requires a modern browser with WebAssembly and canvas support.

</details>

<details>
<summary><strong>🌾 Explore profile and ingredient coverage</strong></summary>

<br />

**Profile selections**

- Allergies include milk, egg, fish, shellfish, peanuts, tree nuts, wheat, gluten, soy, sulphites, sesame, and mustard.
- Dietary options include vegetarian and vegan preferences.
- Additional considerations include lactose intolerance, diabetes, high blood pressure, statins, warfarin, and MAOI antidepressants.

**Knowledge-base examples**

| Label term | Recognized ingredient or group |
|---|---|
| Maida, atta, suji | Wheat |
| Dahi, yogurt | Curd |
| Besan, chana | Chickpea |
| Til, gingelly, tahini | Sesame |
| Sarson, rai | Mustard |
| Badam | Almond |
| Kaju | Cashew |
| Rajma | Kidney bean |
| INS 621 | Monosodium glutamate |

Coverage is limited to the current curated mappings. Regional names and ingredients can vary by product and context.

</details>

<details>
<summary><strong>🎛️ Understand the result categories</strong></summary>

<br />

| Verdict | Meaning | Suggested action |
|---|---|---|
| 🔴 **High risk** | A high-priority conflict was detected by the current rules. | Review the ingredient and avoid relying on the result alone. |
| 🟠 **Check carefully** | A possible concern or lower-priority rule was triggered. | Check the package and the explanation before deciding. |
| 🟢 **No conflicts found** | No matching conflict was found in the limited knowledge base. | Verify the actual label and any cross-contact warnings. |
| 🟡 **Assessment incomplete** | Some text could not be assessed or no usable ingredients were found. | Correct the text or investigate unrecognized ingredients. |

The verdict reflects the highest detected finding. Unknown ingredients can also appear alongside a high or moderate verdict.

The numeric prototype score is a weighted rule summary. It has no clinical validation and does not measure the probability of an allergic reaction.

</details>

---

## 🔄 How It Works

```mermaid
flowchart TD
    A["1 · Set up food profile"] --> B["2 · Upload a label or enter text"]
    B --> C{"Photo or text?"}
    C -->|Photo| D["Crop and prepare image"]
    D --> E["Extract text with Tesseract.js"]
    E --> F["3 · Review and correct ingredients"]
    C -->|Text| F
    F --> G["4 · Normalize ingredient names"]
    G --> H["Compare with profile and knowledge base"]
    H --> I["5 · Apply deterministic risk rules"]
    I --> J["6 · Display verdict and explanations"]
    J --> K["Review alternative ideas and history"]

    classDef mint fill:#E0F2E4,stroke:#39875A,color:#17462B;
    classDef green fill:#22764C,stroke:#185C39,color:#FFFFFF;
    classDef neutral fill:#F1F6F2,stroke:#79A388,color:#254734;
    class A,B,F mint;
    class C,D,E,G,H,I neutral;
    class J,K green;
```

### Example assessment

Consider this sample ingredient list

```text
Ingredients: whole wheat flour, sugar, skimmed milk powder,
sesame seeds, salt. May contain peanuts.
```

For a profile with a milk allergy, the engine can flag skimmed milk powder as a high-priority allergy finding.

If sesame or peanut allergies are also selected, their corresponding findings can be shown with the appropriate distinction between an ingredient and a possible cross-contact statement.

The final report also identifies unrecognized text when applicable.

---

## 🖼️ Application Preview

The gallery below is reserved for actual screenshots of Food Risk Check.

| Preview | What to capture |
|---|---|
| **Home** | The welcome screen with Scan food and profile navigation |
| **Scanner** | A label photo with the crop controls and OCR preview |
| **Profile** | Allergy and dietary selection controls |
| **Results** | A verdict with grouped ingredient explanations |
| **History** | Recent assessments and the review action |

<!--
SCREENSHOT GALLERY

Add real screenshots to docs/images/ when available.

Suggested filenames:
- docs/images/home.png
- docs/images/scanner.png
- docs/images/profile.png
- docs/images/results.png
- docs/images/history.png

Replace this comment with the following gallery after adding the files.

<table>
  <tr>
    <td align="center">
      <img src="docs/images/home.png" width="420" alt="Food Risk Check home screen" />
      <br /><strong>Home</strong>
    </td>
    <td align="center">
      <img src="docs/images/scanner.png" width="420" alt="Photo scanner and crop preview" />
      <br /><strong>Scanner</strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/images/profile.png" width="420" alt="Personal allergy and diet settings" />
      <br /><strong>Profile</strong>
    </td>
    <td align="center">
      <img src="docs/images/results.png" width="420" alt="Personalized assessment results" />
      <br /><strong>Assessment</strong>
    </td>
  </tr>
</table>

<img src="docs/images/history.png" width="420" alt="Recent assessment history" />
-->

<details>
<summary><strong>📸 Add screenshots to this gallery</strong></summary>

<br />

1. Run the application locally.
2. Capture the Home, Scan, Profile, Results, and History screens using sample data.
3. Save the images in `docs/images/`.
4. Replace the commented gallery above with the supplied HTML.
5. Check the rendered README on GitHub.

Use example profiles and labels to avoid publishing personal health information.

</details>

### 🚀 Try it locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

The repository includes a GitHub Pages deployment workflow. A verified public deployment URL has not been supplied, so a live-demo link is not advertised here.

---

## 🛠️ Technology Stack

<div align="center">

| Layer | Technology | Responsibility |
|---|---|---|
| 🎨 Interface | React 19 | Interactive screens and application state |
| ⚡ Build | Vite 7 | Local development and production bundling |
| 📜 Language | JavaScript ES Modules | Application logic and reusable modules |
| 🎨 Styling | CSS | Responsive layouts, visual states, and transitions |
| 📷 OCR | Tesseract.js 6 | Local English text recognition |
| 🖼️ Image processing | Canvas API | Cropping, resizing, and contrast adjustment |
| 🧠 Assessment | Custom JavaScript rules | Ingredient matching and profile-based findings |
| 📚 Knowledge base | JSON | Ingredient aliases, allergen mappings, and rules |
| 💾 Storage | Browser localStorage | Profiles and recent assessments |
| 🧪 Testing | Vitest | Automated logic tests |
| 🚢 Automation | GitHub Actions | Test, build, and Pages deployment workflow |

</div>

### Architecture at a glance

```text
Browser
 ├── React interface
 ├── Canvas image preparation
 ├── Tesseract OCR worker
 ├── Ingredient matching and risk engine
 └── Local browser storage
```

The application currently runs on the client side. It does not require a backend server, external OCR API, account system, or database service.

---

## 🗺️ Development Roadmap

### ✅ Currently Implemented

| Feature | Status |
|---|---|
| Responsive home and navigation | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |
| Photo upload and camera picker | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |
| Crop and contrast controls | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |
| Local English OCR and editable text | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |
| Allergy and dietary profiles | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |
| Curated ingredient matching | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |
| Grouped risk explanations | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |
| Profile-filtered alternative ideas | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |
| Sample label and clear controls | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |
| Local assessment history | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |
| Evaluation command | ![Done](https://img.shields.io/badge/Implemented-198754?style=flat-square) |

### 🟡 In Progress

No active work items are tracked in this README at present.

### 🔭 Planned Enhancements

- [ ] Evaluate OCR accuracy using 20–30 real packaged-food labels.
- [ ] Test camera capture and cropping across mobile devices.
- [ ] Improve recognition for glare, curved packaging, and small print.
- [ ] Expand Indian ingredient names and regional aliases.
- [ ] Review allergen mappings and cross-contact interpretation with qualified experts.
- [ ] Improve ingredient interaction coverage and explanation quality.
- [ ] Expand alternative suggestions with stronger product-level evidence.
- [ ] Validate health-related rules and review prototype scoring.
- [ ] Assess additional OCR languages.
- [ ] Add broader browser-level and accessibility testing.

These items are proposed improvements. Completion depends on testing, evidence, and available project resources.

---

## 🏗️ Project Architecture

### Repository structure

```text
food-risk-check/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── public/
│   └── ocr/
│       ├── eng.traineddata.gz
│       ├── worker.min.js
│       ├── tesseract-core-lstm.wasm.js
│       └── LICENSE-*.txt
│
├── src/
│   ├── components/
│   │   ├── PhotoReview.jsx
│   │   ├── ProfileForm.jsx
│   │   ├── Report.jsx
│   │   └── Scanner.jsx
│   │
│   ├── data/
│   │   ├── ingredients.json
│   │   └── rules.json
│   │
│   ├── logic/
│   │   ├── alternatives.js
│   │   ├── evaluation.js
│   │   ├── extract.js
│   │   ├── kb.js
│   │   ├── normalize.js
│   │   ├── ocr.js
│   │   ├── photo.js
│   │   ├── pipeline.js
│   │   └── risk.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
│
├── scripts/
│   ├── evaluate.js
│   └── test-ocr.js
│
├── tests/
│   ├── fixtures/
│   │   └── synthetic-label.png
│   ├── evaluation.test.js
│   ├── knowledge.test.js
│   ├── logic.test.js
│   └── photo.test.js
│
├── docs/
│   ├── evaluation-example.json
│   └── TEAM_GUIDE.md
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Responsibilities

<details>
<summary><strong>🎨 Interface layer</strong></summary>

<br />

| File | Responsibility |
|---|---|
| `App.jsx` | Navigation, profile persistence, and assessment history |
| `Scanner.jsx` | Image selection, OCR progress, editable text, and assessment actions |
| `PhotoReview.jsx` | Image preview, crop controls, and contrast adjustment |
| `ProfileForm.jsx` | Allergy, diet, health, and medicine selections |
| `Report.jsx` | Verdict, findings, references, and alternative ideas |
| `style.css` | Responsive layouts and visual styling |

</details>

<details>
<summary><strong>🧠 Processing and assessment layer</strong></summary>

<br />

| Module | Responsibility |
|---|---|
| `ocr.js` | Run Tesseract recognition and report progress |
| `photo.js` | Calculate crop bounds and prepare image pixels |
| `extract.js` | Parse ingredients, contains statements, and may-contain statements |
| `normalize.js` | Match label terms to known ingredient names |
| `kb.js` | Build ingredient and alias lookup maps |
| `risk.js` | Evaluate profile conflicts and generate findings |
| `pipeline.js` | Connect parsing, normalization, and assessment |
| `alternatives.js` | Filter curated alternative ideas against the selected profile |
| `evaluation.js` | Calculate ingredient and allergen matching metrics |

</details>

<details>
<summary><strong>📚 Data and testing layer</strong></summary>

<br />

- `ingredients.json` holds ingredient names, aliases, allergen information, tags, and dietary origin.
- `rules.json` holds rule triggers, severity levels, explanations, and reference links.
- `tests/` covers parsing, matching, risk levels, crop bounds, and evaluation.
- `scripts/` provides repeatable OCR and evaluation commands.
- `public/ocr/` contains the local English OCR assets and license notices.

</details>

---

## 🚀 Getting Started

### Prerequisites

- Node.js 24
- npm
- A modern browser with canvas and WebAssembly support
- Git if cloning the repository

### 1. Open the project

Clone the repository from its GitHub page or open the existing project folder.

```bash
cd food-risk-check
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

Open the address displayed in your terminal.

### 4. Explore the app

1. Open **Profile** and choose example preferences.
2. Open **Scan**.
3. Select **Try a sample label**.
4. Select **Check my risk**.
5. Explore the findings and recent history.

### Available commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm test` | Run the automated test suite |
| `npm run test:ocr` | Run local OCR recognition on the synthetic fixture |
| `npm run build` | Generate the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run evaluate -- <file>` | Evaluate annotated label data |

<details>
<summary><strong>📦 Production build</strong></summary>

<br />

```bash
npm run build
npm run preview
```

Vite writes the production files to `dist/`.

The configuration uses a relative base path to support deployment under a GitHub Pages repository path.

</details>

---

## 🧪 Testing and Evaluation

### Automated tests

```bash
npm test
```

The current test suite includes checks for

- Ingredient parsing and label statements.
- Known aliases and approximate matches.
- Allergy and dietary risk rules.
- Sesame, mustard, peanut, and tree-nut matching.
- Crop coordinate bounds.
- Alternative filtering.
- Evaluation metric calculations.

The tests use Vitest.

### Real OCR smoke test

```bash
npm run test:ocr
```

This command runs Tesseract against a synthetic label image using the bundled English model.

The test checks recognition of rice, milk, and sesame.

It exercises local Node.js recognition. It does not establish mobile OCR accuracy or camera reliability.

### Evaluate annotated labels

```bash
npm run evaluate -- docs/evaluation-example.json
```

The example file uses the following structure

```json
[
  {
    "id": "synthetic-example",
    "extractedText": "Ingredients: rice, milk powder, sesame seeds.",
    "expectedIngredients": ["rice", "milk", "sesame"],
    "expectedAllergens": ["milk", "sesame"],
    "ocrMs": null
  }
]
```

The evaluator compares recognized ingredient and allergen sets against human-verified annotations.

| Metric | Interpretation |
|---|---|
| **True positives** | Expected items correctly detected |
| **False positives** | Detected items absent from the annotation |
| **False negatives** | Expected items missed by the detector |
| **Precision** | Share of detections that match the annotation |
| **Recall** | Share of expected items that were detected |
| **Analysis time** | Local time spent parsing and matching |
| **OCR time** | Recorded recognition time, when supplied |

The allergen metric combines direct and possible allergens. Review those categories separately when assessing real-world consequences.

<details>
<summary><strong>📋 Plan a real-label evaluation</strong></summary>

<br />

For the planned 20–30 packaged-food labels

1. Collect photos from varied product types and lighting conditions.
2. Transcribe each ingredient list and allergen statement independently.
3. Record the OCR output before correcting it.
4. Measure recognition time on the device used.
5. Annotate canonical ingredients and allergens.
6. Run the evaluation command on the annotated dataset.
7. Review missed allergens and false detections individually.
8. Keep a held-out set for future comparisons.

The included example and OCR fixture are synthetic. A real packaged-label evaluation has yet to be completed.

</details>

---

## 📚 Knowledge Base and References

The current knowledge base is curated in JSON and includes selected Indian ingredient names, common allergens, additive codes, and dietary-origin tags.

General references used for guidance include

- [FDA — Have Food Allergies? Read the Label](https://www.fda.gov/consumers/consumer-updates/have-food-allergies-read-label)
- [Canadian Food Inspection Agency — Food Allergen Labelling](https://inspection.canada.ca/en/food-labels/labelling/industry/food-allergen-labelling)
- [American Diabetes Association — Reading Food Labels](https://diabetes.org/food-nutrition/reading-food-labels/making-sense-food-labels)
- [American Heart Association — Managing High Blood Pressure](https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/managing-high-blood-pressure-medications)
- [NIH — Vitamin K and Warfarin](https://ods.od.nih.gov/factsheets/VitaminK-HealthProfessional/)
- [FDA — Grapefruit and Some Drugs](https://www.fda.gov/consumers/consumer-updates/grapefruit-juice-and-some-drugs-dont-mix)
- [MedlinePlus — Tranylcypromine](https://www.medlineplus.gov/druginfo/meds/a682088.html)

These references support general context. They do not validate every ingredient mapping or the prototype's scoring system.

---

## 🛡️ Limitations and Responsible Use

> **Food Risk Check is an educational decision-support prototype.** It cannot diagnose allergies, establish that a product is safe, or replace advice from a qualified healthcare professional.

### Important considerations

- **Always check the actual packaging.** Ingredients and manufacturing practices can change.
- **Review OCR output.** Glare, small text, curved packaging, and poor image quality can cause reading errors.
- **Treat cross-contact carefully.** A label may contain warnings that the current parser misses.
- **Recognize limited coverage.** Unknown or ambiguous ingredients require manual review.
- **Avoid clinical interpretation of scores.** The prototype score uses design weights without clinical validation.
- **Discuss medicine interactions with a pharmacist.** Broad medicine groups do not capture every individual interaction.
- **Use nutrition information appropriately.** Diabetes and blood-pressure cautions do not calculate nutrient quantities or individualized targets.
- **Check alternatives individually.** Suggested ideas depend on a limited set of ingredient assumptions and cannot establish product safety.

### Privacy

Photos are processed locally by the application. Profiles and up to 20 recent assessments are stored in browser local storage.

Avoid entering sensitive medical information on shared devices. Clearing browser storage may remove saved profiles and history.

---


### Contributing to the project

1. Review `docs/TEAM_GUIDE.md` for module responsibilities.
2. Create a focused branch for the change.
3. Add tests for new behavior.
4. Run `npm test` and `npm run build`.
5. Run `npm run test:ocr` when changing OCR assets or recognition behavior.
6. Open a pull request describing the change and its limitations.

For new ingredient or health-related rules, include supporting references and identify any assumptions.

---

## 🔭 Future Vision

Food labels should be easier to understand, especially for people navigating allergies, dietary restrictions, and complex ingredient lists.

Food Risk Check aims to make that information more accessible through

- **Clarity** — understandable ingredient-level explanations.
- **Personalization** — findings relevant to the user's selected profile.
- **Transparency** — visible rules, references, and uncertainty.
- **Accessibility** — a responsive experience across devices.
- **Evidence** — measurable testing and careful review of mappings.

The next milestone is real-label evaluation and independent review of the knowledge base. Those steps will help determine where the prototype performs well and where further work is needed.

---

<div align="center">

### 🌿 Food Risk Check

**Read the label. Review the ingredients. Understand the findings.**

[↑ Back to top](#-food-risk-check)

![Built with React](https://img.shields.io/badge/Built%20with-React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Local OCR](https://img.shields.io/badge/Local%20OCR-Tesseract.js-18794E?style=flat-square)
![Prototype](https://img.shields.io/badge/Status-Educational%20Prototype-438A5E?style=flat-square)

</div>
