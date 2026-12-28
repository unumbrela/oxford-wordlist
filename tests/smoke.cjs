// Run with node --test tests/smoke.cjs after installing playwright-core and Chromium.
const assert = require('node:assert/strict');
const { cpSync, mkdtempSync, rmSync, writeFileSync, readFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { resolve } = require('node:path');
const { test } = require('node:test');
const { chromium } = require('playwright-core');
const manifest = require('../manifest.json');

const root = resolve(__dirname, '..');
const labels = {
  en: ['Meaning', 'Full entry ↗'],
  zh_CN: ['释义', '完整词条 ↗'],
  zh_TW: ['釋義', '完整詞條 ↗']
};

const site = 'https://www.oxfordlearnersdictionaries.com';
const list = '/us/wordlists/oxford3000-5000';
const noun = '/us/definition/english/plant_1';
const verb = '/us/definition/english/plant_2';
const article = '/us/definition/english/an_1';

// Synthetic markup and original examples. All browser requests are intercepted.
const row = (path, pos, word = 'plant') => `<li data-hw="${word}">
  <a href="${path}">${word}</a><span class="pos">${pos}</span><div>
    <div class="sound pron-uk" data-src-mp3="/media/${word}-uk.mp3">UK</div>
    <div class="sound pron-us" data-src-mp3="/media/${word}-us.mp3">US</div>
  </div></li>`;
const wordlist = `<ul id="wordlistsContentPanel">${row(noun, 'noun')}${row(noun, 'noun')}
  ${row(article, 'indefinite article', 'an')}${row(verb, 'verb')}</ul>`;
const phon = (file, ipa) => `<div class="sound" data-src-mp3="${site}/media/${file}.mp3"></div>
  <span class="phon">${ipa}</span>`;
const phonetics = (uk, us) => `<span class="phonetics"><div class="phons_br">${uk}</div>
  <div class="phons_n_am">${us}</div></span>`;
const entry = (header, ...senses) => `<main id="entryContent"><article class="entry">
  <div class="top-container"><div class="webtop">${header}</div></div>
  <ol class="${senses.length === 1 ? 'sense_single' : 'senses_multiple'}">
    ${senses.map(([meaning, example]) => `<li class="sense"><span class="def">${meaning}</span>
      <ul class="examples"><li><span class="x">${example}</span></li></ul></li>`).join('')}
  </ol></article></main>`;
const nounEntry = entry(
  phonetics(phon('plant-uk', '/plɑːnt/'), phon('plant-us', '/plænt/')),
  ['a living thing such as a fern', 'Our <span class="cl">indoor plant</span> grew three new leaves.'],
  ['a building where goods are produced', 'The glass plant hires apprentices each spring.']
);
const verbEntry = entry(
  `<div class="collapse">${phonetics(phon('plants-uk', '/plɑːnts/'), phon('plants-us', '/plænts/'))}</div>`,
  ['to put a seed in soil', 'We plant beans by the blue gate.']
);
// The list selects the second UK recording but the first US recording.
const articleEntry = entry(phonetics(
  phon('an-weak-uk', '/ən/') + '<span class="prefix">strong form</span>' + phon('an-uk', '/æn/'),
  phon('an-us', '/ən/') + '<span class="prefix">strong form</span>' + phon('an-strong-us', '/æn/')
));

// Chromium's --lang flag does not control the extension UI on every OS.
// Exercise each real catalog by making it the only fallback in a temporary copy.
function singleLocaleCopy(dir, locale) {
  const scripts = manifest.content_scripts.flatMap(script => [...script.js, ...script.css]);
  for (const file of [...scripts, 'icons', '_locales/' + locale]) {
    cpSync(resolve(root, file), resolve(dir, file), { recursive: true });
  }
  writeFileSync(resolve(dir, 'manifest.json'), JSON.stringify({ ...manifest, default_locale: locale }));
}

async function openWordlist(t, locale, simulateTranslation = false) {
  const extension = locale ? mkdtempSync(resolve(tmpdir(), 'wordlist-test-')) : root;
  let context;
  t.after(async () => {
    try {
      await context?.close();
    } finally {
      if (locale) rmSync(extension, { recursive: true, force: true });
    }
  });
  if (locale) singleLocaleCopy(extension, locale);
  if (simulateTranslation) {
    assert.notEqual(extension, root);
    // Inject test data only into the temporary extension's isolated world.
    const file = resolve(extension, 'sense-translation.js');
    const mock = `
      Object.defineProperty(globalThis, 'Translator', { value: {
        availability: async () => 'downloadable',
        async create() {
          if (!navigator.userActivation.isActive) throw new Error('No user activation');
          return {
            async translate(text) {
              if (text.includes('fern')) {
                await new Promise(resolve => document.addEventListener('finish-first', resolve, {once: true}));
                return '蕨类等植物';
              }
              if (text.includes('goods')) return '生产商品的建筑';
              throw new Error('Failed');
            }
          };
        }
      } });
    `;
    writeFileSync(file, mock + readFileSync(file, 'utf8'));
  }
  context = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    headless: true,
    args: [`--disable-extensions-except=${extension}`, `--load-extension=${extension}`]
  });
  context.setDefaultTimeout(5000);
  const lookups = [];
  await context.route('**/*', route => {
    const { origin, pathname } = new URL(route.request().url());
    const html = body => route.fulfill({ contentType: 'text/html', body });
    if (origin !== site) return route.abort();
    if (pathname === list) return html(wordlist);
    if (!pathname.startsWith('/us/definition/')) return route.abort();
    const first = !lookups.includes(pathname);
    lookups.push(pathname);
    if (pathname === noun) return html(nounEntry);
    if (pathname === article) return html(articleEntry);
    if (pathname !== verb) return route.abort();
    return first ? route.fulfill({ status: 429 }) : html(verbEntry);
  });

  const page = await context.newPage();
  await page.goto(site + list);
  const n = page.locator('li[data-hw]').first();
  const v = page.locator('li[data-hw]').last();
  const toggle = n.locator('.owl-toggle');
  await toggle.waitFor();
  return { page, n, v, toggle, lookups };
}

