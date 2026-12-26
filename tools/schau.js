/* Pictures of a page as the learner sees it on the phone (412 px). Long pages are cut into columns side by side, so that one picture shows a whole lesson.
     node tools/schau.js plural sitzung-leiten             a lesson: light and untouched, dark and answered (every third question wrong, conversation played), and its cheat sheet
     node tools/schau.js index.html "games/training.html?t=plural&l=2"     any other page, light and dark
     --nach=<folder>   where to put the pictures (default: the folder „schau“ among the temporary files, never the repo)
     --stand=<file>    with the progress of a saved file (docs/learner-data.md)
   Prints the pictures, and what a machine sees at once: script errors and a page that is too wide. Needs Playwright, like tools/test. */
const fs = require('fs'), path = require('path'), os = require('os');
const {LESSONS, SHEETS, ROOT, start} = require('./test/lib');
const args = process.argv.slice(2), opt = k => (args.find(a => a.startsWith('--' + k + '=')) || '').slice(k.length + 3), was = args.filter(a => !a.startsWith('--'));
const halt = m => { console.error(m); process.exit(2); };
if (!was.length) halt('Which page? See the head of this file.');
const NACH = path.resolve(opt('nach') || path.join(os.tmpdir(), 'schau')), HOCH = 1700, BREIT = 412, SPALTEN = 4;
if ((NACH + '/').startsWith(ROOT)) halt('Not into the repo: ' + NACH);
const stand = opt('stand') ? JSON.parse(fs.readFileSync(opt('stand'), 'utf8')).daten : null;

const bilder = [];
for (const x of was) {
  const lektion = LESSONS.find(f => f.slice(13, -5) === x), name = x.replace(/[^\w-]+/g, '_');
  if (lektion) {
    bilder.push({name: name + '-hell', seite: lektion, farbe: 'light'}, {name: name + '-dunkel', seite: lektion, farbe: 'dark', spiel: true});
    bilder.push({name: name + '-blatt', seite: SHEETS.find(f => f.endsWith('-' + x + '-cheatsheet.html') && f.slice(15) === x + '-cheatsheet.html'), farbe: 'light'});
  } else if (fs.existsSync(ROOT + x.split(/[?#]/)[0])) {
    bilder.push({name: name + '-hell', seite: x, farbe: 'light'}, {name: name + '-dunkel', seite: x, farbe: 'dark'});
  } else halt('No lesson and no page is called „' + x + '“.');
}

// In the page: every question outside the warm-up, every third one wrong; a typed one with „Weiß ich nicht“
const antworten = () => {
  const offen = [...document.querySelectorAll('.q-block')].filter(b => !b.closest('#aufwaermen') && !b.querySelector('.fb.show'));
  offen.forEach((b, i) => {
    const weissNicht = b.querySelector('.dunno'), o = [...b.querySelectorAll('.opts .opt')];
    if (weissNicht) return weissNicht.click();
    const x = o.find(x => !!(x.dataset.c || x.dataset.correct) === (i % 3 !== 2)) || o[0];
    if (x) x.click();
  });
  document.querySelectorAll('details').forEach(d => { d.open = true; });
};

async function bild(t, p, {name, seite, farbe, spiel}, T) {
  await p.setViewportSize({width: BREIT, height: 900});
  await p.emulateMedia({colorScheme: farbe});
  if (stand) await p.addInitScript(s => { if (!localStorage.length) for (const k in s) localStorage.setItem(k, typeof s[k] === 'string' ? s[k] : JSON.stringify(s[k])); }, stand);
  await p.goto(t.url + seite);
  await p.waitForTimeout(300);
  if (spiel) {
    for (const los of await p.$$('.gs-los')) await los.click();
    for (let i = 0; i < 30; i++) {
      const o = await p.$$('.gs-w .opt');
      if (!o.length) break;
      await o[(i * 7 + 1) % o.length].click();
      await p.waitForTimeout(30);
    }
    await p.evaluate(antworten);
    await p.waitForTimeout(200);
  }
  const {h, b} = await p.evaluate(() => ({h: document.documentElement.scrollHeight, b: document.documentElement.scrollWidth}));
  T(b <= BREIT, name + ': ' + b + ' px wide on a phone with ' + BREIT);
  await p.addStyleTag({content: '.score{position:static!important}'});
  const teile = [];
  for (let y = 0; y < h; y += HOCH) {
    const png = await p.screenshot({fullPage: true, clip: {x: 0, y, width: BREIT, height: Math.min(HOCH, h - y)}});
    teile.push('<img src="data:image/png;base64,' + png.toString('base64') + '">');
  }
  for (let i = 0; i * SPALTEN < teile.length; i++) {
    const s = teile.slice(i * SPALTEN, (i + 1) * SPALTEN), datei = path.join(NACH, name + (teile.length > SPALTEN ? '-' + (i + 1) : '') + '.png'), q = await p.context().newPage();
    await q.setViewportSize({width: s.length * (BREIT + 12) - 12, height: Math.min(HOCH, h)});
    await q.setContent('<body style="margin:0;display:flex;gap:12px;align-items:flex-start;background:#888">' + s.join(''));
    await q.screenshot({path: datei});
    await q.close();
    console.log(datei);
  }
}

(async () => {
  fs.mkdirSync(NACH, {recursive: true});
  const t = await start(true);
  let schlecht = 0;
  const T = (gut, m) => { if (!gut) { schlecht++; console.log('✗ ' + m); } return gut; };
  await t.each(bilder, T, (p, x) => bild(t, p, x, T));
  await t.stop();
  process.exit(schlecht ? 1 : 0);
})();
