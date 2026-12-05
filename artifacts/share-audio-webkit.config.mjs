import config from '../playwright.config.js'
import { devices } from '@playwright/test'
import { fileURLToPath } from 'node:url'
export default {
 ...config,
 testDir:fileURLToPath(new URL('../tests/e2e',import.meta.url)),
 use:{...config.use,launchOptions:{}},
 projects:[{name:'mobile',use:{...devices['iPhone 13'],browserName:'webkit'}}],
}