test('MV3 follows Chrome, loads on demand, switches senses and retries a different part of speech', async t => {
  assert.equal(manifest.default_locale, 'en');
  const { page, n, v, toggle, lookups } = await openWordlist(t);
  // Read Chrome's actual UI language in the extension's isolated world.
  const session = await page.context().newCDPSession(page);
  let contextId;
  session.on('Runtime.executionContextCreated', ({ context }) => {
    if (context.origin.startsWith('chrome-extension://')) contextId = context.id;
  });
  await session.send('Runtime.enable');
  assert.ok(contextId);
  const { result } = await session.send('Runtime.evaluate', {
    contextId,
    expression: '[chrome.i18n.getUILanguage(), chrome.runtime.getManifest().name]',
    returnByValue: true
  });
  const [language, name] = result.value;
  const code = language.replace('-', '_');
  const locale = labels[code] ? code : 'en';
  const [button, source] = labels[locale];
  const catalog = require('../_locales/' + locale + '/messages.json');
  assert.equal(name, catalog.extensionName.message);
  t.diagnostic('Chrome UI ' + language + ' → ' + locale);
  assert.equal(await toggle.innerText(), button);
  assert.deepEqual(lookups, []);
  await toggle.click();
  assert.equal(await n.locator('.owl-source').innerText(), source);
  assert.match(await n.locator('.owl-zh-text').first().innerText(), /植物/);
  assert.equal(await n.locator('.owl-emphasis').innerText(), 'indoor plant');
  assert.equal(await n.locator('.owl-items').innerText(), 'indoor plant');
  await n.locator('.owl-next').click();
  assert.match(await n.locator('.owl-definition').innerText(), /goods/);
  await toggle.click();
  await toggle.click();
  assert.match(await n.locator('.owl-example').innerText(), /apprentices/);
  assert.deepEqual(lookups, [noun]);

  await v.locator('.owl-toggle').click();
  await v.locator('.owl-notice button').waitFor();
  assert.match(await v.locator('.owl-zh-text').innerText(), /[种種]植/);
  await v.locator('.owl-notice button').click();
  assert.match(await v.locator('.owl-definition').innerText(), /seed/);
  assert.equal(await v.locator('.owl-pronunciations').count(), 0, 'ignore inflected forms');
  assert.equal(await v.locator('.owl-source').getAttribute('href'), site + verb);
  assert.deepEqual(lookups, [noun, verb, verb]);
});

