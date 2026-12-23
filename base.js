/* 컴포넌트의 동작. class="u" 안에서만 움직인다. 나중에 넣은 HTML에는 UI.init(그 요소)를 한 번 부른다 */
const UI = (() => {
  const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
  const jobs = [], each = (sel, fn) => jobs.push([sel, fn]);
  const on = (type, sel, fn) => document.addEventListener(type, e => { const t = e.target.closest?.(sel); if (t?.closest('.u')) fn(t, e) });
  const UI = { init: (root = document) => jobs.forEach(([sel, fn]) => $$(sel, root).forEach(x => x.closest('.u') && fn(x))) };
  /*PARTS*/
  const start = () => UI.init();
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
  document.fonts?.ready.then(start); addEventListener('resize', start);
  return UI;
})();
