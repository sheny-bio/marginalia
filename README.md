# Marginalia ✨

[![zotero target version](https://img.shields.io/badge/Zotero-9%20%7C%2010.0-green?style=flat-square&logo=zotero&logoColor=CC2936)](https://www.zotero.org)
[![Using Zotero Plugin Template](https://img.shields.io/badge/Using-Zotero%20Plugin%20Template-blue?style=flat-square&logo=github)](https://github.com/windingwind/zotero-plugin-template)

Marginalia 是一个为 Zotero 9 和 10.0 设计的 AI 阅读助手，帮助你更高效地阅读、翻译和理解学术论文。

> **兼容所有 OpenAI 兼容 API** — OpenAI / Claude / DeepSeek / 国产大模型均可使用

---

## ✨ 核心特性

|     | 特性              | 说明                                              |
| --- | ----------------- | ------------------------------------------------- |
| 📖  | **划词翻译**      | 选中 PDF 文字一键翻译，结果浮窗显示，不打断阅读   |
| 💬  | **AI 论文对话**   | 基于论文全文上下文与 AI 对话，支持流式实时响应    |
| 📌  | **引用提问**      | 收集关键段落作为引用，让 AI 精准聚焦原文回答      |
| 📚  | **文献目录联动**  | 关联 Zotero 文献目录，AI 可主动搜索并引用相关文献 |
| 🗂️  | **对话管理**      | 历史按论文保存、导出 Markdown、复制消息、轮数限制 |
| 🔌  | **智能 API 探测** | 自动识别 API 端点格式，填写任意格式 URL 均可连通  |

---

## 🎯 功能详情

### 📖 划词翻译

在 PDF 阅读器中选中文字，即可一键翻译为中文，翻译结果直接显示在弹窗中，无需离开阅读界面。

<img src="doc/images/translate.png" alt="划词翻译" width="400">

### 💬 AI 论文对话

在侧边栏与 AI 进行基于论文全文的智能对话，支持流式响应，实时查看 AI 回复。

<img src="doc/images/chat.png" alt="AI 对话" width="600">

- 自动加载论文标题、作者、摘要和全文作为上下文
- 对话历史按论文自动保存，随时回顾
- 快捷提问按钮：总结论文、主要贡献、研究方法、局限性
- Markdown 渲染：代码块、列表、链接等格式完美呈现

### 📌 引用提问

选中论文中的关键段落，点击「引用」按钮收集到侧边栏，然后针对引用内容向 AI 提问。

- 支持多段引用，以 chip 形式展示在输入框上方
- 引用内容作为独立上下文传递给 AI，回答更精准
- 点击引用自动打开侧边栏并定位到插件面板

### 📚 文献目录引用

将 Zotero 文献目录链接到对话中，让 AI 能够访问和搜索目录中的所有文献。

<img src="image/README/1772552105911.png" alt="文献目录引用" width="400">

- 点击「链接目录」按钮，选择要关联的 Zotero 文献目录
- AI 可以主动搜索目录中的相关文献来回答你的问题
- 在回答中引用文献时，自动提供文献标题和作者信息
- 适合需要综合多篇文献进行分析的场景

### 🗂️ 对话管理

- 📄 导出对话历史为 Markdown 文件
- 🗑️ 清除单篇论文的对话历史
- 📋 单条消息一键复制
- 🔄 对话轮数限制（可配置，避免上下文过长）

## 📦 安装

1. 下载最新版本的 `.xpi` 文件
2. 在 Zotero 中打开 `工具` → `插件`
3. 点击右上角齿轮图标，选择 `Install Add-on From File...`
4. 选择下载的 `.xpi` 文件

## ⚙️ 配置

安装后，进入 `编辑` → `首选项` → `Marginalia` 进行配置：

### API 设置

| 配置项  | 说明                   | 示例                                 |
| ------- | ---------------------- | ------------------------------------ |
| API URL | OpenAI 兼容的 API 端点 | `https://api.openai.com/v1`          |
| API Key | 你的 API 密钥          | `sk-...`                             |
| 模型    | 使用的模型名称         | `gpt-4o`、`claude-sonnet-4-20250514` |

### 对话设置

| 配置项       | 说明                   | 默认值           |
| ------------ | ---------------------- | ---------------- |
| 系统提示词   | 自定义 AI 的行为和角色 | 学术论文分析助手 |
| 最大对话轮数 | 限制保存的对话历史长度 | 20（0 = 不限制） |

## 🚀 使用方法

1. 在 Zotero 中选择一篇论文，打开 PDF 阅读器
2. 在右侧面板找到 Marginalia 标签
3. 直接输入问题，或使用快捷提问按钮开始对话
4. 选中 PDF 中的文字，使用「翻译」或「引用」功能
5. 点击「链接目录」关联文献目录，让 AI 访问更多相关文献

## 🌟 兼容性

- **Zotero 版本**: 支持 Zotero 9 和 10.0.x
- **API 兼容**: 支持所有 OpenAI 兼容的 API（OpenAI、Claude、国产大模型等）

## 📄 许可证

AGPL-3.0-or-later

## 🙏 致谢

本项目基于 [Zotero Plugin Template](https://github.com/windingwind/zotero-plugin-template) 开发。
