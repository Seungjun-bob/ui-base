/* 보는 페이지. 컴포넌트는 parts/, 고르는 것은 theme.json 에서 온다. 여기에 컴포넌트를 적지 않는다 */
{
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)], K = KIT(D), CH = D.theme.choices, KEY = 'uibase.2', HEX = K.HEX, root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let on = innerWidth > 920 ? 'web' : 'app'; try { on = localStorage.getItem(KEY + '.on') || on } catch { }
let more = false; try { more = localStorage.getItem(KEY + '.more') === '1' } catch { }
let S = { ...D.theme.default }; try { S = K.clean(JSON.parse(localStorage.getItem(KEY) || '{}')) } catch { }
const look = () => D.theme.looks.find(l => Object.keys(l.set).every(k => k === 'color' || l.set[k] === S[k]))?.id;
/* 미리보기에 쓸 느낌. 하나씩 고쳐서 느낌이 풀려도 보던 화면은 그대로 둔다 */
let scene = 'book'; try { scene = localStorage.getItem(KEY + '.look') || scene } catch { }
/* 글꼴은 쓸 때 받는다. 다 받으면 자리를 다시 잰다. <html data-fonts="own"> 이면 그 사이트가 직접 준다 */
const got = new Set, font = l => { if (!l || got.has(l) || root.dataset.fonts === 'own') return; got.add(l); const e = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: l, onload: () => document.fonts.ready.then(() => UI.init($('#main'))) }); document.head.append(e) };
const FONTS = CH.find(c => c.id === 'font').options, allFonts = () => FONTS.forEach(o => font(o.link));
const picks = () => CH.filter(c => c.id !== (on === 'web' ? 'sizeApp' : 'size')), comps = () => K.parts(on);

/* 고른 것 저장: 이 브라우저, 그리고 되면 페이지의 데이터(picks/main) */
let doc = null, early = {}, busy = false, again = false;
const put = async () => {
  if (!doc) return; if (busy) { again = true; return } busy = true;
  try { await doc.set({ ...S, names: CH.map(c => `${c.name}: ${K.at(S, c.id).name}`), at: new Date().toISOString() }) } catch { }
  busy = false; if (again) { again = false; put() }
};
(async () => {
  try {
    const db = await window.claude?.use?.('db'); if (!db) return;
    const d = db.doc('picks/main'), s = await d.get(); if (!s.exists && s.metadata?.fromCache) return;
    const was = JSON.stringify(S); if (s.exists) S = { ...K.clean(s.data()), ...early };
    doc = d; if (JSON.stringify(S) !== was) { keep(paint); panel() } if (Object.keys(early).length) put();
  } catch { }
})();

/* 보던 자리 지키기. 위쪽 높이가 바뀌어도(크기, 글꼴) 잡은 것은 제자리에 둔다. 직접 내리면 놓는다 */
let held = null; const bar = () => innerWidth > 920 ? 56 : 110;
const top = x => x.getBoundingClientRect().top, pin = () => { if (!held?.el.isConnected) return; const d = top(held.el) - held.y; if (Math.abs(d) > .5) scrollBy({ top: d, behavior: 'instant' }) };
const hold = (el, y) => { held = el && { el, y: y ?? top(el) }; pin() };
const keep = fn => { const x = held?.el.isConnected ? held : (e => e && scrollY > 4 ? { el: e, y: top(e) } : null)($$('.sec').find(e => e.getBoundingClientRect().bottom > bar() + 20)); fn(); held = x; pin(); requestAnimationFrame(pin) };
for (const t of ['wheel', 'touchmove', 'pointerdown', 'keydown']) addEventListener(t, e => { if (t !== 'pointerdown' && t !== 'keydown' || t === 'pointerdown' && e.target === root || t === 'keydown' && /^(Arrow|Page|Home|End| )/.test(e.key) && !e.target.closest('input,select,textarea,#panel,.u')) { held = null; spy() } }, { passive: true });

