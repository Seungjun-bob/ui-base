/* node tools/build.mjs   parts, motions, screens, rules 를 읽어 dist/ 를 새로 만든다. dist/ 는 직접 고치지 않는다 */
import fs from 'node:fs'; import path from 'node:path'; import { ROOT, load, kitOf, iconCss } from './load.mjs';
let D; try { D = load() } catch (e) { console.error('만들지 못했습니다.' + e.message); process.exit(1) }
const K = kitOf(D), S = D.theme.default, out = path.join(ROOT, 'dist'), { name, version, home } = D.kit, at = f => home ? `${home}/${f}` : f;
fs.rmSync(out, { recursive: true, force: true });
const put = (f, t) => { const p = path.join(out, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t) }, src = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
/* AI와 사람이 읽는 파일 하나. 보기용 예는 뺀다 */
const clean = f => src(f).replace(/(?:^### .+\n\n)?^```html [^\n]*look[^\n]*\n[\s\S]*?\n```\n\n?/gm, '').replace(/^```html .*$/gm, '```html');
const uiCss = K.uiCss(S, 'web').replace(K.parts('web').map(p => `/* ${p.name} */\n${p.css}`).join('\n'), () => D.parts.map(p => `/* ${p.name} */\n${p.css}`).join('\n')), uiJs = K.uiJs('');
put('ui.css', uiCss); put('ui.js', uiJs); put('DESIGN.md', K.design(S, 'web'));
for (const p of D.parts) put(`parts/${p.id}.md`, clean(`parts/${p.id}.md`)); for (const m of D.motions) put(`motions/${m.id}.md`, clean(`motions/${m.id}.md`)); for (const s of D.screens) put(`screens/${s.id}.md`, clean(`screens/${s.id}.md`));
const group = (L, dir, line) => L.map(x => `- [${x.name} ${x.en}](${at(`${dir}/${x.id}.md`)}): ${line(x)}`).join('\n'), on = x => x.on ? ` (${x.on === 'web' ? '웹' : '모바일'})` : '';
const index = `# ${name} ${version}

> 색, 글꼴, 모서리, 크기, 모션을 고르면 모든 컴포넌트가 그 모양으로 바뀌는 한국어 디자인 틀. HTML, CSS, 순수 자바스크립트라 어디에나 쓴다.

1. 화면을 만들기 전에 [DESIGN.md](${at('DESIGN.md')})를 읽는다.
2. [ui.css](${at('ui.css')})와 [ui.js](${at('ui.js')})를 넣고 \`<body class="u">\` 안에 아래 컴포넌트의 HTML을 쓴다. React나 Vue에서도 클래스는 같다. 나중에 넣은 HTML에는 \`UI.init(그 요소)\`를 부른다.
3. 아래에 있는 것은 새로 만들지 않는다. 없으면 가장 가까운 것을 고쳐 쓰고 무엇이 없었는지 말한다.
4. 다 만들면 \`node check.mjs 폴더\`로 어긴 곳을 찾는다.
`;
const list = `${D.kit.groups.map(g => `## ${g.name}\n\n${group(D.parts.filter(p => p.group === g.name), 'parts', p => p.desc.split(/(?<=\.)\s/)[0] + on(p))}`).join('\n\n')}\n\n## 모션\n\n필요한 것만 하나씩 가져다 쓴다. 한 화면에 하나.\n\n${group(D.motions, 'motions', m => m.where)}\n\n## 화면 예시\n\n${group(D.screens, 'screens', s => s.desc.split('\n')[0] + on(s))}\n`;
put('llms.txt', `${index}\n${list}\n## 더\n\n- [전부 한 파일로](${at('llms-full.txt')})\n`);
put('llms-full.txt', `${index}\n${K.design(S, 'web').replace(/^---[\s\S]*?\n---\n/, '')}\n# 컴포넌트\n\n${D.parts.map(p => K.doc(p, '')).join('\n\n')}\n\n# 모션\n\n${D.motions.map(m => `### ${m.name} (${m.en})\n\n${m.use}\n${m.avoid.replace(/^- /, '- 쓰지 않을 때: ')}\n\n\`\`\`html\n${m.ex[0].h}\n\`\`\`\n\n\`\`\`css\n${m.css}\n\`\`\`${m.js ? `\n\n\`\`\`js\n${m.js}\n\`\`\`` : ''}`).join('\n\n')}\n\n# 화면 예시\n\n${D.screens.map(s => `### ${s.name}${on(s)}\n\n${s.desc}\n\n\`\`\`html\n${s.ex[0].h}\n\`\`\``).join('\n\n')}\n`);
/* 검사 도구: 데이터를 안에 넣어 파일 하나로 */
const known = { name, classes: [...D.classes, ...D.motions.flatMap(m => [...m.css.matchAll(/\.(u-m-[\w-]+)/g)].map(x => x[1]))].filter((x, i, a) => a.indexOf(x) === i), icons: Object.keys(D.icons), renamed: D.kit.renamed, parts: Object.fromEntries(D.parts.flatMap(p => p.owns.map(c => [c, p.name]))) };
put('known.json', JSON.stringify(known)); const check = src('tools/check.mjs').replace(/\/\*DATA\*\/[\s\S]*?\/\*END\*\//, () => JSON.stringify(known)); put('check.mjs', check);
/* 스킬 */
const skill = `---
name: ${name}
description: 웹이나 모바일 화면을 만들거나 고칠 때 쓴다. 버튼, 입력칸, 셀렉트박스, 탭, 모달, 바텀시트, 표, 토스트 같은 컴포넌트 ${D.parts.length}개와 색, 모서리, 모션, 한국어 문구 규칙이 들어 있다. 화면, UI, 페이지, 컴포넌트, 디자인, 랜딩, 관리자 얘기가 나오면 먼저 읽는다.
metadata:
  version: "${version}"
---

# ${name}

화면을 만들 때 이 순서로 한다.

1. [references/DESIGN.md](references/DESIGN.md)를 읽는다. 프로젝트에 \`DESIGN.md\`가 따로 있으면 그쪽 값이 먼저다.
2. \`DESIGN.md\`의 시작 화면을 그대로 쓴다. ui.css와 ui.js는 거기 적힌 주소로 부르고, 내용을 파일에 옮겨 적지 않는다. 인터넷 없이 써야 하면 \`assets/\`의 두 파일을 복사해 부른다. 이미 있으면 다시 넣지 않는다.
3. 아래 표에서 쓸 컴포넌트를 찾아 그 파일만 읽고 HTML을 그대로 가져온다. 새로 만들지 않는다.
4. 다 만들면 \`node scripts/check.mjs 폴더\`를 돌려 나온 것을 고친다. 일부러 어긴 줄에는 \`ui-ok: 까닭\`을 적는다.

React Native, Swift, Kotlin으로 만들 때는 같은 값과 모양으로 옮기고, 언제 쓰는지와 동작은 컴포넌트 파일에 적힌 대로 한다.

${list.replaceAll(home ? `(${home}/` : '(parts/', home ? '(references/' : '(references/parts/').replaceAll('(motions/', '(references/motions/').replaceAll('(screens/', '(references/screens/')}`;
/* npx skills add 는 맨 위 skills/ 만 찾는다 */
const sk = `../skills/${name}`; fs.rmSync(path.join(out, sk), { recursive: true, force: true }); put(`${sk}/SKILL.md`, skill); put(`${sk}/assets/ui.css`, uiCss); put(`${sk}/assets/ui.js`, uiJs); put(`${sk}/scripts/check.mjs`, check); put(`${sk}/references/DESIGN.md`, K.design(S, 'web'));
for (const d of ['parts', 'motions', 'screens']) for (const f of fs.readdirSync(path.join(out, d))) put(`${sk}/references/${d}/${f}`, fs.readFileSync(path.join(out, d, f), 'utf8'));
/* 보는 페이지: 파일 하나 */
const { iconCss: _, ...data } = D, safe = t => t.replace(/<\/(script|style)/gi, '<\\/$1');
const n = [D.parts.length, D.parts.filter(p => p.on !== 'app').length, D.parts.filter(p => p.on !== 'web').length, D.motions.length];
const fill = { '<!--FONTS-->': `<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>`, '/*UI*/': `${D.baseCss}\n${Object.keys(D.icons).map(D.iconCss).join('\n')}\n${D.parts.map(p => p.css).join('\n')}`, '/*MO*/': D.motions.map(m => m.css).join('\n'), '/*SITE*/': src('site/page.css'), '/*UIJS*/': safe(uiJs), '/*DATA*/': safe(JSON.stringify(data)).replace(/<!--/g, '<\\!--'), '/*MOJS*/': D.motions.filter(m => m.js).map(m => `${JSON.stringify(m.id)}:${m.js}`).join(',\n'), '/*SHARED*/': safe(src('site/shared.js')), '/*PAGE*/': safe(src('site/page.js')), '{{all}}': n[0], '{{web}}': n[1], '{{app}}': n[2], '{{motions}}': n[3], '{{iconSrc}}': iconCss.toString() };
let page = src('site/page.html'); for (const [a, b] of Object.entries(fill)) { if (!page.includes(a)) throw new Error('site/page.html 에 자리가 없습니다: ' + a); page = page.replaceAll(a, () => b) } put('index.html', page);
const kb = f => Math.round(fs.statSync(path.join(out, f)).size / 1024) + 'KB';
console.log(`컴포넌트 ${n[0]}(웹 ${n[1]}, 모바일 ${n[2]}), 모션 ${n[3]}, 화면 ${D.screens.length} | index.html ${kb('index.html')}, ui.css ${kb('ui.css')}, ui.js ${kb('ui.js')}, llms.txt ${kb('llms.txt')}, llms-full.txt ${kb('llms-full.txt')}, DESIGN.md ${kb('DESIGN.md')}`);
/* README 에 적은 주소의 판 번호 */
const readme = src('README.md'), fresh = readme.replace(new RegExp(`${name}@\\d+\\.\\d+\\.\\d+`, 'g'), `${name}@${version}`); if (fresh !== readme) fs.writeFileSync(path.join(ROOT, 'README.md'), fresh);
/* 무거워지면 여기서 멈춘다. 압축한 크기(KB). 늘려야 하면 까닭을 CHANGES.md 에 적는다 */
import { gzipSync } from 'node:zlib';
const gz = t => gzipSync(t).length / 1024, LIMIT = [['ui.css + ui.js', gz(uiCss) + gz(uiJs), 15], ['보는 페이지', gz(page), 75], ['프롬프트(천 자)', Math.max(...['web', 'app'].map(o => K.forAI(S, o).length)) / 1000, 22]];
console.log(LIMIT.map(([n, v, m]) => `${n} ${v.toFixed(1)}/${m}`).join(', ')); const over = LIMIT.filter(([, v, m]) => v > m); if (over.length) { console.error('너무 무겁습니다: ' + over.map(x => x[0]).join(', ')); process.exit(1) }
