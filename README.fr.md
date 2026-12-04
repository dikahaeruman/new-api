<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./web/public/logo-wordmark-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./web/public/logo-wordmark-light.png" />
    <img alt="Torana" src="./web/public/logo-wordmark-light.png" width="280" />
  </picture>

  <p><strong>Une porte pour chaque modèle IA.</strong></p>

  <p>
    <a href="https://torana-docs.andhikadev.my.id">Documentation</a> ·
    <a href="https://github.com/dikahaeruman/new-api/issues">Issues</a> ·
    <a href="./README.en.md">English</a> ·
    <a href="./README.zh_CN.md">简体中文</a> ·
    <a href="./README.zh_TW.md">繁體中文</a> ·
    <a href="./README.ja.md">日本語</a>
  </p>
</div>

---

## Présentation

**Torana** est une passerelle API IA auto-hébergeable construite avec Go et React. Pointez vos applications vers une seule URL de base et une clé pour router vos requêtes vers OpenAI, Claude, Gemini, DeepSeek, Qwen et plus de 40 fournisseurs, avec facturation par modèle, quotas, limites de débit et journaux en temps réel.

## Démarrage rapide

```bash
docker compose up -d
```

Ouvrez `http://localhost:3000` ou consultez la [documentation Torana](https://torana-docs.andhikadev.my.id).

## Basé sur New API (AGPLv3)

Torana est un fork personnalisé de [New API](https://github.com/QuantumNous/new-api) par QuantumNous et ses contributeurs, sous licence **AGPLv3**. Voir [LICENSE](./LICENSE) et [NOTICE](./NOTICE).
