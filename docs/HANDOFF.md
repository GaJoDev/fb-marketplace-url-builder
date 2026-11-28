# Project Referral & Context: `fb-marketplace-url-builder`

## 1. Project Overview & Links
* **Repository:** `https://github.com`
* **In-Browser Editor:** `https://vscode.dev`
* **Live Site (GitHub Pages):** `https://github.io`
* **Purpose:** A lightweight web tool to construct custom Facebook Marketplace search URLs with filters for area, radius, keywords, price range, listing age, condition, exact match, and free items.

---

## 2. Current Repository Structure
The project was refactored from a single-file prototype into a modular, three-layer vanilla web app:

```text
fb-marketplace-url-builder/
├── docs/
│   └── RULES.md       # Project guardrails & AI commit conventions
├── index.html         # Semantic HTML form structure only
├── style.css          # Extracted CSS rules with learning comments
└── script.js          # Extracted URL-building logic & DOM event listeners
```

---

## 3. Non-Negotiable Project Rules (`docs/RULES.md`)
When assisting with this repository, strictly follow these rules:
1. **Tech Stack:** Vanilla HTML, CSS, and JavaScript only. No external libraries or frameworks.
2. **Logic Preservation:** Preserve 100% of existing URL-building logic and Facebook Marketplace parameters unless explicitly instructed.
3. **Surgical Edits:** Only modify the exact files specified in the current task. Never rewrite untouched code.
4. **Learning Focus:** Add brief, plain-English comments explaining *why* code works.
5. **Communication Style:** Keep instructions short, clear, and one small step at a time—avoid walls of text.
6. **Git Provenance:** End every commit message with standard Git trailers:
   ```text
   type(scope): short description

   Co-authored-by: <ModelName> <noreply@...>
   Audited-by: GaJoDev
   ```

---

## 4. Technical Notes & Known Issues
* **URL Clipboard Truncation Fix:** In `script.js`, the base URL is intentionally concatenated (`'https://facebook.com' + '/marketplace/'`) to prevent browser/clipboard auto-shortening from stripping `/marketplace/` during copy-paste.
* **Known Bug / Pending Fix:** In `index.html`, the `<select id="marketplaceId">` dropdown still contains dummy placeholder IDs for **Bath** (`123456789012345`) and **Weston-super-Mare** (`234567890123456`), while Bristol (`108700782494847`) and Keynsham (`108132799207869`) use real IDs.

---

## 5. Backlog / Next Steps
* [ ] **Fix Placeholder Area IDs:** Replace dummy Marketplace IDs for Bath and Weston-super-Mare in `index.html`.
* [ ] **Feature Expansion:** Add new search filters (e.g., sort order, delivery method, or custom area ID input) one modular chunk at a time.
* [ ] **README:** Update `README.md` with basic usage instructions and a link to the live GitHub Pages site.