/* 그리기 */
const view = (e, k) => { const box = e.look && e.look !== 'plain'; return `<div class="v ${e.w}"><div class="u${box ? ' dim ' + e.look : ''}">${show(e.h, k)}</div>${e.t ? `<small>${e.t}</small>` : ''}</div>` };
const mdText = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\[([^\]]+)\]\(([\w-]+)\.md\)/g, (_, n, i) => document.getElementById(i) || comps().some(p => p.id === i) ? `<a href="#${i}">${n}</a>` : n).replace(/`([^`]+)`/g, '<code>$1</code>');
const ul = t => `<ul>${t.split('\n').filter(x => x.startsWith('- ')).map(x => `<li>${mdText(x.slice(2))}</li>`).join('')}</ul>`;
const about = p => `<div class="ab" id="ab-${p.id}" hidden><p>${mdText(p.desc)}</p><div><b>쓸 때</b>${ul(p.use)}</div><div><b>쓰지 않을 때</b>${ul(p.avoid)}</div>${p.how ? `<div><b>동작과 접근성</b>${ul(p.how)}</div>` : ''}</div>`;
const section = p => `<section class="sec${p.wide ? ' wide' : ''}" id="${p.id}"><header><h3>${p.name}</h3><span>${p.en}</span><button class="cp8" type="button" data-about="${p.id}" aria-expanded="false">쓰는 법</button><button class="cp8" type="button" data-code="${p.id}">코드 복사</button></header>${about(p)}<div class="vs">${p.ex.filter(e => !e.on || e.on === on).map((e, i) => view(e, p.id + i)).join('')}</div></section>`;
const tile = m => `<div class="mt"><div class="u"><div class="u-motion" id="mo-${m.id}" data-mo="${m.id}">${m.ex[0].h}</div></div><p><b>${m.name}</b><span>${m.en}</span></p><small>${m.where}</small><p>${m.js ? `<button class="cp8" type="button" data-again="${m.id}">다시 보기</button>` : ''}<button class="cp8" type="button" data-mcode="${m.id}">코드 복사</button></p></div>`;
const mid = g => 'm-' + (D.kit.motions.indexOf(g) + 1), scr = () => D.screens.filter(s => (!s.on || s.on === on) && s.look === scene);
/* 견본을 페이지에 넣을 때만: 이름이 겹치지 않게, 페이지의 본문(main)은 하나만 */
const show = (h, k) => h.replace(/name="([\w-]+)"/g, `name="$1-${k}"`).replace(/<(\/?)main\b/g, '<$1div').replace(/(<nav\b[^>]*aria-label="[^"]*)/g, `$1 예시 ${k}`);
const shots = () => scr().map((s, i) => `<div class="v ${on === 'web' ? 'desk' : 'phone'}"><div class="u">${show(s.ex[0].h, 's' + i)}</div><p><small>${s.name}</small><button class="cp8" type="button" data-screen="${s.id}">HTML 복사</button></p></div>`).join('');
const SK = `npx skills add ${D.kit.repo.replace('https://github.com/', '')}`;
const ways = () => [['AI 채팅에 붙여 넣기', '"프롬프트 복사"를 눌러 ChatGPT나 Claude에 붙여 넣고, 맨 윗줄에 만들 화면을 적어 주세요.', '<button class="cp8" type="button" data-take>프롬프트 복사</button>'],
  ['Claude Code나 Codex에 넣어 두기', `프로젝트 폴더에서 <code>${SK}</code>를 한 번 실행하고, 고른 디자인은 DESIGN.md로 복사해 프로젝트 맨 위에 두세요. 그다음부터는 "예약 화면 만들어 줘"라고만 하면 됩니다.`, '<button class="cp8" type="button" data-sk>명령 복사</button> <button class="cp8" type="button" data-file="DESIGN.md">DESIGN.md 복사</button>'],
  ['직접 쓰기', '시작 화면을 복사하고, 아래에서 필요한 것을 "코드 복사"로 가져와 <code>&lt;body&gt;</code> 안에 넣어 주세요.', '<button class="cp8" type="button" data-start>시작 화면 복사</button>']].map(([a, b, c]) => `<div class="way"><b>${a}</b><p>${b}</p><span>${c}</span></div>`).join('');
const draw = () => {
  document.body.classList.toggle('app', on === 'app'); held = null;
  $('#main').innerHTML = `<div class="grp"><h2>미리보기</h2><section class="sec wide" id="screens"><header><h3>${on === 'web' ? '웹 화면' : '모바일 화면'}</h3><span>이름, 금액, 숫자는 모두 예시입니다</span></header><div class="vs" id="shots">${shots()}</div></section></div><div class="grp"><section class="sec wide" id="how"><header><h3>쓰는 방법</h3></header>${ways()}</section></div>`
    + D.kit.groups.map(g => [g, comps().filter(p => p.group === g.name)]).filter(x => x[1].length).map(([g, L]) => `<div class="grp"><h2>${g.name}</h2>${L.map(section).join('')}</div>`).join('')
    + `<div class="grp"><h2>모션</h2>${D.kit.motions.map(g => `<section class="sec wide" id="${mid(g)}"><header><h3>${g.name}</h3><span>${g.use}</span></header><div class="mts">${D.motions.filter(m => m.group === g.name).map(tile).join('')}</div></section>`).join('')}${still ? '<p class="nt8">기기 설정에서 동작 줄이기가 켜져 있어 모션이 멈춰 있습니다.</p>' : ''}</div>`;
  UI.init($('#main')); $$('.u-motion').forEach(x => see?.observe(x)); spy();
};
const paint = () => {
  font(FONTS[0].link); font(K.at(S, 'font').link); if (more) allFonts();
  for (const [a, b] of Object.entries(K.vars(S, on))) root.style.setProperty('--u-' + a, b);
  const A = K.attrs(S); CH.filter(c => c.attr).forEach(c => A[c.attr] ? root.setAttribute(c.attr, A[c.attr]) : root.removeAttribute(c.attr));
  requestAnimationFrame(() => UI.init($('#main')));
};
const short = k => k === 'look' ? D.theme.looks.find(l => l.id === look())?.name || '직접' : K.at(S, k).name;
const panel = () => {
  const one = (c, o, inner, at = '') => `<label title="${o.name}"><input type="radio" name="p-${c.id}" value="${o.id}" aria-label="${o.name}"${S[c.id] === o.id ? ' checked' : ''}><span${at}>${inner}</span></label>`;
  const body = c => {
    const L = c.options, own = HEX.test(S.color);
    if (c.id === 'color') return `<div class="dots">${L.map(o => one(c, o, '', ` style="--c:${o.vars.main}"`)).join('')}<label class="my" title="직접 고르기"><input type="color" aria-label="색 직접 고르기" value="${own ? S.color : '#3182f6'}"${own ? ' class="is"' : ''}><span style="--c:${S.color}"></span></label></div>`;
    const look = { corner: o => [`<i style="border-top-left-radius:${Math.min(parseInt(o.vars.radius) * .8, 18)}px"></i>${o.name}`, ' class="co"'], font: o => [o.name, ` style='font-family:${o.vars.font}'`], shadow: o => [o.name, ` style="border-color:${o.id === 'no' ? '' : 'transparent'};--s:${o.vars.shadow}" data-s`] }[c.id] || (o => [o.name]);
    return `<div class="g" style="--c:${c.id === 'font' ? 2 : L.length}">${L.map(o => one(c, o, ...look(o))).join('')}</div>`;
  };
  const set = c => `<fieldset class="pk" data-k="${c.id}"><legend>${c.name}</legend>${body(c)}</fieldset>`, [col, rest] = [picks().filter(c => c.id === 'color'), picks().filter(c => c.id !== 'color')], now = look();
  const dock = c => `<button type="button" data-dock="${c.id}" aria-expanded="false"><small>${c.name}</small><b>${short(c.id)}</b></button>`;
  $('#panel').innerHTML = `<fieldset class="pk" data-k="look"><legend>느낌</legend><div class="g" style="--c:2">${D.theme.looks.map(l => `<label><input type="radio" name="p-look" value="${l.id}"${now === l.id ? ' checked' : ''}><span>${l.name}</span></label>`).join('')}</div></fieldset>${col.map(set).join('')}
    <button class="mr" type="button" id="more" aria-expanded="${more}">자세히 고르기</button><div class="rest">${rest.map(set).join('')}<p class="fl">파일로 복사<br>${['DESIGN.md', 'ui.css', 'ui.js'].map(f => `<button class="cp8" type="button" data-file="${f}">${f}</button>`).join('')}</p></div>
    <div class="dock">${[{ id: 'look', name: '느낌' }, ...col].map(dock).join('')}<button class="mr2" type="button" data-more aria-expanded="${more}">자세히</button><span class="rest">${rest.map(dock).join('')}</span></div>`;
  $('#panel').classList.toggle('open', more);
};
const menu = () => $('#side').innerHTML = [['', [['screens', '미리보기'], ['how', '쓰는 방법']]], ...D.kit.groups.map(g => [g.name, comps().filter(p => p.group === g.name).map(p => [p.id, p.name])]).filter(x => x[1].length), ['모션', D.kit.motions.map(g => [mid(g), g.name])]].map(([g, L]) => `${g ? `<p>${g}</p>` : ''}${L.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('')}`).join('');

const choose = (k, v) => {
  const set = k === 'look' ? { ...D.theme.looks.find(l => l.id === v).set } : { [k]: v }; Object.assign(S, set); if (!doc) Object.assign(early, set); try { localStorage.setItem(KEY, JSON.stringify(S)) } catch { }
  const next = k === 'look' && v !== scene; if (next) { scene = v; try { localStorage.setItem(KEY + '.look', v) } catch { } }
  keep(() => { if (next) $('#shots').innerHTML = shots(); paint() }); if (k === 'look') { const f = document.activeElement?.value; panel(); if (f) $(`#panel [name=p-look][value="${f}"]`)?.focus({ preventScroll: true }); if (dockOn) openDock(dockOn) } else { const l = look(); $$('[name=p-look]').forEach(x => x.checked = x.value === l) }
  for (const x of ['look', k]) { const b = $(`[data-dock=${x}] b`); if (b) b.textContent = short(x) }
  if (k === 'color') { const m = $('.my input'), own = HEX.test(v); m.classList.toggle('is', own); m.nextElementSibling.style.setProperty('--c', v); if (own) $$('[name=p-color]').forEach(x => x.checked = false) }
  put();
};
/* 웹과 모바일 바꾸기. 보던 컴포넌트가 있으면 그 자리로 */
const flip = v => {
  const id = last, far = scrollY > 60; on = v; try { localStorage.setItem(KEY + '.on', v) } catch { } $(`[name=on][value=${v}]`).checked = true;
  paint(); panel(); menu(); draw(); if (far) go(document.getElementById(id) ? id : comps()[0].id);
};

