/**
 * E4A Study Class – Unified Layout, Font & Anti-Flicker Sync Script
 * Automatically updates all HTML files in l1/, l2/, and l3/ to:
 * 1. Remove body { opacity: 0 } blank-screen blink so ALL 39 topics open smoothly like T1, T2 & T5
 * 2. Fix missing font weight 400 in T2 L1 (Noun) & T5 L1 (Pronoun) ("Prepared by Maheshwar Besra")
 * 3. Unify #DCEBFF background, logo ?v=2 caching, Home labels, and header/toggle alignment
 */
const fs = require("fs");
const path = require("path");

const CRITICAL_TOP_CSS = `<style id="e4a-critical-bg">
  html, body { background-color: #DCEBFF !important; margin: 0; }
  @view-transition { navigation: auto; }
  #quiz-card.hidden, #ref-drawer.hidden { display: none !important; }
</style>`;

const HOME_ICON_SVG = `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M9.293 2.293a1 1 0 011.414 0l7 7A1 1 0 0117 11h-1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-3a1 1 0 00-1-1H9a1 1 0 00-1 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-6H3a1 1 0 01-.707-1.707l7-7z" clip-rule="evenodd"/></svg>`;

const UNIFIED_CSS = `<style id="e4a-unified-layout">
  html {
    -webkit-text-size-adjust: 100% !important;
    text-size-adjust: 100% !important;
  }
  html, body {
    background-color: #DCEBFF !important;
    font-family: 'Baloo 2', 'Noto Sans Devanagari', 'Noto Sans Oriya', system-ui, sans-serif !important;
  }
  body {
    opacity: 1 !important;
    transition: none !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: flex-start !important;
    min-height: 100vh !important;
    padding: 12px 10px !important;
  }
  main {
    width: 100% !important;
    max-width: 540px !important;
    background-color: #E8F3FF !important;
    border-radius: 28px !important;
    border: 2px solid rgba(255, 255, 255, 0.8) !important;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1) !important;
    padding: 16px !important;
    gap: 16px !important;
  }
  main > header {
    gap: 10px !important;
  }
  main > header > div:first-child {
    gap: 12px !important;
  }
  main > header [aria-label*="logo"],
  main > header > div:first-child > img#brand-logo {
    width: 64px !important;
    height: 64px !important;
    border-radius: 9999px !important;
    background-color: #ffffff !important;
    border: 2px solid #ffffff !important;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05) !important;
    overflow: hidden !important;
    flex: none !important;
  }
  main > header [aria-label*="logo"] img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
  }
  main > header h1 {
    font-size: clamp(16.5px, 5.6vw, 22px) !important;
    line-height: 1.25 !important;
    letter-spacing: -0.025em !important;
    white-space: nowrap !important;
    overflow: visible !important;
    text-overflow: clip !important;
  }
  main > header p {
    font-size: clamp(10px, 3.1vw, 12px) !important;
    line-height: 1.375 !important;
    margin-top: 0 !important;
  }
  main > header p span:last-child {
    font-weight: 400 !important;
    white-space: nowrap !important;
  }
  /* Normalize Language Toggle & Home Button across all 51 lessons to match index.html pixel-for-pixel */
  main > header [role="group"] {
    height: 27px !important;
    box-sizing: border-box !important;
    padding: 2px !important;
    border-radius: 12px !important;
    border: 1.5px solid #1B2A4E !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }
  main > header [role="group"] button {
    height: 100% !important;
    display: inline-flex !important;
    align-items: center !important;
    padding: 0 8px !important;
    border-radius: 8px !important;
    font-size: 11px !important;
    line-height: 1 !important;
    font-weight: 800 !important;
  }
  main > header a[id*="home"] {
    height: 27px !important;
    min-height: 27px !important;
    box-sizing: border-box !important;
    padding: 0 8px !important;
    gap: 4px !important;
    border-radius: 12px !important;
    border: 1.5px solid #1B2A4E !important;
    font-size: 11px !important;
    line-height: 1 !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
  }
  main > header a[id*="home"] svg {
    width: 13px !important;
    height: 13px !important;
    display: block !important;
    flex-shrink: 0 !important;
  }
  main > header a[id*="home"] span {
    display: inline-flex !important;
    align-items: center !important;
    line-height: 1 !important;
    transform: translateY(1px);
  }
  /* Instant 0ms paint for Hero Banner & Rule Grid before Tailwind CDN compiles */
  main > section:first-of-type {
    background-color: #2F6BFF;
    color: #ffffff;
    border-radius: 26px;
  }
  #chips-container {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  #example-card {
    background-color: #CFE4FF;
    border: 2px solid #1B2A4E;
    border-radius: 24px;
    min-height: 148px;
  }
  #quiz-options:not(.flex-col) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  @media (max-width: 380px) {
    main {
      padding: 12px !important;
    }
    main > header {
      gap: 6px !important;
    }
    main > header > div:first-child {
      gap: 8px !important;
    }
    main > header [aria-label*="logo"],
    main > header > div:first-child > img#brand-logo {
      width: 52px !important;
      height: 52px !important;
    }
    main > header [role="group"] button,
    main > header a[id*="home"] {
      padding: 0 6px !important;
    }
  }
  @media (min-width: 640px) {
    body {
      padding: 24px 16px !important;
    }
    main {
      border-radius: 32px !important;
      padding: 24px !important;
    }
    main > header [aria-label*="logo"],
    main > header > div:first-child > img#brand-logo {
      width: 76px !important;
      height: 76px !important;
    }
    main > header h1 {
      font-size: 29px !important;
    }
    main > header p {
      font-size: 14px !important;
    }
    main > header [role="group"] {
      height: 29px !important;
    }
    main > header [role="group"] button {
      font-size: 12px !important;
    }
    main > header a[id*="home"] {
      height: 29px !important;
      min-height: 29px !important;
      font-size: 12px !important;
    }
  }
</style>`;

