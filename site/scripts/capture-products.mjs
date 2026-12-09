import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('public/media/products/shots');
fs.mkdirSync(outDir, { recursive: true });

const shots = [
  { url: 'http://127.0.0.1:4401/', file: 'borebro.png', rewrite: null },
  {
    url: 'http://127.0.0.1:4402/',
    file: 'flowpart.png',
    rewrite: { from: '/FlowPart/', to: '/' },
  },
  {
    url: 'http://127.0.0.1:4403/',
    file: 'kindred.png',
    rewrite: { from: '/kindred/', to: '/' },
  },
  { url: 'http://127.0.0.1:4404/', file: 'qrpic.png', rewrite: null },
  { url: 'http://127.0.0.1:4405/', file: 'toolarc.png', rewrite: null },
];

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});

for (const s of shots) {
  const page = await ctx.newPage();
  if (s.rewrite) {
    await page.route('**/*', async (route) => {
      const req = route.request();
      const u = new URL(req.url());
      if (u.pathname.startsWith(s.rewrite.from)) {
        u.pathname = s.rewrite.to + u.pathname.slice(s.rewrite.from.length);
        await route.continue({ url: u.toString() });
        return;
      }
      await route.continue();
    });
  }

  try {
    const resp = await page.goto(s.url, { waitUntil: 'domcontentloaded', timeout: 90000 });
    console.log(s.file, 'status', resp?.status(), page.url());
    await page.waitForTimeout(4200);
    await page.evaluate(() => {
      document.querySelectorAll('video').forEach((v) => {
        v.muted = true;
        try {
          v.pause();
        } catch {}
      });
    });
    await page
      .waitForFunction(() => (document.body?.innerText || '').length > 100, { timeout: 12000 })
      .catch(() => undefined);
    const dest = path.join(outDir, s.file);
    await page.screenshot({ path: dest, fullPage: false });
    console.log('OK', s.file, fs.statSync(dest).size);
  } catch (e) {
    console.error('FAIL', s.file, e.message);
  } finally {
    await page.close();
  }
}

await browser.close();