/* 메뉴: 누른 곳으로 바로 가고, 메뉴는 고른 줄이 안 보일 때만 움직인다 */
let last = ''; const mark = id => {
  if (id === last && $('#side [aria-current]')) return; last = id;
  $$('#side a').forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const s = $('#side'), a = $('#side [aria-current]'); if (!a) return; const q = s.getBoundingClientRect(), r = a.getBoundingClientRect();
  const nudge = (a0, a1, b0, b1) => a0 < b0 - 1 ? a0 - b0 - 28 : a1 > b1 + 1 ? a1 - b1 + 28 : 0;
  s.scrollTop += nudge(r.top, r.bottom, q.top, q.bottom); s.scrollLeft += nudge(r.left, r.right, q.left, q.right);
};
const go = id => { const x = document.getElementById(id); if (!x) return; hold(x, bar()); mark(id); try { history.replaceState(null, '', '#' + id) } catch { } };
/* 지금 보는 자리를 메뉴에 표시 */
const spy = () => {
  if (held) return; const L = $$('.sec'), end = scrollY > 0 && innerHeight + scrollY >= root.scrollHeight - 4, t = L.map(top);
  let i = end ? L.length - 1 : t.findLastIndex(y => y < bar() + 64); if (i < 0) i = 0; i = t.findIndex(y => Math.abs(y - t[i]) < 3); if (L[i]) mark(L[i].id);
};
addEventListener('scroll', spy, { passive: true }); new ResizeObserver(pin).observe($('#main'));
/* 웹 화면은 960px 로 그리고 칸 너비에 맞춰 줄인다. 폰처럼 좁으면 글씨가 안 보이니 줄이지 않고 옆으로 민다 */
const fit = () => { const w = $('#screens')?.clientWidth || 0; root.style.setProperty('--fit', w < 480 ? .84 : Math.min(1, w / 962)) };
fit(); new ResizeObserver(() => requestAnimationFrame(fit)).observe($('#main'));

