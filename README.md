# Marginalia for Zotero

**[简体中文使用指南](doc/README-zhCN.md)** · [下载插件](https://github.com/sheny-bio/marginalia/releases/latest/download/marginalia-ai-chat.xpi) · [Release notes](https://github.com/sheny-bio/marginalia/releases/latest)

[![Zotero 9 and 10.0](https://img.shields.io/badge/Zotero-9%20%7C%2010.0-9E2529?style=flat-square)](https://www.zotero.org/)
[![Zotero 中文社区 · 已收录](https://zotero-chinese.com/badges/listed.svg)](https://zotero-chinese.com/plugins/)
[![Downloads](https://img.shields.io/github/downloads/sheny-bio/marginalia/total?style=flat-square)](https://github.com/sheny-bio/marginalia/releases)
[![GitHub stars](https://img.shields.io/github/stars/sheny-bio/marginalia?style=flat-square)](https://github.com/sheny-bio/marginalia/stargazers)

在 Zotero 里读论文、划词翻译、引用原文提问，还可以关联文献集合，比较多篇论文的研究方法。

Marginalia brings AI chat into Zotero’s PDF reader. Select a passage to translate it into Chinese, quote several paragraphs in a question, or compare a paper with others in your library.

[![Download Marginalia for Zotero](https://img.shields.io/badge/Download-.xpi-176450?style=for-the-badge)](https://github.com/sheny-bio/marginalia/releases/latest/download/marginalia-ai-chat.xpi)

![Marginalia in Zotero showing a translation, a paper discussion and a linked collection](doc/images/demo.gif)

## Get started

1. [Download the latest XPI](https://github.com/sheny-bio/marginalia/releases/latest/download/marginalia-ai-chat.xpi). In Zotero 9 or 10.0.x, open **Tools → Plugins**, click the gear, choose **Install Plugin From File…** and select the file without unzipping it.
2. Open **Settings → Marginalia**. Enter your API URL, API key and model name. Choose a provider that supports OpenAI Chat Completions and tool calling. Click **Test Connection**, then **Save**.
3. Open a paper with an indexed PDF attachment. In the right sidebar, open **AI Chat** and ask a question. For an English reply, try “Explain in English how the authors chose their baseline and why it matters.”

The plugin is free and open source. You supply your own API key. Your provider may charge for requests.

## Try it on a paper

| Task                                              | How to use it                                                                                                                                      |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Translate a passage](doc/images/translate.png)   | Select text and click **Translate** to see the Chinese translation in the popup.                                                                   |
| [Ask about evidence](doc/images/chat.png)         | Select text and click **Quote**. Repeat for another passage, then ask “Which claim does the second passage support?”                               |
| Read a figure                                     | With a vision model that supports tool calling, turn on **Enable Vision** in settings. Keep the PDF open and ask about a specific figure and page. |
| [Compare studies](image/README/1772552105911.png) | Click **关联文献库** (Link collection), select a collection and ask how two named papers differ in their methods.                                  |
| Keep a reading note                               | Reopen the paper to see its history. Export the chat as Markdown or save it as a Zotero child note, with an optional AI summary.                   |

In **Settings → Marginalia**, customize the system prompt and history limit. The default is 20 exchanges per paper. Export conversations you want to keep before older messages are removed.

## What goes to the model?

Translations send the selected passage, paper title and authors. Chat history is stored locally by paper. Chat requests send the configured provider your question, conversation context, quotes, paper metadata and up to the first 50,000 characters of extracted text. For a passage later in a long paper, quote it directly.

Linking a collection adds titles, authors, years and abstract excerpts. The model can also request text from other papers by title across your library, even without a linked collection. Vision mode can send page images. Check your provider’s data policy before using unpublished material.

## Troubleshooting

- **No PDF text** — Check that the PDF is attached to the paper, contains selectable text and has been indexed by Zotero.
- **Connection test passes but chat fails** — Check whether your model accepts tools. The connection test sends a simple message. Chat also sends tool definitions and a longer context.

[Report an issue](https://github.com/sheny-bio/marginalia/issues) · [AGPL-3.0-or-later](LICENSE) · Built with [Zotero Plugin Template](https://github.com/windingwind/zotero-plugin-template)
