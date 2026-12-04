# Torana branding

Torana is a rebranded fork of [New API](https://github.com/QuantumNous/new-api) (AGPLv3).
This file records the brand values and the files that carry them, so upstream
merges know where conflicts are expected.

## Identity

| Item | Value |
|---|---|
| Name | Torana |
| Slug | `torana` |
| Domain | `andhikadev.my.id` |
| Docs | In-app `/docs` (configurable via `general_setting.docs_link`) |
| Repository | https://github.com/dikahaeruman/new-api |
| Plugin marketplace | Upstream (`newapi.ai`), unchanged |
| Docker registry | `ghcr.io/dikahaeruman/torana` (GHCR, overridable via `DOCKER_IMAGE_NAME` / `DOCKER_REGISTRY` repo vars) |
| Default timezone | `Asia/Jakarta` (in `docker-compose.yml`) |
| Update checker | https://github.com/dikahaeruman/new-api (via `BRAND_REPO_SLUG`) |

## Logo

The mark is a torii gate: curved top beam, second beam, centre post ending above a
circle, and two pillars with outward feet. The source of truth is
`web/public/logo.svg`; every raster file is generated from it.

| File | Purpose |
|---|---|
| `web/public/logo.svg` | Mark, copper on transparent |
| `web/public/logo.png` | 512 px mark (default `Logo` option, emails) |
| `web/public/favicon.ico` / `favicon.svg` | Mark on obsidian rounded square |
| `web/public/apple-touch-icon.png` | 180 px |
| `web/public/og-image.png` | 1200×630 social preview |

## Palette

| Role | Light | Dark |
|---|---|---|
| Primary (accent, active menu) | `#C85A32` | `#E06D44` |
| Primary button / hover / ring | `#B24B26` | `#EE845D` |
| Background | `#FAF8F5` | `#0F0E0D` |
| Surface / card | `#FFFFFF` | `#191716` |
| Border | `#E7E2DC` | `#2B2826` |
| Text | `#1C1917` | `#F5F2EE` |
| Muted text | `#6E665F` | `#A39B93` |
| Success | `#22C55E` | `#34D399` |
| Warning | `#F59E0B` | `#F59E0B` |
| Danger | `#EF4444` | `#EF4444` |
| Info | `#38BDF8` | `#38BDF8` |

Text on primary buttons is white in light mode (on `#B24B26`, 5.4:1) and
`#0F0E0D` in dark mode (on `#E06D44`, 5.9:1).

Fonts: **Outfit** for display headings and the wordmark; the existing UI font
setting for everything else.

## Required attribution (AGPLv3 §7, see NOTICE)

The footer keeps "Frontend design and development by New API contributors." and
the link to https://github.com/QuantumNous/new-api. Do not remove it.

## Not renamed on purpose

- Go module path `github.com/QuantumNous/new-api`
- `newapi:*` localStorage keys (renaming would reset saved preferences)
- Strings about the upstream "New API" channel type and the plugin marketplace
- Source licence headers

## Files carrying brand values (expected merge conflicts)

- `web/index.html`, `web/public/*`
- `web/src/lib/constants.ts`
- `web/src/styles/theme.css`, `web/src/styles/theme-presets.css`
- `web/src/components/layout/components/footer.tsx`
- `web/src/features/home/**`
- `web/src/i18n/locales/*.json` (self-referential product strings only)
- `common/constants.go`
- `electron/package.json`, `electron/main.js`
- `README*.md`, `NOTICE`
- `.github/workflows/docker-build.yml`, `.github/workflows/docker-image-branch.yml`, `docker-compose.yml`
- `web/src/features/system-update/api.ts`, `web/src/features/system-update/releases.ts`
