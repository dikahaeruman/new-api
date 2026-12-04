<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./web/public/logo-wordmark-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./web/public/logo-wordmark-light.png" />
    <img alt="Torana" src="./web/public/logo-wordmark-light.png" width="280" />
  </picture>

  <p><strong>One gate for every AI model.</strong></p>

  <p>
    <a href="https://torana-docs.andhikadev.my.id">Documentation</a> ·
    <a href="https://github.com/dikahaeruman/new-api/issues">Issues</a> ·
    <a href="./README.md">README</a> ·
    <a href="./README.zh_CN.md">简体中文</a> ·
    <a href="./README.zh_TW.md">繁體中文</a> ·
    <a href="./README.ja.md">日本語</a> ·
    <a href="./README.fr.md">Français</a>
  </p>
</div>

---

## Overview

**Torana** is a self-hostable AI API gateway built on Go and React. Point your apps at one base URL and key to route requests across OpenAI, Claude, Gemini, DeepSeek, Qwen, and 40+ other upstream providers with per-model metering, quotas, rate limits, and real-time usage logs.

## Quick Start

```bash
docker compose up -d
```

Visit `http://localhost:3000` or read the full guide at [torana-docs.andhikadev.my.id](https://torana-docs.andhikadev.my.id).

## Based on New API (AGPLv3)

Torana is a modified fork of [New API](https://github.com/QuantumNous/new-api) by QuantumNous and contributors, licensed under **AGPLv3**. See [LICENSE](./LICENSE) and [NOTICE](./NOTICE).
