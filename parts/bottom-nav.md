---
name: 하단 탭
en: Bottom Navigation, Tab Bar
group: 이동
on: app
since: 0.1.0
---

앱의 큰 갈래를 옮겨 다닌다.

## 쓸 때

- 셋에서 다섯 개. 늘 같은 자리에 둔다.
- 아이콘 아래에 글자를 꼭 붙인다.

## 쓰지 않을 때

- 웹에는 쓰지 않는다. [헤더](header.md)나 [사이드바](sidebar.md).

## 동작과 접근성

- 아이폰 아래쪽 막대 자리(`safe-area-inset-bottom`)를 비운다.

## 예

### 예

```html full
<nav class="u-bottom-nav" aria-label="하단 탭">
  <button type="button" aria-current="page"><i class="u-icon u-icon--home" aria-hidden="true"></i>홈</button>
  <button type="button"><i class="u-icon u-icon--find" aria-hidden="true"></i>찾기</button>
  <button type="button"><i class="u-icon u-icon--cal" aria-hidden="true"></i>예약</button>
  <button type="button"><i class="u-icon u-icon--me" aria-hidden="true"></i>내 정보</button>
</nav>
```

## 생김새

```css
.u-bottom-nav{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;width:100%;padding:6px 0 calc(8px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--u-line)}
.u-bottom-nav button{display:grid;justify-items:center;align-content:center;gap:1px;min-height:48px;padding:0;border:0;background:none;color:#6b6b6b;font-size:12px;font-weight:500}
.u-bottom-nav [aria-current]{color:var(--u-on-soft);font-weight:700}
```

## 움직이는 코드

```js
on('click', '.u-bottom-nav button', b => $$('button', b.parentNode).forEach(x => x === b ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
```
