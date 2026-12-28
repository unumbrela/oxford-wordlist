# Oxford Wordlist · Definitions and examples

Read definitions, examples and collocations directly in the **Oxford 3000 and 5000** word list. Expand a word, compare its meanings, then pick up where you left off. The controls are in Simplified Chinese and the dictionary entries are in English.

**[Download the Chrome extension](https://github.com/unumbrela/oxford-wordlist/releases/latest/download/oxford-wordlist.zip)** · [Releases](https://github.com/unumbrela/oxford-wordlist/releases) · [Open the word list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000) · [中文](README.md)

![The noun record expanded above the verb, with an example of how to use keep a record](docs/preview.png)

*The preview uses original demonstration text. In use, the extension reads the linked English entry on demand.*

## Install on desktop Chrome

1. Download `oxford-wordlist.zip` and extract it to a folder you plan to keep.
2. Enter `chrome://extensions/` in the address bar and enable **Developer mode**.
3. Choose **Load unpacked** and select the folder that directly contains `manifest.json`.
4. Open or reload the [Oxford 3000 and 5000 list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000). Look for **释义** just to the left of a level badge.

To update, replace the files in the same folder, reload the extension and refresh the word list. [Chrome installation guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## Try it with record

Search for `record`. Click **释义** on the noun and verb rows to compare usage. Try the existing pronunciation controls to hear how the stress changes.

| Control | What it does |
| --- | --- |
| 释义 / 收起 | Open or close a word without leaving the list. |
| Arrows beside 义项 | Change the sense and its examples, patterns and collocations together. |
| 更多例句 / 更多搭配 | See up to five examples or expand additional collocation groups. |
| 完整词条 | Open the original entry in another tab. |

## Scope and privacy

The extension runs on the specified word list pages and uses the site's own entry links. It needs an internet connection. It keeps up to 64 results in page memory until you reload. See the [privacy notice](PRIVACY.md).

Some entries combine parts of speech or lack examples or collocations. If the site changes or limits requests, use the full entry link. To [report a problem](https://github.com/unumbrela/oxford-wordlist/issues), include the word, part of speech, Chrome version and steps to reproduce it. Please redact personal details.

## Development and license

The Manifest V3 extension runs directly from source. See [development notes](docs/development.md) for packaging and offline browser tests.

The code is available under the [MIT License](LICENSE). This independent project is unaffiliated with Oxford University Press. The license does not cover third-party trademarks, site materials or dictionary content. The package contains no dictionary database or pronunciation files. Please follow the [site terms](https://www.oxfordlearnersdictionaries.com/us/terms-and-conditions).
