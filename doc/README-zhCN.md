# Marginalia · Zotero AI 论文阅读助手

**简体中文** · [English](../README.md) · [更新日志](https://github.com/sheny-bio/marginalia/releases/latest)

[![Zotero 9 和 10.0](https://img.shields.io/badge/Zotero-9%20%7C%2010.0-9E2529?style=flat-square)](https://www.zotero.org/)
[![Zotero 中文社区 · 已收录](https://zotero-chinese.com/badges/listed.svg)](https://zotero-chinese.com/plugins/)
[![累计下载量](https://img.shields.io/github/downloads/sheny-bio/marginalia/total?style=flat-square)](https://github.com/sheny-bio/marginalia/releases)
[![GitHub 星标](https://img.shields.io/github/stars/sheny-bio/marginalia?style=flat-square)](https://github.com/sheny-bio/marginalia/stargazers)

在 Zotero 的 PDF 阅读器里选中一段话，就能查看中文翻译，或把原文带到侧边栏继续提问。读到相关研究时，还可以关联文献集合，比较不同论文的实验设计。

[![下载 Marginalia 安装包](https://img.shields.io/badge/%E4%B8%8B%E8%BD%BD%E6%8F%92%E4%BB%B6-.xpi-176450?style=for-the-badge)](https://github.com/sheny-bio/marginalia/releases/latest/download/marginalia-ai-chat.xpi)

![在 Zotero 中使用 Marginalia 划词翻译、讨论论文和关联文献库](images/demo.gif)

## 安装和配置

1. [下载最新版安装包](https://github.com/sheny-bio/marginalia/releases/latest/download/marginalia-ai-chat.xpi)，保留 `.xpi` 格式，无需解压。
2. 在 Zotero 9 或 10.0.x 中打开 **工具 → 插件**，点击右上角齿轮，选择 **从文件安装插件**，打开刚下载的文件。
3. 在 **设置 → Marginalia** 中填写 API 地址、密钥和模型名称。选择兼容 OpenAI Chat Completions 且支持工具调用的模型，点击 **测试连接**，成功后点击 **保存**。
4. 打开带有 PDF 附件的论文，在右侧 **AI 对话** 中试着问「作者用了什么对照组？这个设计能排除哪些解释？」

插件免费开源，需自备 API 密钥。模型服务商可能按用量另行收费。

## 阅读时可以这样用

| 功能                                            | 操作和提问示例                                                                                                   |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [划词翻译](images/translate.png)                | 选中英文段落，点击 **翻译**，在原文旁查看中文译文。                                                              |
| [引用提问](images/chat.png)                     | 分别选中方法和结果段落，依次点击 **引用**，然后问「第二段的结果能支持第一段的假设吗？」                          |
| 解读图表                                        | 选择支持工具调用的多模态模型，在设置中勾选 **图片识别**。保持 PDF 打开，问「第 5 页图 2 的横纵轴分别代表什么？」 |
| [跨论文比较](../image/README/1772552105911.png) | 点击 **关联文献库**，选择一个文献集合。在问题中写明两篇论文的标题，让模型比较它们的样本和研究方法。              |
| 整理笔记                                        | 对话按论文保存，重新打开可继续阅读。支持导出 Markdown，也可以直接保存为 Zotero 子笔记，或先让 AI 生成摘要。      |

在 **设置 → Marginalia** 中可以自定义系统提示词和最大历史轮数。默认每篇论文保留 20 轮对话，超过上限后会删除最早的消息，重要对话建议提前导出。

## 哪些内容会发给模型？

翻译时，插件会发送选中的文字、论文标题和作者。对话历史按论文保存在本地。对话时，插件会将问题、对话上下文、引文、论文基本信息和提取到的正文发送给你配置的模型服务商。当前论文正文最多取前 50,000 个字符。阅读长论文时，建议直接引用靠后的关键段落。

关联文献集合后，插件还会发送集合内的标题、作者、年份和摘要片段。即使没有关联集合，模型也可以按标题在文献库中检索其他论文并请求正文。开启图片识别后，模型还可以请求 PDF 页面截图。处理未发表材料前，请先确认服务商的数据使用政策。

## 常见问题

- **读不到 PDF 正文** — 确认 PDF 已附在论文条目下、文字可以选中，并且 Zotero 已完成全文索引。
- **连接测试通过，聊天却失败** — 连接测试只发送简单消息。论文问答还会发送工具定义和较长的上下文，请检查模型是否支持工具调用，以及输入长度是否超过限制。

[反馈问题](https://github.com/sheny-bio/marginalia/issues) · [AGPL-3.0-or-later 许可证](../LICENSE) · 基于 [Zotero Plugin Template](https://github.com/windingwind/zotero-plugin-template) 开发
