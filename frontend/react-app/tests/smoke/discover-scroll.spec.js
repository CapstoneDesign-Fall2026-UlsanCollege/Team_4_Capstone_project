import { test, expect } from './sample-fixture.js';

async function discover(page) {
  await page.goto('/');
  await page.locator('#landingDemo').click();
  await page.locator('[data-event-date="all"]').first().click();
  await page.locator('#filterBar [data-interest="all"]').click();
  await expect(page.locator('#eventsGrid .discover-event-card')).toHaveCount(9);
}

test('event scrolling keeps desktop highlights fixed and restores normal scrolling on other pages', async ({ page }) => {
  await discover(page);
  const events = page.getByRole('region', { name: 'Event discovery', exact: true });
  const highlights = page.getByRole('complementary', { name: 'Campus highlights', exact: true });
  const desktop = page.viewportSize().width > 980;
  if (desktop) {
    const sidebar = await highlights.boundingBox();
    const area = await events.boundingBox();
    await page.mouse.move(area.x + area.width / 2, area.y + 100);
    await page.mouse.wheel(0, 400);
    await expect.poll(() => events.evaluate(panel => panel.scrollTop)).toBeGreaterThan(0);
    expect((await highlights.boundingBox()).y).toBeCloseTo(sidebar.y, 1);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await events.focus();
    const position = await events.evaluate(panel => panel.scrollTop);
    await page.keyboard.press('PageDown');
    await expect.poll(() => events.evaluate(panel => panel.scrollTop)).toBeGreaterThan(position);
    await expect(events).toHaveCSS('scrollbar-width', 'none');
    expect(await events.evaluate(panel => getComputedStyle(panel, '::-webkit-scrollbar').display)).toBe('none');
    expect((await highlights.boundingBox()).y).toBeCloseTo(sidebar.y, 1);
    expect(await page.evaluate(() => scrollY)).toBe(0);
  } else {
    await page.mouse.move(150, 500);
    await page.mouse.wheel(0, 400);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
    expect(await events.evaluate(panel => panel.scrollTop)).toBe(0);
  }
  await page.locator('#mainNav [data-page="dashboard"]').click();
  await expect(page.locator('#page-dashboard')).toBeVisible();
  expect(await page.evaluate(() => getComputedStyle(document.body).overflowY)).not.toBe('hidden');
  await page.locator('#mainNav [data-page="discover"]').click();
  expect(await events.evaluate(panel => panel.scrollTop)).toBe(0);
  expect(await highlights.evaluate(panel => panel.scrollTop)).toBe(0);
  await page.locator('#navProfile').click();
  await expect(page.locator('#page-profile')).toBeVisible();
  expect(await page.evaluate(() => getComputedStyle(document.body).overflowY)).not.toBe('hidden');
});

test('short desktop windows keep every highlight reachable with independent keyboard scrolling', async ({ page }) => {
  await discover(page);
  const desktop = page.viewportSize().width > 980;
  if (desktop) await page.setViewportSize({ width: 1024, height: 600 });
  const events = page.getByRole('region', { name: 'Event discovery', exact: true });
  const highlights = page.getByRole('complementary', { name: 'Campus highlights', exact: true });
  if (desktop) {
    await expect.poll(() => highlights.evaluate(panel => panel.scrollHeight > panel.clientHeight)).toBe(true);
    await highlights.focus();
    await page.keyboard.press('End');
    await expect.poll(() => highlights.evaluate(panel => panel.scrollTop)).toBeGreaterThan(0);
    expect(await events.evaluate(panel => panel.scrollTop)).toBe(0);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    const stamp = page.locator('.discover-stamp');
    await expect(stamp).toBeInViewport();
    await expect(highlights).toHaveCSS('scrollbar-width', 'none');
    const content = await events.boundingBox();
    const header = await page.locator('.nav').boundingBox();
    expect(content.y).toBeGreaterThanOrEqual(header.y + header.height);
    expect(content.y + content.height).toBeLessThanOrEqual(page.viewportSize().height);
  } else {
    await highlights.scrollIntoViewIfNeeded();
    await expect(highlights).toBeInViewport();
    await expect(page.locator('.discover-crews')).toBeInViewport();
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
