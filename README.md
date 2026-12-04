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
    <a href="./README.en.md">English</a> ·
    <a href="./README.zh_CN.md">简体中文</a> ·
    <a href="./README.zh_TW.md">繁體中文</a> ·
    <a href="./README.ja.md">日本語</a> ·
    <a href="./README.fr.md">Français</a>
  </p>
</div>

---

## Overview

**Torana** is a self-hostable AI API gateway built on Go and React. Point your apps at one base URL and key to route requests across OpenAI, Claude, Gemini, DeepSeek, Qwen, and 40+ other upstream providers with per-model metering, quotas, rate limits, and real-time usage logs.

## Highlights

- **Route** — Weighted multi-channel load balancing, failover, retries, and OpenAI / Claude / Gemini protocol translation.
- **Meter** — Per-model token and media billing, user quotas, top-ups, and real-time request logs.
- **Govern** — Scoped API keys, user groups, rate and spend caps, OAuth/OIDC, Passkeys, and TOTP.
- **Extensible** — Compatible with the upstream JavaScript task plugin ecosystem.

## Quick Start

### Docker Compose

```bash
docker compose up -d
```

Open `http://localhost:3000`. See [Documentation](https://torana-docs.andhikadev.my.id/installation/) for production configuration and environment variables.

### Local Development

```bash
# Frontend (Bun)
cd web && bun install && bun run dev

# Backend (Go)
go run .
```

## Based on New API (AGPLv3)

Torana is a rebranded fork of [New API](https://github.com/QuantumNous/new-api) by QuantumNous and contributors (itself based on [One API](https://github.com/songquanpeng/one-api)).

This project is licensed under the **GNU Affero General Public License v3.0 (AGPLv3)** with Section 7 additional terms. See [LICENSE](./LICENSE) and [NOTICE](./NOTICE) for full legal notices and attribution requirements.
