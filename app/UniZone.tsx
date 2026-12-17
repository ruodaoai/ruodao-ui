import { useState } from 'react'
import {
  Box,
  Code2,
  Download,
  ExternalLink,
  ShoppingBag,
  BookOpen,
  ListChecks,
  AppWindow,
} from 'lucide-react'
import { useLang } from '../ui/locale.js'
import { CopyButton } from './shared.js'
const kits = [
  ['button', '操作按钮', 'Button', '<rd-button label="Continue" @press="count++" />'],
  ['badge', '标签', 'Badge', '<rd-badge label="VAPOR" />'],
  ['stepper', '商品步进器', 'Quantity', '<rd-stepper :value="count" @change="update" />'],
  ['meter', '进度条', 'Progress', '<rd-meter :value="count" />'],
  ['section', '分区标题', 'Heading', '<rd-section title="Today" hint="X-003" />'],
  ['switch', '开关行', 'Switch', '<rd-switch label="Daily" :value="active" @change="active=!active" />'],
  [
    'product',
    '商品卡片',
    'Product',
    '<rd-product title="Speaker" src="/static/speaker.jpg" :price="329" :value="count" @change="update" />',
  ],
  [
    'article',
    '文章卡片',
    'Article',
    '<rd-article title="Tide" hint="READ" src="/static/coast.jpg" @read="active=!active" />',
  ],
]
const demos = [
  ['数码商城', 'Storefront'],
  ['旅行阅读', 'Travel journal'],
  ['习惯打卡', 'Habit tracker'],
  ['组件预览', 'UI playground'],
]
export function UniZone({ id }: { id?: string }) {
  const en = useLang(),
    [kit, set] = useState(0),
    idx = ['X-001', 'X-002', 'X-003', 'X-004'].indexOf(id || 'X-001'),
    i = idx < 0 ? 0 : idx
  const href = `./uni-x/index.html#/pages/index/index?demo=${i + 1}&lang=${en ? 'en' : 'zh-CN'}`
  const code = `<template>\n  ${kits[kit][3]}\n</template>\n<script setup lang="uts">\nimport { ref } from 'vue'\nconst count = ref(1)\nconst active = ref(true)\nfunction update(n:number){ count.value = n }\n</script>`
  return (
    <main className="shell ux">
      <div>
        <div className="ux-kicker">
          <Box size={17} /> RUODAO UI　/　VAPOR
        </div>
        <h1>
          uni-app x <span>{en ? 'UI Kit' : '蒸汽组件库'}</span>
        </h1>
        <p>
          {en
            ? 'Eight reusable .uvue components and three app examples. The preview runs the H5 build. The source project enables App Vapor.'
            : '8 个 .uvue 组件，3 个应用案例。在线预览运行同一工程的 H5 版本，下载源码可在 HBuilderX 中编译 App 蒸汽模式。'}
        </p>
        <div className="chips">
          <a className="ui-btn primary" href="./ruodao-x.zip" download>
            <Download />
            {en ? 'Source project' : '下载完整工程'}
          </a>
          <a className="ui-btn" href="./ruodao-x-kit.zip" download>
            <Code2 />
            {en ? 'Components' : '下载组件库'}
          </a>
          <a className="ui-btn" href={href} target="_blank" rel="noreferrer">
            <ExternalLink />
            {en ? 'Open demo' : '独立预览'}
          </a>
        </div>
        <div className="ux-grid">
          {demos.map((item, k) => {
            const Icon = [ShoppingBag, BookOpen, ListChecks, AppWindow][k]
            return (
              <a key={k} aria-current={i === k ? 'page' : undefined} href={'#uni/X-00' + (k + 1)}>
                <Icon size={23} />
                <span>
                  <small>X-00{k + 1}</small>
                  {item[en ? 1 : 0]}
                </span>
              </a>
            )
          })}
        </div>
        <h2>{en ? 'Use a component' : '组件用法'}</h2>
        <p>
          {en
            ? 'Copy components/ and static/ into the uni-app x project root. Use easycom to resolve these tags.'
            : '将组件包中的 components/ 和 static/ 复制到 uni-app x 项目根目录，使用 easycom 自动导入。'}
        </p>
        <div className="chips ux-keys">
          {kits.map((k, j) => (
            <button key={k[0]} aria-pressed={j === kit} onClick={() => set(j)}>
              {k[en ? 2 : 1]}
            </button>
          ))}
        </div>
        <pre>{code}</pre>
        <CopyButton text={code} />
      </div>
      <aside>
        <div className="ux-device">
          <iframe key={href} src={href} title={en ? 'Interactive H5 example' : 'H5 交互预览'} />
        </div>
        <p>
          H5　·　X-00{i + 1}　/　{demos[i][en ? 1 : 0]}
        </p>
      </aside>
    </main>
  )
}
