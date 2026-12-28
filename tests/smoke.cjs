// Run with node --test tests/smoke.cjs after installing playwright-core and Chromium.
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { test } = require('node:test');
const { chromium } = require('playwright-core');

const site = 'https://www.oxfordlearnersdictionaries.com';
const list = '/us/wordlists/oxford3000-5000';
const noun = '/us/definition/english/plant_1';
const verb = '/us/definition/english/plant_2';

// Synthetic markup and original examples. All browser requests are intercepted.
const row = (path, pos) => `<li data-hw="plant">
  <a href="${path}">plant</a><span class="pos">${pos}</span><div></div></li>`;
const wordlist = `<ul id="wordlistsContentPanel">${row(noun, 'noun')}${row(verb, 'verb')}</ul>`;
const entry = (...senses) => `<main id="entryContent"><article class="entry">
  <ol class="${senses.length === 1 ? 'sense_single' : 'senses_multiple'}">
    ${senses.map(([meaning, example]) => `<li class="sense"><span class="def">${meaning}</span>
      <ul class="examples"><li><span class="x">${example}</span></li></ul></li>`).join('')}
  </ol></article></main>`;
const nounEntry = entry(
  ['a living thing such as a fern', 'Our <span class="cl">indoor plant</span> grew three new leaves.'],
  ['a building where goods are produced', 'The glass plant hires apprentices each spring.']
);
const verbEntry = entry(['to put a seed in soil', 'We plant beans by the blue gate.']);

test('MV3 loads on demand, switches senses and retries a different part of speech', async t => {
  const extension = resolve(__dirname, '..');
  const context = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    headless: true,
    args: [`--disable-extensions-except=${extension}`, `--load-extension=${extension}`]
  });
  t.after(() => context.close());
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
    if (pathname !== verb) return route.abort();
    return first ? route.fulfill({ status: 429 }) : html(verbEntry);
  });

  const page = await context.newPage();
  await page.goto(site + list);
  const n = page.locator('li[data-hw]').first();
  const v = page.locator('li[data-hw]').last();
  const toggle = n.locator('.owl-toggle');
  await toggle.waitFor();
  assert.deepEqual(lookups, []);
  await toggle.click();
  assert.equal(await n.locator('.owl-emphasis').innerText(), 'indoor plant');
  assert.equal(await n.locator('.owl-items').innerText(), 'indoor plant');
  await n.locator('.owl-next').click();
  assert.match(await n.locator('.owl-definition').innerText(), /goods/);
  await toggle.click();
  await toggle.click();
  assert.match(await n.locator('.owl-example').innerText(), /apprentices/);
  assert.deepEqual(lookups, [noun]);

  await v.locator('.owl-toggle').click();
  await v.locator('.owl-notice button').click();
  assert.match(await v.locator('.owl-definition').innerText(), /seed/);
  assert.equal(await v.locator('.owl-source').getAttribute('href'), site + verb);
  assert.deepEqual(lookups, [noun, verb, verb]);
});
