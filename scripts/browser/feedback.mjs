import assert from 'node:assert/strict'
import { test } from 'node:test'

const phone = { width: 390, height: 844 }

export function feedbackTests(visit, engine) {
  test('改词保留同一篇文章，从旧行位置滑至新排名，减少动效时立即落位', async t => {
    const items = ['Amber horizon', 'Mint garden', 'Daylight', 'Twilight'].map((title, i) => ({
      lang: 'en', title, category: 'Photo', tags: [], url: '/en/posts/example-' + i + '/',
      description: 'A photo story', bodyText: 'amber mint'
    }))
    const page = await visit(t, '/en/posts/', { viewport: { width: 1366, height: 900 } }, p =>
      p.route('**/search-index.json', route => route.fulfill({ json: items })))
    await page.locator('[data-search-open]').click()
    const input = page.getByRole('combobox')
    await input.fill('amber')
    await page.getByRole('option').nth(3).waitFor()
    const swap = async value => input.evaluate(async (field, value) => {
      const panel = field.closest('.search-panel')
      const list = document.getElementById('search-results')
      await document.fonts.ready
      await Promise.allSettled(panel.getAnimations({ subtree: true }).map(a => a.finished))
      const row = list.children[1]
      const link = row.querySelector('a[data-preview-link]')
      const start = row.getBoundingClientRect().top
      field.value = value
      field.dispatchEvent(new InputEvent('input', { bubbles: true }))
      const moving = row.getAnimations().some(a => a.effect.getKeyframes().some(f => /translate/.test(f.transform)))
      const retained = list.firstElementChild === row && row.querySelector('a') === link
      const active = field.getAttribute('aria-activedescendant') === row.id
      const origin = parseFloat(getComputedStyle(panel).transformOrigin) / panel.offsetWidth
      await Promise.allSettled(row.getAnimations().map(a => a.finished))
      return { retained, active, moving, origin, distance: start - row.getBoundingClientRect().top }
    }, value)
    const first = await swap('mint')
    assert.ok(first.retained && first.active && first.moving && first.distance > 40, JSON.stringify(first))
    assert.ok(first.origin > .5, '从导航栏搜索按钮所在的一侧展开')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const second = await swap('amber')
    assert.ok(second.retained && second.active && !second.moving && second.distance > 40, JSON.stringify(second))
  })

  test('首次加载可见留言时从原高度展开，不移走键盘焦点', async t => {
    const gate = Promise.withResolvers()
    t.after(gate.resolve)
    const page = await visit(t, '/en/guestbook/', { viewport: phone }, p =>
      p.route('**/api/site/comments?*', async route => {
        await gate.promise
        await route.fulfill({ json: { items: [
          { nickname: 'Visitor', content: 'One local comment.', createdAt: '2025-05-01' },
          { nickname: 'Visitor', content: 'A second comment.', createdAt: '2025-05-02' }
        ] } })
      }))
    const list = page.locator('[data-comment-list]')
    await list.evaluate(el => {
      document.querySelector('[data-search-open]').focus()
      el.scrollIntoView({ block: 'center', behavior: 'instant' })
      const observer = new MutationObserver(() => {
        if (!el.querySelector('article')) return
        observer.disconnect()
        window.commentEntrance = el.getAnimations().some(a => a.effect.getKeyframes().some(f => f.height))
      })
      observer.observe(el, { childList: true })
    })
    gate.resolve()
    await list.locator('article').nth(1).waitFor()
    assert.ok(await page.evaluate(() => window.commentEntrance && document.activeElement.hasAttribute('data-search-open')))
    assert.equal(await list.getAttribute('aria-busy'), 'false')
  })

  for (const [path, endpoint, first, second, initial, edited] of [
    ['/guestbook/', 'comments', 'nickname', 'content', 'First message', 'New draft'],
    ['/en/links/', 'friend-applications', 'name', 'url', 'https://one.example/', 'https://two.example/']
  ]) {
    test(path + ' 校验提示跟随错误字段，提交成功保留等待期间的新草稿与焦点', async t => {
      const gate = Promise.withResolvers()
      t.after(gate.resolve)
      const page = await visit(t, path, { viewport: phone }, p =>
        p.route('**/api/site/' + endpoint, async route => {
          await gate.promise
          await route.fulfill({ status: 201, json: {} })
        }))
      const form = page.locator('form')
      const submit = form.locator('[type=submit]')
      const edit = form.locator('[name="' + second + '"]')
      await submit.click()
      const hint = form.locator('[aria-invalid=true] + .form-error-hint')
      await hint.waitFor()
      assert.equal(await hint.getAttribute('aria-hidden'), 'true')
      assert.equal(await hint.textContent(), await form.getByRole('status').textContent())
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await form.locator('[name="' + first + '"]').fill('Visitor')
      await form.locator('.form-error-hint').waitFor({ state: 'detached' })
      await edit.fill(initial)
      await submit.click()
      await page.locator('form[aria-busy=true]').waitFor()
      await edit.fill(edited)
      gate.resolve()
      await form.locator('[data-state=ok]').waitFor()
      assert.equal(await edit.inputValue(), edited)
      assert.ok(await edit.evaluate(el => document.activeElement === el))
      assert.equal(await form.getByRole('status').evaluate(el => el.getAnimations({ subtree: true }).length), 0)
    })
  }

  if (engine === 'chromium') test('无脚本时公开表单说明可见，未绑定的提交按钮不接收输入', async t => {
    const page = await visit(t, '/guestbook/', { viewport: phone, javaScriptEnabled: false })
    for (const path of ['/guestbook/', '/en/links/']) {
      if (path !== '/guestbook/') await page.goto(path)
      assert.ok(await page.locator('main noscript p').isVisible())
      assert.equal(await page.locator('form').isVisible(), false)
    }
  })
}
