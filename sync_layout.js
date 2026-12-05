/**
 * E4A Study Class – Unified Layout Sync Script
 * Injects the exact index.html background (#DCEBFF), shadow card,
 * clean white logo border, and pixel-locked header into all HTML files in l1/, l2/, and l3/.
 */
const fs = require("fs");
const path = require("path");

const UNIFIED_CSS = `<style id="e4a-unified-layout">
  html, body {
    background-color: #DCEBFF !important;
  }
  body {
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
    font-size: 22px !important;
    line-height: 1.25 !important;
    letter-spacing: -0.025em !important;
  }
  main > header p {
    font-size: 12px !important;
    line-height: 1.375 !important;
    margin-top: 0 !important;
  }
  /* Normalize Language Toggle & Home Button across all 39 topics (including Sentence L1-L3) */
  main > header [role="group"] {
    padding: 2px !important;
    border-radius: 12px !important;
    border: 1.5px solid #1B2A4E !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }
  main > header [role="group"] button {
    padding: 2px 8px !important;
    border-radius: 8px !important;
    font-size: 11px !important;
    line-height: 16px !important;
    font-weight: 800 !important;
  }
  main > header a[id*="home"] {
    padding: 2px 8px !important;
    border-radius: 12px !important;
    border: 1.5px solid #1B2A4E !important;
    font-size: 10px !important;
    line-height: 15px !important;
    font-weight: 800 !important;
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
    main > header [role="group"] button {
      font-size: 12px !important;
    }
    main > header a[id*="home"] {
      font-size: 11px !important;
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

      // Fix Home button labels across all 39 lessons (Hindi & Odia)
      html = html.replace(/Home · पाठ/g, "Home · होम");
      html = html.replace(/Home · ପାଠ/g, "Home · ହୋମ୍");

      // Remove any previous injected block so repeated runs stay clean
      html = html.replace(/\s*<style id="e4a-unified-layout">[\s\S]*?<\/style>/g, "");

      if (html.includes("</head>")) {
        html = html.replace("</head>", `\n  ${UNIFIED_CSS}\n</head>`);
        fs.writeFileSync(filePath, html, "utf8");
        updatedCount += 1;
      }
    }
  }

  console.log(`Successfully synced unified layout across ${updatedCount} lesson files.`);
} catch (err) {
  console.error("Layout sync failed:", err);
  process.exit(1);
}
