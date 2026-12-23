/* 페이지와 tools/build.mjs 가 같이 쓴다. 고른 것(S)을 받아 CSS 값, DESIGN.md, AI에게 줄 글을 만든다 */
const KIT = D => {
  const C = Object.fromEntries(D.theme.choices.map(c => [c.id, c])), HEX = /^#[0-9a-f]{6}$/i, P = Object.fromEntries(D.parts.map(p => [p.id, p]));
  /* 직접 고른 색에서 글자색과 연한 색을 만든다 */
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), hex = a => '#' + a.map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
  const lum = h => { const [r, g, b] = rgb(h).map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b };
  const con = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) }, mix = (h, to, p) => hex(rgb(h).map((x, i) => x + (rgb(to)[i] - x) * p));
  const mine = h => { const soft = mix(h, '#ffffff', .88); let t = h, i = 0; while (con(t, soft) < 4.6 && i++ < 20) t = mix(t, '#000000', .1); return { id: h, name: h, vars: { main: h, 'on-main': con(h, '#ffffff') >= 3 ? '#ffffff' : '#111111', soft, 'on-soft': t } } };
  const K = { D, C, P, HEX };
  K.at = (S, k) => C[k].options.find(o => o.id === S[k]) || (k === 'color' && HEX.test(S[k] || '') ? mine(S[k]) : C[k].options.find(o => o.id === D.theme.default[k]));
  K.clean = o => Object.fromEntries(D.theme.choices.map(c => [c.id, K.at(o || {}, c.id).id]));
  const vars = (S, ks) => Object.assign({}, ...ks.map(k => K.at(S, k).vars)), text = v => Object.entries(v).map(([a, b]) => `--u-${a}: ${b}`).join('; ');
  const base = ['color', 'font', 'corner', 'shadow', 'motion'];
  K.vars = (S, on) => vars(S, [...base, on === 'app' ? 'sizeApp' : 'size']);
  /* 웹이면 폰 너비에서 모바일 크기로 */
  K.css = (S, on) => `:root { ${text(K.vars(S, on))} }${on === 'app' ? '' : `\n@media (max-width: 600px) { :root { ${text(vars(S, ['sizeApp']))} } }`}`;
  K.attrs = S => Object.fromEntries(D.theme.choices.filter(c => c.attr && S[c.id] !== c.options[0].id).map(c => [c.attr, S[c.id]]));
  K.body = S => `<body class="u"${Object.entries(K.attrs(S)).map(([a, b]) => ` ${a}="${b}"`).join('')}>`;
  K.link = S => { const l = K.at(S, 'font').link; return l ? `<link rel="stylesheet" href="${l}">` : '' };
  K.parts = on => D.parts.filter(p => !on || !p.on || p.on === on);
  const exs = (p, on) => p.ex.filter(e => !e.look && (!on || !e.on || e.on === on));
  /* 하나 복사: 그것과 같이 쓰는 것의 CSS, 동작만 */
  const need = p => [...p.uses.map(i => P[i]), p].sort((a, b) => D.parts.indexOf(a) - D.parts.indexOf(b));
  K.html = (p, on) => exs(p, on).map(e => `${e.t ? `<!-- ${e.t} -->\n` : ''}${e.h}`).join('\n\n');
  const wrapJs = L => { const js = L.map(p => p.js).filter(Boolean); return js.length ? D.baseJs.replace('/*PARTS*/', () => js.map(x => `{\n${x}\n}`).join('\n')) : '' };
  const icons = h => [...new Set([...h.matchAll(/u-icon--([\w-]+)/g)].map(m => m[1]))].filter(i => D.icons[i]).map(D.iconCss).join('\n');
  K.code = (id, S, on) => {
    const p = P[id], L = need(p), h = K.html(p, on), js = wrapJs(L);
    return `${K.link(S)}\n<style>\n${K.css(S, on)}\n${D.baseCss}\n${icons(h + js)}\n${L.map(x => x.css).join('\n')}\n</style>\n\n<!-- ${p.name} ${p.en} -->\n${K.body(S).replace('body', 'div')}\n${h}\n</div>${js ? `\n\n<script>\n${js}\n<\/script>` : ''}\n`.trim() + '\n';
  };
  K.motion = (id, S, on) => {
    const m = D.motions.find(x => x.id === id);
    return `<!-- ${m.name} ${m.en} -->\n<div class="u"><div class="u-motion" id="${id}">\n${m.ex[0].h}\n</div></div>\n\n<style>\n${K.css(S, on)}\n${D.baseCss}\n${m.css}\n</style>${m.js ? `\n\n<script>\n{\n  const root = document.getElementById('${id}');\n  const play = ${m.js};\n  setTimeout(() => play(root), 300);\n  root.addEventListener('click', () => play(root));\n}\n<\/script>` : ''}\n`;
  };
  /* 빈 화면. ui.css 다음에 고른 값을 덮어쓴다 */
  K.start = (S, on) => `<!DOCTYPE html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n${K.link(S)}\n<link rel="stylesheet" href="${D.kit.home ? D.kit.home + '/' : ''}ui.css">\n<style>\n${K.css(S, on)}\n</style>\n<script src="${D.kit.home ? D.kit.home + '/' : ''}ui.js" defer><\/script>\n</head>\n${K.body(S)}\n\n</body>\n</html>`;
  /* DESIGN.md: https://github.com/google-labs-code/design.md 형식 */
  const own2 = p => [...new Set([...K.html(p, '').matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(' ')))].slice(0, 2).map(c => `\`${c}\``).join(', ');
  K.design = (S, on = 'web') => {
    const v = K.vars(S, on), a = K.vars(S, 'app'), n = x => parseInt(x), r = n(v.radius), q = s => JSON.stringify(s), fam = v.font.replace(/"/g, '').split(',')[0];
    const names = D.theme.choices.filter(c => on === 'web' || c.id !== 'size').filter(c => on !== 'app' || c.id !== 'size').map(c => `${c.name}: ${K.at(S, c.id).name}`);
    const type = (s, w) => `\n    fontFamily: ${q(fam)}\n    fontSize: ${s}px\n    fontWeight: ${w}\n    lineHeight: 1.5`, t = n(v.text);
    const lead = { Colors: `대표 색 \`${v.main}\`, 그 위 글자 \`${v['on-main']}\`, 연한 바탕 \`${v.soft}\`, 연한 바탕 위 글자 \`${v['on-soft']}\`. 글자 \`#111111\`, 설명 \`#6b6b6b\`, 선 \`#e6e6e6\`, 위험 \`#c4320a\`.`, Typography: `글꼴은 ${K.at(S, 'font').name}. ${on === 'web' ? `웹은 본문 ${t}px, 폰 너비에서는 ${n(a.text)}px` : `본문 ${t}px`}.`, Layout: `버튼과 입력칸 높이는 ${on === 'web' ? `웹 ${n(v.height)}px, 폰 너비 ${n(a.height)}px` : `${n(v.height)}px`}.`, 'Elevation & Depth': `뜨는 것의 그림자는 \`${v.shadow}\`.`, Shapes: `기본 모서리 ${n(v.radius)}px.`, 'Motion & Micro-interaction': n(v.fast) ? `누름 ${v.fast}, 메뉴 ${v.mid}, 모달과 바텀시트 ${v.slow}.` : '움직임을 쓰지 않는다.', Components: '' };
    const rules = D.rules.map(x => `## ${x.section}\n\n${lead[x.section] ? lead[x.section] + '\n\n' : ''}${x.body}`), last = rules.pop();
    const comps = `## Components\n\n모양은 이렇게 골랐다: ${D.theme.choices.filter(c => c.attr).map(c => `${c.name} ${K.at(S, c.id).name}`).join(', ')}. 화면은 이렇게 시작한다. \`<style>\`의 값과 \`<body>\`의 속성이 고른 디자인이다. 아이콘은 \`<i class="u-icon u-icon--이름" aria-hidden="true"></i>\`이고 이름은 ${Object.keys(D.icons).join(', ')}.\n\n\`\`\`html\n${K.start(S, on)}\n\`\`\`\n\n| 이름 | 클래스 | 쓰는 때 |\n|---|---|---|\n${K.parts(on === 'web' ? '' : on).map(p => `| ${p.name} | ${p.owns.slice(0, 2).map(c => `\`${c}\``).join(', ') || own2(p)}${p.on ? ` (${p.on === 'web' ? '웹' : '모바일'})` : ''} | ${p.desc.split(/(?<=\.)\s/)[0]} |`).join('\n')}`;
    return `---\nversion: alpha\nname: ${D.kit.name}\ndescription: ${q(names.join(', '))}\ncolors:\n  primary: "${v.main}"\n  on-primary: "${v['on-main']}"\n  primary-soft: "${v.soft}"\n  on-primary-soft: "${v['on-soft']}"\n  surface: "#ffffff"\n  on-surface: "#111111"\n  muted: "#6b6b6b"\n  line: "#e6e6e6"\n  fill: "#f2f2f2"\n  error: "#c4320a"\n  on-error: "#ffffff"\ntypography:\n  headline-md:${type(t + 6, 700)}\n  body-md:${type(t, 400)}\n  body-sm:${type(n(v['text-sm']), 400)}\n  label-md:${type(t, 600)}\nrounded:\n  field: ${Math.round(Math.min(r * .65, 12))}px\n  md: ${r}px\n  lg: ${Math.round(Math.min(r * 1.3, 24))}px\n  chip: ${r * 3}px\nspacing:\n  xs: 4px\n  sm: 8px\n  md: 16px\n  lg: 24px\n  xl: 32px\nmotion:\n  state-change:\n    duration: ${v.fast}\n    timingFunction: ${v.ease.startsWith('linear') ? 'cubic-bezier(0.3, 1.4, 0.5, 1)' : 'cubic-bezier(0.2, 0, 0, 1)'}\n  surface-enter:\n    duration: ${v.slow}\n    timingFunction: cubic-bezier(0.2, 0, 0, 1)\ncomponents:\n  button-primary:\n    backgroundColor: "{colors.primary}"\n    textColor: "{colors.on-primary}"\n    typography: "{typography.label-md}"\n    rounded: "{rounded.md}"\n    height: ${v.height}\n  button-danger:\n    backgroundColor: "{colors.error}"\n    textColor: "{colors.on-error}"\n    rounded: "{rounded.md}"\n    height: ${v.height}\n  input:\n    backgroundColor: "{colors.surface}"\n    textColor: "{colors.on-surface}"\n    typography: "{typography.body-md}"\n    rounded: "{rounded.field}"\n    height: ${v.height}\n  chip-selected:\n    backgroundColor: "{colors.primary}"\n    textColor: "{colors.on-primary}"\n    rounded: "{rounded.chip}"\n---\n\n# ${D.kit.name}\n\n${rules.join('\n\n')}\n\n${comps}\n\n${last}\n`;
  };
  K.uiCss = (S, on) => `/* ${D.kit.name} ${D.kit.version} */\n${K.css(S, on)}\n${D.baseCss}\n${Object.keys(D.icons).map(D.iconCss).join('\n')}\n${K.parts(on).map(p => `/* ${p.name} */\n${p.css}`).join('\n')}\n`;
  K.uiJs = on => `/* ${D.kit.name} ${D.kit.version} */\n${wrapJs(K.parts(on))}\n`;
  K.doc = (p, on) => `### ${p.name} (${p.en})${p.on ? ` ${p.on === 'web' ? '웹' : '모바일'}만` : ''}\n\n${p.desc}\n\n쓸 때\n${p.use}\n\n쓰지 않을 때\n${p.avoid}${p.how ? `\n\n동작과 접근성\n${p.how}` : ''}\n\n\`\`\`html\n${K.html(p, on)}\n\`\`\``;
  /* 들여쓰기를 빼고, 같은 꼴이 셋 이상 이어지면 두 줄만 */
  const sig = l => l.replace(/>[^<]+</g, '><').replace(/ (?!class|type|role|data-open|data-menu)[\w-]+="[^"]*"/g, '');
  const brief = h => h.replace(/^\s+/gm, '').split('\n').filter((l, i, L) => !(i > 1 && l.length > 30 && sig(l) === sig(L[i - 1]) && sig(l) === sig(L[i - 2]))).join('\n');
  /* AI에게 붙여 넣을 글. ui.css 와 ui.js 는 주소로 부르므로 넣지 않는다 */
  K.forAI = (S, on) => `만들 화면: (여기에 적어 주세요)

아래 디자인으로 ${on === 'web' ? '웹 화면을 만들어 줘. 폰으로 열면 모바일 크기를 써' : '모바일 앱 화면을 만들어 줘'}. 버튼이나 셀렉트박스처럼 아래에 있는 것은 새로 만들지 말고 HTML을 그대로 가져다 써. 목록과 고를 것은 두 줄씩만 적었으니 필요한 만큼 늘려. ui.css와 ui.js는 주소로 부르면 되니 내용을 옮겨 적지 마. React Native나 Swift로 만들 때는 같은 값과 모양으로 옮겨 줘.

${K.design(S, on).replace(/^---[\s\S]*?\n---\n+/, '').replace(/\n\| 이름 \|[\s\S]*?(?=\n\n|$)/, '')}

# 컴포넌트 HTML

\`\`\`html
${K.parts(on).map(p => `<!-- ${p.name}: ${p.desc.split('\n')[0]} -->\n${brief(K.html(p, on)).replace(/^<!-- (.*) -->\n/gm, '').replace(/\n+/g, '\n')}`).join('\n\n')}
\`\`\`
`;
  return K;
};
