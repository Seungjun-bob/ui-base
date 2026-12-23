#!/usr/bin/env node
/* node check.mjs 폴더나 파일 ...   화면 코드에서 디자인을 어긴 곳, AI 티, 어색한 한국어 문구를 찾는다. 설치할 것 없음(Node 18+)
   --new   git 으로 아직 저장하지 않은 줄만 본다     --json   결과를 JSON 으로
   일부러 둔 줄에는 그 줄이나 바로 윗줄에 "ui-ok: 까닭" 을 적는다 */
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const D = {"name":"ui-base","classes":["u-icon","u-icon--back","u-icon--next","u-icon--down","u-icon--x","u-icon--more","u-icon--menu","u-icon--find","u-icon--plus","u-icon--minus","u-icon--filter","u-icon--home","u-icon--cal","u-icon--me","u-icon--bell","u-icon--photo","u-icon--share","u-full","u-stack","u-line","u-pair","u-head","u-screen","u-body","u-foot","u-main","u-split","u-danger","u-accordion","u-action-sheet","u-avatar","u-avatar--lg","u-avatar--sm","u-badge","u-badge--solid","u-badge--line","u-badge--danger","u-bottom-nav","u-dialog--sheet","u-sheet","u-breadcrumb","u-btn","u-btn--sub","u-btn--text","u-btn--danger","u-btn--sm","u-btn--lg","u-card","u-stats","u-check","u-chips","u-calendar","u-divider","u-divider--thick","u-divider-text","u-dialog--drawer","u-drawer","u-anchor","u-anchor--inline","u-menu","u-empty","u-header","u-header-menu","u-icon-btn","u-icon-btn--line","u-icon-btn--gray","u-icon-btn--solid","u-icon-btn--floating","u-count","u-field","u-input","u-error","u-help","u-list","u-row","u-row-text","u-dialog","u-modal","u-notice","u-pagination","u-photo","u-photo--square","u-progress","u-ring","u-search","u-segment","u-input--picker","u-options","u-options--checks","u-sidebar","u-skeleton","u-slider","u-spinner","u-spinner--sm","u-stepper","u-swipe","u-switch","u-table","u-tabs","u-toast","u-toast-pop","u-toast-pop--out","u-tooltip","u-top-bar","u-top-bar--home","u-menu--calendar","u-calendar__sun","u-calendar__now","u-menu--open","u-menu--panel","u-notice--error","u-notice--warn","u-notice--done","u-menu--checks","u-anchor--pick","u-skeleton__pic","u-tooltip--on","u-m-like","u-m-copy","u-m-done","u-m-shake","u-m-num","u-m-rev","u-m-type","u-m-rot","u-m-in","u-m-out","u-m-shim","u-m-mark","u-m-stag","u-m-item","u-m-card","u-m-page","u-m-page__photo","u-m-marq","u-m-conf","u-m-tilt","u-m-swipe"],"icons":["back","next","down","x","more","menu","find","plus","minus","filter","home","cal","me","bell","photo","share"],"renamed":{},"parts":{"u-btn":"버튼","u-btn--sub":"버튼","u-btn--text":"버튼","u-btn--danger":"버튼","u-btn--sm":"버튼","u-btn--lg":"버튼","u-icon-btn":"아이콘 버튼","u-icon-btn--line":"아이콘 버튼","u-icon-btn--gray":"아이콘 버튼","u-icon-btn--solid":"아이콘 버튼","u-icon-btn--floating":"아이콘 버튼","u-count":"아이콘 버튼","u-field":"인풋","u-input":"인풋","u-error":"인풋","u-help":"인풋","u-search":"검색","u-segment":"세그먼트","u-input--picker":"셀렉트박스","u-options":"셀렉트박스","u-options--checks":"셀렉트박스","u-calendar":"날짜 선택","u-check":"체크박스","u-switch":"스위치","u-slider":"슬라이더","u-stepper":"스테퍼","u-chips":"칩","u-tabs":"탭","u-top-bar":"상단 바","u-top-bar--home":"상단 바","u-bottom-nav":"하단 탭","u-header":"헤더","u-header-menu":"헤더","u-sidebar":"사이드바","u-breadcrumb":"브레드크럼","u-pagination":"페이지네이션","u-list":"리스트","u-row":"리스트","u-row-text":"리스트","u-accordion":"아코디언","u-card":"카드","u-stats":"카드","u-table":"테이블","u-badge":"배지","u-badge--solid":"배지","u-badge--line":"배지","u-badge--danger":"배지","u-avatar":"아바타","u-avatar--lg":"아바타","u-avatar--sm":"아바타","u-swipe":"밀어서 지우기","u-photo":"사진","u-photo--square":"사진","u-divider":"구분선","u-divider--thick":"구분선","u-divider-text":"구분선","u-dialog":"모달","u-modal":"모달","u-dialog--sheet":"바텀시트","u-sheet":"바텀시트","u-action-sheet":"액션시트","u-dialog--drawer":"드로어","u-drawer":"드로어","u-anchor":"드롭다운 메뉴","u-anchor--inline":"드롭다운 메뉴","u-menu":"드롭다운 메뉴","u-tooltip":"툴팁","u-toast":"토스트","u-toast-pop":"토스트","u-toast-pop--out":"토스트","u-notice":"알림 상자","u-empty":"빈 화면","u-progress":"프로그레스","u-ring":"프로그레스","u-spinner":"스피너","u-spinner--sm":"스피너","u-skeleton":"스켈레톤"}};
const args = process.argv.slice(2), flag = f => args.includes(f), paths = args.filter(a => !a.startsWith('--')); if (!paths.length) paths.push('.');
const CLS = new Set(D.classes), SKIP = /(^|\/)(node_modules|dist|build|out|vendor|coverage|\.[^/]+)(\/|$)/, EXT = /\.(html?|css|scss|jsx?|tsx?|vue|svelte|astro)$/, OWN = /(^|\/)ui\.(css|js)$|\.min\.|\.(test|spec)\./;
const walk = p => { const s = fs.statSync(p); if (s.isFile()) return [p]; return fs.readdirSync(p).filter(n => !SKIP.test(n)).flatMap(n => walk(path.join(p, n))).filter(f => EXT.test(f) && !OWN.test(f)) };

