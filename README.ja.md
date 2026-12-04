<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./web/public/logo-wordmark-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./web/public/logo-wordmark-light.png" />
    <img alt="Torana" src="./web/public/logo-wordmark-light.png" width="280" />
  </picture>

  <p><strong>あらゆる AI モデルへの単一ゲート。</strong></p>

  <p>
    <a href="https://torana-docs.andhikadev.my.id">ドキュメント</a> ·
    <a href="https://github.com/dikahaeruman/new-api/issues">Issues</a> ·
    <a href="./README.en.md">English</a> ·
    <a href="./README.zh_CN.md">简体中文</a> ·
    <a href="./README.zh_TW.md">繁體中文</a> ·
    <a href="./README.fr.md">Français</a>
  </p>
</div>

---

## 概要

**Torana** は Go と React で構築されたセルフホスト可能な AI API ゲートウェイです。ひとつの Base URL とキーで OpenAI、Claude、Gemini、DeepSeek、Qwen をはじめ 40 以上のプロバイダーへリクエストを振り分け、モデル別課金・クォータ・レート制限・利用ログを一元管理できます。

## クイックスタート

```bash
docker compose up -d
```

`http://localhost:3000` にアクセスしてください。詳細は [Torana ドキュメント](https://torana-docs.andhikadev.my.id) をご覧ください。

## New API ベース（AGPLv3）

Torana は QuantumNous およびコントリビューターによる [New API](https://github.com/QuantumNous/new-api) のフォークであり、**AGPLv3** に基づき公開されています。詳細は [LICENSE](./LICENSE) および [NOTICE](./NOTICE) をご確認ください。
