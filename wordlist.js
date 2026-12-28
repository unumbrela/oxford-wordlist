(() => {
  'use strict';
  const panel = document.getElementById('wordlistsContentPanel');
  if (!panel || panel.hasAttribute('data-owl-ready')) return;
  panel.setAttribute('data-owl-ready', '');

  const cache = new Map();
  let nextId = 0;
  const t = (key, ...args) => chrome.i18n.getMessage(key, args.map(String));
  const language = t('language');
  const traditional = language === 'zh-TW';
  const chinese = traditional ? 'zh-Hant' : 'zh-Hans';
  const translator = createSenseTranslator(traditional ? 'zh-Hant' : 'zh');
  const translations = new WeakMap();

  function headword(row) {
    // The site's data-hw attribute folds March and march into the same key.
    return row.querySelector(':scope > a')?.textContent.trim() || row.dataset.hw;
  }

  function wordGloss(row) {
    const word = headword(row);
    const pos = row.querySelector(':scope > .pos')?.textContent.trim();
    const entry = chineseGlossary[word]?.[pos] ?? chineseGlossary[word.toLowerCase()]?.[pos];
    const text = Array.isArray(entry) ? entry[traditional ? 1 : 0] : entry;
    return typeof text === 'string' ? text : '';
  }

  // Follow the original link, including its part-of-speech suffix (record_1 vs record_2).
  function entryURL(row) {
    const link = row.querySelector(':scope > a[href]');
    if (!link) return null;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !/^\/(us\/)?definition\/english\/[\w-]+\/?$/.test(url.pathname)) return null;
    return url.origin + url.pathname;
  }

  async function requestEntry(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(url, { mode: 'same-origin', signal: controller.signal });
      if (!response.ok) {
        const limited = [403, 429].includes(response.status);
        throw new Error(limited ? 'restricted' : 'http');
      }
      const entry = readOxfordEntry(await response.text());
      if (!entry) throw new Error('unrecognized');
      return entry;
    } finally {
      clearTimeout(timer);
    }
  }

  // Cache promises as well as results, so two clicks share one request.
  function lookup(url) {
    if (cache.has(url)) return cache.get(url);
    const task = requestEntry(url).catch(error => {
      if (cache.get(url) === task) cache.delete(url);
      throw error;
    });
    if (cache.size >= 64) cache.delete(cache.keys().next().value);
    cache.set(url, task);
    return task;
  }

  function el(tag, name, text) {
    const node = document.createElement(tag);
    node.className = 'owl-' + name;
    if (text) node.textContent = text;
    return node;
  }

  function button(name, text, label, action) {
    const control = el('button', name, text);
    control.type = 'button';
    control.setAttribute('aria-label', label);
    control.addEventListener('click', action);
    return control;
  }

  // The list uses relative URLs and the entry can use absolute URLs.
  function audioFile(path) {
    return (path || '').split(/[?#]/, 1)[0].split('/').pop();
  }

  function showIPA(row, phonetics) {
    if (!row.isConnected || row.querySelector(':scope > .owl-pronunciations')) return;
    const controls = row.querySelector(':scope > div');
    const group = el('span', 'pronunciations');
    group.lang = language;
    group.translate = false;
    for (const accent of ['uk', 'us']) {
      const variants = phonetics[accent];
      if (!variants.length) continue;
      const speaker = controls.querySelector('.sound.pron-' + accent);
      const file = audioFile(speaker?.getAttribute('data-src-mp3'));
      const match = file && variants.find(item => audioFile(item.audio) === file);
      // Only offer replay when the list actually plays this variant.
      const {ipa} = match || variants[0];
      const uk = accent === 'uk';
      const label = t(uk ? 'playBritish' : 'playAmerican', ipa);
      const item = match ? button('ipa', '', label, () => speaker.click()) : el('span', 'ipa');
      if (match) item.title = label;
      item.classList.add('owl-ipa-' + accent);
      const transcription = el('span', 'ipa-text', ipa);
      transcription.lang = uk ? 'en-GB' : 'en-US';
      item.append(el('span', 'accent', t(uk ? 'british' : 'american')), transcription);
      group.append(item);
    }
    if (group.childElementCount) controls.after(group);
  }

  function fullEntry(url) {
    const link = el('a', 'source', t('fullEntry'));
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function chineseLine(key, text) {
    const line = el('div', 'zh-line');
    const value = el('span', 'zh-text', text);
    value.lang = chinese;
    line.append(el('span', 'zh-label', t(key)), value);
    return line;
  }

  // The local dictionary groups meanings by part of speech. It does not
  // share Oxford's sense numbering, so never index it with the sense number.
  function addGloss(container, row) {
    const gloss = wordGloss(row);
    if (!gloss) return;
    const line = chineseLine('chineseGloss', gloss);
    line.title = t('glossHint');
    container.append(line);
  }

  function addTranslation(container, sense) {
    // Each render owns a fresh target. A late translation can never replace
    // the current sense after navigation, even on A → B → A.
    const slot = el('div', 'translation');
    container.append(slot);

    function display(text) {
      slot.replaceChildren(chineseLine('senseTranslation', text));
    }

    function offer(retry) {
      const label = t(retry ? 'retryTranslation' : 'translateSense');
      const action = button('translate', label, label, () => run(true));
      const hint = el('span', 'translate-hint', t(retry ? 'translationFailed' : 'languagePack'));
      slot.replaceChildren(action, hint);
    }

    async function run(fromClick) {
      const status = el('span', 'translate-hint', t(fromClick ? 'preparingTranslation' : 'translating'));
      slot.replaceChildren(status);
      try {
        const text = await translator.translate(sense.definition, progress => {
          if (status.isConnected) {
            status.textContent = progress < 100 ? t('downloadingPack', progress) : t('translating');
          }
        });
        if (!/\p{Script=Han}/u.test(text)) throw new Error('No Chinese text');
        translations.set(sense, text);
        if (slot.isConnected) display(text);
      } catch {
        if (slot.isConnected) offer(true);
      }
    }

    if (translations.has(sense)) {
      display(translations.get(sense));
      return;
    }
    translator.availability().then(state => {
      if (!slot.isConnected) return;
      if (state === 'available' || state === 'downloading') run(false);
      else if (state === 'downloadable') offer(false);
      else slot.remove();
    });
  }

  function field(container, key, lines, maxVisible) {
    if (!lines.length) return;
    const row = el('div', 'field');
    const body = el('div', 'body');
    body.lang = 'en';
    body.append(...lines);
    row.append(el('span', 'label', t(key)), body);
    if (lines.length > maxVisible) {
      const expandLabel = t('more_' + key, lines.length - maxVisible);
      const more = button('more', '', expandLabel, () => toggle(more.getAttribute('aria-expanded') !== 'true'));
      const toggle = open => {
        for (const line of lines.slice(maxVisible)) line.hidden = !open;
        more.setAttribute('aria-expanded', String(open));
        more.textContent = open ? t('less_' + key) : expandLabel;
        more.setAttribute('aria-label', more.textContent);
      };
      more.lang = language;
      toggle(false);
      body.append(more);
    }
    container.append(row);
  }

  function exampleLine({line, highlights}) {
    const example = el('div', 'example');
    let cursor = 0;
    for (const phrase of highlights) {
      const start = line.indexOf(phrase, cursor);
      if (start === -1) continue;
      example.append(line.slice(cursor, start), el('strong', 'emphasis', phrase));
      cursor = start + phrase.length;
    }
    example.append(line.slice(cursor));
    return example;
  }

  function collocationLine({label, items}) {
    const group = el('div', 'group');
    if (label) group.append(el('span', 'group-name', label));
    group.append(el('span', 'items', items.join('  ·  ')));
    return group;
  }

  function renderCard(card, entry, url, row) {
    const {senses, pos} = entry;
    const header = el('div', 'header');
    const count = el('span', 'count');
    const meta = el('span', 'meta');
    const content = el('div', 'content');
    let index = Number(row.dataset.owlIndex) || 0;
    const prev = button('prev', '', t('previousSense'), () => show(index - 1));
    const next = button('next', '', t('nextSense'), () => show(index + 1));
    if (senses.length > 1) header.append(prev, count, next);
    else header.append(count);
    header.append(meta, fullEntry(url));
    card.replaceChildren(header, content);

    function show(n) {
      index = Math.max(0, Math.min(n, senses.length - 1));
      row.dataset.owlIndex = String(index);
      const sense = senses[index];
      const focused = document.activeElement;
      prev.disabled = index === 0;
      next.disabled = index === senses.length - 1;
      if (focused === prev && prev.disabled) next.focus({ preventScroll: true });
      if (focused === next && next.disabled) prev.focus({ preventScroll: true });
      count.textContent = senses.length > 1 ? t('senseNumber', index + 1, senses.length) : t('oneSense');
      // A small number of Oxford links cover multiple parts of speech.
      const sharedPOS = pos && pos !== row.querySelector('.pos')?.textContent.trim() ? pos : '';
      meta.textContent = [sense.level, sharedPOS, sense.usage].filter(Boolean).join('  ·  ');
      meta.lang = 'en';
      const def = el('div', 'definition', sense.definition);
      def.lang = 'en';
      content.replaceChildren();
      if (sense.idiom) {
        const expression = el('div', 'pattern', sense.idiom);
        expression.lang = 'en';
        content.append(expression);
      }
      content.append(def);
      addGloss(content, row);
      addTranslation(content, sense);
      field(content, 'usage', sense.patterns.map(text => el('div', 'pattern', text)), 2);
      field(content, sense.examples.hasSentences ? 'examples' : 'phrases', sense.examples.lines.map(exampleLine), 2);
      field(content, 'collocations', sense.collocations.map(collocationLine), 2);
    }
    show(index);
  }

  function reveal(row) {
    // Only adjust the reading position if the clicked word is still in view.
    const rect = row.getBoundingClientRect();
    const bounds = panel.getBoundingClientRect();
    const top = Math.max(bounds.top, 0);
    const bottom = Math.min(bounds.bottom, window.innerHeight);
    if (rect.top + 40 < top || rect.top >= bottom || rect.bottom <= bottom) return;
    row.scrollIntoView({ block: rect.height > bottom - top ? 'start' : 'nearest' });
  }

  async function load(card, row, url) {
    card.setAttribute('aria-busy', 'true');
    card.replaceChildren(el('div', 'notice', t('loading')));
    addGloss(card, row);
    try {
      const entry = await lookup(url);
      showIPA(row, entry.phonetics);
      if (!card.isConnected) return;
      if (entry.senses.length) {
        renderCard(card, entry, url, row);
      } else {
        // Some headwords have audio and a cross-reference only.
        const note = el('div', 'notice', t('missingEntry'));
        note.append(fullEntry(url));
        card.replaceChildren(note);
        addGloss(card, row);
      }
    } catch (error) {
      if (!card.isConnected) return;
      let message = 'networkError';
      if (error.name === 'AbortError') message = 'timeoutError';
      if (error.message === 'restricted') message = 'accessError';
      if (error.message === 'unrecognized') message = 'missingEntry';
      const note = el('div', 'notice', t(message));
      const retry = button('more', t('retry'), t('retry'), () => load(card, row, url));
      note.append(retry, fullEntry(url));
      card.replaceChildren(note);
      addGloss(card, row);
    } finally {
      card.setAttribute('aria-busy', 'false');
      if (card.isConnected) reveal(row);
    }
  }

  function enhance(row) {
    const controls = row.querySelector(':scope > div');
    if (!controls || controls.querySelector('.owl-toggle')) return;
    const url = entryURL(row);
    if (!url) return;
    const word = [headword(row), row.querySelector('.pos')?.textContent.trim()].filter(Boolean).join(' ');
    const toggle = button('toggle', t('open'), t('openLabel', word), () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', t(open ? 'openLabel' : 'closeLabel', word));
      toggle.textContent = t(open ? 'open' : 'close');
      row.classList.toggle('owl-open', !open);
      if (open) {
        row.querySelector(':scope > .owl-card')?.remove();
        toggle.removeAttribute('aria-controls');
        return;
      }
      const card = el('section', 'card');
      card.id = 'owl-card-' + ++nextId;
      card.lang = language;
      card.setAttribute('aria-label', t('cardLabel', word));
      card.setAttribute('aria-live', 'polite');
      card.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        toggle.click();
        toggle.focus();
      });
      toggle.setAttribute('aria-controls', card.id);
      row.append(card);
      load(card, row, url);
    });
    toggle.lang = language;
    toggle.setAttribute('aria-expanded', 'false');
    controls.prepend(toggle);
    // Let Oxford play immediately, even if the entry request fails.
    controls.addEventListener('click', event => {
      if (!event.target.closest('.sound') || row.querySelector(':scope > .owl-pronunciations')) return;
      lookup(url).then(entry => showIPA(row, entry.phonetics)).catch(() => {});
    }, true);
  }

  // The site filters its pre-rendered rows with .hidden. Keep its search,
  // which expects every li to carry data-hw, and its sound controls intact.
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      enhance(target);
    }
  }, { rootMargin: '500px 0px', scrollMargin: '500px 0px' });
  for (const row of panel.querySelectorAll('li[data-hw]')) observer.observe(row);
})();
