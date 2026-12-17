import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
const root = process.env.PLAYWRIGHT_BROWSERS_PATH
let exe = process.env.CHROMIUM_PATH
if (!exe && !fs.existsSync(chromium.executablePath()) && root && fs.existsSync(root))
  exe = fs
    .readdirSync(root)
    .filter((f) => f.startsWith('chromium_headless_shell-'))
    .sort()
    .reverse()
    .map((f) => path.join(root, f, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe'))
    .find((f) => fs.existsSync(f))
export const browser = await chromium.launch({ executablePath: exe })
export const base = process.env.BASE_URL || 'http://127.0.0.1:5183/'
