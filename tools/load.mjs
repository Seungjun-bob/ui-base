/* 파일을 읽어 한 덩어리로 만든다. 잘못된 것은 어느 파일의 무엇인지 말하고 멈춘다 */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), json = f => { try { return JSON.parse(read(f)) } catch (e) { throw new Error(`${f}: ${e.message}`) } };
const ids = d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)).sort();

const md = (file, bad) => {
  const t = read(file), m = t.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/); if (!m) { bad.push(`${file}: 맨 위 --- 사이에 name, en 을 적어 주세요`); return null }
  const o = Object.fromEntries(m[1].split('\n').filter(Boolean).map(x => { const i = x.indexOf(':'); return [x.slice(0, i).trim(), x.slice(i + 1).trim()] })), body = m[2].trim();
  const sec = {}; let cur = '', fence = false; for (const l of body.split('\n')) { if (l.startsWith('```')) fence = !fence; const h = !fence && l.match(/^## (.+)/); if (h) sec[cur = h[1].trim()] = ''; else sec[cur] = (sec[cur] ?? '') + l + '\n' }
  const block = lang => [...body.matchAll(new RegExp('^```' + lang + '\\n([\\s\\S]*?)\\n```$', 'gm'))].map(x => x[1]).join('\n');
  const ex = []; let title = ''; for (const x of (sec['예'] || '').matchAll(/^### (.+)$|^```html ?(.*)\n([\s\S]*?)\n```$/gm)) {
    if (x[1]) { title = x[1] === '예' ? '' : x[1]; continue }
    const f = x[2].split(/\s+/).filter(Boolean), look = f.find(y => y.startsWith('look')); ex.push({ t: title, h: x[3], w: f.find(y => /^(half|full|wide)$/.test(y)) || '', on: f.find(y => /^(web|app)$/.test(y)) || '', look: look ? look.split('=')[1] || 'plain' : '' }); title = '' }
  return { ...o, file, body, sec, desc: (sec[''] || '').trim(), use: (sec['쓸 때'] || '').trim(), avoid: (sec['쓰지 않을 때'] || '').trim(), how: (sec['동작과 접근성'] || '').trim(), ex, css: block('css'), js: block('js') };
};
const uniq = a => [...new Set(a)], classes = h => uniq([...h.matchAll(/class(?:Name)?="([^"]*)"/g)].flatMap(m => m[1].split(/\s+/)).filter(c => c.startsWith('u-')));
/* 선택자가 .u-이름 하나뿐인 줄이 있으면 그 파일이 그 클래스의 주인 */
const bare = css => uniq([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{/g)].flatMap(m => m[1].split(',')).map(s => s.trim()).filter(s => /^\.u-[\w-]+$/.test(s)).map(s => s.slice(1)));

export const load = () => {
  const bad = [], kit = json('kit.json'), theme = json('theme.json'), icons = json('icons.json'), baseCss = read('base.css').trim(), baseJs = read('base.js').trim();
  kit.home = (kit.home || '').replace('{version}', kit.version);
  const opt = Object.fromEntries(theme.choices.map(c => [c.id, c.options.map(o => o.id)]));
  for (const [n, set] of [['default', theme.default], ...theme.looks.map(l => [l.id, l.set])]) for (const k in opt) if (!opt[k].includes(set[k])) bad.push(`theme.json: ${n} 의 ${k} 값 "${set[k]}" 이 없습니다`);
  /* 순서: kit.json 에 적은 대로, 안 적은 새 파일은 그 묶음 끝에 */
  const parts = Object.fromEntries(ids('parts').map(id => [id, { id, ...md(`parts/${id}.md`, bad) }]));
  for (const p of Object.values(parts)) {
    for (const k of ['name', 'en', 'group', 'since']) if (!p[k]) bad.push(`${p.file}: 맨 위에 ${k} 가 없습니다`);
    if (p.group && !kit.groups.some(g => g.name === p.group)) bad.push(`${p.file}: group "${p.group}" 은 kit.json 에 없는 묶음입니다`);
    for (const n of (p.needs || '').split(/[\s,]+/).filter(Boolean)) if (!parts[n]) bad.push(`${p.file}: needs 의 ${n} 가 없습니다`);
    if (p.on && !/^(web|app)$/.test(p.on)) bad.push(`${p.file}: on 은 web 이나 app`);
    if (!p.desc || p.desc.startsWith('(')) bad.push(`${p.file}: 맨 앞에 한 줄 설명이 없습니다`); if (/^-?$/.test(p.use)) bad.push(`${p.file}: "## 쓸 때" 가 비었습니다`); if (/^-?$/.test(p.avoid)) bad.push(`${p.file}: "## 쓰지 않을 때" 가 비었습니다`);
    if (!p.ex?.some(e => !e.look)) bad.push(`${p.file}: "## 예" 에 \`\`\`html 이 없습니다`); if (!p.css) bad.push(`${p.file}: \`\`\`css 가 없습니다`);
  }
  const own = Object.fromEntries(['u-icon', ...Object.keys(icons).map(i => 'u-icon--' + i), ...bare(baseCss)].map(c => [c, '']));
  for (const p of Object.values(parts)) { p.owns = bare(p.css || ''); for (const c of p.owns) { if (own[c] !== undefined) bad.push(`${p.file}: .${c} 은 ${own[c] ? `parts/${own[c]}.md` : 'base.css'} 에 이미 있습니다`); own[c] = p.id } }
  /* 꾸밈(u-btn--sub)은 그것을 적은 파일이 주인 */
  for (const p of Object.values(parts)) for (const m of `${p.css} ${p.js}`.matchAll(/u-[a-z-]+?(?:--|__)[a-z][\w-]*/g)) own[m[0]] ??= p.id;
  const hook = {}; for (const p of Object.values(parts)) for (const m of (p.js || '').matchAll(/\[data-(open|menu|toast|dismiss|day|[a-z]+)\]/g)) if (m[1] !== 'close') hook[m[1]] ??= p.id;
  const used = (t, f) => { const o = [...classes(t).map(c => { if (own[c] === undefined) bad.push(`${f}: .${c} 을 만든 곳이 없습니다`); return own[c] }), ...[...t.matchAll(/\bdata-([a-z]+)[=\s>]/g)].map(m => hook[m[1]])]; for (const m of t.matchAll(/u-icon--([\w-]+)/g)) if (!icons[m[1]]) bad.push(`${f}: 아이콘 ${m[1]} 은 icons.json 에 없습니다`); if (/<textarea/.test(t)) o.push('textarea'); if (/<select/.test(t)) o.push('select'); if (/u-check[\s\S]*?type="radio"/.test(t)) o.push('radio'); return o.filter(Boolean) };
  const direct = Object.fromEntries(Object.values(parts).map(p => [p.id, uniq([...used((p.ex || []).map(e => e.h).join('\n'), p.file), ...used((p.js || '').replace(/className: '([^']*)'/g, 'class="$1"').replace(/u-icon--\$\{[^}]*\}/g, 'u-icon--back'), p.file), ...(p.needs || '').split(/[\s,]+/).filter(Boolean)])]));
  const jsUse = Object.fromEntries(Object.values(parts).map(p => [p.id, uniq(classes((p.js || '').replace(/className: '([^']*)'/g, 'class="$1"')).map(c => own[c]).filter(Boolean))]));
  for (const p of Object.values(parts)) { const s = new Set(direct[p.id]); for (const x of s) for (const y of jsUse[x]) s.add(y); if (/UI\.shut/.test(p.js || '')) s.add('dropdown'); s.delete(p.id); p.uses = [...s]; for (const m of (p.use + p.avoid + p.how).matchAll(/\]\(([\w-]+)\.md\)/g)) if (!parts[m[1]]) bad.push(`${p.file}: ${m[1]}.md 가 없습니다`) }
  const order = kit.groups.flatMap(g => [...g.parts, ...Object.values(parts).filter(p => p.group === g.name && !g.parts.includes(p.id)).map(p => p.id)]);
  for (const i of order) if (!parts[i]) bad.push(`kit.json: ${i} 의 파일 parts/${i}.md 가 없습니다`);
  const motions = Object.fromEntries(ids('motions').map(id => [id, { id, ...md(`motions/${id}.md`, bad) }]));
  for (const m of Object.values(motions)) { for (const k of ['name', 'en', 'group', 'where']) if (!m[k]) bad.push(`${m.file}: 맨 위에 ${k} 가 없습니다`); if (/^-?$/.test(m.use) || /^-?$/.test(m.avoid) || /^\(/.test(m.where || '(')) bad.push(`${m.file}: "쓸 때", "쓰지 않을 때" 를 적어 주세요`); if (m.group && !kit.motions.some(g => g.name === m.group)) bad.push(`${m.file}: group "${m.group}" 은 kit.json 에 없는 묶음입니다`) }
  const mOrder = kit.motions.flatMap(g => [...g.parts, ...Object.values(motions).filter(m => m.group === g.name && !g.parts.includes(m.id)).map(m => m.id)]);
  const screens = ids('screens').map(id => ({ id, ...md(`screens/${id}.md`, bad) })).sort((a, b) => (a.order || 99) - (b.order || 99)); for (const s of screens) for (const e of s.ex) used(e.h, s.file);
  const rules = ids('rules').map(id => ({ id, ...md(`rules/${id}.md`, bad) })).sort((a, b) => a.order - b.order);
  const dup = Object.values(motions).flatMap(m => bare(m.css).map(c => [c, m.file])); dup.forEach(([c, f], i) => { if (dup.findIndex(x => x[0] === c) !== i || own[c] !== undefined) bad.push(`${f}: .${c} 이 다른 곳에도 있습니다`) });
  /* 앞붙임 없는 이름은 남의 프로젝트 이름과 겹친다 */
  for (const x of [...Object.values(parts), ...Object.values(motions)]) { const css = (x.css || '').replace(/url\("[^"]*"\)/g, '').replace(/\{[^}]*\}/g, '{}'); for (const m of css.matchAll(/\.([a-zA-Z][\w-]*)/g)) if (!m[1].startsWith('u-') && m[1] !== 'u') bad.push(`${x.file}: .${m[1]} 앞에 u- 를 붙여 주세요`); for (const e of x.ex || []) for (const m of e.h.matchAll(/class="([^"]*)"/g)) for (const c of m[1].split(/\s+/)) if (c && !c.startsWith('u-')) bad.push(`${x.file}: class "${c}" 앞에 u- 를 붙여 주세요`) }
  if (bad.length) throw new Error('\n  ' + uniq(bad).join('\n  '));
  const lean = ({ body, sec, file, ...x }) => x;
  return { kit, theme, icons, baseCss, baseJs, parts: order.map(i => lean(parts[i])), motions: mOrder.map(i => lean(motions[i])), screens: screens.map(lean), rules: rules.map(({ name, section, body }) => ({ name, section, body })), classes: Object.keys(own) };
};
/* 아이콘 하나를 CSS 한 줄로 */
export const iconCss = icons => n => `.u-icon--${n}{--u-i:url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#000' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><path d='${icons[n]}'/></svg>`.replace(/[<>#]/g, encodeURIComponent)}")}`;
export const kitOf = D => { D.iconCss = iconCss(D.icons); return new Function(fs.readFileSync(path.join(ROOT, 'site/shared.js'), 'utf8') + '\nreturn KIT')()(D) };
