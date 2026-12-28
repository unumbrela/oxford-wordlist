# Oxford Wordlist · Learn English in context

**[Download the Chrome extension](https://github.com/unumbrela/oxford-wordlist/releases/latest/download/oxford-wordlist.zip)** · [Open the word list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000) · [中文 / English](README.md)

Knowing a word’s meaning is only the first step. See how people use it in sentences, which words go with it and how the meaning changes with the part of speech. This Chrome extension pairs short Chinese glosses with English definitions, examples and collocations in the Oxford 3000 and 5000 lists, so you can keep your place as you study.

## Before

Search for **record**. The list shows two parts of speech, their levels and pronunciation buttons.

![Before, the original noun and verb rows for record](docs/before.png)

## After

Click **Meaning** beside the noun. Compare the Chinese meanings with **keep a record of** in context. Then expand the verb below to see how the meanings change.

![After, the expanded noun with Chinese glosses, examples and collocations](docs/after.png)

## Get started

1. [Download the ZIP](https://github.com/unumbrela/oxford-wordlist/releases/latest/download/oxford-wordlist.zip) and extract it to a folder you’ll keep.
2. Enter `chrome://extensions/` in desktop Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder that directly contains `manifest.json`.
4. Open or refresh the [Oxford 3000 and 5000 word list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000). Click **Meaning** next to a word.

Lookups require an internet connection. No account, API key or further configuration is needed. The extension follows Chrome’s display language for Simplified and Traditional Chinese and uses English for other languages. The original English text stays visible.

## Two ways to read the Chinese meanings

- **Quick gloss** appears by default from a local dictionary. It lists common meanings for the selected part of speech. It stays the same when you switch senses. Traditional Chinese is used with the Traditional Chinese interface and Simplified Chinese elsewhere.
- **Translate this sense into Chinese** uses [Chrome’s built-in Translator](https://developer.chrome.com/docs/ai/translator-api) on supported devices. Chrome may download a language pack on first use. Once ready, translation runs on your device and follows the current English definition. Compare machine translations with the original text.
- If the translator is unavailable, the quick gloss still works. The glossary is included in the extension and uses a subset of [ECDICT](https://github.com/skywind3000/ECDICT) plus editorial additions. See the [ECDICT license](third_party/ECDICT-LICENSE.txt).

## Try a word

- **Compare meanings.** Use the arrows beside the sense number. Notice how the examples and collocations change with the meaning.
- **Make your own sentence.** Look for phrases highlighted in green. Finish *I keep a record of …* with something from your life. Select **More examples** to see up to five examples when available.
- **Listen for stress.** Play the noun and verb pronunciations of *record* and listen for the stressed syllable. UK and US audio, search and level filters still work.
- **Keep reading.** Select **Full entry** to open the original page, or **Close** to return to the list. Some entries share a page across parts of speech or have fewer examples and collocations.

## Updates and privacy

Extract the latest ZIP into the same folder, reload the extension in Chrome and refresh the word list. If something breaks, [report the word, part of speech and Chrome version](https://github.com/unumbrela/oxford-wordlist/issues).

The extension requests the linked entry from Oxford when you expand a word. Its lookup cache is held in page memory and cleared on refresh or close. See the [privacy notice](PRIVACY.md), [release notes](https://github.com/unumbrela/oxford-wordlist/releases) and [development guide](docs/development.md).

An independent project unaffiliated with Oxford University Press. The [MIT license](LICENSE) covers the project code. Dictionary content and trademarks belong to their respective owners.
