/* node tools/new.mjs parts stepper "스테퍼" "Stepper" 입력
   node tools/new.mjs motions bounce "튀기" "Bounce" 반응
   빈 틀을 하나 만든다. 채우고 build 를 돌리면 페이지, llms.txt, 스킬, 검사에 저절로 들어간다 */
import fs from 'node:fs'; import path from 'node:path'; import { ROOT } from './load.mjs';
const [dir, id, name, en, group] = process.argv.slice(2), kit = JSON.parse(fs.readFileSync(path.join(ROOT, 'kit.json'), 'utf8')), stop = t => { console.error(t); process.exit(1) };
if (!['parts', 'motions'].includes(dir) || !id || !name || !en || !group) stop('쓰는 법: node tools/new.mjs parts 영어이름 "한국어 이름" "영어 이름" 묶음');
if (!/^[a-z][a-z0-9-]*$/.test(id)) stop('파일 이름은 영어 소문자와 붙임표만 씁니다');
const G = (dir === 'parts' ? kit.groups : kit.motions).map(g => g.name); if (!G.includes(group)) stop(`묶음은 이 가운데 하나입니다: ${G.join(', ')}`);
const f = path.join(ROOT, dir, id + '.md'); if (fs.existsSync(f)) stop(`${dir}/${id}.md 가 이미 있습니다`);
const c = (dir === 'parts' ? 'u-' : 'u-m-') + id;
fs.writeFileSync(f, dir === 'parts' ? `---
name: ${name}
en: ${en}
group: ${group}
since: ${kit.version}
---

(무엇인지 한 줄)

## 쓸 때

-

## 쓰지 않을 때

-

## 예

\`\`\`html full
<div class="${c}">${name}</div>
\`\`\`

## 생김새

\`\`\`css
.${c}{border-radius:var(--u-radius)}
\`\`\`
` : `---
name: ${name}
en: ${en}
group: ${group}
where: (어디에 쓰는지 짧게)
since: ${kit.version}
---

## 쓸 때

-

## 쓰지 않을 때

-

## 예

\`\`\`html
<div class="${c}">${name}</div>
\`\`\`

## 생김새

\`\`\`css
.${c}.on{animation:${c} .4s var(--u-ease)}
@keyframes ${c}{50%{transform:scale(1.1)}}
\`\`\`

## 움직임

\`\`\`js
root => { const b = root.firstElementChild; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on') }
\`\`\`
`);
console.log(`${dir}/${id}.md 를 만들었습니다. 채운 뒤 node tools/build.mjs`);
