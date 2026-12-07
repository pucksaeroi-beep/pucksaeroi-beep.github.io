// Builds index.html (English) and th/index.html (Thai) from apps.mjs.
// Run: node scripts/build.mjs
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { apps } from './apps.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OWNER = 'pucksaeroi-beep';
const SITE = `https://${OWNER}.github.io/`;
const COFFEE = 'https://buymeacoffee.com/toeimeena';
const CUP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V8Zm11 1h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c0 1 1 1 1 2M11 3.5c0 1 1 1 1 2" /></svg>';

const text = {
  en: {
    lang: 'en', title: 'Mac apps', desc: 'Eight small, good-looking, open-source Mac apps: a browser, a code editor, a Git client, a database client, an API client, an Azure explorer, notes and an Android emulator.',
    eyebrow: 'Free · Open source · Apple Silicon',
    h1: 'Light, good-looking<br>apps for the Mac.',
    lead: 'Each one takes a tool people already use, keeps the parts that matter, and makes it faster and nicer to look at. Everything stays on your Mac, and most of them let AI help through MCP.',
    count: n => `${n} apps`,
    download: 'Download', source: 'Source', like: 'Like', mcp: 'MCP for AI',
    installTitle: 'Opening an app the first time',
    install: ['Download the <b>.dmg</b>, open it and drag the app into <b>Applications</b>.',
      'The apps are not notarized by Apple, so macOS blocks the first launch. Open <b>System Settings → Privacy &amp; Security</b> and click <b>Open Anyway</b>. You do this once per app.',
      'Or, in Terminal: <code>xattr -dr com.apple.quarantine /Applications/&lt;App&gt;.app</code>'],
    req: 'Needs a Mac with Apple Silicon (M1 or newer).',
    foot: 'All apps are MIT licensed. Screenshots use demo data.',
    coffee: 'Buy me a coffee', theme: 'Light / dark', supportTitle: 'Like these apps?', support: 'They are free and always will be. If one of them saves you time, a coffee helps me keep building and fixing them.',
    other: { href: 'th/', label: 'ไทย' }, prefix: '',
  },
  th: {
    lang: 'th', title: 'แอพ Mac', desc: 'แอพ Mac โอเพนซอร์ส 8 ตัว ทั้งเบราว์เซอร์ โปรแกรมเขียนโค้ด Git ฐานข้อมูล API client Azure โน้ต และ Android emulator',
    eyebrow: 'ฟรี · โอเพนซอร์ส · Apple Silicon',
    h1: 'แอพ Mac ที่เบา<br>และหน้าตาดี',
    lead: 'แต่ละตัวหยิบโปรแกรมที่คนใช้กันอยู่แล้ว เก็บส่วนที่ใช้จริงไว้ แล้วทำให้เร็วขึ้นและน่าใช้ขึ้น ข้อมูลทุกอย่างอยู่ในเครื่องคุณ และหลายตัวให้ AI ช่วยทำงานได้ผ่าน MCP',
    count: n => `${n} แอพ`,
    download: 'ดาวน์โหลด', source: 'ซอร์สโค้ด', like: 'คล้าย', mcp: 'มี MCP ให้ AI',
    installTitle: 'เปิดแอพครั้งแรก',
    install: ['ดาวน์โหลดไฟล์ <b>.dmg</b> เปิดแล้วลากแอพไปไว้ใน <b>Applications</b>',
      'แอพยังไม่ได้ผ่านการรับรอง (notarize) จาก Apple ตอนเปิดครั้งแรก macOS จะบล็อกไว้ ให้ไปที่ <b>System Settings → Privacy &amp; Security</b> แล้วกด <b>Open Anyway</b> ทำครั้งเดียวต่อแอพ',
      'หรือใช้คำสั่งใน Terminal: <code>xattr -dr com.apple.quarantine /Applications/&lt;App&gt;.app</code>'],
    req: 'ใช้กับ Mac ชิป Apple Silicon (M1 ขึ้นไป)',
    foot: 'ทุกแอพใช้สัญญาอนุญาต MIT ภาพหน้าจอใช้ข้อมูลตัวอย่าง',
    coffee: 'เลี้ยงกาแฟสักแก้ว', theme: 'สว่าง / มืด', supportTitle: 'ชอบแอพพวกนี้ไหม?', support: 'ทุกแอพใช้ฟรีและจะฟรีตลอดไป ถ้าตัวไหนช่วยประหยัดเวลาให้คุณได้ เลี้ยงกาแฟสักแก้วเป็นกำลังใจให้ทำและแก้ต่อไปได้ครับ',
    other: { href: '../', label: 'English' }, prefix: '../', og: 'promo/promo-wide-th.jpg',
  },
};

