import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright'

const url = new URL('../dist/index.html', import.meta.url).href
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  for (const [width, height] of [
    [1280, 720],
    [390, 844],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < height })
    const errors = []
    page.on('pageerror', err => errors.push(err.message))
    page.on('console', m => {
      if (m.type() === 'error') errors.push(m.text().slice(-500))
    })
    const button = name => page.getByRole('button', { name, exact: true })
    const seek = t => page.getByRole('slider', { name: '播放进度' }).fill(String(t))
    const status = () =>
      page.locator('audio').evaluate(a => ({ t: a.currentTime, playing: !a.paused, muted: a.muted, d: a.duration }))

    await page.goto(url)
    await page.waitForSelector('.loaded')
    await button('导出 MP4').click()
    await page.getByRole('dialog', { name: '导出 MP4' }).waitFor({ state: 'visible' })
    await page.getByRole('button', { name: '开始导出 MP4' }).waitFor({ state: 'visible' })
    await page.keyboard.press('Escape')
    await button('互动说明').click()
    const toggle = page.getByRole('switch')
    await toggle.click()
    assert.equal(await toggle.getAttribute('aria-checked'), 'false')
    await toggle.click()
    await page.keyboard.press('Escape')
    await button('静音').click()
    assert((await status()).muted)
    await button('取消静音').click()
    await button('播放 MV').click()
    await page.waitForFunction(() => document.querySelector('audio').currentTime > 0.25)
    await page.mouse.move(width / 2, height / 2)
    await button('暂停').click()
    const paused = await status()
    assert(!paused.playing && !paused.muted && Math.abs(paused.d - 181.238) < 0.05)

    // Jump straight to the photo gallery to exercise backfilling skipped shots.
    for (const [t, text] of [
      [55, '和你在一起画面一帧帧唤醒脑海'],
      [32, '像转瞬即逝的烟花'],
      [138, '无法回到过去'],
      [163, '我早已无法自拔'],
    ]) {
      await seek(t)
      await page.waitForFunction(text => document.querySelector('.subtitles')?.textContent === text, text)
      assert(Math.abs((await status()).t - t) < 0.03)
    }
    await button('歌词').click()
    assert.equal(await page.locator('.choices.lyrics button').count(), 50)
    await button('祝你余生动听啊').click()
    assert((await status()).playing && (await status()).t >= 149.7)
    await page.mouse.move(width / 2, height / 2)
    await page.waitForTimeout(150)
    await button('章节').click()
    const chapters = page.locator('.choices.chapters button')
    assert.equal(await chapters.count(), 12)
    await chapters.nth(2).click()
    assert(Math.abs((await status()).t - 26.67) < 3)
    await seek(180.88)
    await button('再看一次').click()
    await page.getByTitle('返回封面').click()
    assert.equal((await status()).t, 0)
    assert.deepEqual(errors, [])
    await page.close()
    console.log(`Passed ${width}x${height}`)
  }

  if (existsSync(new URL('../dist/Memories.mp4', import.meta.url))) {
    const backup = await browser.newPage({ viewport: { width: 960, height: 540 } })
    await backup.addInitScript(() => {
      const context = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
        return kind === 'webgl2' ? null : context.call(this, kind, ...args)
      }
    })
    await backup.goto(url)
    await backup.waitForSelector('video', { state: 'attached' })
    await backup.getByRole('button', { name: '播放 MV' }).click()
    await backup.waitForFunction(() => document.querySelector('video').currentTime > 0.25)
    const media = await backup.locator('video').evaluate(v => [v.videoWidth, v.videoHeight, v.duration])
    assert.deepEqual(media.slice(0, 2), [1280, 720])
    assert(Math.abs(media[2] - 181.238) < 0.06)
    console.log('Passed MP4 fallback')
  }
} finally {
  await browser.close()
}
