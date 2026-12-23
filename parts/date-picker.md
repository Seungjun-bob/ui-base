---
name: 날짜 선택
en: Date Picker, Calendar
group: 입력
wide: true
since: 0.1.0
---

달력에서 날을 고른다.

## 쓸 때

- 예약처럼 요일이 중요한 날짜.

## 쓰지 않을 때

- 생년월일은 숫자로 적게 한다. 달을 수십 번 넘겨야 한다.

## 동작과 접근성

- 고르면 `pick` 이벤트가 난다(`e.detail`이 고른 날).
- 고를 수 있는 날은 `data-min="+1" data-max="+14"`처럼 적는다. 날짜(`2027-01-05`)로 적어도 된다.
- 오늘은 밑줄, 일요일은 빨간 글씨.

## 예

### 누르면 달력

```html half web
<div class="u-field" role="group" aria-label="날짜">
  날짜
  <div class="u-anchor">
    <button type="button" class="u-input u-input--picker" data-menu aria-expanded="false"><span data-day="+3"></span></button>
    <div class="u-menu u-menu--calendar" hidden>
      <div class="u-calendar" data-day="+3" data-min="+0"></div>
    </div>
  </div>
</div>
```

### 달력

```html half look web
<div class="u-calendar" data-day="+3" data-min="+0"></div>
```

### 누르면 달력

```html half app
<div class="u-field" role="group" aria-label="날짜">
  날짜
  <div class="u-anchor">
    <button type="button" class="u-input u-input--picker" data-open="d-date"><span data-day="+3"></span></button>
    <dialog class="u-dialog u-dialog--sheet" id="d-date">
      <section class="u-sheet">
        <h4>날짜</h4>
        <div class="u-calendar" data-day="+3" data-min="+0"></div>
      </section>
    </dialog>
  </div>
</div>
```

### 달력

```html half look app
<div class="u-calendar" data-day="+3" data-min="+0"></div>
```

## 생김새

```css
.u-menu.u-menu--calendar{width:min(272px,100%);padding:10px}
.u-calendar{width:100%}
.u-calendar header{display:flex;justify-content:space-between;align-items:center}
.u-calendar header b{font-size:calc(var(--u-text) + 2px)}
.u-calendar>div{display:grid;grid-template-columns:repeat(7,1fr);justify-items:center;font-size:var(--u-text-sm)}
.u-calendar>div>i{font-style:normal;color:var(--u-gray);line-height:26px}
.u-calendar>div>i:first-child,.u-calendar .u-calendar__sun{color:var(--u-danger)}
.u-calendar>div button{width:min(100%,var(--u-height) - 4px);height:calc(var(--u-height) - 4px);padding:0;border:0;background:none;border-radius:min(var(--u-radius),50%)}
.u-calendar .u-calendar__now{text-decoration:underline;text-underline-offset:4px;font-weight:700}
.u-calendar>div button:disabled{color:#a8a8a8;cursor:not-allowed}
.u-calendar [aria-pressed]{background:var(--u-main);color:var(--u-on-main);font-weight:700}
```

## 움직이는 코드

```js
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
```
