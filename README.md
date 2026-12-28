# 牛津词表 · 释义与例句

在 **Oxford 3000 和 5000** 词表里点一下「释义」，就能看到这个词的英文解释、例句和搭配。读完收起，接着学下一行。

**[下载 Chrome 扩展 ZIP](https://github.com/unumbrela/oxford-wordlist/releases/latest/download/oxford-wordlist.zip)**　·　[版本记录](https://github.com/unumbrela/oxford-wordlist/releases)　·　[打开词表](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000)　·　[English](README.en.md)

![展开 record 的名词义项，查看用法、例句和搭配，同时保留下方的动词行](docs/preview.png)

*图中内容是为演示编写的示例。实际使用时，扩展按需读取当前词条的牛津英文原文。*

## 安装

1. 下载上面的 `oxford-wordlist.zip`，解压到准备长期保留的文件夹。
2. 在桌面版 Chrome 地址栏输入 `chrome://extensions/`，打开右上角的**开发者模式**。
3. 点击**加载已解压的扩展程序**，选择直接包含 `manifest.json` 的文件夹。
4. 打开或刷新 [Oxford 3000 and 5000](https://www.oxfordlearnersdictionaries.com/us/wordlists/oxford3000-5000)，在等级标记左侧找到**释义**。

更新时，用新版文件替换原文件夹内的内容，然后在扩展管理页点重新加载并刷新词表。[Chrome 安装说明](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## 用 record 试一试

在词表里搜索 `record`，分别展开 **noun** 和 **verb** 两行，比较它们的用法。也可以点击原有的英美发音按钮，听听重音有什么变化。

- **切换义项**　点击义项编号两侧的箭头。例句、句型和搭配跟着当前含义一起变化。
- **看词怎么用**　默认展示两条示例，有更多例句时最多可展开五条。绿色高亮来自词条中的搭配标记。
- **继续阅读**　点击「完整词条」在新标签页看原文。词表里的其他行可以继续展开，搜索和等级筛选照常使用。

## 范围与隐私

- 适用于桌面版 Chrome，界面为简体中文，词条内容为英文。使用时需要联网。
- 只在目标词表页运行。点击「释义」才会请求原链接对应的牛津英文词条。扩展在当前页面内存中缓存最多 64 个查询结果，刷新后清空。详见[隐私说明](PRIVACY.md)。
- 有些词条合并了多个词性，有些没有例句或搭配。扩展仅展示能够读取的内容。若网站调整页面结构或临时限制访问，可以先用「完整词条」阅读。
- 如果按钮或内容显示异常，欢迎在 [Issues](https://github.com/unumbrela/oxford-wordlist/issues) 提供单词、词性、浏览器版本和复现步骤。请先遮盖个人信息。

## 开发

扩展使用 Manifest V3 和原生 JavaScript，加载源码无需构建。`entry.js` 按义项解析内容，`wordlist.js` 处理请求与界面，`wordlist.css` 定义样式。打包与测试命令见[开发说明](docs/development.md)。

## 许可与来源

项目代码采用 [MIT 许可证](LICENSE)。这是独立开发的学习工具，与 Oxford University Press 无隶属或合作关系。牛津的商标、词典内容和网站素材归各自权利人所有，不在本项目的许可范围内。安装包不含词库或发音文件。请遵守[牛津网站使用条款](https://www.oxfordlearnersdictionaries.com/us/terms-and-conditions)。
