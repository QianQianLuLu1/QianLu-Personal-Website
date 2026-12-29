import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { TOOLS } from '../src/data/tools.ts'
import { displayVersion } from '../src/data/toolChanges.ts'

test('卡片和下载按钮选最新正式版，没有发行包时展示源码状态', () => {
  const versions = TOOLS.map(tool => {
    const { version, status } = displayVersion(tool.changes)
    return [tool.slug, version, status]
  })
  assert.deepEqual(versions, [
    ['meowstarmap', '3.0.0', 'stable'],
    ['flashgaze', '0.1.2', 'development'],
    ['nikki-doctor', '0.6.1', 'stable']
  ])
})

test('更新日志按时间倒序，来源属于同一仓库，开发版不使用虚构发布日期', () => {
  for (const tool of TOOLS) {
    const versions = new Set()
    let previous
    for (const change of tool.changes) {
      assert.ok(!versions.has(change.version))
      versions.add(change.version)
      assert.ok(change.summary.zh.trim() && change.summary.en.trim())
      assert.ok(change.url.startsWith(tool.repoUrl + '/'))
      if (change.status === 'development') {
        assert.equal(change.date, undefined)
        assert.equal(previous, undefined)
      } else {
        assert.equal(new Date(change.date).toISOString().slice(0, 10), change.date)
        if (previous) assert.ok(previous >= change.date)
        previous = change.date
      }
      if (change.status === 'stable') {
        assert.ok(change.url.startsWith(tool.repoUrl + '/releases/tag/'))
      }
    }
    assert.ok(existsSync(new URL('../public' + tool.cover, import.meta.url)))
  }
})
