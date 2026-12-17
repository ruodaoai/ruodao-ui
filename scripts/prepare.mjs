import { copyFile, cp, readFile, writeFile, rename, mkdir } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { templates, primitives, sections, images, localize, translate } from '../lib/index.js'
await mkdir('public', { recursive: true })
await cp('ui/media', 'lib/media', { recursive: true })
await copyFile('ui/style.css', 'lib/style.css')
// Static imports let app bundlers resolve assets before prebundling the package.
const imports = images.map((name) => `import ${name} from './media/${name}.webp'`).join('\n')
await writeFile(
  'lib/photos.browser.js',
  `${imports}
const urls={${images.join(',')}}
export const images=Object.keys(urls)
export function photo(key){const asset=Object.hasOwn(urls,key)?urls[key]:urls.lake;return asset.src??asset}
`,
)

const catalog = [
  '| PC / 手机 | 模板 | 风格 · 主色 | 业务标签 | 页面顺序 |',
  '|---|---|---|---|---|',
  ...templates
    .filter((t) => t.device === 'PC')
    .map(
      (t) =>
        `| ${t.id} / M${t.id.slice(2)} | ${t.name} | ${t.style} ${t.accent} | ${t.tags} | ${t.blocks.map((b) => b.kind).join(' → ')} |`,
    ),
]
const rows = (items) =>
  Object.entries(items)
    .map(([k, [label]]) => `${k}（${label}）`)
    .join('、')
const guide = (await readFile('scripts/guide.md', 'utf8'))
  .replace('<!-- catalog -->', catalog.join('\n'))
  .replace(
    '<!-- blocks -->',
    `控件 kind 可用 ${rows(primitives)}。\n\n区块 kind 可用 ${rows(sections)}。\n\n内置图片可用 ${images.join('、')}。`,
  )
const json = JSON.stringify({ version: 1, primitives, sections, images, templates }, null, 2) + '\n'
for (const file of ['AI.md', 'public/AI.md', 'public/llms.txt']) await writeFile(file, guide)
for (const file of ['registry.json', 'public/registry.json']) await writeFile(file, json)
const en = templates.map((t) => localize(t, 'en'))
const labels = (items) =>
  Object.fromEntries(Object.entries(items).map(([key, values]) => [key, values.map(translate)]))
const englishJSON =
  JSON.stringify(
    { version: 1, primitives: labels(primitives), sections: labels(sections), images, templates: en },
    null,
    2,
  ) + '\n'
const englishGuide = (await readFile('scripts/guide.en.md', 'utf8')).replace(
  '<!-- catalog -->',
  en
    .filter((t) => t.device === 'PC')
    .map(
      (t) =>
        `- ${t.id} / M${t.id.slice(2)} · ${t.name} · ${t.category} · ${t.accent} · ${t.blocks.map((b) => b.kind).join(' → ')}`,
    )
    .join('\n'),
)
for (const prefix of ['', 'public/']) {
  await writeFile(prefix + 'AI.en.md', englishGuide)
  await writeFile(prefix + 'registry.en.json', englishJSON)
}
await writeFile('public/llms.en.txt', englishGuide)
const result = execFileSync(
  process.execPath,
  [process.env.npm_execpath, 'pack', '--ignore-scripts', '--json', '--pack-destination', 'public'],
  { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] },
)
const [pkg] = JSON.parse(result)
await rename('public/' + pkg.filename, 'public/ruodao-ui.tgz')
console.log(
  `${templates.length} templates · ${pkg.entryCount} package files · ${Math.round(pkg.size / 1024)} KiB`,
)
