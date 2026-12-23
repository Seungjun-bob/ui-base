/* ui-base 0.1.0 */
/* 컴포넌트의 동작. class="u" 안에서만 움직인다. 나중에 넣은 HTML에는 UI.init(그 요소)를 한 번 부른다 */
const UI = (() => {
  const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
  const jobs = [], each = (sel, fn) => jobs.push([sel, fn]);
  const on = (type, sel, fn) => document.addEventListener(type, e => { const t = e.target.closest?.(sel); if (t?.closest('.u')) fn(t, e) });
  const UI = { init: (root = document) => jobs.forEach(([sel, fn]) => $$(sel, root).forEach(x => x.closest('.u') && fn(x))) };
  {
on('click', '.u-anchor--pick :is(.u-menu,.u-options)>button', b => {
  const a = b.closest('.u-anchor'); $('.u-input--picker span', a).textContent = b.textContent;
  $$(':is(.u-menu,.u-options)>button', a).forEach(x => x.setAttribute('aria-selected', x === b));
  b.closest('dialog')?.close(); $('.u-input--picker', a).focus();
});
on('change', '.u-anchor :is(.u-menu--checks,.u-options--checks) input', i => {
  const a = i.closest('.u-anchor'), L = $$(':is(.u-menu--checks,.u-options--checks) input:checked', a);
  $('.u-input--picker span', a).textContent = L.map(x => x.nextElementSibling.textContent).join(', ') || '고르기';
});
}
{
const ymd = d => `${d.getMonth() + 1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`;
const arrow = (k, n) => `<button class="u-icon-btn" type="button" aria-label="${n}"><i class="u-icon u-icon--${k}" aria-hidden="true"></i></button>`;
const month = (y, m, pick, lo, hi) => {
  const f = new Date(y, m, 1), n = new Date(y, m + 1, 0).getDate(), now = new Date(), is = (d, x) => d?.toDateString() === new Date(y, m, x).toDateString(), off = x => { const d = new Date(y, m, x); return d < lo || d > hi };
  return `<header><b>${f.getMonth() + 1}월</b><span>${arrow('back', '지난달')}${arrow('next', '다음 달')}</span></header><div>${[...'일월화수목금토'].map(x => `<i>${x}</i>`).join('')}${'<u></u>'.repeat(f.getDay())}${Array.from({ length: n }, (_, i) => `<button type="button"${(f.getDay() + i) % 7 ? '' : ' class="u-calendar__sun"'}${is(pick, i + 1) ? ' aria-pressed="true"' : is(now, i + 1) ? ' class="u-calendar__now" aria-current="date"' : ''}${off(i + 1) ? ' disabled' : ''}>${i + 1}</button>`).join('')}</div>`;
};
const draw = (c, y, m, pick) => { const f = new Date(y, m, 1); c.dataset.y = f.getFullYear(); c.dataset.m = f.getMonth(); const { min, max } = c.dataset; c.innerHTML = month(f.getFullYear(), f.getMonth(), pick, min && day(min), max && day(max)) };
/* data-day="2026-12-26" 이나 오늘부터 며칠 뒤("+3") */
const day = v => { if (/^[+-]?\d+$/.test(v)) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + +v); return d } return new Date(v + 'T00:00') };
each('[data-day]', e => { const d = day(e.dataset.day); if (e.matches('.u-calendar')) { if (!e.firstChild) draw(e, d.getFullYear(), d.getMonth(), d) } else if (!e.textContent) e.textContent = ymd(d) });
on('click', '.u-calendar header button', b => { const c = b.closest('.u-calendar'); draw(c, +c.dataset.y, +c.dataset.m + (b.previousElementSibling ? 1 : -1)) });
on('click', '.u-calendar>div button', b => {
  const c = b.closest('.u-calendar'), a = b.closest('.u-anchor'), d = new Date(+c.dataset.y, +c.dataset.m, +b.textContent);
  $$('[aria-pressed]', c).forEach(x => x.removeAttribute('aria-pressed')); b.setAttribute('aria-pressed', 'true');
  if (a) { $('.u-input--picker span', a).textContent = ymd(d); $('.u-input--picker', a).focus(); UI.shut?.(); b.closest('dialog')?.close() }
  c.dispatchEvent(new CustomEvent('pick', { bubbles: true, detail: d }));
});
}
{
const slide = r => {
  r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%');
  const o = $('output', r.closest('.u-slider')); if (o) o.textContent = r.value + (r.dataset.unit || '');
};
each('.u-slider input', slide);
on('input', '.u-slider input', slide);
}
{
const edge = (s, v) => { const [a, b] = $$('button', s); a.disabled = v <= +(s.dataset.min ?? 0); b.disabled = v >= +(s.dataset.max ?? 99) };
each('.u-stepper', s => edge(s, +$('output', s).textContent));
on('click', '.u-stepper button', b => {
  const s = b.closest('.u-stepper'), o = $('output', s), v = +o.textContent + (b === $('button', s) ? -1 : 1);
  o.textContent = v; edge(s, v); s.dispatchEvent(new CustomEvent('pick', { bubbles: true, detail: v }));
});
}
{
/* 움직이는 표시를 고른 자리에 맞춘다 */
const place = t => {
  const b = $('[aria-selected=true]', t); if (!b?.offsetWidth) return;
  t.style.setProperty('--x', b.offsetLeft + 'px'); t.style.setProperty('--w', b.offsetWidth + 'px');
  if (!t.classList.contains('u-moving')) requestAnimationFrame(() => t.classList.add('u-moving'));
};
each('.u-tabs,.u-segment', place);
on('click', ':is(.u-tabs,.u-segment) button', b => { const t = b.parentNode; $$('button', t).forEach(x => x.setAttribute('aria-selected', x === b)); place(t) });
on('keydown', ':is(.u-tabs,.u-segment) button', (b, e) => { const to = e.key === 'ArrowRight' ? b.nextElementSibling : e.key === 'ArrowLeft' ? b.previousElementSibling : 0; if (to) { to.focus(); to.click() } });
}
{
on('click', '.u-bottom-nav button', b => $$('button', b.parentNode).forEach(x => x === b ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
}
{
on('click', '.u-sidebar button', b => $$('button', b.parentNode).forEach(x => x === b ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
}
{
on('click', '.u-pagination button', b => {
  const L = $$('button:not([aria-label])', b.parentNode), i = L.findIndex(x => x.hasAttribute('aria-current')), k = L.includes(b) ? L.indexOf(b) : i + (b.matches(':first-child') ? -1 : 1);
  L.forEach((x, n) => n === Math.max(0, Math.min(L.length - 1, k)) ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
});
}
{
on('click', '.u-accordion>button', b => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'));
}
{
each('.u-swipe[data-peek]', x => x.scrollLeft = 99);
on('click', '.u-swipe>.u-row', r => { const w = r.parentNode; w.scrollTo({ left: w.scrollLeft > 10 ? 0 : 99, behavior: 'smooth' }) });
}
{
on('click', '[data-open]', b => document.getElementById(b.dataset.open)?.showModal());
on('click', 'dialog', (d, e) => { if (e.target === d || e.target.closest('[data-close]')) d.close() });
}
{
/* 펼친 메뉴 닫기. keep 이 들어 있는 메뉴는 둔다 */
UI.shut = keep => $$('.u-anchor>.u-menu:not([hidden])').forEach(m => { if (!keep || !m.parentNode.contains(keep)) { m.hidden = true; $('[data-menu]', m.parentNode)?.setAttribute('aria-expanded', 'false') } });
addEventListener('click', e => UI.shut(e.target), true);
on('click', '[data-menu]', b => { const m = $('.u-menu', b.parentNode); m.hidden = !m.hidden; b.setAttribute('aria-expanded', !m.hidden) });
on('click', '.u-anchor>.u-menu :is([data-close],button)', b => { if (b.matches('[data-close]') || b.parentNode.matches('.u-menu:not(.u-menu--panel)')) { const a = b.closest('.u-anchor'); UI.shut(); $('[data-menu]', a)?.focus() } });
on('keydown', '.u-anchor', (a, e) => {
  const m = $('.u-menu:not([hidden])', a); if (!m) return;
  if (e.key === 'Escape') { e.preventDefault(); UI.shut(); $('[data-menu]', a).focus() }
  if (/^Arrow(Up|Down)$/.test(e.key) && !$('.u-calendar', m)) { const L = $$('button,input', m), i = L.indexOf(document.activeElement); e.preventDefault(); L[(i + (e.key === 'ArrowDown' ? 1 : i < 0 ? 0 : -1) + L.length) % L.length]?.focus() }
});
}
{
UI.toast = (text, undo) => {
  $('.u-toast-pop')?.remove(); const t = Object.assign(document.createElement('div'), { className: 'u u-toast-pop' }); t.setAttribute('role', 'status');
  t.innerHTML = `<div class="u-toast"><span></span>${undo ? '<button type="button">되돌리기</button>' : ''}</div>`; $('span', t).textContent = text; document.body.append(t);
  const bye = () => { t.classList.add('u-toast-pop--out'); setTimeout(() => t.remove(), 300) };
  $('button', t)?.addEventListener('click', () => { undo(); bye() }); setTimeout(bye, undo ? 5000 : 2600);
};
on('click', '[data-toast]', b => UI.toast(b.dataset.toast));
}
{
on('click', '[data-dismiss]', b => b.closest('.u-notice').hidden = true);
}
  const start = () => UI.init();
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
  document.fonts?.ready.then(start); addEventListener('resize', start);
  return UI;
})();
