---
name: 탭
en: Tabs
group: 이동
since: 0.1.0
---

한 화면 안에서 내용을 바꾼다.

## 쓸 때

- 서로 다른 내용 둘에서 다섯.

## 쓰지 않을 때

- 차례대로 해야 하는 일에는 쓰지 않는다.
- 앱의 큰 갈래는 [하단 탭](bottom-nav.md).

## 동작과 접근성

- 고른 것은 `aria-selected="true"`. 표시 줄이 그 자리로 미끄러진다.
- 좌우 화살표로 옮긴다.

## 예

### 예

```html full
<div class="u-tabs" role="tablist">
  <button type="button" role="tab" aria-selected="true">예약</button>
  <button type="button" role="tab" aria-selected="false">지난 예약</button>
  <button type="button" role="tab" aria-selected="false">취소</button>
</div>
```

## 생김새

```css
.u-tabs{position:relative;display:flex;gap:20px;width:100%;box-shadow:inset 0 -1px var(--u-line)}
.u-tabs button{position:relative;min-height:var(--u-height);padding:0;border:0;background:none;font-weight:600;color:var(--u-gray);white-space:nowrap;transition:color var(--u-fast)}
.u-tabs [aria-selected=true]{color:var(--u-ink);box-shadow:inset 0 -2px var(--u-main)}
.u-tabs.u-moving [aria-selected=true]{background:none;box-shadow:none}
.u-tabs.u-moving::before{content:"";position:absolute;left:0;bottom:0;width:var(--w);height:2px;background:var(--u-main);transform:translateX(var(--x));transition:transform var(--u-slow) var(--u-ease),width var(--u-slow) var(--u-ease)}
:where([data-tab=pill]) .u-tabs{gap:4px;box-shadow:none}
:where([data-tab=pill]) .u-tabs button{padding:0 14px}
:where([data-tab=pill]) .u-tabs.u-moving::before{top:2px;height:auto;bottom:2px;border-radius:var(--u-radius);background:#e9e9e9}
:where([data-tab=dark]) .u-tabs{gap:6px;box-shadow:none}
:where([data-tab=dark]) .u-tabs button{min-height:calc(var(--u-height) - 4px);padding:0 14px}
:where([data-tab=dark]) .u-tabs [aria-selected=true]{color:var(--u-on-main)}
:where([data-tab=dark]) .u-tabs.u-moving::before{top:0;height:100%;border-radius:var(--u-radius)}
```

## 움직이는 코드

```js
/* 움직이는 표시를 고른 자리에 맞춘다 */
const place = t => {
  const b = $('[aria-selected=true]', t); if (!b?.offsetWidth) return;
  t.style.setProperty('--x', b.offsetLeft + 'px'); t.style.setProperty('--w', b.offsetWidth + 'px');
  if (!t.classList.contains('u-moving')) requestAnimationFrame(() => t.classList.add('u-moving'));
};
each('.u-tabs,.u-segment', place);
on('click', ':is(.u-tabs,.u-segment) button', b => { const t = b.parentNode; $$('button', t).forEach(x => x.setAttribute('aria-selected', x === b)); place(t) });
on('keydown', ':is(.u-tabs,.u-segment) button', (b, e) => { const to = e.key === 'ArrowRight' ? b.nextElementSibling : e.key === 'ArrowLeft' ? b.previousElementSibling : 0; if (to) { to.focus(); to.click() } });
```
