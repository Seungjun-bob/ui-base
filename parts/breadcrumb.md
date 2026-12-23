---
name: 브레드크럼
en: Breadcrumb
group: 이동
on: web
since: 0.1.0
---

지금 어디 안에 있는지.

## 쓸 때

- 세 단계가 넘는 웹 화면.

## 쓰지 않을 때

- 두 단계면 뒤로 가기로 충분하다.

## 예

### 예

```html full
<nav class="u-breadcrumb" aria-label="지금 위치">
  <a href="#">가게 찾기</a><i class="u-icon u-icon--next" aria-hidden="true"></i><a href="#">마포구</a><i class="u-icon u-icon--next" aria-hidden="true"></i><span aria-current="page">연남점</span>
</nav>
```

## 생김새

```css
.u-breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.u-breadcrumb a{color:var(--u-ink-2);text-decoration:none}
.u-breadcrumb a:hover{text-decoration:underline}
.u-breadcrumb [aria-current]{font-weight:600}
.u-breadcrumb .u-icon{width:14px;height:14px;color:#8a8a8a}
```