/* 비슷한 이름 찾기 */
const dist = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 0; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); return d[a.length][b.length] };
const near = c => { const [n, d] = [...CLS].map(x => [x, dist(c, x)]).sort((a, b) => a[1] - b[1])[0]; return d <= 4 ? ` ${n} 을 쓰려던 것인가요?` : '' };
const hls = h => { h = h.length < 6 ? [...h.slice(0, 3)].map(c => c + c).join('') : h.slice(0, 6); const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; if (!d) return [0, l, 0]; const s = l > .5 ? d / (2 - M - m) : d / (M + m), k = M === r ? (g - b) / d + (g < b ? 6 : 0) : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [k * 60, l, s] };
const violet = h => { const [H, L, S] = hls(h); return H > 245 && H < 310 && S > .35 && L > .25 && L < .85 };

/* [묶음, 찾을 것, 할 말]. 한 줄씩 본다 */
const EMOJI = '[\\u{1F300}-\\u{1FAFF}\\u2600-\\u27BF]\\uFE0F?', KO = /[가-힣]/;
const CODE = [
  ['디자인', /<button\b(?![^>]*\bu-)(?=[^>]*\bclass(?:Name)?=)[^>]*>/, () => '버튼을 새로 만들었습니다. u-btn 이나 u-icon-btn 을 쓰세요'],
  ['디자인', /<button\b(?![^>]*\b(?:class|className|role|data-|aria-selected|aria-current|v-bind|:class|\{\.\.\.))[^>]*>/, (m, c) => c.inKit ? '' : '모양 없는 버튼입니다. u-btn 을 쓰세요'],
  ['디자인', /<select\b(?![^>]*u-input)[^>]*>/, () => '셀렉트박스에 u-input 이 빠졌습니다'],
  ['디자인', /<input\b(?![^>]*\bu-)(?=[^>]*type="?(?:text|email|tel|password|number|search|url)\b)[^>]*>/, () => '입력칸에 u-input 이 빠졌습니다'],
  ['디자인', /\b(?:window\.)?(?:alert|confirm|prompt)\(\s*['"`]/, () => '브라우저 기본 창입니다. u-dialog 나 UI.toast 를 쓰세요'],
  ['디자인', /(?<![\w-])(?:color|background|background-color|border-color|fill|stroke|backgroundColor|borderColor)\s*:\s*['"]?#([0-9a-f]{3,8})\b/i, m => `색 #${m[1]} 을 바로 적었습니다. --u-main, --u-ink, --u-gray, --u-line 가운데 쓰세요`],
  ['디자인', /(?<![\w-])(?:border-radius|borderRadius)\s*:\s*['"]?(?!0\b)\d+(?:px|rem)?/, () => '모서리를 숫자로 적었습니다. --u-radius, --u-radius-card, --u-radius-field 가운데 쓰세요'],
  ['디자인', /(?<![\w-])(?:font-size|fontSize)\s*:\s*['"]?(\d+(?:\.\d+)?)(?:px)?\b(?!rem|em|%)/, m => +m[1] < 12 ? `글씨 ${m[1]}px 은 너무 작습니다. 12px 이상` : '글씨 크기를 숫자로 적었습니다. --u-text, --u-text-sm, h1~h3 가운데 쓰세요'],
  ['AI 티', /(?:linear|radial|conic)-gradient\([^;]*/, m => [...m[0].matchAll(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi)].some(x => violet(x[1])) ? '보라로 번지는 색' : ''],
  ['AI 티', /\b(?:from|via|to)-(?:purple|violet|indigo|fuchsia)-\d+/, () => '보라로 번지는 색'],
  ['AI 티', /background-clip\s*:\s*text|\bbg-clip-text\b/, () => '글자에 번지는 색'],
  ['AI 티', /backdrop-filter\s*:\s*blur|\bbackdrop-blur/, () => '뿌연 유리 효과'],
  ['AI 티', /border-left(?:-width)?\s*:\s*[3-9]px|\bborder-l-(?:4|8|\[)/, () => '왼쪽에 색 줄을 그은 상자. 바탕색이나 굵은 글자로'],
  ['AI 티', /text-transform\s*:\s*uppercase|\buppercase\b[^"']*\btracking-/, () => '작은 제목을 영어 대문자로 벌려 쓴 것'],
  ['AI 티', /font-family\s*:\s*['"]?(Inter|Poppins|Space Grotesk|Bricolage)/, m => `AI가 먼저 고르는 글꼴(${m[1]})`],
  ['AI 티', /\banimate-(?:bounce|pulse)\b|<marquee\b/, () => '까닭 없이 튀거나 흐르는 움직임'],
  ['AI 티', new RegExp(`<(?:button|h[1-4]|li|span|div|p|a)\\b[^>]*>\\s*(${EMOJI})`, 'u'), m => `이모지(${m[1]})를 아이콘으로 썼습니다. u-icon 을 쓰세요`],
];
const PROMO = /지금 바로|손쉽게|간편하게|한눈에|특별한|완벽한|완벽하게|새로운 방식|경험해 ?보세요|만나 ?보세요|시작해 ?보세요|당신의|당신만의|여러분의|소중한|단 하나의|그 이상의|혁신적인|차별화된/;
const TEXT = [
  [PROMO, m => `광고 말투 "${m[0]}"`], [/[—–]/, () => '긴 줄표(—). 쉼표나 마침표로'], [/[가-힣\s]·[가-힣\s]/, () => '가운뎃점(·). 쉼표로'], [/[가-힣]\s*[→›»]\s*$/, () => '말끝 화살표. 빼도 됩니다'],
  [new RegExp(EMOJI, 'u'), m => `문구에 이모지(${m[0]})`], [/!!|~~/, () => '느낌표나 물결을 겹쳐 썼습니다'],
  [/오류가 발생했습니다\.?$|에러가 발생했습니다\.?$|문제가 발생했습니다\.?$/, () => '무엇이 안 됐고 어떻게 하면 되는지 적어 주세요'], [/^(?:확인|제출|전송|클릭|여기를 클릭)$/, m => `"${m[0]}" 대신 누르면 일어나는 일로`],
  [/되어집니다|되어지는|보여집니다|잊혀진/, m => `두 번 당한 말 "${m[0]}"`], [/을 통해|를 통해/, m => `"${m[0]}" 대신 "으로", "에서"`],
];
const added = f => { try { const o = execFileSync('git', ['diff', '-U0', 'HEAD', '--', path.basename(f)], { cwd: path.dirname(path.resolve(f)), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); if (!o) { const s = execFileSync('git', ['status', '--porcelain', '--', path.basename(f)], { cwd: path.dirname(path.resolve(f)), encoding: 'utf8' }); return s.startsWith('??') ? null : new Set() } const S = new Set(); for (const m of o.matchAll(/^@@ .*\+(\d+)(?:,(\d+))? @@/gm)) for (let i = 0; i < (m[2] ?? 1); i++) S.add(+m[1] + i); return S } catch { return null } };

const out = [], see = f => {
  const src = fs.readFileSync(f, 'utf8'), L = src.split('\n'), only = flag('--new') ? added(f) : null, add = (n, kind, msg) => { if (!msg || only && !only.has(n) || /ui-ok:/.test(L[n - 1] + (L[n - 2] || ''))) return; out.push({ file: f, line: n, kind, msg }) };
  const markup = !/\.s?css$/.test(f), sent = []; let inKit = false, ours = false;
  L.forEach((l, i) => {
    const n = i + 1; if (l.includes(`/* ${D.name} `)) ours = true; if (ours) { if (/<\/(?:style|script)>/.test(l)) ours = false; return } if (/^\s*(?:\/\*|\*|\/\/|<!--)/.test(l) && !/\*\/\s*\S|-->\s*\S/.test(l)) return;
    if (/<svg\b/.test(l)) l = l.replace(/<svg\b[\s\S]*?<\/svg>/g, ''); inKit = /\bu-(?:menu|options|tabs|segment|sidebar|bottom-nav|action-sheet|pagination|calendar|accordion|swipe|toast)\b/.test(L.slice(Math.max(0, i - 8), n).join(' '));
    if (!/^\s*--/.test(l)) for (const [k, re, say] of CODE) { const m = l.match(re); if (m) add(n, k, say(m, { inKit })) }
    for (const m of l.matchAll(/(?<![\w-])u-[a-z][\w-]*/g)) { const c = m[0]; if (l[m.index + c.length] === '$' || /-$/.test(c) || l.slice(Math.max(0, m.index - 2), m.index) === '--') continue; if (D.renamed[c]) add(n, '디자인', `${c} 은 이름이 바뀌었습니다. ${D.renamed[c]}`); else if (!CLS.has(c) && (/class(?:Name)?=/.test(l) || new RegExp(`\\.${c}\\s*[{,:.]`).test(l))) add(n, '디자인', `${c} 은 없는 이름입니다.${near(c)}`) }
    if (!markup) return;
    const T = [...l.matchAll(/>([^<>{}]*[가-힣][^<>{}]*)(?=<|$)/g)].map(m => m[1]), Q = [...l.matchAll(/(["'`])((?:(?!\1)[^\\\n<>])*[가-힣](?:(?!\1)[^\\\n<>])*)\1/g)].map(m => m[2]); if (!T.length && !Q.length && KO.test(l) && !/[<>{};=]/.test(l)) T.push(l);
    for (const t of new Set([...T, ...Q].map(x => x.trim()).filter(Boolean))) { for (const [re, say] of TEXT) { const m = t.match(re); if (m) add(n, '문구', `${say(m)}: ${t.slice(0, 40)}`) } for (const s of t.split(/(?<=[.?!])\s+/)) sent.push([s, n]) }
  });
  /* 파일 전체로 봐야 아는 것 */
  const a = sent.filter(([s]) => /(?:니다|십시오)[.?!]?$/.test(s)), b = sent.filter(([s]) => /[요죠][.?!]?$/.test(s) && !/(?:세요|나요|까요|가요|필요|중요|주요)[.?!]?$/.test(s)); if (Math.min(a.length, b.length) >= 2) { const [s, n] = (a.length < b.length ? a : b)[0]; add(n, '문구', `말끝이 섞였습니다(합니다 ${a.length}, 해요 ${b.length}): ${s.slice(0, 40)}`) }
  const main = src.replace(/<dialog[\s\S]*?<\/dialog>/g, '').match(/class(?:Name)?="u-btn(?: u-btn--(?:lg|sm))*(?: u-full)?"/g) || []; if (main.length > 2 && /<body|<main/.test(src)) add(L.findIndex(l => l.includes(main[2])) + 1, '디자인', `기본 버튼이 ${main.length}개입니다. 제일 중요한 하나만 두고 나머지는 u-btn--sub`);
  const same = src.match(/class(?:Name)?="u-card"/g)?.length || 0; if (same >= 3 && /grid-template-columns\s*:\s*repeat\(3|grid-cols-3/.test(src)) add(L.findIndex(l => l.includes('u-card')) + 1, 'AI 티', `똑같은 카드 ${same}개를 세 칸으로 놓았습니다. 줄(u-list)로 놓거나 하나를 크게`);
};
let files = []; for (const p of paths) { if (!fs.existsSync(p)) { console.error(`${p} 가 없습니다`); process.exit(2) } files.push(...walk(p)) } files.forEach(see);
if (flag('--json')) console.log(JSON.stringify(out, null, 1)); else { let last = ''; for (const o of out) { if (o.file !== last) console.log(`\n${last = o.file}`); console.log(`  ${o.line}줄 [${o.kind}] ${o.msg}`) } console.log(out.length ? `\n${files.length}개 파일에서 ${out.length}곳. 일부러 둔 줄에는 "ui-ok: 까닭" 을 적으면 넘어갑니다` : `${files.length}개 파일, 걸린 곳 없음`) }
process.exit(out.length ? 1 : 0);
