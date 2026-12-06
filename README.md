<div align="center">
  <img src="./assets/logo.png" alt="E4A Study Class Logo" width="110" height="110" style="border-radius: 50%;" />
  <h1>E4A Study Class · Interactive English Grammar &amp; Communication</h1>
  <p><strong>Education for All — Learn English Grammar &amp; Daily Communication interactively with Hindi (हिन्दी) &amp; Odia (ଓଡ଼ିଆ) support</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Lessons-48%20Interactive-2F6BFF?style=for-the-badge" alt="48 Interactive Lessons" />
    <img src="https://img.shields.io/badge/Topics-16%20Structured-0E9F8A?style=for-the-badge" alt="16 Topics" />
    <img src="https://img.shields.io/badge/Languages-English%20%2B%20हिन्दी%20%2B%20ଓଡ଼ିଆ-E07A16?style=for-the-badge" alt="Trilingual Support" />
    <img src="https://img.shields.io/badge/PWA-Offline%20Ready-7C3AED?style=for-the-badge" alt="PWA Offline Ready" />
  </p>

  <p>
    <a href="https://maheshwar-besra.github.io/English_Adventure/"><strong>🌐 Live Demo (GitHub Pages)</strong></a>
  </p>
</div>

---

## 📖 About the Project

**E4A Study Class – English Grammar & Communication** is a mobile-first, lightweight, and completely free interactive web application designed to help learners master English grammar and everyday spoken English step by step. Every lesson pairs clear English rules and real-life phrases with instant **Hindi (हिन्दी)** and **Odia (ଓଡ଼ିଆ)** explanations, visual examples, and self-check quizzes.

Built with zero heavy frameworks, the app loads fast on low-bandwidth mobile devices and works **offline** as an installable Progressive Web App (PWA).

---

## ✨ Key Features

- **48 Complete Interactive Lessons:** 16 structured grammar & communication topics across **3 progressive levels** (`Level 1 · Basic`, `Level 2 · Intermediate`, `Level 3 · Advanced`).
- **Instant Bilingual Switcher:** Seamless 1-tap toggle between **Hindi** and **Odia** across every page, automatically remembered via `localStorage` and shareable URL parameters (`?lang=hi` / `?lang=or`).
- **Learn by Doing:** Every lesson includes color-coded rule cards, interactive category tabs, formula/usage cues, bilingual example word pills, and instant-feedback **Quick Quizzes**.
- **Offline-First PWA:** Includes `manifest.json` and a custom Service Worker (`sw.js`) that caches the app shell, assets, and all 48 lessons for smooth offline study.
- **Mobile-First 9:16 Design:** Clean, distraction-free card layout optimized for smartphones, tablets, and classroom screens.
- **Automated Bulk-Sync CI/CD:** Powered by GitHub Actions (`.github/workflows/sync-layout.yml` + `sync_layout.js`) to keep layout, fonts, and navigation consistent across all 48 lesson files in a single commit.

---

## 📚 Curriculum Overview (16 Topics × 3 Levels = 48 Lessons)

| # | Topic | Level 1 (Basic) | Level 2 (Intermediate) | Level 3 (Advanced) |
| :---: | :--- | :--- | :--- | :--- |
| **01** | **The Sentence** | Capital letters, word order, `.` & `?` | Subject, Predicate & 4 Sentence Types | Clauses & Simple / Compound / Complex |
| **02** | **Noun** | Person, Place, Animal & Thing | Common, Proper, Collective & Possessive | Abstract, Material & Countable / Uncountable |
| **03** | **One and Many** | Singular & Plural (`-s`, `-es`) | Spelling rules (`-ies`, `-ves`, `-o`) | Irregular & Unchanged Plurals |
| **04** | **Gender (He / She)** | Male & Female pairs (He / She) | Masculine, Feminine, Common & Neuter | Formation rules (`-ess`, compound & special) |
| **05** | **Pronoun** | `I, You, He, She, It, We, They, This, That` | Object, Possessive & Demonstrative | Reflexive, Interrogative, Relative & Indefinite |
| **06** | **Articles (A, An, The)** | `A` vs `An` (consonant & vowel sounds) | Definite `'The'` rules & usage | Sound rules (`an hour`, `a university`) & Zero Article |
| **07** | **Adjective** | Color, Size, Quality & Number | Quality, Quantity, Number & Demonstrative | Degrees of Comparison (`-er/-est`, `more/most`) |
| **08** | **Verb** | Everyday Action / Doing Words | Regular & Irregular Past Forms | Transitive, Intransitive, Linking & Agreement |
| **09** | **Helping Verbs** | Present: `Is, Am, Are` | Past & Ownership: `Was, Were, Has, Have` | `Do, Does, Did` & Modals (`Can, May, Must`) |
| **10** | **Tenses** | Simple Present, Past & Future (`V1`, `V2`, `will + V1`) | Present, Past & Future Continuous (`-ing` & stative verbs) | Perfect (`V3`) & Perfect Continuous (`been + -ing`, `since/for`) |
| **11** | **Adverb** | How words (`-ly` adverbs) | Manner, Time, Place & Spelling | Frequency, Degree, Comparison & `Good vs Well` |
| **12** | **Preposition** | Position (`in, on, under, near, between`) | Time & Place (`at, on, in, among`) | Movement (`into, through`), `since/for` & Fixed Pairs |
| **13** | **Conjunction** | Joining words (`and, but, or`) | Reason, Result & Condition (`because, so, if`) | `Although, unless, while` & Correlative Pairs |
| **14** | **Interjection** | Everyday Feelings (`Hurray!`, `Wow!`, `Ouch!`, `Hello!`) | Spoken Reactions (`Bravo!`, `Oh no!`, `Shh!`, `Phew!`) | Punctuation (`!` vs `,`), Phrases & Formal vs Casual |
| **15** | **Opposite Words** | Everyday Antonyms | Prefix Opposites (`un-, dis-, im-, in-`) | Synonyms, Antonyms & Suffixes (`-ful / -less`) |
| **16** | **Communication** | Greetings, Self-Introduction, Family & Polite Words | Daily Routine, School, Market & Phone Calls | Workplace English, Interviews, Opinions & Spoken Fixes |

---

## 🗂️ Project Structure

```text
English_Adventure/
├── index.html                        # Main Grammar Hub (16 Topics × 3 Levels)
├── manifest.json                     # PWA Web App Manifest
├── sw.js                             # Service Worker for fast & offline caching (48 lessons)
├── sync_layout.js                    # Automated bulk layout & font sync script
├── assets/
│   └── logo.png                      # E4A Study Class brand logo
├── l1/                               # 16 Level 1 (Basic) interactive lessons
├── l2/                               # 16 Level 2 (Intermediate) interactive lessons
├── l3/                               # 16 Level 3 (Advanced) interactive lessons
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

## ⚡ Bulk Updating All 48 Lessons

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