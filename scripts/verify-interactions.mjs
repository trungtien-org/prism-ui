#!/usr/bin/env node
/**
 * Prism UI — Real Browser Interaction Gate & Regression Verifier
 *
 * Verifies REAL outcomes (DOM attributes, SVG sculpture facet fills & cast shadow
 * geometry, real clipboard text via navigator.clipboard.readText(), real Blob file
 * download contents, Lock Rig enforcement, pointercancel cleanup, focus return,
 * form validation, table sort/search, playground live code sync, and mobile 390px
 * sticky-stage visibility) — zero fake "Last action" assertions.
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
      acceptDownloads: true,
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => pageErrors.push(`${width}x${height}: ${e.message}`));
    await page.route("https://fonts.googleapis.com/**", (r) => r.abort());
    await page.route("https://fonts.gstatic.com/**", (r) => r.abort());
    return { context, page };
  }

  // =========================================================================
  // 1. Desktop 1440x900
  // =========================================================================
  {
    const { context, page } = await newPage(1440, 900, false);

    // 1A. Optical Studio Bench: real SVG sculpture geometry, shadow, dispersion, Lock Rig, pointercancel, Reset
    await page.goto(`${ORIGIN}/?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.locator('svg[role="img"]').first().waitFor();

    const readSculpture = () =>
      page.evaluate(() => ({
        theme: document.documentElement.getAttribute("data-prism-theme"),
        angle: document.documentElement.style.getPropertyValue("--prism-light-angle").trim(),
        x: document.documentElement.style.getPropertyValue("--prism-light-x").trim(),
        y: document.documentElement.style.getPropertyValue("--prism-light-y").trim(),
        intensity: document.documentElement.style.getPropertyValue("--prism-light-intensity").trim(),
        leftFill: document.querySelector('[data-prism-facet="left"]')?.getAttribute("fill") || "",
        rightFill: document.querySelector('[data-prism-facet="right"]')?.getAttribute("fill") || "",
        shadowCx: Number(document.querySelector('[data-prism-cast-shadow]')?.getAttribute("cx") || "0"),
        hasDispersion: Boolean(document.querySelector('[data-prism-dispersion="active"]')),
        locked: document.querySelector('[data-prism-bench-locked]')?.getAttribute("data-prism-bench-locked"),
        dragging: document.querySelector('[data-prism-bench-dragging]')?.getAttribute("data-prism-bench-dragging"),
      }));

    const before = await readSculpture();
    assert.equal(before.theme, "liquid-glass");
    assert.equal(before.angle, "135deg");
    assert.equal(before.hasDispersion, true, "Liquid Glass should render refracted dispersion cone");
    if (OUT_DIR) {
      await page.screenshot({ path: path.join(OUT_DIR, "studio-before-1440.png") });
    }

    // 1. Verify smooth single-step keyboard nudge from 135deg (NO jump to 323deg!)
    const emitter = page.getByRole("button", { name: /Drag studio key light/i });
    await emitter.focus();
    await page.keyboard.press("ArrowRight");
    const afterOneNudge = await readSculpture();
    const angleNum = parseFloat(afterOneNudge.angle);
    assert.ok(
      angleNum > 135 && angleNum <= 145,
      `Single ArrowRight from 135deg should nudge smoothly (136..145deg), got ${afterOneNudge.angle}`,
    );

    // Push further right so cast shadow & facet fills clearly transform
    for (let i = 0; i < 11; i++) await page.keyboard.press("ArrowRight");
    const afterLight = await readSculpture();
    assert.notEqual(afterLight.angle, before.angle, "Keyboard arrows must rotate light angle");
    assert.notEqual(afterLight.shadowCx, before.shadowCx, "Cast shadow cx must shift when key light moves");
    assert.notEqual(afterLight.leftFill, before.leftFill, "Left facet fill luminance must change with light direction");

    // Test pointercancel: start pointerdown drag, move, dispatch pointercancel -> dragging resets to false and later pointermove has no effect
    const stageEl = page.locator("[data-prism-bench-material]").first();
    const box = await stageEl.boundingBox();
    assert.ok(box);
    await page.evaluate(({ x, y }) => {
      const el = document.querySelector("[data-prism-bench-material]");
      el.dispatchEvent(new PointerEvent("pointerdown", { clientX: x, clientY: y, bubbles: true, pointerId: 7 }));
      el.dispatchEvent(new PointerEvent("pointercancel", { clientX: x, clientY: y, bubbles: true, pointerId: 7 }));
    }, { x: box.x + box.width * 0.2, y: box.y + box.height * 0.35 });
    const afterCancel = await readSculpture();
    assert.equal(afterCancel.dragging, "false", "pointercancel must clear dragging state");
    const angleAtCancel = afterCancel.angle;
    await page.evaluate(({ x, y }) => {
      const el = document.querySelector("[data-prism-bench-material]");
      el.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: y, bubbles: true, pointerId: 7 }));
    }, { x: box.x + box.width * 0.85, y: box.y + box.height * 0.25 });
    assert.equal((await readSculpture()).angle, angleAtCancel, "pointermove after pointercancel must not move light");

    // Switch material -> ceramic -> opaque sculpture removes dispersion cone & updates fills
    await page.getByRole("radio", { name: /Ceramic/i }).click();
    const afterCeramic = await readSculpture();
    assert.equal(afterCeramic.theme, "ceramic");
    assert.equal(afterCeramic.hasDispersion, false, "Opaque Ceramic must not render glass dispersion cone");
    assert.notEqual(afterCeramic.leftFill, afterLight.leftFill, "Material switch must change sculpture facet fill");
    if (OUT_DIR) {
      await page.screenshot({ path: path.join(OUT_DIR, "studio-after-1440.png") });
    }

    // Test REAL Lock Light lifecycle: Orbit (moves) -> LOCK -> wait multi-frame -> try keyboard, pointer drag/click, sliders, Orbit/Pointer radios, Rim 45° preset -> verify angle, x, y, intensity & SVG visual unchanged -> UNLOCK -> moves again -> RESET -> first keypress nudges smoothly!
    await page.getByRole("radio", { name: /^Orbit$/i }).click();
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 180))),
        ),
    );
    await page.getByRole("button", { name: /^Lock Light$/i }).click();
    const lockedState = await readSculpture();
    assert.equal(lockedState.locked, "true");
    assert.ok(await page.getByRole("radio", { name: /^Orbit$/i }).isDisabled(), "Orbit option must be disabled while locked");
    assert.ok(await page.getByRole("radio", { name: /^Pointer$/i }).isDisabled(), "Pointer option must be disabled while locked");
    const azimuthSlider = page.getByRole("slider", { name: /^Light Azimuth$/i });
    const intensitySlider = page.getByRole("slider", { name: /^Light Intensity$/i });
    assert.ok(await azimuthSlider.isDisabled(), "Light Azimuth slider must be disabled while locked");
    assert.ok(await intensitySlider.isDisabled(), "Light Intensity slider must be disabled while locked");
    const rimPresetBtn = page.locator("section").nth(3).getByRole("button", { name: /Rim 45°/i });
    assert.ok(await rimPresetBtn.isDisabled(), "Rim 45° preset button must be disabled while locked");

    // Wait multiple animation frames + attempt keyboard, pointer drag, stage click, and forced Rim 45° click
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() =>
              requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 320))),
            ),
          ),
        ),
    );
    const lockedEmitter = page.getByRole("button", { name: /Key light locked/i });
    await lockedEmitter.focus();
    await page.keyboard.press("ArrowLeft");
    await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.35);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.25);
    await page.mouse.up();
    await page.mouse.click(box.x + box.width * 0.78, box.y + box.height * 0.3);
    await rimPresetBtn.click({ force: true });

    const afterLockedAttempts = await readSculpture();
    assert.equal(afterLockedAttempts.angle, lockedState.angle, "Locked light angle must not change");
    assert.equal(afterLockedAttempts.x, lockedState.x, "Locked light x must not change");
    assert.equal(afterLockedAttempts.y, lockedState.y, "Locked light y must not change");
    assert.equal(afterLockedAttempts.intensity, lockedState.intensity, "Locked light intensity must not change");
    assert.equal(afterLockedAttempts.leftFill, lockedState.leftFill, "Locked sculpture left facet fill must not change");
    assert.equal(afterLockedAttempts.shadowCx, lockedState.shadowCx, "Locked sculpture cast shadow must not change");

    // Unlock -> verify controls re-enable & light moves again -> Reset restores consistent (26%, 26%) <-> 135deg
    await page.getByRole("button", { name: /^Unlock Light$/i }).click();
    assert.equal((await readSculpture()).locked, "false");
    assert.ok(!(await page.getByRole("radio", { name: /^Orbit$/i }).isDisabled()), "Orbit option must re-enable after unlock");
    assert.ok(!(await azimuthSlider.isDisabled()), "Light Azimuth slider must re-enable after unlock");
    assert.ok(!(await intensitySlider.isDisabled()), "Light Intensity slider must re-enable after unlock");
    assert.ok(!(await rimPresetBtn.isDisabled()), "Rim 45° preset must re-enable after unlock");
    const unlockedEmitter = page.getByRole("button", { name: /Drag studio key light/i });
    await unlockedEmitter.focus();
    await page.keyboard.press("ArrowRight");
    assert.notEqual((await readSculpture()).angle, lockedState.angle, "Unlocked light must respond to keyboard again");

    await page.locator("aside").getByRole("button", { name: /^Reset$/i }).click();
    const afterReset = await readSculpture();
    assert.equal(afterReset.theme, "liquid-glass");
    assert.equal(afterReset.angle, "135deg");
    assert.equal(afterReset.x, "26%");
    assert.equal(afterReset.y, "26%");
    assert.equal(afterReset.intensity, "0.78");
    assert.equal(afterReset.hasDispersion, true);
    assert.equal(afterReset.shadowCx, before.shadowCx);

    // Verify first keypress after Reset also nudges smoothly (136..145deg), proving (26%, 26%) <-> 135deg consistency!
    await page.getByRole("button", { name: /Drag studio key light/i }).focus();
    await page.keyboard.press("ArrowRight");
    const resetNudgeAngle = parseFloat((await readSculpture()).angle);
    assert.ok(
      resetNudgeAngle > 135 && resetNudgeAngle <= 145,
      `First ArrowRight after Reset should nudge smoothly from 135deg, got ${resetNudgeAngle}deg`,
    );
    await page.locator("aside").getByRole("button", { name: /^Reset$/i }).click();
    verified.push("home:optical-studio-bench (smooth-nudge+real-svg-shading+shadow+dispersion+pointercancel+orbit-lock-all-inputs-unlock-reset)");

    // 1B. Home Photo Calibration Desk: dial increase updates PLATE_04.DNG Kelvin -> Reset restores 5200K
    await page.getByRole("button", { name: /Increase Color Temperature/i }).click();
    assert.match(await page.locator("main").innerText(), /PLATE_04\.DNG · 5300K/);
    await page.locator("section").nth(1).getByRole("button", { name: /^Reset$/i }).click();
    assert.match(await page.locator("main").innerText(), /PLATE_04\.DNG · 5200K/);
    verified.push("home:photo-calibration-desk (dial+plate-readout+reset)");

    // 1C. Home Everyday Primitives: Save + Dialog Confirm/Escape + Input preset applies real angle
    const primitivesSection = page.locator("section").nth(3);
    await primitivesSection.getByRole("button", { name: /^Save$/i }).click();
    assert.match(await primitivesSection.innerText(), /Saved #1/);

    const openDialogBtn = primitivesSection.getByRole("button", { name: /Open Dialog/i });
    await openDialogBtn.click();
    await page.getByRole("button", { name: /^Confirm$/i }).click();
    assert.match(await primitivesSection.innerText(), /Saved #2/);
    await openDialogBtn.click();
    await page.getByRole("button", { name: /^Cancel$/i }).waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: /^Cancel$/i }).waitFor({ state: "detached" });

    const presetInput = primitivesSection.locator("input");
    await presetInput.fill("zzz_no_preset");
    assert.match(await primitivesSection.innerText(), /No preset matched/);
    await primitivesSection.getByRole("button", { name: /^Clear$/i }).click();
    await primitivesSection.getByRole("button", { name: /Rim 45°/i }).click();
    assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim()), "45deg");
    verified.push("home:everyday-primitives (save+dialog-confirm-escape+input-filter-apply)");

    // 2. /docs/button Playground: variant clicks + material/mode/matte reflect into CodeBlock + REAL clipboard copy + Reset
    await page.goto(`${ORIGIN}/docs/button?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.locator("main").getByRole("button", { name: /^Danger$/i }).click();
    assert.match(await page.locator("main").innerText(), /Triggered: danger \(×1\)/);

    await page.locator("main").getByRole("radio", { name: /Ceramic/i }).click();
    await page.locator("main").getByRole("switch", { name: /Matte/i }).click();
    const codeAfter = await page.locator("main pre").first().innerText();
    assert.match(codeAfter, /defaultTheme="ceramic"/);
    assert.match(codeAfter, /defaultReducedTransparency/);

    // Click CodeBlock Copy -> verify REAL clipboard text contains updated Provider JSX!
    await page.locator("main section").nth(1).getByRole("button", { name: /^Copy$/i }).click();
    const clipboardJsx = await page.evaluate(() => navigator.clipboard.readText());
    assert.match(clipboardJsx, /defaultTheme="ceramic"/);
    assert.match(clipboardJsx, /defaultReducedTransparency/);
    if (OUT_DIR) {
      await page.screenshot({ path: path.join(OUT_DIR, "interaction-docs-playground.png") });
    }

    await page.locator("main section").first().getByRole("button", { name: /^Reset$/i }).first().click();
    const codeReset = await page.locator("main pre").first().innerText();
    assert.match(codeReset, /defaultTheme="liquid-glass"/);
    assert.doesNotMatch(codeReset, /defaultReducedTransparency/);
    verified.push("docs/button (variant-click+playground-code-sync+real-clipboard-text+reset)");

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

    // 4. /docs/input-group: invalid -> error -> valid -> bound
    await page.goto(`${ORIGIN}/docs/input-group?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    const slugInput = page.locator('main input:not([type="checkbox"])').first();
    await slugInput.fill("A!");
    await page.getByRole("button", { name: /^Bind$/i }).click();
    assert.match(await page.locator("main").innerText(), /3-24 lowercase letters/);
    await slugInput.fill("leica-studio");
    await page.getByRole("button", { name: /^Bind$/i }).click();
    assert.match(await page.locator("main").innerText(), /https:\/\/leica-studio\.prism\.dev/);
    verified.push("docs/input-group (validate->error->fix->bind)");

    // 5. /docs/dropdown-menu: REAL light rotation + REAL cache array clearing + REAL clipboard URL!
    await page.goto(`${ORIGIN}/docs/dropdown-menu?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    const angleBeforeDrop = await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim());
    await page.getByRole("button", { name: /Surface Actions/i }).click();
    await page.getByText("Rotate Light +45°").click();
    const angleAfterDrop = await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim());
    assert.notEqual(angleAfterDrop, angleBeforeDrop, "Dropdown Rotate Light must mutate real --prism-light-angle");

    await page.getByRole("button", { name: /Surface Actions/i }).click();
    await page.getByText(/Clear Demo Cache \(3\)/i).click();
    assert.equal(await page.locator("[data-dropdown-cache-count]").getAttribute("data-dropdown-cache-count"), "0");
    await page.getByRole("button", { name: /Restore 3 items/i }).click();
    assert.equal(await page.locator("[data-dropdown-cache-count]").getAttribute("data-dropdown-cache-count"), "3");

    await page.getByRole("button", { name: /Surface Actions/i }).click();
    await page.getByText("Copy Registry URL").click();
    const dropClip = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(dropClip, "https://trungtien-org.github.io/prism-ui/r/dropdown-menu.json");
    verified.push("docs/dropdown-menu (real-light-angle+real-cache-clear-restore+real-clipboard)");

    // 6. /docs/command-palette: REAL theme switch + REAL dark mode toggle!
    await page.goto(`${ORIGIN}/docs/command-palette?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.getByText("Switch Material -> Ceramic").click();
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-prism-theme")), "ceramic");
    await page.getByText("Toggle Light / Dark Studio").click();
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-prism-mode")), "dark");
    verified.push("docs/command-palette (real-theme-switch+real-mode-toggle)");

    // 7. /docs/data-table: search + sort toggle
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
    assert.notEqual(firstRowBefore, firstRowAfter);
    verified.push("docs/data-table (search+sort-toggle)");

    // 8. /studios: ExportPanel REAL JSON clipboard + REAL Blob file download content verification!
    await page.goto(`${ORIGIN}/studios?theme=ceramic&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /^JSON$/i }).click();
    await page.getByRole("button", { name: /Copy JSON/i }).click();
    const exportedClip = JSON.parse(await page.evaluate(() => navigator.clipboard.readText()));
    assert.equal(exportedClip.theme, "ceramic");
    assert.equal(exportedClip.mode, "light");
    assert.equal(exportedClip.lightAngle, 135);

    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("button", { name: /Download \.json/i }).click(),
    ]);
    assert.equal(download.suggestedFilename(), "prism-tokens-ceramic-light.json");
    const dlPath = await download.path();
    assert.ok(dlPath);
    const downloadedJson = JSON.parse(fs.readFileSync(dlPath, "utf8"));
    assert.equal(downloadedJson.theme, "ceramic");
    assert.equal(downloadedJson.lightAngle, 135);
    verified.push("studios:export-panel (real-clipboard-json+real-downloaded-file-verified)");

    // 9. /templates: Fintech freeze + transfer dialog validation + local reserve update + reset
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

    // 10. Browser-level Clipboard Honesty on /docs/secret-field & /docs/prompt-library (resolve + reject!)
    await page.goto(`${ORIGIN}/docs/secret-field?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Copy secret" }).click();
    const secretClip = await page.evaluate(() => navigator.clipboard.readText());
    assert.match(secretClip, /^prism_live_/);
    // Simulate clipboard rejection in browser -> must display alert "Copy failed", NOT "Copied secret"
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: () => Promise.reject(new Error("Denied")) },
        configurable: true,
      });
      document.execCommand = () => false;
    });
    await page.getByRole("button", { name: /Copy secret|Copied secret/i }).click();
    await page.locator('main [role="alert"]').waitFor();
    assert.match(await page.locator('main [role="alert"]').innerText(), /Copy failed/i);
    verified.push("docs/secret-field (real-clipboard-resolve+browser-reject-honest-error)");

    await page.goto(`${ORIGIN}/docs/prompt-library?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Copy Prompt/i }).first().click();
    const promptClip = await page.evaluate(() => navigator.clipboard.readText());
    assert.match(promptClip, /PrismProvider liquid-glass/);
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: () => Promise.reject(new Error("Denied")) },
        configurable: true,
      });
      document.execCommand = () => false;
    });
    await page.getByRole("button", { name: /Copy Prompt/i }).first().click();
    assert.match(await page.locator("main").innerText(), /Copy failed — retry/i);
    verified.push("docs/prompt-library (real-clipboard-resolve+browser-reject-honest-error)");

    await context.close();
  }

  // =========================================================================
  // 2. Mobile 390x844 (Touch enabled!) — Sticky optical stage stays visible while adjusting Inspector!
  // =========================================================================
  {
    const { context, page } = await newPage(390, 844, true);
    await page.goto(`${ORIGIN}/?theme=liquid-glass&mode=light&lang=en`, { waitUntil: "networkidle" });
    await page.locator('main svg[role="img"]').first().waitFor();

    // Scroll slightly so both sticky stage and inspector sliders are on screen together
    await page.evaluate(() => window.scrollTo(0, 175));
    if (OUT_DIR) {
      await page.screenshot({ path: path.join(OUT_DIR, "studio-before-390.png") });
    }

    // Tap Anodized material -> verify main sculpture stays visible in viewport AND facet fill/theme updated!
    const fillBefore = await page.locator('[data-prism-facet="left"]').getAttribute("fill");
    await page.getByRole("radio", { name: /Anodized/i }).tap();
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-prism-theme")), "anodized");
    const fillAfter = await page.locator('[data-prism-facet="left"]').getAttribute("fill");
    assert.notEqual(fillAfter, fillBefore, "Mobile material tap must visually update sculpture facet");

    // Verify sticky stage is visible inside 390x844 viewport right while editing inspector!
    const svgRect = await page.locator('main svg[role="img"]').first().boundingBox();
    assert.ok(svgRect && svgRect.y >= 50 && svgRect.y + svgRect.height < 520, `Sticky optical sculpture must remain visible while tuning controls on 390px (got ${JSON.stringify(svgRect)})`);

    // Tap right side of optical sculpture to move key light by touch
    const angleBefore = await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim());
    await page.touchscreen.tap(svgRect.x + svgRect.width * 0.84, svgRect.y + svgRect.height * 0.35);
    const angleAfter = await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim());
    assert.notEqual(angleAfter, angleBefore, "Mobile touch tap on stage must reposition light");

    if (OUT_DIR) {
      await page.screenshot({ path: path.join(OUT_DIR, "studio-after-390.png") });
    }

    // Tap Lock Light on mobile -> verify touch tap on stage is blocked (angle, x, y, intensity, fill stay frozen!) -> Unlock -> Reset
    await page.getByRole("button", { name: /^Lock Light$/i }).tap();
    const mobileLocked = await page.evaluate(() => ({
      angle: document.documentElement.style.getPropertyValue("--prism-light-angle").trim(),
      x: document.documentElement.style.getPropertyValue("--prism-light-x").trim(),
      y: document.documentElement.style.getPropertyValue("--prism-light-y").trim(),
      intensity: document.documentElement.style.getPropertyValue("--prism-light-intensity").trim(),
      leftFill: document.querySelector('[data-prism-facet="left"]')?.getAttribute("fill") || "",
    }));
    await page.touchscreen.tap(svgRect.x + svgRect.width * 0.2, svgRect.y + svgRect.height * 0.35);
    const mobileAfterLockedTap = await page.evaluate(() => ({
      angle: document.documentElement.style.getPropertyValue("--prism-light-angle").trim(),
      x: document.documentElement.style.getPropertyValue("--prism-light-x").trim(),
      y: document.documentElement.style.getPropertyValue("--prism-light-y").trim(),
      intensity: document.documentElement.style.getPropertyValue("--prism-light-intensity").trim(),
      leftFill: document.querySelector('[data-prism-facet="left"]')?.getAttribute("fill") || "",
    }));
    assert.deepEqual(mobileAfterLockedTap, mobileLocked, "Mobile touch tap must be blocked while Lock Light is active");

    await page.getByRole("button", { name: /^Unlock Light$/i }).tap();

    // Tap Reset in Lighting Inspector -> restores liquid-glass, 135deg, (26%, 26%), 0.78
    await page.locator("aside").getByRole("button", { name: /^Reset$/i }).tap();
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute("data-prism-theme")), "liquid-glass");
    assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-angle").trim()), "135deg");
    assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-x").trim()), "26%");
    assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-y").trim()), "26%");
    assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--prism-light-intensity").trim()), "0.78");

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.equal(overflow, 0, `Mobile 390px overflow after interactions: ${overflow}`);
    verified.push("mobile-390-touch:studio (sticky-visible-stage+tap-material+tap-stage-light+touch-lock-unlock+tap-reset+0-overflow)");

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
