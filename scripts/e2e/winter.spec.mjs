import { expect, test } from '@playwright/test';

test('winter mode activates only for its exact parameter and follows internal links', async ({ page }) => {
  for (const query of ['', '?css=', '?css=unknown', '?css=terminal']) {
    await page.goto(`/de/index.html${query}`);
    await expect(page.locator('.winter-overlay')).toHaveCount(0);
  }

  await page.goto('/de/index.html?css=winter');
  await expect(page.locator('html')).toHaveClass(/\btheme-winter\b/);
  await expect(page.locator('.winter-overlay')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('.winter-symbol')).toHaveCount(12);
  await expect(page.locator('a[href="/de/projekte.html?css=winter"]').first()).toBeVisible();
  await page.locator('a[href="/de/projekte.html?css=winter"]').first().click();
  await expect(page).toHaveURL(/\/de\/projekte\.html\?css=winter$/);
  await expect(page.locator('.winter-overlay')).toHaveCount(1);
});

test('circuit symbols receive individual random rotations without replacing the fall animation', async ({ page }) => {
  await page.addInitScript(() => {
    let sample = 0;
    Math.random = () => (sample++ % 12) / 12;
  });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/de/index.html?css=winter');
  const paths = page.locator('.winter-symbol path');
  await expect(paths).toHaveCount(12);
  const rotations = await paths.evaluateAll((elements) => elements.map((element) => element.getAttribute('transform')));
  expect(new Set(rotations).size).toBe(12);
  expect(rotations[0]).toBe('rotate(0 16 12)');
  expect(rotations[3]).toBe('rotate(90 16 12)');
  await expect(page.locator('.winter-symbol').first()).toHaveCSS('overflow', 'visible');
  await expect(page.locator('.winter-symbol').first()).toHaveCSS('animation-name', 'winter-fall');
});

for (const width of [320, 768, 1280]) {
  for (const colorScheme of ['light', 'dark']) {
    test(`${width}px ${colorScheme}: decorative symbols do not interfere with the page`, async ({ page, context, baseURL }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme, reducedMotion: 'no-preference' });
      const errors = [];
      const external = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
      page.on('request', (request) => { if (new URL(request.url()).origin !== new URL(baseURL).origin) external.push(request.url()); });

      await page.goto('/de/index.html?css=winter', { waitUntil: 'networkidle' });
      const overlay = page.locator('.winter-overlay');
      await expect(overlay).toBeVisible();
      await expect(page.locator('.winter-symbol:visible')).toHaveCount(width < 640 ? 6 : 12);
      await expect(overlay).toHaveCSS('pointer-events', 'none');
      await expect(overlay).toHaveCSS('color', colorScheme === 'light' ? 'rgb(102, 102, 102)' : 'rgb(187, 187, 187)');
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      await page.keyboard.press('Tab');
      await expect(page.locator('.skip-link')).toBeFocused();
      expect(errors).toEqual([]);
      expect(external).toEqual([]);
      expect(await context.cookies()).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
    });
  }
}

test('winter mode responds to motion preference changes and background visibility', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/de/index.html?css=winter');
  await expect(page.locator('.winter-overlay')).toHaveCount(0);

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.winter-symbol')).toHaveCount(12);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.locator('.winter-symbol').first()).toHaveCSS('animation-play-state', 'paused');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.locator('.winter-symbol').first()).toHaveCSS('animation-play-state', 'running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.winter-overlay')).toHaveCount(0);
});

test('the page remains usable without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(`${baseURL}/de/index.html?css=winter`);
    await expect(page.locator('.winter-overlay')).toHaveCount(0);
    await expect(page.locator('main h1')).toBeVisible();
  } finally {
    await context.close();
  }
});
