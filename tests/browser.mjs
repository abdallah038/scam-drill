import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { scenarios } from '../scenarios.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const baseUrl = process.env.GAME_URL || 'http://127.0.0.1:4173';
const byId = new Map(scenarios.map((scenario) => [scenario.id, scenario]));
const errors = [];

mkdirSync('test-results', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  assert.match(await page.title(), /Scam Drill/);
  await page.addStyleTag({ content: '.skip-link{display:none!important}' });
  await page.screenshot({ path: 'test-results/mobile-start.png', fullPage: true });
  await page.locator('#start-button').click();

  for (let round = 0; round < scenarios.length; round += 1) {
    const scenarioId = await page.locator('#scenario-card').getAttribute('data-scenario-id');
    const scenario = byId.get(scenarioId);
    assert.ok(scenario, `Unknown scenario ${scenarioId}`);
    const evidence = page.locator('.message-part[data-has-evidence="true"]');
    assert.equal(await evidence.count(), 2);
    for (let index = 0; index < 2; index += 1) await evidence.nth(index).click();
    await page.locator(`[data-verdict="${scenario.scam ? 'stop' : 'safe'}"]`).click();
    await page.locator(`[data-action-id="${scenario.actions.find((action) => action.safe).id}"]`).click();
    assert.equal(await page.locator('#submit-answer').isEnabled(), true);
    if (round === 0) await page.screenshot({ path: 'test-results/mobile-gameplay.png', fullPage: true });
    await page.locator('#submit-answer').click();
    await page.locator('#feedback-card').waitFor({ state: 'visible' });
    assert.match(await page.locator('#feedback-score').textContent(), /100\/100/);
    if (round === 0) await page.screenshot({ path: 'test-results/mobile-feedback.png', fullPage: true });
    await page.locator('#next-button').click();
  }

  await page.locator('#result-screen').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#final-score').textContent(), '100');
  assert.match(await page.locator('#result-title').textContent(), /Scam Guardian/);
  assert.match(await page.locator('#score-page-link').getAttribute('href'), /share\/4\/$/);
  await page.screenshot({ path: 'test-results/mobile-result.png', fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 1, `Mobile horizontal overflow: ${overflow}px`);

  await page.locator('#language-toggle').click();
  assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
  assert.equal(await page.locator('#result-title').textContent(), 'حارس ضد النصب');
  await page.screenshot({ path: 'test-results/arabic-result.png', fullPage: true });
  await page.locator('#language-toggle').click();

  const downloadPromise = page.waitForEvent('download');
  await page.locator('#download-button').click();
  const download = await downloadPromise;
  await download.saveAs('test-results/score-card.png');

  const desktop = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  desktop.on('pageerror', (error) => errors.push(error.message));
  await desktop.goto(baseUrl, { waitUntil: 'networkidle' });
  await desktop.addStyleTag({ content: '.skip-link{display:none!important}' });
  await desktop.screenshot({ path: 'test-results/desktop-start.png', fullPage: true });
  const desktopOverflow = await desktop.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(desktopOverflow <= 1, `Desktop horizontal overflow: ${desktopOverflow}px`);
  assert.deepEqual(errors, []);
  console.log('PASS: full 8-round flow, scoring, RTL, download, mobile and desktop screenshots.');
} finally {
  await browser.close();
}
