---
name: 드롭다운 메뉴
en: Dropdown Menu
group: 띄우기
since: 0.1.0
---

버튼 아래로 할 일이 펼쳐진다.

## 쓸 때

- 자주 안 쓰는 일을 모을 때.
- 지우기는 선으로 나눠 맨 아래에.

## 쓰지 않을 때

- 값을 고르는 것이면 [셀렉트박스](select.md).

## 동작과 접근성

- `u-anchor` 안에 여는 버튼(`data-menu`)과 `u-menu`를 같이 둔다.
- 바깥을 누르거나 Esc로 닫히고, 화살표로 옮긴다.

## 예

### 눌러서 열기

```html
<div class="u-anchor u-anchor--inline">
  <button class="u-icon-btn u-icon-btn--line" type="button" aria-label="더 보기" data-menu aria-expanded="false"><i class="u-icon u-icon--more" aria-hidden="true"></i></button>
  <div class="u-menu" hidden>
    <button type="button">수정</button>
    <button type="button">공유</button>
    <button type="button">복제</button>
    <hr>
    <button type="button" class="u-danger">삭제</button>
  </div>
</div>
```

### 열린 모습

```html look
<div class="u-menu">
  <button type="button">수정</button>
  <button type="button">공유</button>
  <button type="button">복제</button>
  <hr>
  <button type="button" class="u-danger">삭제</button>
</div>
```

## 생김새

```css
.u-anchor{position:relative;display:grid;width:100%}
.u-anchor--inline{width:max-content}
.u-menu{display:grid;width:180px;padding:5px;border-radius:min(var(--u-radius),16px);background:#fff;color:var(--u-ink);font-size:var(--u-text);font-weight:400;box-shadow:var(--u-shadow);transform-origin:20% 0;transition:opacity var(--u-mid),transform var(--u-mid) var(--u-ease),display var(--u-mid) allow-discrete}
.u-menu.u-menu--open{width:100%}
.u-anchor>.u-menu{position:absolute;top:calc(100% + 4px);left:0;z-index:3;width:100%;margin:0}
.u-anchor--inline>.u-menu{width:max-content;min-width:172px}
.u-anchor>.u-menu[hidden]{display:none;opacity:0;transform:scale(.95) translateY(-4px)}
.u-anchor>.u-menu:not([hidden]){@starting-style{opacity:0;transform:scale(.95) translateY(-4px)}}
.u-menu:not(.u-menu--panel)>button{min-height:calc(var(--u-height) - 6px);padding:0 10px;border:0;border-radius:max(calc(min(var(--u-radius),16px) - 5px),0px);background:none;text-align:left}
.u-menu:not(.u-menu--panel)>:is(button:hover,[aria-selected=true]){background:var(--u-fill)}
.u-menu>.u-danger{color:var(--u-danger)}
.u-menu>hr{margin:4px 6px;border:0;border-top:1px solid var(--u-line)}
```

## 움직이는 코드

```js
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
```
