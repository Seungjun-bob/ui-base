---
name: 헤더
en: Header, Global Navigation
group: 이동
on: web
wide: true
since: 0.1.0
---

웹 화면 맨 위. 로고, 갈 곳, 로그인.

## 쓸 때

- 갈 곳은 다섯 개까지.
- 지금 있는 곳에 `aria-current="page"`.

## 쓰지 않을 때

- 앱 화면 위쪽은 [상단 바](top-bar.md).

## 동작과 접근성

- 폰 너비(600px)에서는 갈 곳이 메뉴 버튼 하나로 접힌다.

## 예

### 예

```html wide
<header class="u-header">
  <strong>로고</strong><a href="#" aria-current="page">가게 찾기</a><a href="#">내 예약</a><a href="#">자주 묻는 질문</a><span class="u-line"><button class="u-btn u-btn--text u-btn--sm" type="button">로그인</button>
  <button class="u-btn u-btn--sm" type="button">가게 등록</button>
  </span>
  <div class="u-anchor u-anchor--inline u-header-menu">
    <button class="u-icon-btn" type="button" aria-label="메뉴" data-menu aria-expanded="false"><i class="u-icon u-icon--menu" aria-hidden="true"></i></button>
    <div class="u-menu" hidden>
      <button type="button">가게 찾기</button>
      <button type="button">내 예약</button>
      <button type="button">자주 묻는 질문</button>
      <hr>
      <button type="button">로그인</button>
    </div>
  </div>
</header>
```

## 생김새

```css
.u-header{display:flex;align-items:center;gap:22px;width:100%;min-height:calc(var(--u-height) + 18px);padding:0 20px;background:#fff;border-bottom:1px solid var(--u-line)}
.u-header strong{font-size:calc(var(--u-text) + 3px);letter-spacing:-.02em}
.u-header>a{color:var(--u-ink-2);text-decoration:none;white-space:nowrap}
.u-header>a:hover{text-decoration:underline}
.u-header>[aria-current]{color:var(--u-ink);font-weight:700}
.u-header>.u-line{margin-left:auto;flex-wrap:nowrap}
.u-header-menu{display:none!important}
.u-header-menu>.u-menu{left:auto!important;right:0;transform-origin:80% 0}
@media(max-width:600px){.u-header{justify-content:space-between}.u-header>:is(a,.u-line){display:none}.u-header-menu{display:grid!important}}
```