/* 모션: 처음 보일 때 한 번, 누르면 다시 */
const play = id => { const r = document.getElementById('mo-' + id), f = MO[id]; if (!f || !r) return; f(r); if (id === 'like' && r.firstElementChild.getAttribute('aria-pressed') !== 'true') setTimeout(() => f(r), 260) };
const see = still ? null : new IntersectionObserver(L => L.forEach(x => { if (x.isIntersecting) { see.unobserve(x.target); setTimeout(() => play(x.target.dataset.mo), 250) } }), { threshold: .8 });

/* 복사했다는 말은 아래에 띄운다. 단추 글자를 바꾸면 줄이 밀린다 */
let bye; const say = t => { const s = $('#say'); s.textContent = t; s.classList.add('on'); clearTimeout(bye); bye = setTimeout(() => s.classList.remove('on'), 2200) };
const copy = async (t, what, said) => {
  let ok = true; try { await navigator.clipboard.writeText(t) } catch { const a = Object.assign(document.createElement('textarea'), { value: t }); a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(a); a.select(); ok = document.execCommand('copy'); a.remove() }
  say(ok ? said || `${what} 복사했습니다` : '복사하지 못했습니다. 브라우저에서 복사를 허용해 주세요');
  if (ok) dispatchEvent(new Event('copied'));
};
/* 폰: 아래 막대에서 하나씩 펼친다 */
let dockOn = ''; const openDock = k => { dockOn = k; $$('.dock [data-dock]').forEach(x => x.setAttribute('aria-expanded', x.dataset.dock === k)); $$('.pk').forEach(x => x.classList.toggle('on', x.dataset.k === k)) };
addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); if (a.closest('#side,.ab')) go(a.hash.slice(1)) }
  const t = e.target.closest('.u-motion'); if (t) play(t.dataset.mo);
  const b = e.target.closest('button'), d = b?.dataset || {};
  if (dockOn && !e.target.closest('#panel')) openDock('');
  if (!b) return;
  if (b.id === 'take' || 'take' in d) copy(K.forAI(S, on), '', '프롬프트를 복사했습니다. AI에 붙여 넣고 만들 화면을 적어 주세요');
  if ('sk' in d) copy(SK, '명령을'); if ('start' in d) copy(K.start(S, on), '시작 화면을');
  if (d.file) copy({ 'DESIGN.md': () => K.design(S, on), 'ui.css': () => K.uiCss(S, on), 'ui.js': () => K.uiJs(on) }[d.file](), `${d.file}를`);
  if (b.id === 'more' || 'more' in d) { more = !more; try { localStorage.setItem(KEY + '.more', more ? '1' : '') } catch { } if (more) allFonts(); $('#panel').classList.toggle('open', more); $$('#more,[data-more]').forEach(x => x.setAttribute('aria-expanded', more)) }
  if (d.code) copy(K.code(d.code, S, on), `${K.P[d.code].name} 코드를`); if (d.mcode) copy(K.motion(d.mcode, S, on), `${D.motions.find(m => m.id === d.mcode).name} 코드를`); if (d.screen) copy(D.screens.find(s => s.id === d.screen).ex[0].h, '화면 HTML을');
  if (d.again) play(d.again); if (d.about) { const x = $('#ab-' + d.about); x.hidden = !x.hidden; b.setAttribute('aria-expanded', !x.hidden) }
  if (d.dock) openDock(dockOn === d.dock ? '' : d.dock);
});
$('.pf').addEventListener('change', e => flip(e.target.value));
$('#panel').addEventListener('change', e => { if (e.target.type === 'radio') choose(e.target.name.slice(2), e.target.value) });
$('#panel').addEventListener('input', e => { if (e.target.type === 'color') choose('color', e.target.value) });
$(`[name=on][value=${on}]`).checked = true; paint(); panel(); menu(); draw(); if (location.hash) go(decodeURIComponent(location.hash.slice(1)));
}
