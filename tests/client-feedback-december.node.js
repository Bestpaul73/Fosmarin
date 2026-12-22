import test from 'node:test';
import assert from 'node:assert/strict';
import { navigation } from '../src/data/navigation.js';
import { buildSearchItems } from '../src/data/searchIndex.js';
import { availableLanguages, enabledLanguageCodes } from '../src/i18n/languages.js';

const removedIds = [
  'fibre-optic-acoustic-sensing', 'using-dark-fibre-in-existing-cables',
  'multi-parameter-monitoring', 'system-architecture-and-components', 'data-processing-and-algorithms',
];
const expectedSections = [
  'how-it-works', 'predictive-analytics-and-ai',
  'integration-interoperability-and-security',
];

test('Technology retains three approved sections in order', () => {
  assert.deepEqual(navigation.find(({ path }) => path === '/technology').sections.map(({ id }) => id), expectedSections);
});

test('Consortium is removed and Roles & Contributions ends About', () => {
  assert.ok(!navigation.some(({ path }) => path === '/consortium'));
  assert.equal(navigation.find(({ path }) => path === '/about').sections.at(-1).id, 'roles-and-contributions');
});

test('the first release still publishes English only', () => {
  assert.deepEqual(enabledLanguageCodes, ['en']);
});

for (const { code, prefix } of availableLanguages) {
  const { default: dictionary } = await import(`../src/i18n/${code}.js`);
  test(`${code}: removed blocks are absent from translations and search`, () => {
    assert.ok(dictionary.home.heroVisual.imageAlt.trim());
    assert.equal('readoutMessages' in dictionary.home.heroVisual, false);
    assert.ok(!('stats' in dictionary.home.hero));
    assert.ok(!('statsLabel' in dictionary.home.hero));
    assert.equal('simpleWords' in dictionary.technology, false);
    assert.equal('darkFibre' in dictionary.technology, false);
    for (const key of ['multi', 'architecture', 'processing']) assert.ok(!(key in dictionary.technology));
    assert.ok(dictionary.technology.predictive.highlightLabel.trim());
    assert.ok(dictionary.technology.predictive.highlightText.trim());
    const labels = dictionary.navigation['/technology'].sections;
    assert.deepEqual(Object.keys(labels), expectedSections);
    for (const id of removedIds) assert.equal(id in labels, false);
    const items = buildSearchItems(dictionary, (path) => `${prefix}${path}`);
    for (const id of removedIds) assert.equal(items.some((item) => item.path.endsWith(`#${id}`)), false);
    const sections = items.filter((item) => item.type === 'section' && item.path.startsWith(`${prefix}/technology#`));
    assert.deepEqual(sections.map(({ path }) => path.split('#')[1]), expectedSections);
    assert.ok(sections[1].searchFragments.includes(dictionary.technology.predictive.highlightLabel));
    assert.ok(sections[1].searchFragments.includes(dictionary.technology.predictive.highlightText));
  });
}

for (const { code, prefix } of availableLanguages) {
  const { default: dictionary } = await import(`../src/i18n/${code}.js`);
  test(`${code}: moved consortium content has only its new search destinations`, () => {
    assert.ok(!dictionary.navigation['/consortium']);
    const labels = dictionary.navigation['/about'].sections;
    assert.equal(Object.keys(labels).at(-1), 'roles-and-contributions');
    assert.equal(dictionary.about.consortiumGlance.linkLabel, labels['roles-and-contributions']);
    for (const key of ['hero', 'partners', 'stakeholders']) assert.ok(!(key in dictionary.consortium));
    const items = buildSearchItems(dictionary, (path) => `${prefix}${path}`);
    assert.ok(!items.some(({ path }) => path.startsWith(`${prefix}/consortium`)));
    assert.equal(items.filter(({ path }) => path === `${prefix}/#partner-map`).length, 1);
    assert.equal(items.filter(({ path }) => path === `${prefix}/about#roles-and-contributions`).length, 1);
  });
}

const hiddenUseCases = ['ports-and-harbours', 'search-and-rescue-support'];
const visibleUseCases = ['telecom-cables-protection', 'power-cables-monitoring', 'offshore-wind-farms', 'pipelines-monitoring', 'shallow-water-monitoring'];

test('Use Cases exposes only the five approved sections', () => {
  assert.deepEqual(navigation.find(({ path }) => path === '/use-cases').sections.map(({ id }) => id), visibleUseCases);
});

for (const { code, prefix } of availableLanguages) {
  const { default: dictionary } = await import(`../src/i18n/${code}.js`);
  test(`${code}: pending Use Cases are preserved but not searchable`, () => {
    const items = buildSearchItems(dictionary, (path) => `${prefix}${path}`);
    for (const id of hiddenUseCases) {
      assert.equal(dictionary.useCases.items[id].status, 'client-input');
      assert.ok(dictionary.navigation['/use-cases'].sections[id]);
      assert.ok(!items.some(({ path }) => path === `${prefix}/use-cases#${id}`));
    }
    const sections = items.filter(({ path }) => path.startsWith(`${prefix}/use-cases#`));
    assert.deepEqual(sections.map(({ path }) => path.split('#')[1]), visibleUseCases);
    for (const item of sections) {
      const copy = dictionary.useCases.items[item.path.split('#')[1]];
      assert.deepEqual(item.searchFragments, [copy.eyebrow, copy.title, copy.intro]);
    }
  });
}

const challengeSections = ['global-context', 'threats-to-subsea-cables', 'current-gaps', 'why-action-is-needed', 'policy-and-eu-actions'];

