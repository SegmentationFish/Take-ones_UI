const path = require('path');
const puppeteer = require('C:/Users/Administrator/.workbuddy/binaries/node/workspace/node_modules/puppeteer-core');

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const base = 'http://127.0.0.1:7500/index.html';
const outDir = path.resolve(__dirname, 'shots');
const sleep = ms => new Promise(r => setTimeout(r, ms));

const lum = c => {
  const m = (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
  if (m.length < 3) return null;
  const f = v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]);
};
const ratio = (a, b) => {
  const x = lum(a);
  const y = lum(b);
  if (x === null || y === null) return null;
  const hi = Math.max(x, y);
  const lo = Math.min(x, y);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
};

(async () => {
  const fs = require('fs');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: 'new',
    args: ['--no-sandbox', '--hide-scrollbars', '--autoplay-policy=no-user-gesture-required']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

  const logs = [];
  page.on('pageerror', e => logs.push('[pageerror] ' + (e.stack || e.message)));
  page.on('console', m => {
    if (m.type() === 'error') logs.push('[console] ' + m.text());
  });
  page.on('requestfailed', r => logs.push('[reqfail] ' + r.url() + ' ' + (r.failure() && r.failure().errorText)));

  await page.goto(base, { waitUntil: 'load' });
  await sleep(900);

  const probe = async label =>
    page.evaluate(() => {
      const w = document.querySelector('.win');
      const r = w ? w.getBoundingClientRect() : null;
      const dock = document.querySelector('.dock').getBoundingClientRect();
      const cs = getComputedStyle(document.body);
      return {
        theme: document.documentElement.dataset.theme,
        bodyBg: cs.backgroundColor,
        bodyColor: cs.color,
        font: cs.fontFamily.slice(0, 40),
        bodyMargin: cs.margin,
        wins: document.querySelectorAll('.win').length,
        winRect: r ? { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } : null,
        winOpacity: w ? getComputedStyle(w).opacity : null,
        dockRect: { y: Math.round(dock.y), w: Math.round(dock.width) },
        scrollX: document.documentElement.scrollWidth > window.innerWidth,
        dockItems: document.querySelectorAll('.dock-item').length,
        menubarItems: document.querySelectorAll('.mb-item').length,
        files: document.querySelectorAll('.file').length,
        rows: [...document.querySelectorAll('.file-name')].slice(0, 3).map(n => n.textContent)
      };
    });

  console.log('--- initial ---');
  console.log(JSON.stringify(await probe(), null, 1));
  await page.screenshot({ path: path.join(outDir, '01-desktop-light.png') });

  console.log('\n--- contrast ---');
  const smp = () =>
    page.evaluate(() => {
      const parse = c => {
        const n = (c.match(/[\d.]+/g) || []).map(Number);
        if (n.length < 3) return null;
        return { r: n[0], g: n[1], b: n[2], a: n.length > 3 ? n[3] : 1 };
      };
      const blend = (top, bot) => ({
        r: top.r * top.a + bot.r * (1 - top.a),
        g: top.g * top.a + bot.g * (1 - top.a),
        b: top.b * top.a + bot.b * (1 - top.a),
        a: 1
      });
      const paintedBg = el => {
        const layers = [];
        let n = el;
        while (n && n !== document.documentElement) {
          const cs = getComputedStyle(n);
          if (cs.backgroundImage && cs.backgroundImage !== 'none') {
            const m = cs.backgroundImage.match(/rgba?\([^)]+\)/g);
            if (m) for (const c of m) { const p = parse(c); if (p && p.a > 0) layers.push(p); }
          }
          const bg = parse(cs.backgroundColor);
          if (bg && bg.a > 0) {
            layers.push(bg);
            if (bg.a >= 0.98) break;
          }
          n = n.parentElement;
        }
        let acc = { r: 255, g: 255, b: 255, a: 1 };
        for (let i = layers.length - 1; i >= 0; i--) acc = blend(layers[i], acc);
        return `rgb(${Math.round(acc.r)}, ${Math.round(acc.g)}, ${Math.round(acc.b)})`;
      };
      const pick = s => {
        const el = document.querySelector(s);
        if (!el) return null;
        const cs = getComputedStyle(el);
        return { fg: cs.color, bg: paintedBg(el), size: cs.fontSize, weight: cs.fontWeight };
      };
      return {
        body: pick('body'),
        title: pick('.win-title'),
        fileMeta: pick('.file-meta'),
        paneItem: pick('.pane-nav-item'),
        segItem: pick('.seg button'),
        btn: pick('.btn')
      };
    });
  const report = async tag => {
    for (const [k, v] of Object.entries(await smp())) {
      if (!v || k === 'body') continue;
      const r = ratio(v.fg, v.bg);
      const large = parseFloat(v.size) >= 18.66 || (parseFloat(v.size) >= 14 && Number(v.weight) >= 700);
      const need = large ? 3 : 4.5;
      console.log(`  ${tag}/${k}`, r, r >= need ? 'PASS' : 'FAIL(<' + need + ')', v.size, v.fg, 'on', v.bg);
    }
  };
  await report('light');

  console.log('\n--- open spotlight ---');
  await page.keyboard.down('Control');
  await page.keyboard.press('KeyK');
  await page.keyboard.up('Control');
  await sleep(400);
  await page.type('.spot-input', '文件', { delay: 20 });
  await sleep(350);
  console.log(
    await page.evaluate(() => ({
      open: !!document.querySelector('.spotlight'),
      rows: document.querySelectorAll('.spot-row').length,
      sel: document.querySelector('.spot-row[aria-selected="true"]')?.textContent.trim()
    }))
  );
  await page.screenshot({ path: path.join(outDir, '02-spotlight.png') });
  await page.keyboard.press('Escape');
  await sleep(300);

  console.log('\n--- open terminal via keyboard ---');
  await page.evaluate(() => window.openApp('terminal'));
  await sleep(700);
  await page.type('.term-input', 'about');
  await page.keyboard.press('Enter');
  await sleep(250);
  await page.type('.term-input', 'apps');
  await page.keyboard.press('Enter');
  await sleep(250);
  console.log(
    await page.evaluate(() => ({
      wins: document.querySelectorAll('.win').length,
      lines: document.querySelectorAll('.term-line').length,
      last: [...document.querySelectorAll('.term-line')].slice(-3).map(l => l.textContent)
    }))
  );
  await page.screenshot({ path: path.join(outDir, '03-terminal.png') });

  console.log('\n--- mission control ---');
  await page.keyboard.press('F3');
  await sleep(900);
  const ov = await page.evaluate(() => ({
    overview: document.querySelector('.desktop').classList.contains('is-overview'),
    layerOpen: document.querySelector('#overview').classList.contains('is-open'),
    camScale: getComputedStyle(document.querySelector('.world')).transform,
    items: document.querySelectorAll('.ov-item').length,
    ovVisible: getComputedStyle(document.querySelector('.overview')).opacity
  }));
  console.log(ov);
  await page.screenshot({ path: path.join(outDir, '04-mission-control.png') });
  await page.keyboard.press('F3');
  await sleep(600);

  console.log('\n--- dark theme ---');
  await page.evaluate(() => window.setTheme('dark'));
  await sleep(700);
  const dk = await probe();
  console.log(JSON.stringify({ theme: dk.theme, bodyBg: dk.bodyBg, bodyColor: dk.bodyColor }, null, 1));
  await page.screenshot({ path: path.join(outDir, '05-desktop-dark.png') });

  await report('dark');

  console.log('\n--- open all apps + settings ---');
  await page.evaluate(() => window.setTheme('light'));
  await sleep(300);
  await page.evaluate(() => {
    ['monitor', 'tuner', 'settings', 'notes', 'spec'].forEach(a => window.openApp(a));
  });
  await sleep(1200);
  console.log(await page.evaluate(() => ({ wins: document.querySelectorAll('.win').length })));
  await page.screenshot({ path: path.join(outDir, '06-many-windows.png') });

  console.log('\n--- breakpoints ---');
  for (const [w, h, tag] of [
    [1024, 768, '1024'],
    [768, 1024, '768'],
    [390, 844, '390']
  ]) {
    await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    await sleep(500);
    const info = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      win: (() => {
        const el = document.querySelector('.win.is-shown');
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { left: Math.round(r.left), w: Math.round(r.width), right: Math.round(r.right) };
      })(),
      dockW: Math.round(document.querySelector('.dock').getBoundingClientRect().width),
      vw: window.innerWidth
    }));
    console.log(tag, JSON.stringify(info));
    await page.screenshot({ path: path.join(outDir, `07-${tag}.png`) });
  }

  console.log('\n--- errors ---');
  console.log(logs.length ? logs : 'none');

  await browser.close();
  process.exit(logs.length ? 1 : 0);
})().catch(e => {
  console.error('FATAL', e);
  process.exit(1);
});
