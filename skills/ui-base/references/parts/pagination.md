---
name: 페이지네이션
en: Pagination
group: 이동
on: web
since: 0.1.0
---

긴 목록을 쪽으로 나눠 넘긴다.

## 쓸 때

- 표나 게시판처럼 "몇 쪽에 있었는지"가 필요한 웹 목록.

## 쓰지 않을 때

- 모바일 목록은 내려가며 이어서 보여 준다.

## 예

### 예

```html
<nav class="u-pagination" aria-label="쪽 번호">
  <button class="u-icon-btn" type="button" aria-label="앞으로"><i class="u-icon u-icon--back" aria-hidden="true"></i></button>
  <button type="button" aria-current="page">1</button>
  <button type="button">2</button>
  <button type="button">3</button>
  <button type="button">4</button>
  <button type="button">5</button>
  <button class="u-icon-btn" type="button" aria-label="뒤로"><i class="u-icon u-icon--next" aria-hidden="true"></i></button>
</nav>
```

## 생김새

```css
.u-pagination{display:flex;flex-wrap:wrap;gap:2px;align-items:center}
.u-pagination button{min-width:calc(var(--u-height) - 4px);height:calc(var(--u-height) - 4px);padding:0;border:0;border-radius:min(var(--u-radius),99px);background:none;font-variant-numeric:tabular-nums;transition:background var(--u-fast)}
.u-pagination button:hover{background:var(--u-fill)}
.u-pagination [aria-current]{background:var(--u-main)!important;color:var(--u-on-main);font-weight:600}
```

## 움직이는 코드

```js
on('click', '.u-pagination button', b => {
  const L = $$('button:not([aria-label])', b.parentNode), i = L.findIndex(x => x.hasAttribute('aria-current')), k = L.includes(b) ? L.indexOf(b) : i + (b.matches(':first-child') ? -1 : 1);
  L.forEach((x, n) => n === Math.max(0, Math.min(L.length - 1, k)) ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
});
```
