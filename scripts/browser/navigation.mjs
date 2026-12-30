import assert from 'node:assert/strict'
import { test } from 'node:test'

const desktop = { width: 1440, height: 900 }

async function captureRoutes(page) {
  await page.addInitScript(() => {
    window.addEventListener('pageswap', () => { window.arrival = null })
    window.addEventListener('pagereveal', ({ viewTransition }) => {
      if (!viewTransition) return
      viewTransition.ready.then(() => {
        const title = document.querySelector('[data-paired] [data-preview-title]')
        window.arrival = {
          mode: document.documentElement.dataset.routeMotion,
          title: title?.innerText.trim() ?? null,
          cover: !!document.querySelector('[data-paired-cover]'),
          intro: document.documentElement.hasAttribute('data-intro')
        }
      }, () => { window.arrival = { mode: 'skipped' } })
    })
  })
}

async function arrival(page) {
  await page.waitForFunction(() => window.arrival)
  await page.locator('[data-route-motion], [data-paired], [data-paired-cover]').first().waitFor({ state: 'detached' })
  return page.evaluate(() => window.arrival)
}

export function navigationTests(visit, engine) {
  test('键盘与点击从搜索结果进入文章，回退不误配原列表的同名标题', async t => {
    const page = await visit(t, '/posts/', { viewport: desktop }, captureRoutes)
    for (const keyboard of [true, false]) {
      await page.locator('[data-search-open]').click()
      const input = page.getByRole('combobox')
      await input.fill('着色器缓存')
      const link = page.locator('#search-results [data-preview-link]').first()
      const href = await link.getAttribute('href')
      await link.evaluate(async el => {
        await Promise.allSettled(el.closest('dialog').getAnimations({ subtree: true })
          .filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.finished))
        window.addEventListener('pageswap', () => {
          sessionStorage.setItem('search-source', String(document.querySelector('[data-paired]') === el))
        }, { once: true })
      })
      // WebKit 在展开列表的首帧可能尚未布局标题，先等面板落稳再取值。
      const heading = link.locator('[data-preview-title]')
      await heading.waitFor({ state: 'visible' })
      const title = (await heading.textContent()).trim()
      assert.ok(title)
      if (keyboard) await input.press('Enter')
      else await link.click()
      await page.waitForURL('**' + href)
      assert.equal(await page.locator('main h1').innerText(), title)
      if (engine === 'chromium') {
        assert.equal(await page.evaluate(() => sessionStorage.getItem('search-source')), 'true')
        assert.deepEqual(await arrival(page), { mode: 'detail', title, cover: false, intro: false })
      }
      await page.goBack()
      await page.waitForURL('**/posts/')
      if (engine === 'chromium') assert.equal((await arrival(page)).title, null)
      assert.equal(await page.locator('dialog[open]').count(), 0)
    }
  })

  if (engine !== 'chromium') return

  test('栏目切换与语言切换各播放一次，侧栏链接保持独立', async t => {
    const page = await visit(t, '/posts/', { viewport: desktop }, captureRoutes)
    await page.locator('.site-nav a[href="/tools/"]').click()
    await page.waitForURL('**/tools/')
    assert.deepEqual(await arrival(page), { mode: 'section', title: null, cover: false, intro: false })
    await page.locator('.header-language').click()
    await page.waitForURL('**/en/tools/')
    assert.deepEqual(await arrival(page), { mode: 'fade', title: null, cover: false, intro: false })
    assert.equal(await page.locator('.site-nav [aria-current]').getAttribute('href'), '/en/tools/')
  })

  test('工具封面损坏时仅衔接当前语言的主名，后退和前进都能重新定位入口', async t => {
    const page = await visit(t, '/en/tools/', { viewport: desktop }, async page => {
      await captureRoutes(page)
      await page.route('**/projects/flashgaze-cover.webp', route => route.abort())
    })
    const card = page.locator('[data-preview-path="/en/tools/flashgaze/"]')
    await card.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await card.locator('[data-image-error]').waitFor({ state: 'attached' })
    const expected = { title: 'FlashGaze', cover: false, intro: false }
    await card.locator('a.primary-link').click()
    await page.waitForURL('**/en/tools/flashgaze/')
    assert.deepEqual(await arrival(page), { ...expected, mode: 'detail' })
    await page.goBack()
    assert.deepEqual(await arrival(page), { ...expected, mode: 'return' })
    await page.goForward()
    assert.deepEqual(await arrival(page), { ...expected, mode: 'detail' })
  })
}
