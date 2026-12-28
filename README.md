# Oxford Wordlist · 牛津词表助手

**[下载扩展 · Download ZIP](https://github.com/unumbrela/oxford-wordlist/releases/latest/download/oxford-wordlist.zip)**　·　[安装 · Install](#install)　·　[打开词表 · Open word list](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000)　·　[English guide](README.en.md)

想知道一个单词在句子里怎么用？这个 Chrome 扩展把英文释义、例句和常见搭配放在 **Oxford 3000 和 5000** 词表的单词下方。点开看用法，收起后接着学，不用来回切换页面。

Learn how to use a word in a sentence without losing your place in the **Oxford 3000 and 5000** lists. This Chrome extension puts definitions, examples and common word combinations right under each word.

## Before · 原词表

搜索 **record**，可以看到名词和动词两行，分别标出了等级和发音。<br>
Search for **record** to see the noun and verb, each with its level and pronunciation.

![Before · record 的名词和动词两行，包含等级和发音按钮 / The original noun and verb rows for record](docs/before.png)

## After · 展开释义

点名词旁的「释义」，就能看到 **keep a record of** 怎么用。动词行仍在下方，可以一起展开比较。<br>
Click **Meaning** next to the noun to see **keep a record of** in a sentence. Expand the verb below it to compare the two uses.

![After · 词表内展开释义、例句和搭配 / The expanded entry with examples and highlighted collocations](docs/after.png)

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

**为什么有些词没有搭配？ · Why are some collocations missing?**<br>
不同词条提供的内容不同。点「完整词条」可查看原文。<br>
Coverage varies by entry. Choose **Full entry** to read the original page.

**查词记录会保存吗？ · Are lookups saved?**<br>
点击「释义」时才向牛津网站请求词条。扩展只在当前页面的内存中缓存结果，刷新后清空。<br>
The extension requests an entry from Oxford when you expand it. Results stay in page memory until you refresh or close the page.

[更新记录 · Releases](https://github.com/unumbrela/oxford-wordlist/releases) · [反馈 · Issues](https://github.com/unumbrela/oxford-wordlist/issues) · [隐私 · Privacy](PRIVACY.md) · [开发 · Development](docs/development.md) · [MIT](LICENSE)

本项目由独立开发者维护，与牛津大学出版社无隶属关系。MIT 许可适用于项目代码，词典内容和商标归各自权利人所有。<br>
An independent project unaffiliated with Oxford University Press. The MIT license covers the code. Dictionary content and trademarks belong to their respective owners.
