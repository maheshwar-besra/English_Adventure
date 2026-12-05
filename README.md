<div align="center">
  <img src="./assets/logo.png" alt="E4A Study Class Logo" width="110" height="110" style="border-radius: 50%;" />
  <h1>E4A Study Class · Interactive English Grammar</h1>
  <p><strong>Education for All — Learn English Grammar interactively with Hindi (हिन्दी) &amp; Odia (ଓଡ଼ିଆ) support</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Lessons-39%20Interactive-2F6BFF?style=for-the-badge" alt="39 Interactive Lessons" />
    <img src="https://img.shields.io/badge/Levels-Basic%20%7C%20Intermediate%20%7C%20Advanced-0E9F8A?style=for-the-badge" alt="3 Levels" />
    <img src="https://img.shields.io/badge/Languages-English%20%2B%20हिन्दी%20%2B%20ଓଡ଼ିଆ-E07A16?style=for-the-badge" alt="Trilingual Support" />
    <img src="https://img.shields.io/badge/PWA-Offline%20Ready-7C3AED?style=for-the-badge" alt="PWA Offline Ready" />
  </p>

  <p>
    <a href="https://maheshwar-besra.github.io/English_Adventure/"><strong>🌐 Live Demo (GitHub Pages)</strong></a>
  </p>
</div>

---

## 📖 About the Project

**E4A Study Class – English Grammar** is a mobile-first, lightweight, and completely free interactive web application designed to help students master English grammar step by step. Every lesson pairs clear English rules with instant **Hindi (हिन्दी)** and **Odia (ଓଡ଼ିଆ)** explanations, visual examples, and self-check quizzes.

Built with zero heavy frameworks, the app loads fast on low-bandwidth mobile devices and works **offline** as an installable Progressive Web App (PWA).

---

## ✨ Key Features

- **39 Complete Interactive Lessons:** 13 core grammar topics structured across **3 progressive levels** (`Level 1 · Basic`, `Level 2 · Intermediate`, `Level 3 · Advanced`).
- **Instant Bilingual Switcher:** Seamless 1-tap toggle between **Hindi** and **Odia** across every page, automatically remembered via `localStorage` and shareable URL parameters (`?lang=hi` / `?lang=or`).
- **Learn by Doing:** Every lesson includes color-coded rule cards, interactive category tabs, bilingual example word pills, and instant-feedback **Quick Quizzes**.
- **Offline-First PWA:** Includes `manifest.json` and a custom Service Worker (`sw.js`) that caches the app shell, assets, and all 39 lessons for smooth offline study.
- **Mobile-First 9:16 Design:** Clean, distraction-free card layout optimized for smartphones, tablets, and classroom screens.
- **Automated Bulk-Sync CI/CD:** Powered by GitHub Actions (`.github/workflows/sync-layout.yml` + `sync_layout.js`) to keep layout, fonts, and navigation consistent across all 39 lesson files in a single commit.

---

## 📚 Curriculum Overview (13 Topics × 3 Levels)

