import { test, expect } from '@playwright/test';
import { availableLanguages, languages, localizePath } from '../src/i18n/languages.js';

const removedIds = [
  'fibre-optic-acoustic-sensing', 'using-dark-fibre-in-existing-cables',
  'multi-parameter-monitoring', 'system-architecture-and-components', 'data-processing-and-algorithms',
];

for (const { code } of languages) {
  for (const width of [320, 393, 1440, 1920]) {
    test(`Home image and Technology removals: ${code}, ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(localizePath('/', code));
      const image = page.locator('.hero-visual img');
      await expect(image).toBeVisible();
      await expect(image).toHaveAttribute('src', /sea1.*\.jpg/);
      await expect(image).not.toHaveAttribute('alt', '');
      await expect.poll(() => image.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('.hero-visual svg, .hero-readout, .hero-stats')).toHaveCount(0);
      const actions = page.locator('.hero-actions a');
      await expect(actions).toHaveCount(2);
      for (const action of await actions.all()) {
        await expect(action).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        await action.hover();
        await expect(action).toHaveCSS('background-color', 'rgb(78, 242, 209)');
        await page.mouse.move(0, 0);
      }
      const copyBox = await page.locator('.hero-copy').boundingBox();
      const imageBox = await image.boundingBox();
      expect(imageBox.width / imageBox.height).toBeCloseTo(1032 / 1280, 2);
      if (width > 900) {
        expect(imageBox.x).toBeGreaterThan(copyBox.x + copyBox.width);
        const actionsRow = page.locator('.hero-actions');
        const actionsBox = await actionsRow.boundingBox();
        const visualBox = await page.locator('.hero-visual').boundingBox();
        expect(Math.abs(actionsBox.y + actionsBox.height - visualBox.y - visualBox.height)).toBeLessThan(2);
        await expect(actionsRow).toHaveCSS('justify-content', 'center');
      } else {
        expect(imageBox.y).toBeGreaterThan(copyBox.y + copyBox.height);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

      await page.goto(localizePath('/technology', code));
      for (const id of removedIds) {
        await expect(page.locator(`[id="${id}"]`)).toHaveCount(0);
        await expect(page.locator(`a[href$="#${id}"]`)).toHaveCount(0);
      }
      await expect(page.locator('.simple-words, .technology-dark-fibre')).toHaveCount(0);
      await expect(page.locator('.site-main img[src*="sea1"]')).toHaveCount(0);
      await expect(page.locator('#how-it-works')).toHaveCount(1);
      await expect(page.locator('#integration-interoperability-and-security')).toHaveCount(1);
      await expect(page.locator('.technology-highlight--data')).toHaveCount(1);
      const datasets = page.locator('#predictive-analytics-and-ai .technology-highlight--data');
      await expect(datasets).toBeVisible();
      await expect(datasets.locator('strong')).toHaveText('10');
      await page.locator('.search-trigger').click();
      await page.getByRole('searchbox').fill('FOAS');
      await expect(page.locator('.site-search-result').first()).toBeVisible();
      for (const id of removedIds) await expect(page.locator(`a[href$="#${id}"]`)).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  }
}

for (const { code } of languages) {
  test(`Consortium content moved to Home and About: ${code}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(localizePath('/', code));
    await expect(page.locator('.latest-news + #partner-map')).toHaveCount(1);
    await expect(page.locator('#partner-map .partner-map-image')).toHaveCount(1);
    await expect(page.locator('#roles-and-contributions')).toHaveCount(0);
    await expect(page.locator('a[href*="/consortium"]')).toHaveCount(0);
    await page.goto(localizePath('/about', code));
    await expect(page.locator('.site-main > section:last-child')).toHaveAttribute('id', 'roles-and-contributions');
    await expect(page.locator('#roles-and-contributions .consortium-role-card')).toHaveCount(4);
    await expect(page.locator('#consortium-at-a-glance .consortium-glance-link')).toHaveAttribute('href', localizePath('/about#roles-and-contributions', code));
    await expect(page.locator('#partner-map, #authorities-and-stakeholders')).toHaveCount(0);
    await page.goto(localizePath('/consortium', code));
    await expect(page.locator('.not-found')).toBeVisible();
    await expect(page.locator('link[rel="alternate"]')).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow');
  });
}

