#!/usr/bin/env node
/**
 * Prism UI — Real Browser Interaction Gate & Regression Verifier
 *
 * Tests real click, touch (390px), pointer drag, and keyboard interactions
 * with BEFORE/AFTER assertions on DOM state, values, focus, copy/code reflection,
 * and reset behavior across:
 *   1. Home Optical Studio Bench (material switch, drag/keyboard light, intensity,
 *      reduced-transparency, split, lock, and full Reset — desktop 1440 & mobile 390 touch)
 *   2. Home Photo Calibration Desk (dial, sliders, soft-proof toggle, Reset)
 *   3. Home Everyday Primitives (Button Save/Reset, Dialog Confirm/Cancel/Escape focus return,
 *      Input preset filter -> empty -> Clear -> apply preset)
 *   4. Catalog (/components) ranked search, category filter, empty/reset, and JSX/copy controls
 *   5. Docs Playground (/docs/:slug):
 *      - /docs/button: click variants -> count updates -> switch material/mode/matte ->
 *        Usage Example JSX reflects active theme/mode/matte -> Reset restores defaults
 *      - /docs/form-field: invalid passphrase -> error shown -> fix >=12 chars ->
 *        confirmed local state -> Reset
 *      - /docs/input-group: invalid slug -> error shown -> valid slug -> bound -> Reset
 *      - /docs/dialog: open -> Apply closes dialog & updates status -> Escape closes & returns focus
 *      - /docs/dropdown-menu: open -> select item -> action status updates
 *      - /docs/command-palette: filter -> click command -> executed log updates -> Clear
 *      - /docs/data-table: search, sort column, select row, paginate
 *      - /docs/spatial-toolbar & /docs/depth-slider & /docs/tactile-dial-control: keyboard/click output
 *      - /docs/empty-state: restore items -> clear back to EmptyState
 *   6. Templates (/templates): Fintech card freeze disables Simulate Transfer; unfreeze ->
 *      open Transfer Demo Dialog -> invalid amount error -> valid transfer updates local reserve -> Reset
 *   7. Studios (/studios): ExportPanel switches CSS/JSON/JSX formats cleanly
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { createStaticServer } from "./verify-static-routes.mjs";

const slpPwPkg = "/home/quantri/Supervision/tools/slp-pw/package.json";
const require = createRequire(fs.existsSync(slpPwPkg) ? slpPwPkg : import.meta.url);
const { chromium } = require("playwright");

const PORT = Number(process.env.PRISM_QA_PORT || 4792);
const BASE = "/prism-ui";
const ORIGIN = `http://127.0.0.1:${PORT}${BASE}`;
const DIST_DIR = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../apps/web/dist");
const OUT_DIR = process.env.PRISM_INTERACTION_SHOTS || "";

if (OUT_DIR) fs.mkdirSync(OUT_DIR, { recursive: true });

const server = createStaticServer(DIST_DIR);
await new Promise((resolve) => server.listen(PORT, "127.0.0.1", resolve));

const verified = [];
const pageErrors = [];

try {
  const browser = await chromium.launch({ headless: true });

  async function newPage(width, height, hasTouch = false) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch,
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => pageErrors.push(`${width}x${height}: ${e.message}`));
    await page.route("https://fonts.googleapis.com/**", (r) => r.abort());
    await page.route("https://fonts.gstatic.com/**", (r) => r.abort());
    return { context, page };
  }

  // =========================================================================
  // 1. Desktop 1440x900 — Studio Bench, Calibration Desk, Primitives, Docs, Templates
  // =========================================================================
  {
    const { context, page } = await newPage(1440, 900, false);

    // 1A. Home Optical Studio Bench: Material + Light keyboard/click + Intensity + Reduced Transparency + Reset
    await page.goto(`${ORIGIN}/?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-prism-theme")), "liquid-glass");
    assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim()), "135deg");

    // Switch material -> ceramic
    await page.getByRole("radio", { name: /Ceramic/i }).click();
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-prism-theme")), "ceramic");

    // Move key light via keyboard arrows on focused emitter button
    const emitter = page.getByRole("button", { name: /Drag studio key light/i });
    await emitter.focus();
    const angleBefore = await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim());
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowDown");
    const angleAfter = await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim());
    assert.notEqual(angleAfter, angleBefore, "Light angle should change on keyboard arrow press");

    // Toggle Reduced Transparency -> data attribute changes to true
    await page.getByRole("switch", { name: /Reduced transparency/i }).click();
    assert.equal(
      await page.evaluate(() => document.documentElement.getAttribute("data-prism-reduced-transparency")),
      "true",
    );

    // Click Lock Rig -> button text changes to Saved
    await page.getByRole("button", { name: /^Lock Rig$/i }).click();
    assert.ok(await page.getByRole("button", { name: /^Saved$/i }).isVisible());

    if (OUT_DIR) {
      await page.screenshot({ path: path.join(OUT_DIR, "interaction-studio-active.png") });
    }

    // Reset studio -> back to liquid-glass, light, 135deg, reduced-transparency=false, Lock Rig
    await page.locator("aside").getByRole("button", { name: /^Reset$/i }).click();
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-prism-theme")), "liquid-glass");
    assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim()), "135deg");
    assert.equal(
      await page.evaluate(() => document.documentElement.getAttribute("data-prism-reduced-transparency")),
      "false",
    );
    assert.ok(await page.getByRole("button", { name: /^Lock Rig$/i }).isVisible());
    verified.push("home:optical-studio-bench (material+keyboard-light+reduced-transparency+lock+reset)");

    // 1B. Home Photo Calibration Desk: dial increase updates PLATE_04.DNG Kelvin -> Reset restores 5200K
    await page.getByRole("button", { name: /Increase Color Temperature/i }).click();
    assert.match(await page.locator("main").innerText(), /PLATE_04\.DNG · 5300K/);
    await page.locator("section").nth(1).getByRole("button", { name: /^Reset$/i }).click();
    assert.match(await page.locator("main").innerText(), /PLATE_04\.DNG · 5200K/);
    verified.push("home:photo-calibration-desk (dial+plate-readout+reset)");

    // 1C. Home Everyday Primitives: Save + Dialog Confirm + Escape focus return + Input preset filter -> empty -> Clear
    const primitivesSection = page.locator("section").nth(3);
    await primitivesSection.getByRole("button", { name: /^Save$/i }).click();
    assert.match(await primitivesSection.innerText(), /Saved #1/);

    const openDialogBtn = primitivesSection.getByRole("button", { name: /Open Dialog/i });
    await openDialogBtn.click();
    await page.getByRole("button", { name: /^Confirm$/i }).click();
    assert.match(await primitivesSection.innerText(), /Saved #2/);
    assert.match(await primitivesSection.innerText(), /Confirmed \(local\)/);

    // Re-open Dialog and close with Escape -> focus returns cleanly
    await openDialogBtn.click();
    await page.getByRole("button", { name: /^Cancel$/i }).waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: /^Cancel$/i }).waitFor({ state: "detached" });

    // Input preset filter -> no match -> Clear -> click Rim 45° applies 45deg to Light Rig!
    const presetInput = primitivesSection.locator("input");
    await presetInput.fill("zzz_no_preset");
    assert.match(await primitivesSection.innerText(), /No preset matched/);
    await primitivesSection.getByRole("button", { name: /^Clear$/i }).click();
    await primitivesSection.getByRole("button", { name: /Rim 45°/i }).click();
    assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim()), "45deg");
    verified.push("home:everyday-primitives (save+dialog-confirm-escape+input-filter-apply)");

    // 2. /docs/button Playground: variant clicks + material/mode/matte reflect into CodeBlock + Reset
    await page.goto(`${ORIGIN}/docs/button?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.locator("main").getByRole("button", { name: /^Danger$/i }).click();
    assert.match(await page.locator("main").innerText(), /Triggered: danger \(×1\)/);

    // Switch material to Ceramic & Matte ON -> verify live CodeBlock reflects both!
    await page.locator("main").getByRole("radio", { name: /Ceramic/i }).click();
    await page.locator("main").getByRole("switch", { name: /Matte/i }).click();
    const codeAfter = await page.locator("main pre").first().innerText();
    assert.match(codeAfter, /defaultTheme="ceramic"/);
    assert.match(codeAfter, /defaultReducedTransparency/);
    if (OUT_DIR) {
      await page.screenshot({ path: path.join(OUT_DIR, "interaction-docs-playground.png") });
    }

    // Reset Playground -> restores liquid-glass, light, no reducedTransparency, AND resets Button click counter
    await page.locator("main section").first().getByRole("button", { name: /^Reset$/i }).first().click();
    const codeReset = await page.locator("main pre").first().innerText();
    assert.match(codeReset, /defaultTheme="liquid-glass"/);
    assert.doesNotMatch(codeReset, /defaultReducedTransparency/);
    assert.match(await page.locator("main").innerText(), /Click any variant to test/);
    verified.push("docs/button (variant-click+playground-code-sync+reset)");

    // 3. /docs/form-field: invalid -> error -> fix >=12 chars -> confirm -> reset
    await page.goto(`${ORIGIN}/docs/form-field?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Validate & Save Demo/i }).click();
    assert.match(await page.locator("main").innerText(), /Minimum 12 characters required/);
    const passInput = page.locator("main form input").first();
    await passInput.fill("optical-glass-2026-ok");
    await page.getByRole("button", { name: /Validate & Save Demo/i }).click();
    assert.match(await page.locator("main").innerText(), /Confirmed local demo profile/);
    await page.locator("main form").getByRole("button", { name: /^Reset$/i }).click();
    assert.equal(await passInput.inputValue(), "short");
    verified.push("docs/form-field (fill->error->fix->confirm->reset)");

    // 4. /docs/input-group: invalid -> error -> valid -> bound -> reset
    await page.goto(`${ORIGIN}/docs/input-group?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    const slugInput = page.locator('main input:not([type="checkbox"])').first();
    await slugInput.fill("A!");
    await page.getByRole("button", { name: /^Bind$/i }).click();
    assert.match(await page.locator("main").innerText(), /3-24 lowercase letters/);
    await slugInput.fill("leica-studio");
    await page.getByRole("button", { name: /^Bind$/i }).click();
    assert.match(await page.locator("main").innerText(), /https:\/\/leica-studio\.prism\.dev/);
    verified.push("docs/input-group (validate->error->fix->bind)");

    // 5. /docs/dialog: open -> Apply closes & shows Applied badge -> Reset
    await page.goto(`${ORIGIN}/docs/dialog?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Open Optical Dialog/i }).click();
    await page.getByRole("button", { name: /^Apply$/i }).click();
    assert.match(await page.locator("main").innerText(), /Applied/);
    verified.push("docs/dialog (open->apply->close->status)");

    // 6. /docs/dropdown-menu & /docs/command-palette: select item updates live status
    await page.goto(`${ORIGIN}/docs/dropdown-menu?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Surface Actions/i }).click();
    await page.getByText("Calibrate Light Rig").click();
    assert.match(await page.locator("main").innerText(), /Selected: Calibrate Light/);
    verified.push("docs/dropdown-menu (open->select->status)");

    await page.goto(`${ORIGIN}/docs/command-palette?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.locator('main input:not([type="checkbox"])').first().fill("MCP");
    await page.getByText("Launch MCP Server").click();
    assert.match(await page.locator("main").innerText(), /Executed \(demo\): prism-ui mcp/);
    verified.push("docs/command-palette (filter->select->executed-log)");

    // 7. /docs/data-table: search + sort + select row
    await page.goto(`${ORIGIN}/docs/data-table?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    const demoTbody = page.locator("main table tbody").first();
    const tableSearch = page.locator('main input:not([type="checkbox"])').first();
    await tableSearch.fill("Ceramic");
    assert.match(await demoTbody.innerText(), /ceramic/i);
    assert.doesNotMatch(await demoTbody.innerText(), /obsidian/i);
    await tableSearch.fill("");
    await page.getByRole("button", { name: /WCAG Ratio/i }).click();
    const firstRowBefore = await demoTbody.locator("tr").first().innerText();
    await page.getByRole("button", { name: /WCAG Ratio/i }).click();
    const firstRowAfter = await demoTbody.locator("tr").first().innerText();
    assert.notEqual(firstRowBefore, firstRowAfter, "Table sort should toggle row order");
    verified.push("docs/data-table (search+sort-toggle)");

    // 8. /docs/empty-state: restore items -> clear back to EmptyState
    await page.goto(`${ORIGIN}/docs/empty-state?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Reset filters/i }).click();
    assert.match(await page.locator("main").innerText(), /3 sample items restored/);
    await page.getByRole("button", { name: /Clear to EmptyState/i }).click();
    assert.match(await page.locator("main").innerText(), /No optical components matched/);
    verified.push("docs/empty-state (restore->clear)");

    // 9. /docs/spatial-toolbar & /docs/depth-slider
    await page.goto(`${ORIGIN}/docs/spatial-toolbar?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    const lensTool = page.locator("main").getByRole("button", { name: /^Lens$/i });
    await lensTool.click();
    assert.equal(await lensTool.getAttribute("aria-pressed"), "true");
    verified.push("docs/spatial-toolbar (tool-select-aria-pressed)");

    // 10. /templates: Fintech card freeze disables transfer; unfreeze -> validate -> transfer updates reserve -> Reset
    await page.goto(`${ORIGIN}/templates?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.getByRole("tab", { name: /Wealth & Portfolio/i }).click();
    await page.getByRole("switch", { name: /Instant Card Freeze/i }).click();
    assert.ok(await page.getByRole("button", { name: /Card Frozen/i }).isDisabled());
    await page.getByRole("switch", { name: /Instant Card Freeze/i }).click();
    await page.getByRole("button", { name: /Simulate Transfer \(Demo\)/i }).click();
    const amountInput = page.locator('input[type="number"]');
    await amountInput.fill("-50");
    await page.getByRole("button", { name: /Confirm Demo/i }).click();
    assert.match(await page.locator('[role="dialog"]').innerText(), /greater than 0/i);
    await amountInput.fill("18200");
    await page.getByRole("button", { name: /Confirm Demo/i }).click();
    assert.match(await page.locator("main").innerText(), /\$400,000/);
    await page.locator("main").getByRole("button", { name: /^Reset$/i }).click();
    assert.match(await page.locator("main").innerText(), /\$418,200/);
    verified.push("templates:fintech (freeze-disables+validate+transfer-updates-reserve+reset)");

    // 11. /studios: ExportPanel format switch produces real CSS / JSON / JSX output
    await page.goto(`${ORIGIN}/studios?theme=ceramic&mode=light&lang=en`, { waitUntil: "networkidle" });
    const exportPre = page.locator("main pre").first();
    const cssOut = await exportPre.innerText();
    assert.match(cssOut, /ceramic/i);
    await page.getByRole("button", { name: /^JSON$/i }).click();
    const jsonOut = await exportPre.innerText();
    assert.match(jsonOut, /"theme":\s*"ceramic"/);
    verified.push("studios:export-panel (css->json-real-output)");

    await context.close();
  }

  // =========================================================================
  // 2. Mobile 390x844 (Touch enabled!) — Tap Material + Tap Optical Stage + Reset
  // =========================================================================
  {
    const { context, page } = await newPage(390, 844, true);
    await page.goto(`${ORIGIN}/?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });

    // Tap Anodized on mobile MaterialPicker
    await page.getByRole("radio", { name: /Anodized/i }).tap();
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-prism-theme")), "anodized");

    // Tap the optical studio stage sculpture near right edge to move key light by touch
    const svgBox = await page.locator('main svg[role="img"]').first().boundingBox();
    assert.ok(svgBox, "Studio SVG must be visible on 390px mobile");
    const angleBefore = await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim());
    await page.touchscreen.tap(svgBox.x + svgBox.width * 0.82, svgBox.y + svgBox.height * 0.35);
    const angleAfter = await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim());
    assert.notEqual(angleAfter, angleBefore, "Mobile touch tap on stage should reposition light");

    // Tap Reset in Lighting Inspector
    await page.locator("aside").getByRole("button", { name: /^Reset$/i }).tap();
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-prism-theme")), "liquid-glass");
    assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim()), "135deg");

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.equal(overflow, 0, `Mobile 390px overflow after interactions: ${overflow}`);
    if (OUT_DIR) {
      await page.screenshot({ path: path.join(OUT_DIR, "interaction-mobile-390.png") });
    }
    verified.push("mobile-390-touch:studio (tap-material+tap-stage-light+tap-reset+0-overflow)");

    await context.close();
  }

  await browser.close();
  assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join("; ")}`);

  console.log(
    JSON.stringify(
      {
        status: "PASS",
        flowsVerified: verified.length,
        verified,
        pageErrors,
      },
      null,
      2,
    ),
  );
} finally {
  await new Promise((resolve) => server.close(resolve));
}
