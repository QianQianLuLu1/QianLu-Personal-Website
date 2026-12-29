import assert from 'node:assert/strict'
import { test } from 'node:test'

export function meowTests(visit) {
  test('喵星图画廊用键盘切换，查看原图后恢复焦点和滚动位置', async t => {
    const page = await visit(t, '/tools/meowstarmap/', {
      reducedMotion: 'reduce', viewport: { width: 1440, height: 900 }
    })
    const gallery = page.locator('.ms-gallery')
    await gallery.locator('input:checked').focus()
    // Native radio groups in WebKit stop at the last choice.
    for (const [key, view] of [['Right', 'grid'], ['Right', 'list'], ['Right', 'timeline'],
      ['Left', 'list'], ['Left', 'grid'], ['Left', 'gallery']]) {
      await page.keyboard.press('Arrow' + key)
      assert.equal(await gallery.locator('input:checked').inputValue(), view)
      assert.equal(await gallery.locator('[data-screenshot]:visible').getAttribute('data-screenshot'), view)
      // 刚显示的懒加载图片可能还未选定 srcset，此时调用 decode() 会提前失败。
      await page.waitForFunction(view =>
        document.querySelector(`.ms-gallery [data-screenshot="${view}"] img`)?.complete, view)
      await gallery.locator('[data-screenshot]:visible img').evaluate(img => img.decode())
    }
    const shot = gallery.locator('[data-screenshot]:visible')
    const viewer = page.locator('#ms-viewer')
    // WebKit can skip links in its default Tab sequence. Focus the native
    // link explicitly and test keyboard activation and focus restoration.
    await shot.focus()
    const scroll = await page.evaluate(() => scrollY)
    await page.keyboard.press('Enter')
    await viewer.locator('img').waitFor()
    assert.equal(await viewer.locator('img').evaluate(img => img.naturalWidth), 1440)
    assert.ok(await viewer.locator('[data-close]').evaluate(el => el === document.activeElement))
    await viewer.locator('[data-zoom]').click()
    assert.ok(await viewer.locator('.ms-viewport').evaluate(el => el.scrollHeight > el.clientHeight))
    await page.keyboard.press('Escape')
    await viewer.waitFor({ state: 'hidden' })
    assert.ok(await shot.evaluate(el => el === document.activeElement))
    assert.equal(await page.evaluate(() => scrollY), scroll)
    await page.locator('#overview [data-screenshot="camera"]').click()
    await viewer.locator('img[src$="camera.webp"]').waitFor()
    assert.equal(await viewer.locator('img').count(), 1)
    assert.equal(await viewer.locator('[data-zoom]').getAttribute('aria-pressed'), 'false')
    await viewer.locator('[data-close]').click()
    await viewer.waitFor({ state: 'hidden' })
  })

  test('喵星图窄屏触控可以逐步查看流程、切换外观和按来源了解插件', async t => {
    const page = await visit(t, '/en/tools/meowstarmap/', {
      viewport: { width: 320, height: 680 }, hasTouch: true, colorScheme: 'dark', reducedMotion: 'reduce'
    })
    const choose = (name, value) => page.locator('label:has(input[name="ms-' + name + '"][value="' + value + '"])').tap()
    const fits = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await fits()
    for (const step of ['import', 'gallery', 'selection', 'camera', 'plugins']) {
      await choose('tour', step)
      const preview = page.locator('#overview [data-screenshot]:visible')
      assert.equal(await preview.getAttribute('data-screenshot'), step)
      await preview.scrollIntoViewIfNeeded()
      await preview.locator('img').evaluate(img => img.decode())
      await fits()
    }
    await page.locator('#overview .ms-file-notes summary').first().tap()
    const output = page.locator('#overview fieldset strong:visible')
    assert.equal(await output.innerText(), 'Scenery_20261216_Flowers.jpg')
    await choose('filename', 'name')
    await page.locator('[name="ms-duplicate"]').tap()
    assert.equal(await output.innerText(), 'Flowers (1).jpg')
    await fits()
    const glass = page.locator('.ms-appearance .glass')
    const color = () => glass.evaluate(el => getComputedStyle(el).backgroundColor)
    const light = await color()
    await choose('theme', 'night')
    const night = await color()
    assert.notEqual(light, night)
    await choose('finish', 'soft')
    const soft = await color()
    assert.notEqual(soft, night)
    await choose('finish', 'real')
    assert.notEqual(await color(), soft)
    await page.locator('#features summary').tap()
    assert.equal(await page.locator('#features [data-screenshot]:visible').count(), 2)
    for (const preview of await page.locator('#features [data-screenshot] img').all()) {
      await preview.scrollIntoViewIfNeeded()
      await preview.evaluate(img => img.decode())
    }
    for (const [group, id] of [['create', 'editor'], ['recap', 'yearbook'], ['share', 'sync'], ['system', 'doctor'], ['pick', 'dedup']]) {
      await choose('plugins', group)
      const plugin = page.locator('[data-plugin="' + id + '"]')
      await plugin.locator('summary').tap()
      await plugin.locator('.sources').waitFor()
      assert.equal(await page.locator('[data-plugin][open]:visible').count(), 1)
      if (id === 'editor') assert.match(await plugin.innerText(), /200 MB.*3\.0\.0/)
      if (id === 'sync') assert.match(await plugin.locator('a').getAttribute('href'), /nikkisync-plugin/)
      await fits()
    }
  })

  test('喵星图英文专题在预览大图失败后可以重新打开，权限说明可用键盘切换', async t => {
    const page = await visit(t, '/en/posts/meowstarmap-3-0/', {
      viewport: { width: 390, height: 844 }, reducedMotion: 'reduce'
    })
    const photo = page.locator('.prose [data-screenshot="camera"]')
    await photo.scrollIntoViewIfNeeded()
    await photo.locator('img').evaluate(img => img.decode())
    const viewer = page.locator('#ms-viewer')
    await page.route('**/projects/meowstarmap/camera.webp', route =>
      route.fulfill({ status: 404, body: '' }), { times: 1 })
    await photo.click()
    await viewer.getByRole('status').waitFor()
    assert.ok(await viewer.locator('[data-zoom]').isDisabled())
    await page.keyboard.press('Escape')
    await viewer.waitFor({ state: 'hidden' })
    await photo.click()
    await viewer.locator('img').waitFor()
    assert.equal(await viewer.locator('img').evaluate(img => img.naturalWidth), 1440)
    assert.ok(await viewer.locator('[data-zoom]').isEnabled())
    assert.equal(await viewer.locator('[role="status"]').isVisible(), false)
    await viewer.locator('[data-close]').click()
    const ref = page.locator('[data-reference="permissions"]')
    await ref.locator('input:checked').focus()
    await page.keyboard.press('ArrowRight')
    assert.equal(await ref.locator('.scope:visible b').innerText(), 'library.write')
    assert.ok(await ref.locator('input:checked').evaluate(el => el.clientHeight >= 40 && getComputedStyle(el).outlineStyle !== 'none'))
  })

  test('喵星图禁用脚本仍可浏览、打开原图、展开技术细节及查阅全部插槽和权限', async t => {
    const page = await visit(t, '/tools/meowstarmap/', {
      viewport: { width: 390, height: 844 }, javaScriptEnabled: false, reducedMotion: 'reduce'
    })
    await page.locator('.ms-gallery label').last().click()
    assert.equal(await page.locator('.ms-gallery a:visible').getAttribute('href'), '/projects/meowstarmap/timeline.webp')
    await page.locator('#guides a').click()
    await page.waitForURL('**/posts/meowstarmap-3-0/')
    for (const [kind, count] of [['slots', 7], ['permissions', 13]]) {
      const ref = page.locator('[data-reference="' + kind + '"]')
      assert.equal(await ref.locator('label').count(), count)
      for (const item of await ref.locator('label').all()) {
        await item.click()
        const id = await item.getAttribute('data-entry')
        assert.equal(await ref.locator('.scope:visible b').innerText(), id)
      }
      await ref.locator('summary').click()
      assert.equal(await ref.locator('tbody tr:visible').count(), count)
    }
    await page.locator('.prose summary').filter({ hasText: '作者签名' }).click()
    await page.locator('[data-flow="lifecycle"]').waitFor()
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  })
}