test('partner map opens country cards from territory hover and keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const map = page.locator('#partner-map .partner-map-canvas');
  await map.scrollIntoViewIfNeeded();
  await expect(page.locator('.partner-country-list')).toHaveCount(0);
  await expect(map.locator('.partner-map-regions path')).toHaveCount(8);
  const box = await map.boundingBox();
  // Interior of mainland Spain, away from the marker itself.
  await page.mouse.move(box.x + box.width * 245 / 720, box.y + box.height * 330 / 429.85);
  const popup = map.locator('.partner-map-popup');
  await expect(popup).toContainText('Spain');
  await expect(popup).toContainText('PLOCAN · CANALINK');
  // Move to Portugal, which is not a partner country.
  await page.mouse.move(box.x + box.width * 180 / 720, box.y + box.height * 345 / 429.85);
  await expect(popup).toHaveCount(0);
  await page.keyboard.press('Tab');
  await map.locator('button[data-country="AT"]').focus();
  await expect(popup).toContainText('AIT · MELCANO · NBG');
  await page.keyboard.press('Escape');
  await expect(popup).toHaveCount(0);
});

test('partner map cards open on touch without covering other markers', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const map = page.locator('#partner-map .partner-map-canvas');
  await map.locator('button[data-country="CY"]').tap();
  const popup = map.locator('.partner-map-popup');
  await expect(popup).toContainText('ADDITESS');
  const popupBox = await popup.boundingBox();
  const mapBox = await map.boundingBox();
  expect(popupBox.x).toBeGreaterThanOrEqual(0);
  expect(popupBox.x + popupBox.width).toBeLessThanOrEqual(393);
  expect(popupBox.y + popupBox.height).toBeLessThan(mapBox.y);
  await map.locator('button[data-country="ES"]').tap();
  await expect(popup).toContainText('PLOCAN · CANALINK');
  await page.locator('#partner-map-title').tap();
  await expect(popup).toHaveCount(0);
  await context.close();
});

