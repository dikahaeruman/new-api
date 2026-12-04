<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./web/public/logo-wordmark-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./web/public/logo-wordmark-light.png" />
    <img alt="Torana" src="./web/public/logo-wordmark-light.png" width="280" />
  </picture>

  <p><strong>一扇门，通往所有 AI 模型。</strong></p>

  <p>
    <a href="https://torana-docs.andhikadev.my.id">使用文档</a> ·
    <a href="https://github.com/dikahaeruman/new-api/issues">问题反馈</a> ·
    <a href="./README.en.md">English</a> ·
    <a href="./README.zh_TW.md">繁體中文</a> ·
    <a href="./README.ja.md">日本語</a> ·
    <a href="./README.fr.md">Français</a>
  </p>
</div>

---

## 简介

**Torana** 是一个可自托管的 AI API 网关，基于 Go 与 React 构建。只需一个 Base URL 和密钥，即可将请求路由至 OpenAI、Claude、Gemini、DeepSeek、Qwen 及 40+ 上游供应商，并提供按模型计费、额度管理、速率限制与实时日志。

## 快速开始

```bash
docker compose up -d
```

启动后访问 `http://localhost:3000`，更多配置请查看 [Torana 文档](https://torana-docs.andhikadev.my.id)。

## 基于 New API（AGPLv3）

Torana 基于 QuantumNous 及其贡献者开发的 [New API](https://github.com/QuantumNous/new-api) 二次定制，遵循 **GNU Affero General Public License v3.0 (AGPLv3)** 协议。详情请参阅 [LICENSE](./LICENSE) 与 [NOTICE](./NOTICE)。
