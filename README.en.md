# Oxford Wordlist · Learn English in context

**[Download the Chrome extension](https://github.com/unumbrela/oxford-wordlist/releases/latest/download/oxford-wordlist.zip)** · [Open the word list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000) · [中文 / English](README.md)

Follow British and American pronunciations with IPA directly in the Oxford 3000 and 5000 lists. This Chrome extension pairs short Chinese glosses with English definitions, examples and collocations, so you can study a word in context without leaving the list.

## Before

Search for **record**. The list shows two parts of speech, their levels and pronunciation buttons.

![Before, the original noun and verb rows for record](docs/before.png)

## After

Click **Meaning** beside the noun and the speaker beside the verb. In the UK pronunciations, the stress moves from the first syllable in /ˈrekɔːd/ to the second in /rɪˈkɔːd/. Which Chinese meaning best fits **keep a record of** in the example?

![After, UK and US IPA for both forms of record, with Chinese glosses, examples and collocations](docs/after.png)

## Get started

1. [Download the ZIP](https://github.com/unumbrela/oxford-wordlist/releases/latest/download/oxford-wordlist.zip) and extract it to a folder you’ll keep.
2. Enter `chrome://extensions/` in desktop Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder that directly contains `manifest.json`.
4. Open or refresh the [Oxford 3000 and 5000 word list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000). Click **Meaning** next to a word.

Lookups require an internet connection. No account, API key or further configuration is needed. The extension follows Chrome’s display language for Simplified and Traditional Chinese and uses English for other languages. The original English text stays visible.

## Listen with IPA

Click a **speaker** or **Meaning** to show Oxford’s British and American transcriptions in the International Phonetic Alphabet (IPA). They stay visible when you close the card. Click a playable transcription to hear the corresponding recording again.

For words with several pronunciations, the extension looks for the variant used in the list recording. If it can’t confirm a match, the IPA appears as plain text and the original speaker still works. Open **Full entry** for other variants.

## Two ways to read the Chinese meanings

- **Quick gloss** appears by default from a local dictionary. It lists common meanings for the selected part of speech. It stays the same when you switch senses. Traditional Chinese is used with the Traditional Chinese interface and Simplified Chinese elsewhere.
- **Translate this sense into Chinese** uses [Chrome’s built-in Translator](https://developer.chrome.com/docs/ai/translator-api) on supported devices. Chrome may download a language pack on first use. Once ready, translation runs on your device and follows the current English definition. Compare machine translations with the original text.
- If the translator is unavailable, the quick gloss still works. The glossary is included in the extension and uses a subset of [ECDICT](https://github.com/skywind3000/ECDICT) plus editorial additions. See the [ECDICT license](third_party/ECDICT-LICENSE.txt).

## Try a word

- **Compare meanings.** Use the arrows beside the sense number. Notice how the examples and collocations change with the meaning.
- **Make your own sentence.** Look for phrases highlighted in green. Finish *I keep a record of …* with something from your life. Select **More examples** to see up to five examples when available.
- **Listen for stress.** The mark **ˈ** comes before the stressed syllable. Say *a record* and *to record*, then play the recordings to check your stress.
- **Keep reading.** Select **Full entry** to open the original page, or **Close** to return to the list. Some entries share a page across parts of speech or have fewer examples and collocations.

## Updates and privacy

Extract the latest ZIP into the same folder, reload the extension in Chrome and refresh the word list. If something breaks, [report the word, part of speech and Chrome version](https://github.com/unumbrela/oxford-wordlist/issues).

The extension requests the linked entry from Oxford when you click **Meaning** or a speaker. IPA and definitions share that request. Its lookup cache is held in page memory and cleared on refresh or close. See the [privacy notice](PRIVACY.md), [release notes](https://github.com/unumbrela/oxford-wordlist/releases) and [development guide](docs/development.md).

An independent project unaffiliated with Oxford University Press. The [MIT license](LICENSE) covers the project code. Dictionary content and trademarks belong to their respective owners.
