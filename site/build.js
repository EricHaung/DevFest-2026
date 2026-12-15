import fs from 'node:fs';
import { marked } from 'marked';

// Every path below is relative to this folder, and OUT is deleted before each build.
process.chdir(import.meta.dirname);
const OUT = '../docs';
const ids = Array.from({ length: 11 }, (_, i) => String(i).padStart(2, '0'));
const short = ['開場與致詞', 'Harry Lin', 'Mani', 'Eric ShangKuan', '論壇', 'AI Audio', '可驗證的 AI 工作流', 'Agent 指揮中心', 'Android 加密', 'CodeMender', 'AI coding 與組織改造'];
const report = fs.readFileSync('../DevFest_Taipei_2026_分享報告.md', 'utf8').replace(/\r/g, '');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const need = (m, what) => { if (!m) throw new Error('report format changed: ' + what); return m; };
const between = (a, b) => {
  const i = report.indexOf(a), j = b ? report.indexOf(b, i) : report.length;
  if (i < 0 || j < i) throw new Error('section not found: ' + a);
  return report.slice(i + a.length, j).trim();
};
const inline = s => marked.parseInline(s);
const titles = {};
for (const m of report.matchAll(/^### (\d\d) (.+)$/gm)) titles[m[1]] = m[2];

const STEP = { 低: 1, 中: 2, 高: 3, 入門: 1, 進階: 2, 專業: 3 };
const level = v => {
  need(STEP[v], 'unknown level ' + v);
  return `<span class="lv"><i aria-hidden="true">${[1, 2, 3].map(n => `<b${n <= STEP[v] ? ' class="on"' : ''}></b>`).join('')}</i>${v}</span>`;
};

const md = text => marked.parse(text)
  .replace(/<table>[\s\S]*?<\/table>/g, t => {
    const heads = [...t.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => m[1].replace(/<[^>]+>/g, ''));
    let i = 0;
    return t.replace('<table>', '<table class="rt">').replace(/<td/g, () => `<td data-label="${heads[i++ % heads.length]}"`);
  })
  .replace(/<p>(查證補充：)/g, '<p class="note">$1');

const shell = (file, title, body, { home = false, nav = file, script = '' } = {}) => {
  const a = (h, n, t) => `<a href="${h}"${h === nav ? ' aria-current="page"' : ''}>${n && `<span class="n">${n}</span>`}<span>${esc(t)}</span></a>`;
  fs.writeFileSync(OUT + '/' + file, `<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="color-scheme" content="only light">
<title>${esc(title)}</title><link rel="stylesheet" href="style.css"></head>
<body><a class="skip" href="#main">跳到內容</a><div class="wrap"><nav class="side" aria-label="報告選單"><details open><summary>DevFest Taipei 2026</summary>${a('index.html', '', '簡單版')}<p>各場重點與借鏡</p>${ids.map((n, i) => a(n + '.html', n, short[i])).join('')}</details></nav>
<main id="main"><article${home ? ' class="home"' : ''}>${body}</article></main></div>
<script>if(matchMedia('(max-width:860px)').matches)document.querySelector('nav.side details').open=false</script>${script}</body></html>
`);
};
// Some sessions are published without a transcript; those get no tabs and no transcript page.
const hasTalk = n => fs.existsSync(`../Markdown/DevFest_${n}.md`);
const tabs = (n, cur) => !hasTalk(n) ? '' : `<div class="tabs"><a href="${n}.html"${cur === 0 ? ' aria-current="page"' : ''}>重點與借鏡</a><a href="${n}-transcript.html"${cur === 1 ? ' aria-current="page"' : ''}>逐字稿</a></div>`;
const pager = (i, suf) => {
  const ok = n => !suf || hasTalk(n), p = ids.slice(0, i).findLast(ok), q = ids.slice(i + 1).find(ok);
  return `<div class="pager">${p ? `<a href="${p}${suf}.html">← ${p} ${esc(short[+p])}</a>` : ''}${q ? `<a class="next" href="${q}${suf}.html">${q} ${esc(short[+q])} →</a>` : ''}</div>`;
};

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
fs.copyFileSync('style.css', OUT + '/style.css');
// Pages would otherwise run the output through Jekyll.
fs.writeFileSync(OUT + '/.nojekyll', '');

// Home page
const [byline, ...introRest] = between('# DevFest Taipei 2026 分享報告', '## 簡單版').split('\n\n');
const oldIntro = '前半是簡單版，逐場的細節和可以借鏡的地方在後半的完整版。';
need(introRest.join().includes(oldIntro), 'intro');
const intro = introRest.join('\n\n').replace(oldIntro, '這一頁是簡單版，每場另外有重點頁，部分場次附逐字稿。');
const finds = between('### 跨場次的結論', '### 各場一覽').split('\n\n');
const items = finds.find(b => /^1\. /.test(b)).split('\n').map(l => {
  const m = need(l.match(/^\d+\. (.+?。)(.+)（((?:\d\d、)*\d\d)）$/), l);
  return `<li><div><strong>${inline(m[1])}</strong>${inline(m[2])} <span class="src">出處 ${m[3].split('、').map(n => `<a href="${n}.html" title="${esc(titles[n])}">${n}</a>`).join('、')}</span></div></li>`;
}).join('');
const swap = (t, pairs) => pairs.reduce((x, [from, to]) => { need(x.includes(from), from); return x.replace(from, to); }, t);
const findIntro = swap(finds[0], [['括號裡是出處，細節在完整版。', '每件後面附出處，細節在各場的重點頁。']]);
const findNote = swap(finds[2], [['在完整版逐場標明，查不到的列在完整版最後一節。', '在各場重點頁標明。']]);
const over = between('### 各場一覽', '## 完整版').split('\n\n');
const rows = over.find(b => b.startsWith('|')).split('\n').slice(2).map(r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
if (rows.length !== 11) throw new Error('expected 11 sessions, got ' + rows.length);
const tri = (text, names) => {
  const m = need(text.match(new RegExp(`${names[0]}是(.+?)，${names[1]}是(.+?)，${names[2]}是(.+?)。`)), names.join());
  return `<dl>${names.map((n, i) => `<div><dt>${level(n)}</dt><dd>${inline(m[i + 1])}。</dd></div>`).join('')}</dl>`;
};
const valueText = need(over.find(b => b.startsWith('閱讀價值分三級')), 'value levels');
const depthText = need(over.find(b => b.startsWith('深入程度看的是')), 'depth levels');
const judge = need(over.find(b => b.startsWith('這兩欄是')), 'judgement note').replace('這兩欄', '這兩個評級').replace('那一欄', '');
const roles = ['主管', 'PM', '企劃', '美術', '音訊', 'RD', 'QA', 'infra', '資安'];
const list = rows.map(([s, v, d, what, take, who]) => {
  const n = s.slice(0, 2);
  const r = who.includes('全員') ? roles : roles.filter(x => who.includes(x));
  if (!r.length) throw new Error('no role matched: ' + who);
  return `<li data-n="${n}" data-v="${STEP[v]}" data-d="${d}" data-r="${r.join(' ')}"><span class="no">${n}</span><div><h3><a href="${n}.html">${esc(s.slice(3))}</a></h3><p>${inline(what)}</p><p><span class="hl">${inline(take)}</span></p></div><dl class="facts"><div><dt>閱讀價值</dt><dd>${level(v)}</dd></div><div><dt>深入程度</dt><dd>${level(d)}</dd></div><div><dt>適合誰讀</dt><dd>${inline(who)}</dd></div></dl></li>`;
}).join('');
const opt = (vs, all) => `<option value="">${all}</option>` + vs.map(v => `<option>${v}</option>`).join('');
shell('index.html', 'DevFest Taipei 2026 分享報告', `<h1>DevFest Taipei 2026 分享報告</h1><p class="by">${inline(byline)}</p><p class="lead">${inline(intro)}</p>
<h2>跨場次的結論</h2><p class="measure">${inline(findIntro)}</p><ol class="finds">${items}</ol><p class="measure by">${inline(findNote)}</p>
<h2 id="sessions">各場一覽</h2><p class="measure">點場次名稱看細節和出處。<span class="hl">底色標起來的</span>是可以借鏡的點，評級的分級標準在這一頁最下面。</p>
<form class="bar" hidden><label>職能<select name="role">${opt(roles, '全部職能')}</select></label><label>深入程度<select name="depth">${opt(['入門', '進階', '專業'], '全部程度')}</select></label><label>排序<select name="sort"><option value="">場次順序</option><option value="value">閱讀價值高的在前</option></select></label><output aria-live="polite"></output></form>
<ul class="list">${list}</ul>
<h2>分級標準</h2><div class="levels"><section><h3>深入程度</h3><p class="by">要有多少那個領域的背景才聽得懂</p>${tri(depthText, ['入門', '進階', '專業'])}</section><section><h3>閱讀價值</h3><p class="by">值不值得花時間讀重點頁</p>${tri(valueText, ['高', '中', '低'])}</section></div><p class="measure by">${inline(judge)}</p>`,
{ home: true, script: `<script>
(()=>{const f=document.querySelector('.bar'),ul=document.querySelector('.list'),li=[...ul.children],q=new URLSearchParams(location.search);
for(const s of f.querySelectorAll('select')){const v=q.get(s.name);if(v&&[...s.options].some(o=>o.value===v))s.value=v}
const run=()=>{const{role,depth,sort}=f.elements;let c=0;
for(const e of li){e.hidden=!!(role.value&&!e.dataset.r.split(' ').includes(role.value)||depth.value&&e.dataset.d!==depth.value);c+=!e.hidden}
ul.append(...[...li].sort((a,b)=>(sort.value?b.dataset.v-a.dataset.v:0)||a.dataset.n-b.dataset.n));
f.querySelector('output').textContent=c?'顯示 '+c+' 場':'沒有符合的場次，換個條件試試'};
f.addEventListener('change',()=>{run();const p=new URLSearchParams([...new FormData(f)].filter(x=>x[1]));history.replaceState(null,'',location.pathname+(p.size?'?'+p:''))});
f.addEventListener('submit',e=>e.preventDefault());f.hidden=false;run()})()</script>` });

// Session and transcript pages
const SPLIT = '#### 可以借鏡的';
ids.forEach((n, i) => {
  const body = between(`### ${n} ${titles[n]}`, ids[i + 1] ? `### ${ids[i + 1]} ` : '### 查證與來源').split('\n\n');
  const take = re => { const k = body.findIndex(b => re.test(b)); need(k >= 0, `${n} ${re}`); return body.splice(k, 1)[0].match(re); };
  const who = take(/^適合誰讀：([\s\S]+)$/), val = take(/^閱讀價值：(.)。([\s\S]+)$/), dep = take(/^深入程度：(..)$/), by = take(/^(講者|與談人)：([\s\S]+)$/);
  const [talk, use, extra] = body.join('\n\n').split(SPLIT);
  need(use && extra === undefined, n + ' sections');
  const up = t => t.replace(/^##(#+) /gm, '$1 ');
  const head = `<dl class="head"><div><dt>${by[1]}</dt><dd>${inline(by[2])}</dd></div><div><dt>適合誰讀</dt><dd>${inline(who[1])}</dd></div><div><dt>深入程度</dt><dd>${level(dep[1])}</dd></div><div><dt>閱讀價值</dt><dd>${level(val[1])}${inline(val[2])}</dd></div></dl>`;
  shell(`${n}.html`, `${n} ${titles[n]}｜DevFest Taipei 2026`, `<h1>${n} ${esc(titles[n])}</h1>${tabs(n, 0)}${head}${md(up(talk))}<section class="take"><h2><span>可以借鏡的</span></h2>${md(up(use))}</section>${pager(i, '')}`);

  if (!hasTalk(n)) return;
  const t = fs.readFileSync(`../Markdown/DevFest_${n}.md`, 'utf8').replace(/\r/g, '').replace(/^\uFEFF/, '');
  const name = t.match(/^# (.+)$/m)[1], k = t.search(/^(\*\*\[|## )/m);
  const seen = new Set();
  const talkHtml = md(t.slice(k)).replace(/<p><strong>\[([\d:]+)([–-][\d:]+)?\]<\/strong>\s*(〈[^<]*〉)?\s*(<br>\s*)?/g, (_, s, e = '', fig) => {
    let id = 't' + s.replace(/:/g, ''); while (seen.has(id)) id += 'b'; seen.add(id);
    return `<p id="${id}"><a class="ts" href="#${id}" title="連到這一段">${s}${e}</a>${fig ? `<span class="fig">${fig}</span>` : ''}`;
  });
  if (/<strong>\[\d/.test(talkHtml)) throw new Error('unparsed timestamp in ' + n);
  shell(`${n}-transcript.html`, `${n} 逐字稿｜DevFest Taipei 2026`, `<h1>${esc(name)}</h1>${tabs(n, 1)}${md(t.slice(t.indexOf('\n') + 1, k))}<div class="talk">${talkHtml}</div>${pager(i, '-transcript')}`, { nav: n + '.html' });
});

const files = new Set(fs.readdirSync(OUT).filter(f => f !== '.nojekyll')), html = {};
for (const f of files) if (f.endsWith('.html')) html[f] = fs.readFileSync(OUT + '/' + f, 'utf8');
for (const [f, h] of Object.entries(html))
  for (const [, u] of h.matchAll(/href="([^"]+)"/g)) {
    if (/^https?:/.test(u)) continue;
    const [p, hash] = u.split('#'), target = p || f;
    if (!files.has(target) || hash && !html[target].includes(`id="${hash}"`)) throw new Error(`broken link in ${f}: ${u}`);
  }
console.log('files', files.size, 'links ok');
