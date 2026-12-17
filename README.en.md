# ruodaoUI

[English](README.en.md) · [简体中文](README.md)

A React UI framework, component library, template collection and visual builder designed for AI-assisted development on both desktop and mobile.

**Live site: <https://ruodaoui.ruodao.com/>** · GitHub: <https://github.com/ruodaoai/ruodao-ui>

## What is ruodaoUI

ruodaoUI turns a practical UI specification for coding assistants into reusable assets:

- 46 numbered responsive templates (`PC-001`–`PC-023` plus matching `M` mobile versions) covering corporate sites, admin dashboards, commerce, portals, CMS, AI apps, BI, CRM, B2B2C marketplaces, system administration and blogs.
- 14 React primitives and 25 page sections with live interactions, copyable code and drag-and-drop insertion.
- Browser-based visual editor: drag to reorder, edit properties, change the accent color, switch between desktop and mobile, keep local drafts, undo/redo, and export TSX / JSON / AI prompts.
- Built-in internationalization (`zh-CN` / `en`).
- A dedicated uni-app x vapor-mode zone (`.uvue` / `uts`, 8 easycom components and 4 demos) plus a native WeChat mini-program sample.
- AI-ready docs and manifests: `AI.md` / `AI.en.md`, `registry.json` / `registry.en.json`. Hand them to a coding assistant to pick by ID or recommend by style.

## Online demos

Open <https://ruodaoui.ruodao.com/>:

- Template gallery: `#gallery`
- Components: `#components`
- uni-app x zone: `#uni`
- AI guide: `#docs`
- Visual builder: `#edit/PC-001`, `#edit/M-003`, `#edit/blank/PC-002`
- Fixed preview: `#preview/PC-019`

## Template catalog

| IDs | Scenario |
| --- | --- |
| PC-001–PC-018 / M-001–M-018 | Tech site, data workspace, furniture shop, content portal, AI chat, portfolio, CMS, coffee pickup, operations console, project collaboration, online courses, sports products, social feed, property bookings, corporate group, fitness booking, sign-in, developer platform |
| PC-019 / M-019 | BI analytics center (Prism) |
| PC-020 / M-020 | CRM customer pipeline (Relay) |
| PC-021 / M-021 | B2B2C multi-vendor marketplace (Market) |
| PC-022 / M-022 | System admin console (Atlas, Vben-inspired) |
| PC-023 / M-023 | Personal blog (Tide) |

Every PC ID has a matching M mobile layout. Specify an ID when you know it (for example `PC-022`), or describe the use case and style and let the AI choose from the catalog.

## Quick start

Requires Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open <http://127.0.0.1:5183/>.

```sh
npm run build      # build the static site into dist/
npm run lib        # compile lib/ and generate AI.md, registry.json and public/ruodao-ui.tgz
npm test           # unit checks: IDs, recommendations, SSR, assets and i18n parity
npm run check:ui   # full browser test suite (with dev or preview server running)
```

## Using it with AI

1. Give `AI.md` (or `AI.en.md` in English) and `registry.json` (or `registry.en.json`) to your coding assistant.
2. Install the library in a React 19 project: `npm install ./ruodao-ui.tgz`, then import `ruodao-ui/style.css`.
3. Specify an ID or let the AI choose by use case. It can call `getTemplate(id, locale)` for an editable layout and render it with `<Page layout={layout} />`.

```tsx
import { getTemplate, Page } from 'ruodao-ui'
import 'ruodao-ui/style.css'

const layout = getTemplate('PC-022', 'en')

export default function App() {
  return <Page layout={layout} />
}
```

`AI.md` covers component APIs, the numbered catalog, selection rules, extension conventions and acceptance checks; `registry.json` is the structured manifest. The live site also offers direct downloads for `ruodao-ui.tgz`, `AI.md` and `registry.json`.

## Project structure

- `ui/`: reusable library (registry, primitives, page sections, renderer, design tokens and assets)
- `app/`: template site and visual editor
- `scripts/`: library packaging, doc generation and source AI guide
- `tests/`: unit checks and Playwright browser tests
- `uniappx/`: uni-app x vapor-mode project; compiled H5 demo lives in `public/uni-x/`
- `miniprogram/`: native WeChat mini-program ordering sample
- `public/`: static site files and downloadable packages

## Deployment

`npm run build` emits a static `dist/` site using hash routing and relative asset paths (`base: './'`), so it can be served at a domain root or any subpath. The live site is deployed at <https://ruodaoui.ruodao.com/>.

## Notes

- Templates and demos use local sample data; they do not include a real backend, payments, authentication, cloud sync or model requests.
- The M series targets mobile web. For the native WeChat mini-program see `miniprogram/`; for uni-app x open `uniappx/` in HBuilderX. Source and component packages are under `public/`.
- See [CREDITS.md](CREDITS.md) for image and design references.
