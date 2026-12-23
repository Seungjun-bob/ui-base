---
name: 사이드바
en: Sidebar
group: 이동
on: web
since: 0.1.0
---

일하는 화면 옆에 늘 있는 메뉴.

## 쓸 때

- 관리자, 업무 도구.

## 쓰지 않을 때

- 손님이 보는 화면은 [헤더](header.md).

## 예

### 예

```html
<nav class="u-sidebar" aria-label="옆 메뉴">
  <button type="button"><i class="u-icon u-icon--home" aria-hidden="true"></i>오늘</button>
  <button type="button" aria-current="page"><i class="u-icon u-icon--cal" aria-hidden="true"></i>예약</button>
  <button type="button"><i class="u-icon u-icon--me" aria-hidden="true"></i>손님</button>
  <button type="button"><i class="u-icon u-icon--bell" aria-hidden="true"></i>알림</button>
</nav>
```

## 생김새

```css
.u-sidebar{display:grid;align-content:start;gap:2px;width:190px}
.u-sidebar button{display:flex;align-items:center;gap:10px;min-height:calc(var(--u-height) - 4px);padding:0 10px;border:0;border-radius:var(--u-radius-field);background:none;color:var(--u-ink-2);text-align:left}
.u-sidebar button:hover{background:var(--u-fill)}
.u-sidebar [aria-current]{background:var(--u-soft)!important;color:var(--u-on-soft);font-weight:700}
```

## 움직이는 코드

```js
on('click', '.u-sidebar button', b => $$('button', b.parentNode).forEach(x => x === b ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
```