test('Challenge follows the revised section order in navigation and all languages', async () => {
  assert.deepEqual(navigation.find(({ path }) => path === '/challenge').sections.map(({ id }) => id), challengeSections);
  for (const { code, prefix } of availableLanguages) {
    const { default: dictionary } = await import(`../src/i18n/${code}.js`);
    assert.deepEqual(Object.keys(dictionary.navigation['/challenge'].sections), challengeSections, code);
    assert.ok(!('cost' in dictionary.challenge), code);
    const items = buildSearchItems(dictionary, (path) => `${prefix}${path}`);
    const sections = items.filter(({ path }) => path.startsWith(`${prefix}/challenge#`));
    assert.deepEqual(sections.map(({ path }) => path.split('#')[1]), challengeSections, code);
    const context = dictionary.challenge.globalContext;
    assert.deepEqual(sections[0].searchFragments, [context.eyebrow, context.title, context.intro], code);
  }
});

test('News and Events are published; empty news sections remain available for later use', async () => {
  const { newsItems, eventItems } = await import('../src/data/news.js');
  const ids = ['additess-maritime-situational-awareness-2026', 'plocan-fosmarin-project-profile', 'fosmarin-kick-off-meeting-vienna-2026', 'fosmarin-project-launch-2026'];
  const hidden = ['press-releases', 'media-gallery', 'workshops'];
  assert.deepEqual(newsItems.map(({ id }) => id), ids);
  assert.equal(newsItems[0].date, '2026-11-26');
  assert.equal(newsItems[1].date, undefined);
  assert.deepEqual(navigation.find(({ path }) => path === '/news').sections.map(({ id }) => id), ['latest-news','events']);
  for (const { code, prefix } of availableLanguages) {
    const { default: dictionary } = await import(`../src/i18n/${code}.js`);
    const labels = dictionary.navigation['/news'].sections;
    assert.equal(labels['latest-news'], dictionary.navigation['/news'].title);
    assert.notEqual(labels['latest-news'], dictionary.home.latestNews.eyebrow);
    assert.equal(labels.events, dictionary.news.events.title);
    for (const id of hidden) assert.ok(labels[id]);
    for (const id of ids) assert.ok(dictionary.home.latestNews.items[id].title);
    for (const item of newsItems.filter(({ sourceUrl }) => sourceUrl)) {
      assert.equal(new URL(item.sourceUrl).protocol, 'https:');
      assert.ok(dictionary.home.latestNews.items[item.id].sourceLabel);
      assert.ok(dictionary.home.latestNews.items[item.id].excerpt);
    }
    for (const item of eventItems) assert.ok(dictionary.news.events.items[item.id].excerpt);
    const items = buildSearchItems(dictionary, (path) => `${prefix}${path}`);
    const sections = items.filter(({ path }) => path.startsWith(`${prefix}/news#`));
    assert.deepEqual(sections.map(({ path }) => path.split('#')[1]), ['latest-news', 'events']);
    assert.ok(sections[0].searchText.includes('additess'));
    assert.ok(sections[0].searchText.includes('plocan'));
    assert.ok(sections[1].searchFragments.includes(dictionary.news.events.items[eventItems[0].id].excerpt));
  }
});

test('Research activities are linked from Events and available in navigation and search', async () => {
  const { eventItems } = await import('../src/data/news.js');
  const { researchActivities } = await import('../src/data/researchActivities.js');
  const aboutSections = navigation.find(({ path }) => path === '/about').sections.map(({ id }) => id);
  assert.equal(aboutSections[aboutSections.indexOf('objectives') + 1], 'research-activities');
  assert.equal(eventItems[0].href, '/about#research-activities');
  for (const { code, prefix } of availableLanguages) {
    const { default: dictionary } = await import(`../src/i18n/${code}.js`);
    const copy = dictionary.about.researchActivities;
    assert.equal(dictionary.navigation['/about'].sections['research-activities'], copy.title);
    assert.deepEqual(Object.keys(copy.items), researchActivities.map(({ id }) => id));
    const section = buildSearchItems(dictionary, (path) => `${prefix}${path}`).find(({ path }) => path === `${prefix}/about#research-activities`);
    for (const item of Object.values(copy.items)) {
      assert.ok(section.searchFragments.includes(item.text), code);
      assert.ok(!('linkLabel' in item), code);
    }
    assert.ok(dictionary.news.events.items[eventItems[0].id].linkLabel);
  }
});

test('Resources is temporarily unpublished, with content preserved in all seven dictionaries', async () => {
  assert.ok(!navigation.some(({ path }) => path === '/resources'));
  for (const { code, prefix } of availableLanguages) {
    const { default: dictionary } = await import(`../src/i18n/${code}.js`);
    assert.equal(Object.keys(dictionary.navigation['/resources'].sections).length, 8);
    assert.equal(dictionary.resourcesPage.presentations.items.length, 2);
    assert.ok(dictionary.resourcesPage.hero.title);
    const items = buildSearchItems(dictionary, (path) => `${prefix}${path}`);
    assert.ok(!items.some(({ path }) => path.startsWith(`${prefix}/resources`)), code);
  }
});

test('Contact exposes only its form while the other sections remain available for later use', async () => {
  assert.deepEqual(navigation.find(({ path }) => path === '/contact').sections.map(({ id }) => id), ['contact-form']);
  for (const { code, prefix } of availableLanguages) {
    const { default: dictionary } = await import(`../src/i18n/${code}.js`);
    const labels = dictionary.navigation['/contact'].sections;
    assert.ok(labels['get-in-touch'] && labels['social-media-links']);
    assert.ok(dictionary.contact.details && dictionary.contact.social);
    assert.ok(dictionary.contact.form.note);
    const sections = buildSearchItems(dictionary, (path) => `${prefix}${path}`).filter(({ path }) => path.startsWith(`${prefix}/contact#`));
    assert.deepEqual(sections.map(({ path }) => path.split('#')[1]), ['contact-form'], code);
  }
});
