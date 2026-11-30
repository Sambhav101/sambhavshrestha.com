const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

// index.html is opened straight from disk; no server needed.
const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');

// Fonts are stubbed so no test depends on the network.
async function open(page) {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
  await page.goto(URL);
}

test('page loads with the right title and no console errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await open(page);
  await expect(page).toHaveTitle('Sambhav Shrestha');
  expect(errors).toEqual([]);
});

test('has all five section ids and the four intro links', async ({ page }) => {
  await open(page);
  for (const id of ['top', 'work', 'projects', 'education', 'contact']) {
    await expect(page.locator('#' + id)).toHaveCount(1);
  }
  await expect(page.locator('#top .links a')).toHaveCount(4);
});

test('work has four job rows and education has two', async ({ page }) => {
  await open(page);
  await expect(page.locator('#work .job')).toHaveCount(4);
  await expect(page.locator('#education .job')).toHaveCount(2);
});

test('all eight project notes are visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await open(page);
  await expect(page.locator('#projects .card:visible')).toHaveCount(8);
  await context.close();
});

// One note per row makes the phone page long, so only the first four show at 430px and below.
for (const [width, count] of [[390, 4], [430, 4], [431, 8]]) {
  test(`${count} project notes are visible at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await open(page);
    await expect(page.locator('#projects .card:visible')).toHaveCount(count);
  });
}

// The dot grid is fainter and wider apart on small screens, where it crowds the text.
for (const [width, grid, dot] of [[640, '32px 32px', 'rgb(227, 229, 231)'], [641, '24px 24px', 'rgb(207, 211, 218)']]) {
  test(`dot grid is ${grid.split(' ')[0]} apart at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await open(page);
    const bg = await page.evaluate(() => { const s = getComputedStyle(document.body); return { size: s.backgroundSize, image: s.backgroundImage }; });
    expect(bg.size).toBe(grid);
    expect(bg.image).toContain(dot);
  });
}

test('the page ships no script', async ({ page }) => {
  await open(page);
  await expect(page.locator('script')).toHaveCount(0);
});

test('every doodle and icon points at a symbol that exists', async ({ page }) => {
  await open(page);
  const missing = await page.locator('use').evaluateAll((uses) =>
    uses.map((u) => u.getAttribute('href')).filter((h) => !h || !document.querySelector('symbol' + h)));
  expect(missing).toEqual([]);
  // one doodle per project note
  await expect(page.locator('#projects .card .pic use')).toHaveCount(8);
});

// phone, tablet, desktop, and the first pixel either side of each breakpoint
for (const width of [390, 430, 431, 640, 641, 768, 1060, 1061, 1120, 1121, 1440]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await open(page);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(width);
  });
}

test('no drawn stroke is a flat line the wobble filter would erase', async ({ page }) => {
  await open(page);
  // A lone perfectly horizontal or vertical stroke has a zero-area box and disappears under #rough.
  const flat = await page.locator('.doodle').evaluateAll((shapes) => shapes
    .filter((s) => { const b = s.getBBox(); return b.width === 0 || b.height === 0; })
    .map((s) => (s.closest('symbol') || s.closest('svg')).id + ' ' + (s.getAttribute('d') || s.tagName)));
  expect(flat).toEqual([]);
});

test('every logo image resolves and is 160px or smaller', async ({ page }) => {
  await open(page);
  const logos = await page.locator('img').evaluateAll((imgs) => imgs.map((i) => ({
    src: i.getAttribute('src'), loaded: i.complete && i.naturalWidth > 0, longEdge: Math.max(i.naturalWidth, i.naturalHeight),
  })));
  expect(logos.length).toBe(6);
  expect(logos.filter((l) => !l.loaded).map((l) => l.src)).toEqual([]);
  expect(logos.filter((l) => l.longEdge > 160).map((l) => l.src)).toEqual([]);
});

test('outbound links are well formed and the resume exists', async ({ page }) => {
  await open(page);
  const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  const allowed = /^(mailto:[^@\s]+@[^@\s]+|https:\/\/(github\.com|linkedin\.com)\/\S+|\.\/resume\.pdf)$/;
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    expect(href, `unexpected href ${href}`).toMatch(allowed);
  }
  expect(fs.existsSync(path.join(ROOT, 'resume.pdf'))).toBe(true);
});

test('links show a focus outline for keyboard users', async ({ page }) => {
  await open(page);
  await page.keyboard.press('Tab');
  const focused = await page.evaluate(() => {
    const el = document.activeElement;
    return { tag: el.tagName, outline: getComputedStyle(el).outlineStyle };
  });
  expect(focused.tag).toBe('A');
  expect(focused.outline).not.toBe('none');
});

test('the name underline is drawn in full when motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page);
  const offset = await page.locator('.under .draw').evaluate((p) => getComputedStyle(p).strokeDashoffset);
  expect(parseFloat(offset)).toBe(0);
});
