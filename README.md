# Oxford Wordlist · 牛津词表助手

**[下载扩展 · Download ZIP](https://github.com/unumbrela/oxford-wordlist/releases/latest/download/oxford-wordlist.zip)**　·　[安装 · Install](#install)　·　[打开词表 · Open word list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000)　·　[English guide](README.en.md)

在 **Oxford 3000 和 5000** 词表里点开单词，先看中文简释，再读英文释义和例句。一个词有多种用法时，还可以翻译当前义项，看看它在这句话里是什么意思。

Learn English in the **Oxford 3000 and 5000** lists without losing your place. This Chrome extension shows a short Chinese gloss alongside English definitions, examples and collocations. On supported devices, Chrome can also translate the current definition into Chinese.

## Before · 原词表

搜索 **record**，可以看到名词和动词两行，分别标出了等级和发音。<br>
Search for **record** to see the noun and verb, each with its level and pronunciation.

![Before · record 的名词和动词两行，包含等级和发音按钮 / The original noun and verb rows for record](docs/before.png)

## After · 展开释义

点名词旁的「释义」，中文简释会列出“记录、档案、纪录、唱片”等常见含义。读一读 **keep a record of** 所在的例句，试着选出最贴切的意思。<br>
Click **Meaning** beside the noun. Which Chinese meaning fits **keep a record of** in the example? Expand the verb below it to compare the two uses.

![After · 词表内展开中英文释义、例句和搭配 / English definitions, Chinese meanings and examples](docs/after.png)

<a name="install"></a>

## 开箱即用 · Quick start

安装后刷新词表即可使用。无需注册、API 密钥或额外设置。适用于桌面版 Chrome，查词时需要联网。<br>
After installation, refresh the list to start. You’ll need desktop Chrome and an internet connection. No account, API key or further setup is required.

1. [下载 ZIP](https://github.com/unumbrela/oxford-wordlist/releases/latest/download/oxford-wordlist.zip)，解压到准备长期保留的文件夹。<br>
   [Download the ZIP](https://github.com/unumbrela/oxford-wordlist/releases/latest/download/oxford-wordlist.zip) and extract it to a folder you’ll keep.
2. 在 Chrome 地址栏输入 `chrome://extensions/`，开启**开发者模式**。<br>
   Open `chrome://extensions/` in Chrome and enable **Developer mode**.
3. 点**加载已解压的扩展程序**，选择直接包含 `manifest.json` 的文件夹。<br>
   Click **Load unpacked** and choose the folder containing `manifest.json`.
4. 打开或刷新[牛津词表](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000)，点击单词右侧的**释义**。<br>
   Open or refresh the [word list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000) and click **Meaning** beside a word.

**语言 · Language**　按钮和提示跟随 Chrome 界面语言，支持简体中文、繁体中文和英文。其他语言默认显示英文。词典内容保留英文原文。<br>
Controls follow Chrome’s display language. Simplified and Traditional Chinese are supported, with English as the default for all other languages. Dictionary entries stay in English.

## 两种中文提示 · Chinese study aids

**中文简释 · Quick gloss**<br>
默认显示这个词在当前词性下的常见含义。简释随插件安装，无需下载语言包。同一个词性下切换义项时，简释保持不变。繁体中文界面显示繁体，其他界面显示简体。<br>
The extension includes a local glossary. It shows common meanings for the selected part of speech, so the gloss stays the same as you switch senses. Traditional Chinese is used with the Traditional Chinese interface, and Simplified Chinese elsewhere.

**义项机译 · Translate one sense**<br>
在支持本地翻译的 Chrome 中，点「翻译本义项」即可翻译正在阅读的英文释义。首次使用可能需要下载语言包。准备好后，切换义项时译文会跟着更新。机器翻译仅供参考，英文原文始终保留。<br>
When supported, click **Translate this sense into Chinese**. Chrome may download a language pack the first time. Once ready, it translates the selected definition on your device and updates the translation as you change senses. Use the English text to check the result.

## 怎么学 · Study tips

- **一词多义 · Compare meanings**<br>
  点击义项两侧的箭头，观察例句和搭配如何随词义变化。<br>
  Use the arrows beside the sense number to see which examples and phrases go with each meaning.
- **积累搭配 · Learn phrases**<br>
  留意例句中的绿色高亮。试着用自己的经历补完 *I keep a record of …*，再点「更多例句」对照其他用法。<br>
  Notice the green highlights. Finish *I keep a record of …* with something from your life, then open **More examples** to compare.
- **听辨词性 · Listen for stress**<br>
  在 *record* 的名词和动词两行分别播放发音，听听重音落在哪个音节。原有的英美发音、搜索和等级筛选都能照常使用。<br>
  Play the noun and verb pronunciations of *record*. Which syllable carries the stress? The original UK and US audio, search and level filters still work.

## 常见问题 · FAQ

**如何更新？ · How do I update?**<br>
下载新版并解压到原文件夹，在扩展管理页点击重新加载，再刷新词表。<br>
Extract the new ZIP into the same folder, reload the extension in Chrome and refresh the word list.

**没有翻译按钮怎么办？ · Where is the translation button?**<br>
语言包就绪时会直接显示译文。若浏览器或设备不支持[本地翻译](https://developer.chrome.com/docs/ai/translator-api)，仍可使用中文简释、英文释义和例句。<br>
A ready translator shows the result directly. If [on-device translation](https://developer.chrome.com/docs/ai/translator-api) is unavailable, the short gloss, English definition and examples still work.

**为什么有些词没有搭配？ · Why are some collocations missing?**<br>
不同词条提供的内容不同。点「完整词条」可查看原文。<br>
Coverage varies by entry. Choose **Full entry** to read the original page.

**查词记录会保存吗？ · Are lookups saved?**<br>
点击「释义」时才向牛津网站请求词条。扩展只在当前页面的内存中缓存结果，刷新后清空。<br>
The extension requests an entry from Oxford when you expand it. Results stay in page memory until you refresh or close the page.

[更新记录 · Releases](https://github.com/unumbrela/oxford-wordlist/releases) · [反馈 · Issues](https://github.com/unumbrela/oxford-wordlist/issues) · [隐私 · Privacy](PRIVACY.md) · [开发 · Development](docs/development.md) · [MIT](LICENSE)

中文简释取自 [ECDICT](https://github.com/skywind3000/ECDICT) 的部分数据，并补充了常用词义（[许可](third_party/ECDICT-LICENSE.txt)）。本项目独立开发，与牛津大学出版社无隶属关系。英文词典内容和商标归各自权利人所有。<br>
Chinese glosses use a subset of [ECDICT](https://github.com/skywind3000/ECDICT) plus editorial additions ([license](third_party/ECDICT-LICENSE.txt)). This independent project is unaffiliated with Oxford University Press. English dictionary content and trademarks belong to their respective owners.
