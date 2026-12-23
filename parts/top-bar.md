---
name: 상단 바
en: Top Navigation, App Bar
group: 이동
on: app
since: 0.1.0
---

앱 화면 맨 위. 뒤로 가기와 화면 이름.

## 쓸 때

- 안쪽 화면은 가운데 이름, 첫 화면은 왼쪽 큰 이름(`u-top-bar--home`).

## 쓰지 않을 때

- 웹은 [헤더](header.md).

## 예

### 안쪽 화면

```html full
<header class="u-top-bar">
  <button class="u-icon-btn" type="button" aria-label="뒤로"><i class="u-icon u-icon--back" aria-hidden="true"></i></button>
  <strong>예약 정보</strong><span></span>
</header>
```

### 첫 화면

```html full
<header class="u-top-bar u-top-bar--home">
  <strong>안녕하세요</strong><button class="u-icon-btn" type="button" aria-label="알림"><i class="u-icon u-icon--bell" aria-hidden="true"></i></button>
</header>
```

## 생김새

```css
.u-top-bar{display:grid;grid-template-columns:max(44px,var(--u-height) - 4px) 1fr max(44px,var(--u-height) - 4px);align-items:center;width:100%;min-height:calc(var(--u-height) + 8px);padding:0 6px;background:#fff}
.u-top-bar strong{text-align:center;font-size:calc(var(--u-text) + 1px)}
.u-top-bar--home{grid-template-columns:1fr max(44px,var(--u-height) - 4px);padding:0 10px 0 20px}
.u-top-bar--home strong{text-align:left;font-size:calc(var(--u-text) + 7px);letter-spacing:-.02em}
```