test('Native audio loads IPA independently, shares the entry and supports replay', async t => {
  const { page, n, toggle, lookups } = await openWordlist(t, 'en');
  const ipa = n.locator('.owl-pronunciations');
  const sounds = n.locator('.sound');
  await sounds.evaluateAll(nodes => nodes.forEach(node => {
    node.addEventListener('click', () => node.dataset.plays = String(Number(node.dataset.plays || 0) + 1));
  }));
  await n.locator('.pron-uk').click();
  assert.equal(await ipa.locator('.owl-ipa-uk .owl-ipa-text').innerText(), '/plɑːnt/');
  assert.equal(await ipa.locator('.owl-ipa-us .owl-ipa-text').innerText(), '/plænt/');
  assert.equal(await n.locator('.owl-card').count(), 0);
  await toggle.click();
  await n.locator('.owl-definition').waitFor();
  await toggle.click();
  assert.ok(await ipa.isVisible());
  await ipa.locator('.owl-ipa-uk').click();
  assert.equal(await n.locator('.pron-uk').getAttribute('data-plays'), '2');
  await ipa.locator('.owl-ipa-us').press('Enter');
  assert.deepEqual(await sounds.evaluateAll(nodes => nodes.map(node => node.dataset.plays)), ['2', '1']);
  const duplicate = page.locator('li[data-hw="plant"]').nth(1);
  await duplicate.locator('.pron-uk').evaluate(node => node.dataset.srcMp3 = '/media/different.mp3');
  await duplicate.locator('.owl-toggle').click();
  assert.equal(await duplicate.locator('.owl-ipa-uk .owl-ipa-text').innerText(), '/plɑːnt/');
  assert.equal(await duplicate.locator('button.owl-ipa-uk').count(), 0, 'no replay for mismatched audio');
  assert.deepEqual(lookups, [noun]);

  const an = page.locator('li[data-hw="an"]');
  await an.locator('.pron-us').click();
  assert.equal(await an.locator('.owl-ipa-uk .owl-ipa-text').innerText(), '/æn/');
  assert.equal(await an.locator('.owl-ipa-us .owl-ipa-text').innerText(), '/ən/');
  await an.locator('.owl-toggle').click();
  await an.locator('.owl-source').waitFor();
  assert.equal(await an.locator('.owl-definition').count(), 0);
  assert.equal(await an.locator('.owl-notice button').count(), 0, 'no retry for a valid cross-reference');
  assert.deepEqual(lookups, [noun, article]);
});

for (const [locale, [button, source]] of Object.entries(labels)) {
  test('MV3 loads the ' + locale + ' catalog as its fallback', async t => {
    const { n, toggle } = await openWordlist(t, locale);
    assert.equal(await toggle.innerText(), button);
    assert.match(await toggle.getAttribute('aria-label'), /plant/);
    await toggle.click();
    assert.equal(await n.locator('.owl-source').innerText(), source);
    assert.deepEqual(await n.locator('.owl-pronunciations .owl-accent').allInnerTexts(),
      locale === 'en' ? ['UK', 'US'] : ['英', '美']);
    assert.equal(await n.locator('.owl-card').getAttribute('lang'), locale.replace('_', '-'));
    assert.match(await n.locator('.owl-count').innerText(), /1.*2/);
    assert.equal(await n.locator('.owl-definition').getAttribute('lang'), 'en');
    assert.match(await n.locator('.owl-definition').innerText(), /fern/);
    const glossary = n.locator('.owl-zh-text').first();
    assert.equal(await glossary.getAttribute('lang'), locale === 'zh_TW' ? 'zh-Hant' : 'zh-Hans');
    assert.ok((await glossary.innerText()).includes(locale === 'zh_TW' ? '工廠' : '工厂'));
  });
}

test('Chinese glosses stay visible and a delayed sense translation cannot replace a newer one', async t => {
  const { page, n, v, toggle } = await openWordlist(t, 'zh_CN', true);
  await toggle.click();
  const meaning = n.locator('.owl-translation .owl-zh-text');
  await n.locator('.owl-translate').click();
  await n.locator('.owl-next').click();
  assert.equal(await meaning.innerText(), '生产商品的建筑');
  await page.evaluate(() => document.dispatchEvent(new Event('finish-first')));
  assert.equal(await meaning.innerText(), '生产商品的建筑');
  await n.locator('.owl-prev').click();
  assert.equal(await meaning.innerText(), '蕨类等植物');
  await v.locator('.owl-toggle').click();
  await v.locator('.owl-notice button').click();
  assert.equal(await v.locator('.owl-translate').innerText(), '重新翻译');
  assert.match(await v.locator('.owl-zh-text').first().innerText(), /种植/);
});
