# ruodaoUI for coding assistants

Live site: https://ruodaoui.ruodao.com/

Use the requested ID if provided. Otherwise choose a layout by audience, device, density and visual style. Return the selected IDs, implementation and verification results. Reuse the host design tokens and business services. Preserve accessible labels, keyboard paths, loading states, empty views and error handling. Do not present demonstration data as live results.

## React 19

Download ruodao-ui.tgz beside this guide and run `npm install ./ruodao-ui.tgz` from the project root. Load `ruodao-ui/style.css` once. Use `recommend('CRM sales pipeline', 'PC')` to rank layouts, then use `getTemplate(id, 'en')` to obtain an editable copy. `zh-CN` is the default. PC layouts respond to the available width. M layouts target independent mobile pages up to 480px wide. Use the exact block list in registry.en.json. Use `wrap(node,index)` to integrate real business components. The provided charts, local cart, account roles and form submissions run on sample data. Enforce authorization and pricing on the server.

```tsx
import { Page, getTemplate } from 'ruodao-ui'
import 'ruodao-ui/style.css'
const layout = getTemplate('PC-020', 'en')
layout.blocks[0].title = 'Quarterly sales'
export default function App() { return <Page layout={layout} /> }
```

The library exposes Button, Input, Select, Switch, Checkbox, Slider, Tabs, Badge, Avatar, Progress, Alert, Card, Accordion and Pagination. To compose a page, use `block(kind, title?, text?, action?, image?)` and edit `layout.blocks`. Use `layout.accent` for the main color. Keep 4px spacing increments, 16–24px card padding and visible focus outlines. Test at 390px and 1440px and validate accessible actions.

## uni-app x

Download ruodao-x.zip for the source project or ruodao-x-kit.zip for components and local assets. Import into HBuilderX. Keep `uni-app-x.vapor` in manifest.json and use `<script setup lang="uts">`. Copy `components` and `static` to use easycom. X-001 is the store, X-002 the journal, X-003 the habit tracker and X-004 the playground. Use `?demo=1&lang=en` for English. The browser preview runs the H5 build. Use the App target for Vapor.

## Template directory

<!-- catalog -->
