# Development

Load the repository root as an unpacked extension in Chrome. There is no build step or runtime dependency. After editing code, reload the extension and refresh the word list.

## Package

Run the following from the repository root with Python 3.

```sh
python3 tools/package.py
```

The archive at `dist/oxford-wordlist.zip` places the manifest at the root. The packager includes the MIT license, icons, styles and content scripts listed in the manifest. It excludes tests, documentation and local files.

## Browser test

Install the test dependencies once with Node.js 20 or later and npm.

```sh
npm install --no-save --package-lock=false playwright-core@1.55.1
npx playwright-core install chromium
node --test tests/smoke.cjs
```

After installation the smoke test can run offline. It starts Chromium with a temporary profile, loads the extension and intercepts requests with original test data. It checks that lookups start on a click, senses and highlights render, repeated lookups share cached results, and a failed request for another part of speech can be retried.

For a live check, open the [word list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000), search for `record` and open both rows. Check that the noun and verb follow their own entry links. Try switching senses and using the site's search, filters and pronunciation buttons. Keep dictionary responses and personal browser data out of commits.