for (const { code } of languages) {
  const { default: dictionary } = await import(`../src/i18n/${code}.js`);
  for (const width of [393, 1600]) {
    test(`Use Cases: approved sections, numbering and layout: ${code}, ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(localizePath('/use-cases', code));
      const sections = page.locator('.use-case-section');
      await expect(sections).toHaveCount(5);
      await expect(sections.locator('.use-case-number')).toHaveText(['01', '02', '03', '04', '05']);
      await expect(sections.last()).toHaveAttribute('id', 'shallow-water-monitoring');
      await expect(page.locator('.use-case-tags, .use-case-points, .use-case-section--client-input')).toHaveCount(0);
      await expect(page.locator('#ports-and-harbours, #search-and-rescue-support, a[href$="#ports-and-harbours"], a[href$="#search-and-rescue-support"]')).toHaveCount(0);
      const image = page.locator('.use-cases-scheme img');
      await expect(image).toHaveAttribute('src', /subsea-threat-detection.*\.webp/);
      await expect(image).toHaveAttribute('alt', dictionary.useCases.schemeAlt);
      await expect.poll(() => image.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
      for (let index = 0; index < 5; index++) {
        const section = sections.nth(index);
        const number = await section.locator('.use-case-number').boundingBox();
        const text = await section.locator('.use-case-main').boundingBox();
        if (width <= 700) expect(number.y + number.height).toBeLessThan(text.y);
        else if (index % 2 === 0) expect(number.x + number.width).toBeLessThan(text.x);
        else expect(text.x + text.width).toBeLessThan(number.x);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    });
  }
}

for (const { code } of languages) {
  test(`Challenge follows the revised section order: ${code}`, async ({ page }) => {
    await page.goto(localizePath('/challenge', code));
    const expected = ['global-context', 'threats-to-subsea-cables', 'current-gaps', 'why-action-is-needed', 'policy-and-eu-actions'];
    const sections = page.locator('.site-main > section[id]');
    await expect(sections).toHaveCount(expected.length);
    expect(await sections.evaluateAll((elements) => elements.map((element) => element.id))).toEqual(expected);
    await expect(page.locator('#the-cost-of-inaction, a[href$="#the-cost-of-inaction"]')).toHaveCount(0);
    await expect(page.locator('#global-context h2')).toBeVisible();
    await expect(page.locator('#global-context .why-it-matters-card')).toHaveCount(0);
  });
}

for (const { code } of languages) {
  for (const width of [393, 1600]) {
    test(`News and Events: source links, content order and layout: ${code}, ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(localizePath('/news', code));
      await expect(page.locator('#latest-news .latest-news-header')).toHaveCount(0);
      await expect(page.locator('#latest-news-title')).toHaveClass('sr-only');
      const news = page.locator('#latest-news .latest-news-card');
      await expect(news).toHaveCount(4);
      expect(await news.evaluateAll((elements) => elements.map((element) => element.id))).toEqual([
        'additess-maritime-situational-awareness-2026', 'plocan-fosmarin-project-profile',
        'fosmarin-kick-off-meeting-vienna-2026', 'fosmarin-project-launch-2026',
      ]);
      await expect(news.nth(1).locator('time')).toHaveCount(0);
      for (const [index, hostname] of ['additess.com', 'plocan.eu'].entries()) {
        const source = news.nth(index).locator('a');
        await expect(source).toHaveAttribute('target', '_blank');
        await expect(source).toHaveAttribute('rel', 'noopener noreferrer');
        expect(new URL(await source.getAttribute('href')).hostname).toBe(hostname);
      }
      await expect(page.locator('#events #fosmarin-kick-off-event-2026')).toHaveCount(1);
      const contentColumns = page.locator('#latest-news .latest-news-content, #events .news-event-content');
      const leftEdges = await contentColumns.evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().left));
      expect(Math.max(...leftEdges) - Math.min(...leftEdges)).toBeLessThan(1);
      const eventLink = page.locator('#events .news-event-card a');
      await expect(eventLink).toHaveAttribute('href', localizePath('/about#research-activities', code));
      await expect(eventLink).not.toHaveAttribute('target', '_blank');
      for (const id of ['press-releases','media-gallery','workshops']) {
        await expect(page.locator(`#${id}, a[href$="#${id}"]`)).toHaveCount(0);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await eventLink.click();
      await expect(page).toHaveURL(localizePath('/about#research-activities', code));
      const research = page.locator('#research-activities');
      await expect(research).toBeVisible();
      await expect(research.locator('.research-activity-card')).toHaveCount(3);
      await expect(research.locator('a[target="_blank"]')).toHaveCount(0);
      await expect(research.locator('.research-activity-card a')).toHaveCount(0);
      await expect(research.locator('a[href$="#consortium-at-a-glance"]')).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.goto(localizePath('/', code));
      await expect(page.locator('.latest-news-header')).toBeVisible();
      await expect(page.locator('.latest-news-card')).toHaveCount(1);
      await expect(page.locator('.latest-news-card')).toHaveAttribute('id', 'additess-maritime-situational-awareness-2026');
      await expect(page.locator('.latest-news-card a')).toHaveAttribute('href', localizePath('/news#additess-maritime-situational-awareness-2026', code));
    });
  }
}

for (const { code, prefix } of availableLanguages) {
  test(`Resources remains unpublished: ${code}`, async ({ page }) => {
    await page.goto(`${prefix}/resources`);
    await expect(page.locator('#not-found-title')).toBeVisible();
    await expect(page).toHaveTitle('Page not found | FOSMARIN');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow');
    await expect(page.locator('link[rel="alternate"], #fosmarin-jsonld')).toHaveCount(0);
    await expect(page.locator('.resources-section, a[href*="/resources"]')).toHaveCount(0);
    await expect(page.locator('.footer-navigation > .footer-column')).toHaveCount(4);
  });
}
