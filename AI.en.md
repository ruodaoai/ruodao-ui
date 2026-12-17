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

- PC-001 / M-001 · Orbit · SaaS launch · Corporate · #8360ff · nav → hero → features → plans → footer
- PC-002 / M-002 · FlowDesk · Dashboard · Admin · #375eff · dashboard → reports → table
- PC-003 / M-003 · Forma · Home store · Commerce · #493d32 · nav → hero → goods → footer
- PC-004 / M-004 · Summit · Travel · Portals · #216859 · nav → cover → article → booking
- PC-005 / M-005 · Muse · AI assistant · AI apps · #7958ee · chat
- PC-006 / M-006 · Vanta · Design studio · Portfolio · #202020 · nav → cover → article → footer
- PC-007 / M-007 · Focus · CMS news · Portals · #d43b32 · nav → story → article → footer
- PC-008 / M-008 · Yike · Coffee pickup · Services · #80442b · nav → cover → goods → booking
- PC-009 / M-009 · Arc · Finance · Admin · #45dfae · dashboard → reports → table
- PC-010 / M-010 · Sprint · Team projects · Admin · #6554e8 · board → progress
- PC-011 / M-011 · Learn · Classes · Education · #2657d5 · nav → cover → article → plans
- PC-012 / M-012 · Stride · Sportswear · Commerce · #1b1b1b · nav → products → goods
- PC-013 / M-013 · Oasis · Community · Social · #007f69 · nav → community
- PC-014 / M-014 · Haven · Rentals · Services · #15554c · nav → cover → booking → article
- PC-015 / M-015 · Sylvan · Corporate · Corporate · #0a54af · nav → cover → features → contact → footer
- PC-016 / M-016 · Pulse · Training · Services · #254b32 · nav → cover → booking → plans
- PC-017 / M-017 · Link · Sign in · Utility · #385ff5 · login
- PC-018 / M-018 · Echo · Developer API · AI apps · #181a23 · nav → plans → accordion → contact
- PC-019 / M-019 · Prism · BI analytics · Analytics · #63e6cd · insight
- PC-020 / M-020 · Relay · CRM pipeline · Admin · #6449e6 · deals
- PC-021 / M-021 · Market · Marketplace · Commerce · #ea5525 · mall
- PC-022 / M-022 · Atlas · Admin panel · Admin · #2563eb · console
- PC-023 / M-023 · Tide · Personal blog · Portfolio · #145e59 · journal