| # | Topic | Level 1 (Basic) | Level 2 (Intermediate) | Level 3 (Advanced) |
| :---: | :--- | :--- | :--- | :--- |
| **01** | **The Sentence** | Capital letters, word order, `.` & `?` | Subject, Predicate & 4 Sentence Types | Clauses & Simple / Compound / Complex |
| **02** | **Noun** | Person, Place, Animal & Thing | Common, Proper, Collective & Possessive | Abstract, Material & Countable / Uncountable |
| **03** | **One and Many** | Singular & Plural (`-s`, `-es`) | Spelling rules (`-ies`, `-ves`, `-o`) | Irregular & Unchanged Plurals |
| **04** | **Gender (He / She)** | Male & Female pairs (He / She) | Masculine, Feminine, Common & Neuter | Formation rules (`-ess`, compound & special) |
| **05** | **Pronoun** | `I, You, He, She, It, We, They, This, That` | Object, Possessive & Demonstrative | Reflexive, Interrogative, Relative & Indefinite |
| **06** | **Articles (A, An, The)** | `A` vs `An` (vowels & consonants) | Definite `'The'` rules & usage | Sound rules (`an hour`, `a university`) & Zero Article |
| **07** | **Adjective** | Color, Size, Quality & Number | Quality, Quantity, Number & Demonstrative | Degrees of Comparison (`-er/-est`, `more/most`) |
| **08** | **Verb** | Everyday Action / Doing Words | Regular & Irregular Past Forms | Transitive, Intransitive, Linking & Agreement |
| **09** | **Helping Verbs** | Present: `Is, Am, Are` | Past & Ownership: `Was, Were, Has, Have` | `Do, Does, Did` & Modals (`Can, May, Must`) |
| **10** | **Adverb** | How words (`-ly` adverbs) | Manner, Time, Place & Spelling | Frequency, Degree, Comparison & `Good vs Well` |
| **11** | **Preposition** | Position (`in, on, under, near, between`) | Time & Place (`at, on, in, among`) | Movement (`into, through`), `since/for` & Fixed Pairs |
| **12** | **Conjunction** | Joining words (`and, but, or`) | Reason, Result & Condition (`because, so, if`) | `Although, unless, while` & Correlative Pairs |
| **13** | **Opposite Words** | Everyday Antonyms | Prefix Opposites (`un-, dis-, im-, in-`) | Synonyms, Antonyms & Suffixes (`-ful / -less`) |

---

## 🗂️ Project Structure

```text
English_Adventure/
├── index.html                        # Main Grammar Hub (Level & Language selector)
├── manifest.json                     # PWA Web App Manifest
├── sw.js                             # Service Worker for fast & offline caching
├── sync_layout.js                    # Automated bulk layout & font sync script
├── assets/
│   └── logo.png                      # E4A Study Class brand logo
├── l1/                               # 13 Level 1 (Basic) interactive lessons
├── l2/                               # 13 Level 2 (Intermediate) interactive lessons
├── l3/                               # 13 Level 3 (Advanced) interactive lessons
└── .github/
    └── workflows/
        └── sync-layout.yml           # GitHub Actions workflow for bulk lesson sync
```

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, Vanilla JavaScript (ES6+), Tailwind CSS (CDN)
- **Typography:** Google Fonts — `Baloo 2`, `Noto Sans Devanagari` (Hindi), `Noto Sans Oriya` (Odia)
- **Offline & PWA:** Service Workers API, Web App Manifest
- **Automation & Hosting:** GitHub Actions (Node.js) & GitHub Pages

---

## 🚀 Running Locally

No build tools or dependencies are required!

1. Clone the repository:
   ```bash
   git clone https://github.com/maheshwar-besra/English_Adventure.git
   cd English_Adventure
   ```
2. Start any lightweight local server (recommended so the Service Worker and relative paths work cleanly):
   ```bash
   npx serve .
   ```
   *(Or open with VS Code **Live Server**)*

---

## ⚡ Bulk Updating All 39 Lessons

To apply a global style, header, font, or label update across every lesson in `l1/`, `l2/`, and `l3/` at once:

1. Edit **`sync_layout.js`** and commit to `main`.
2. GitHub Actions automatically runs `node sync_layout.js` and commits the updated lesson files.
3. Increment `CACHE_NAME` in **`sw.js`** so returning learners receive the latest version immediately.

---

## 👨‍💻 Author & Credits

**Maheshwar Besra**  
*Tech Enthusiast | Web App Developer*  
*Diploma Engineer in Computer Science & Engineering*

- **Initiative:** E4A Study Class (*Education for All*)
- **Email:** [besra.m9@gmail.com](mailto:besra.m9@gmail.com)

---

<div align="center">
  <sub>© 2026 E4A Study Class · Designed &amp; Crafted with Care by Maheshwar Besra</sub>
</div>