const MCP = new Set(['tern', 'kestrel', 'pelican', 'mynah', 'halcyon', 'lyrebird']);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function page(t) {
  const p = t.prefix;
  const img = f => `${p}img/${f}`;
  const icons = apps.map(a => `<a class="dock-item" href="#${a.id}" title="${a.name}"><img src="${img(a.id + '-icon.png')}" alt="${a.name}" width="64" height="64"></a>`).join('\n        ');
  const sections = apps.map((a, i) => {
    const x = a[t.lang];
    const repo = `https://github.com/${OWNER}/${a.id}`;
    const dmg = `${repo}/releases/latest/download/${a.name}-mac-arm64.dmg`;
    const dark = existsSync(join(root, 'img', a.id + '-dark.jpg'));
    return `
    <section class="app${i % 2 ? ' flip' : ''}" id="${a.id}">
      <div class="app-text">
        <div class="app-head">
          <img class="app-icon" src="${img(a.id + '-icon.png')}" alt="" width="72" height="72">
          <div>
            <h2>${a.name}</h2>
            <p class="kind">${esc(x.kind)} <span class="like">· ${esc(t.lang === 'en' ? `Like ${x.like}` : x.like)}</span></p>
          </div>
        </div>
        <p class="tagline">${esc(x.tagline)}</p>
        <ul class="points">${x.points.map(pt => `<li>${esc(pt)}</li>`).join('')}</ul>
        <div class="chips"><span class="chip">${esc(a.stack)}</span>${MCP.has(a.id) ? `<span class="chip chip-ai">${t.mcp}</span>` : ''}</div>
        <div class="actions">
          <a class="btn btn-primary" href="${dmg}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" /></svg>${t.download}</a>
          <a class="btn" href="${repo}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 8 4.5 12l4 4m7-8 4 4-4 4" /></svg>${t.source}</a>
        </div>
      </div>
      <figure class="shot">
        <img class="${dark ? 'only-light' : ''}" src="${img(a.id + '.jpg')}" alt="${a.name} screenshot" loading="lazy" width="1440" height="900">${dark ? `<img class="only-dark" src="${img(a.id + '-dark.jpg')}" alt="${a.name} screenshot" loading="lazy" width="1440" height="900">` : ''}
      </figure>
    </section>`;
  }).join('\n');

  return `<!doctype html>
<html lang="${t.lang}" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>try { if (localStorage.getItem('theme') === 'light') document.documentElement.dataset.theme = 'light'; } catch (e) {}</script>
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<meta property="og:title" content="${t.title}">
<meta property="og:description" content="${t.desc}">
<meta property="og:image" content="${SITE}${t.og || 'img/og.jpg'}">
<link rel="icon" href="${img('tern-icon.png')}">
<link rel="alternate" hreflang="en" href="${SITE}">
<link rel="alternate" hreflang="th" href="${SITE}th/">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${p}style.css">
</head>
<body>
  <header class="top">
    <a class="brand" href="${p || './'}"><span class="brand-dots"><i></i><i></i><i></i></span>${OWNER}</a>
    <nav>
      <a href="https://github.com/${OWNER}">GitHub</a>
      <button class="theme" type="button" aria-label="${t.theme}" title="${t.theme}"><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg></button>
      <a class="lang" href="${t.other.href}">${t.other.label}</a>
      <a class="coffee-mini" href="${COFFEE}" title="${t.coffee}">${CUP}<span>${t.coffee}</span></a>
    </nav>
  </header>

  <main>
    <section class="hero">
      <p class="eyebrow">${t.eyebrow}</p>
      <h1>${t.h1}</h1>
      <p class="lead">${t.lead}</p>
      <div class="dock" aria-label="${t.count(apps.length)}">
        ${icons}
      </div>
      <p class="count">${t.count(apps.length)}</p>
    </section>
${sections}

    <section class="install">
      <h2>${t.installTitle}</h2>
      <ol>${t.install.map(s => `<li>${s}</li>`).join('')}</ol>
      <p class="req">${t.req}</p>
    </section>

    <section class="support">
      <div>
        <h2>${t.supportTitle}</h2>
        <p>${t.support}</p>
      </div>
      <a class="btn btn-coffee" href="${COFFEE}">${CUP}${t.coffee}</a>
    </section>
  </main>

  <footer>
    <p>${t.foot}</p>
    <p><a href="https://github.com/${OWNER}">github.com/${OWNER}</a></p>
  </footer>
  <script>
    document.querySelector('.theme').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  </script>
</body>
</html>
`;
}

writeFileSync(join(root, 'index.html'), page(text.en));
mkdirSync(join(root, 'th'), { recursive: true });
writeFileSync(join(root, 'th', 'index.html'), page(text.th));
console.log('built index.html and th/index.html');
