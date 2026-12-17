import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { templates, blocks, block, Page, images, recommend, getTemplate } from '../lib/index.js'

test('编号、配对、文档、图片与渲染器一致', () => {
  const guide = readFileSync('AI.md', 'utf8')
  assert.deepEqual(JSON.parse(readFileSync('registry.json', 'utf8')).templates, templates)
  assert.equal(new Set(templates.map((x) => x.id)).size, 46)
  for (const layout of templates) {
    assert.ok(guide.includes(layout.id))
    assert.ok(getTemplate(layout.id.replace(/^(M|PC)/, layout.device === 'PC' ? 'M' : 'PC')))
    const html = renderToString(createElement(Page, { layout }))
    for (const b of layout.blocks) {
      assert.ok(b.kind in blocks)
      assert.ok(html.includes(`data-kind="${b.kind}"`))
      if (b.image) assert.ok(images.includes(b.image))
    }
  }
  for (const img of images) assert.ok(existsSync(`lib/media/${img}.webp`))
  for (const kind of Object.keys(blocks))
    assert.ok(
      renderToString(createElement(Page, { layout: { ...getTemplate('PC-001'), blocks: [block(kind)] } }))
        .length > 130,
    )
})
test('指定编号优先，自动匹配端型与场景，拒绝未知编号', () => {
  for (const [q, id] of [
    ['深色金融仪表盘', 'PC-009'],
    ['咖啡点单小程序', 'M-008'],
    ['用 M-007 做官网', 'M-007'],
    ['ERP 系统', 'PC-002'],
    ['BI', 'PC-019'],
    ['CRM', 'PC-020'],
    ['多商户 B2B2C 商城', 'PC-021'],
    ['Vben admin', 'PC-022'],
    ['手机博客', 'M-023'],
    ['mobile CRM pipeline', 'M-020'],
    ['CMS 媒体门户', 'PC-007'],
    ['极简家居商城', 'PC-003'],
  ])
    assert.equal(recommend(q)[0].id, id)
  assert.throws(() => getTemplate('PC-999'), RangeError)
  assert.deepEqual(recommend('PC-999'), [])
  const t = getTemplate('PC-001')
  t.blocks[0].title = 'test'
  assert.equal(getTemplate('pc-001').blocks[0].title, 'Orbit')
})
test('小程序点单、减数边界、确认金额', () => {
  let page, modal
  runInNewContext(readFileSync('miniprogram/pages/order/index.js', 'utf8'), {
    Page: (p) => (page = p),
    wx: { showModal: (x) => (modal = x) },
  })
  page.setData = (patch) => Object.assign(page.data, patch)
  const adjust = (i, delta) => page.adjust({ currentTarget: { dataset: { i, delta } } })
  adjust(0, -1)
  assert.equal(page.data.count, 0)
  adjust(0, 1)
  adjust(1, 1)
  assert.equal(page.data.total, 45)
  page.checkout()
  assert.match(modal.content, /¥45/)
})

test('中英文目录一致，英文服务端渲染无中文占位', () => {
  const english = JSON.parse(readFileSync('registry.en.json', 'utf8'))
  assert.equal(english.templates.length, 46)
  for (const layout of english.templates) {
    assert.deepEqual(layout, getTemplate(layout.id, 'en'))
    const text = renderToString(createElement(Page, { layout })).replace(/<[^>]+>/g, '')
    assert.equal(
      text.match(/[\u4e00-\u9fff]+/g)?.join('') ?? '',
      '',
      '' + layout.id + ' ' + text.slice(0, 75),
    )
  }
})
