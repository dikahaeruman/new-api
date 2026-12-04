<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./web/public/logo-wordmark-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./web/public/logo-wordmark-light.png" />
    <img alt="Torana" src="./web/public/logo-wordmark-light.png" width="280" />
  </picture>

  <p><strong>一扇門，通往所有 AI 模型。</strong></p>

  <p>
    <a href="https://torana-docs.andhikadev.my.id">使用文件</a> ·
    <a href="https://github.com/dikahaeruman/new-api/issues">問題回報</a> ·
    <a href="./README.en.md">English</a> ·
    <a href="./README.zh_CN.md">简体中文</a> ·
    <a href="./README.ja.md">日本語</a> ·
    <a href="./README.fr.md">Français</a>
  </p>
</div>

---

## 簡介

**Torana** 是一個可自託管的 AI API 閘道，基於 Go 與 React 建構。只需一個 Base URL 與金鑰，即可將請求路由至 OpenAI、Claude、Gemini、DeepSeek、Qwen 及 40+ 上游供應商，並提供按模型計費、額度管理、速率限制與即時日誌。

## 快速開始

```bash
docker compose up -d
```

啟動後造訪 `http://localhost:3000`，更多設定請見 [Torana 文件](https://torana-docs.andhikadev.my.id)。

## 基於 New API（AGPLv3）

Torana 基於 QuantumNous 及其貢獻者開發的 [New API](https://github.com/QuantumNous/new-api) 修改衍生，遵循 **GNU Affero General Public License v3.0 (AGPLv3)** 授權。詳見 [LICENSE](./LICENSE) 與 [NOTICE](./NOTICE)。
