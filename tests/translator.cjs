const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');

const source = readFileSync(resolve(__dirname, '../sense-translation.js'), 'utf8');
function load(Translator, language = 'zh') {
  const create = runInNewContext(source + '\ncreateSenseTranslator', { Translator });
  return create(language);
}

test('missing or restricted translation reports unavailable', async () => {
  const missing = load(undefined);
  assert.equal(await missing.availability(), 'unavailable');
  await assert.rejects(missing.translate('word'));
  const restricted = load({
    availability: async () => { throw new Error('Blocked'); },
    create: () => assert.fail('Checking availability must not create a model')
  });
  assert.equal(await restricted.availability(), 'unavailable');
});

test('the click starts one shared model immediately and each sense keeps its result', async () => {
  let creations = 0;
  let finish;
  const translator = load({
    availability: async () => 'downloadable',
    create(options) {
      assert.equal(options.sourceLanguage, 'en');
      assert.equal(options.targetLanguage, 'zh-Hant');
      creations++;
      return new Promise(resolve => { finish = resolve; });
    }
  }, 'zh-Hant');
  assert.equal(await translator.availability(), 'downloadable');
  assert.equal(creations, 0);
  const first = translator.translate('a factory');
  assert.equal(creations, 1);
  const second = translator.translate('a living organism');
  assert.equal(await translator.availability(), 'downloading');
  finish({ translate: async text => text === 'a factory' ? '工廠' : '生物' });
  assert.deepEqual(await Promise.all([first, second]), ['工廠', '生物']);
  assert.equal(await translator.availability(), 'available');
  assert.equal(await translator.translate('a factory'), '工廠');
  assert.equal(creations, 1);
});

test('a failed download or translation can be retried', async () => {
  let attempts = 0;
  const translator = load({
    availability: async () => 'available',
    async create({ targetLanguage }) {
      assert.equal(targetLanguage, 'zh');
      attempts++;
      if (attempts === 1) throw new Error('Download failed');
      if (attempts === 2) return { translate: async () => '  ' };
      return { translate: async () => ' 工厂 ' };
    }
  });
  await assert.rejects(translator.translate('a factory'), /Download failed/);
  await assert.rejects(translator.translate('a factory'), /Empty translation/);
  assert.equal(await translator.translate('a factory'), '工厂');
});

test('registers a language pack progress listener only when translation is requested', async () => {
  const seen = [];
  const translator = load({
    availability: async () => 'downloadable',
    async create(options) {
      options.monitor({ addEventListener(name, handler) {
        assert.equal(name, 'downloadprogress');
        handler({ loaded: 0.25 });
        handler({ loaded: 1 });
      } });
      return { translate: async () => '一条记录' };
    }
  });
  assert.equal(await translator.availability(), 'downloadable');
  assert.deepEqual(seen, []);
  assert.equal(await translator.translate('a record', n => seen.push(n)), '一条记录');
  assert.deepEqual(seen, [25, 100]);
});

test('the bundled glossary distinguishes capitalization, grammar and traditional forms', () => {
  const script = readFileSync(resolve(__dirname, '../glossary.js'), 'utf8');
  const words = runInNewContext(script + '\nchineseGlossary');
  assert.equal(words.March.noun, '三月');
  assert.match(words.march.noun[0], /行军/);
  assert.match(words.a['indefinite article'][0], /一/);
  assert.match(words.record.noun[0], /唱片/);
  assert.match(words.record.verb[0], /录音/);
  assert.match(words.record.verb[1], /錄音/);
  assert.match(words['Wi-Fi™'].noun[0], /无线/);
});