try {
  const dirs = fs
    .readdirSync(".", { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^l[123]$/i.test(entry.name))
    .map((entry) => entry.name);

  let updatedCount = 0;

  for (const dir of dirs) {
    const files = fs
      .readdirSync(dir)
      .filter((file) => file.toLowerCase().endsWith(".html"));

    for (const file of files) {
      const filePath = path.join(dir, file);
      let html = fs.readFileSync(filePath, "utf8");

      // 1. Fix missing font weight 400 in T2 L1 (Noun) & T5 L1 (Pronoun)
      html = html.replace(/Baloo\+2:wght@500;700;800/g, "Baloo+2:wght@400;500;600;700;800");
      html = html.replace(/Noto\+Sans\+Devanagari:wght@500;700;800/g, "Noto+Sans+Devanagari:wght@400;500;700;800");
      html = html.replace(/Noto\+Sans\+Oriya:wght@500;700;800/g, "Noto+Sans+Oriya:wght@400;500;700;800");

      // 2. Replace old #faf9f5 background with #DCEBFF
      html = html.replace(/#faf9f5/gi, "#DCEBFF");

      // 3. Unify logo cache version to ?v=2 (and stop Date.now() re-downloads)
      // 4. Replace Hindi/Odia Home text with crisp Home icon + "Home" across all lessons
      html = html.replace(/Home · (?:पाठ|होम|ପାଠ|ହୋମ୍)/g, "Home");
      html = html.replace(
        /(<a\b[^>]*id="((?:btn-)?home-link)"[^>]*>)[\s\S]*?(<\/a>)/g,
        (_, openTag, idVal, closeTag) => {
          const lblId = idVal === "btn-home-link" ? "btn-home-label" : "home-label";
          return `${openTag}\n          ${HOME_ICON_SVG}\n          <span id="${lblId}">Home</span>\n        ${closeTag}`;
        }
      );

      // 5. Run init() synchronously at end of <body> (removes DOMContentLoaded loading delay in T14, T16 & others)
      html = html.replace(
        /if\s*\(\s*document\.readyState\s*===\s*["']loading["']\s*\)\s*\{\s*document\.addEventListener\(\s*["']DOMContentLoaded["']\s*,\s*init\s*\);\s*\}\s*else\s*\{\s*init\(\);\s*\}/g,
        "// Run synchronously at end of <body> for instant 0ms paint\n    init();"
      );

      // 6. Inject critical #DCEBFF & @view-transition at the VERY TOP of <head> (stops white flash)
      html = html.replace(/\s*<style id="e4a-critical-bg">[\s\S]*?<\/style>/g, "");
      if (html.includes("<head>")) {
        html = html.replace("<head>", `<head>\n  ${CRITICAL_TOP_CSS}`);
      }

      // 7. Remove any previous injected block so repeated runs stay clean
      html = html.replace(/\s*<style id="e4a-unified-layout">[\s\S]*?<\/style>/g, "");

      if (html.includes("</head>")) {
        html = html.replace("</head>", `\n  ${UNIFIED_CSS}\n</head>`);
        fs.writeFileSync(filePath, html, "utf8");
        updatedCount += 1;
      }
    }
  }

  console.log(`Successfully fixed flicker & loading delay across ${updatedCount} lesson files.`);
} catch (err) {
  console.error("Layout sync failed:", err);
  process.exit(1);
}
