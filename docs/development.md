# Development

Load the repository root as an unpacked extension in Chrome. There is no build step or runtime dependency. After editing code, reload the extension and refresh the word list.

## Package

Run the following from the repository root with Python 3.

```sh
python3 tools/package.py
```

The archive at `dist/oxford-wordlist.zip` places the manifest at the root. The packager includes both MIT notices, the bundled glossary, all three message catalogs, and the icons, styles and content scripts listed in the manifest. It excludes tests, documentation and local files.

## Interface languages

Chrome selects messages from `_locales/en`, `_locales/zh_CN` or `_locales/zh_TW` using its own UI language. English is the fallback. Use the same message keys and placeholders in all three catalogs. The extension localizes controls and accessible labels while keeping entry text in English. See [Chrome internationalization](https://developer.chrome.com/docs/extensions/reference/api/i18n).

## Pronunciation

A click on a speaker or the meaning button starts the same cached entry lookup. The parser reads only headword transcriptions in the main entry header to avoid picking up verb forms. Match the MP3 filename for each accent against the corresponding word list speaker. Only a verified match enables replay through the original speaker. Keep the IPA outside the card so closing it leaves the transcriptions visible.

## Chinese glossary

The generated `glossary.js` is committed, so ordinary builds work offline. To regenerate it, use the [ECDICT CSV at the pinned revision](https://github.com/skywind3000/ECDICT/blob/39cfb9672c0906b63569e0453c2e6abfb9ab182a/ecdict.csv), Python 3 and ICU’s `uconv`. The script verifies the CSV checksum. Set the `UCONV` environment variable if the executable is outside your search path.

```sh
python3 tools/build_glossary.py /path/to/ecdict.csv
```

The script selects common entries from ECDICT’s own frequency and vocabulary fields, groups short glosses by part of speech, applies `tools/glossary-edits.json`, and generates Traditional Chinese forms. Preserve the [upstream MIT notice](../third_party/ECDICT-LICENSE.txt) when redistributing the data.

The local glossary is independent of sense numbers. `sense-translation.js` uses [Chrome’s Translator API](https://developer.chrome.com/docs/ai/translator-api) for the selected English definition. A new translation target is created on each sense change so a delayed result cannot overwrite the current view.

## Browser test

Install the test dependencies once with Node.js 20 or later and npm.

```sh
npm install --no-save --package-lock=false playwright-core@1.55.1
npx playwright-core install chromium
node --test tests/smoke.cjs tests/translator.cjs
```

After installation the smoke test can run offline. It starts Chromium with a temporary profile, loads the extension and intercepts requests with original test data. It checks that lookups start on a click, senses and highlights render, repeated lookups share cached results, and a failed request for another part of speech can be retried.

The suite also checks Chrome’s active locale and loads each message catalog in a separate temporary extension copy. It does not change your browser or system language.

For a live check, open the [word list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000), search for `record` and open both rows. Check that the noun and verb follow their own entry links, stress different syllables and replay their own recordings when you click the IPA. Try switching senses and using the site's search, filters and pronunciation buttons. Keep dictionary responses and personal browser data out of commits.
