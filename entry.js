// All selectors are scoped to the main entry or one of its senses.
// Only plain text leaves the detached document, never the site's HTML.
function readOxfordEntry(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const entry = doc.querySelector('#entryContent .entry');
  if (!entry) return null;

  const clean = value => (value || '').replace(/\s+/g, ' ').trim();
  const text = node => clean(node?.textContent);
  const all = (root, selector) => Array.from(root.querySelectorAll(selector));
  const unique = items => [...new Set(items.filter(Boolean))];
  const values = (root, selector) => unique(all(root, selector).map(text));
  const sentence = value => /[.?!…][’”"')\]]*$/.test(value);

  // Headword audio is separate from verb forms, related words and idioms.
  // Multiple .phon values can share an accent (e.g. weak and strong forms).
  const top = entry.querySelector(':scope > .top-container .webtop > .phonetics');
  function pronunciations(region) {
    if (!top) return [];
    return all(top, ':scope > .' + region + ' > .phon').map(phon => ({
      ipa: text(phon),
      audio: phon.previousElementSibling?.getAttribute('data-src-mp3') || ''
    })).filter(item => item.ipa);
  }
  const phonetics = { uk: pronunciations('phons_br'), us: pronunciations('phons_n_am') };

  function readExamples(sense) {
    const examples = new Map();
    const nodes = all(sense, ':scope > .examples .x, .unbox[unbox="extra_examples"] .unx');
    for (const node of nodes) {
      const line = text(node);
      if (line && !examples.has(line)) {
        examples.set(line, { line, highlights: values(node, '.cl') });
      }
    }
    // The first examples are sometimes fragments, e.g. lists of words for "a".
    const lines = [...examples.values()];
    const sentences = lines.filter(example => sentence(example.line));
    return {
      lines: (sentences.length ? sentences : lines).slice(0, 5),
      hasSentences: sentences.length > 0
    };
  }

  function readCollocations(sense) {
    const groups = [];
    for (const list of all(sense, '.unbox[unbox="snippet"] .collocs_list')) {
      const label = text(list.previousElementSibling);
      const items = values(list, ':scope > li').filter(item => !/^(?:…|\.{3})$/.test(item));
      if (items.length) groups.push({ label, items });
    }
    // Keep Oxford's own headings and word order. Do not concatenate
    // fragments into phrases that the dictionary never uses.
    if (!groups.length) {
      const items = values(sense, ':scope > .examples .cl').filter(item => item.includes(' '));
      if (items.length) groups.push({ label: '', items: items.slice(0, 5) });
    }
    return groups;
  }

  const senses = [];
  // Some entries group senses by topic under an intermediate .shcut-g.
  // Some headwords, like "about" (adjective), have only idioms. In that
  // case the expression itself is necessary to understand the definition.
  const main = all(entry, ':scope > :is(.sense_single, .senses_multiple) .sense');
  const candidates = main.length ? main : all(entry, ':scope > .idioms .idm-g .sense');
  for (const sense of candidates) {
    if (sense.closest('.unbox, .phrv-g')) continue;
    const idiom = sense.closest('.idm-g');
    if (main.length && idiom) continue;
    const definition = text(sense.querySelector(':scope > .def, :scope > .sensetop .def'));
    if (!definition) continue;
    const level = sense.getAttribute('cefr') || sense.getAttribute('fkcefr');
    senses.push({
      definition,
      idiom: text(idiom?.querySelector('.idm')),
      level: /^[abc][12]$/i.test(level) ? level.toUpperCase() : '',
      usage: values(sense, ':scope > :is(.grammar,.labels), :scope > .sensetop :is(.grammar,.labels)').join(' '),
      patterns: values(sense, ':scope > .cf, :scope > .sensetop .cf, :scope > .examples > li > .cf'),
      examples: readExamples(sense),
      collocations: readCollocations(sense)
    });
  }
  if (!senses.length && !phonetics.uk.length && !phonetics.us.length) return null;
  return { pos: values(entry, ':scope > .top-container .webtop > .pos').join(', '), senses, phonetics };
}
