---
name: 구분선
en: Divider, Separator
group: 보여 주기
wide: true
since: 0.1.0
---

내용을 나눈다.

## 쓸 때

- 간격만으로 안 나뉠 때.
- 폰에서 큰 덩어리를 나눌 때는 `u-divider--thick`.

## 쓰지 않을 때

- 제목마다 긋지 않는다.

## 예

### 선

```html half
<hr class="u-divider">
```

### 글과 같이

```html half
<div class="u-divider-text">또는</div>
```

### 굵은 면

```html half
<hr class="u-divider u-divider--thick">
```

## 생김새

```css
.u-divider{width:100%;margin:0;border:0;border-top:1px solid var(--u-line)}
.u-divider--thick{border-top:8px solid var(--u-fill)}
.u-divider-text{display:flex;align-items:center;gap:12px;width:100%;color:var(--u-gray);font-size:var(--u-text-sm)}
.u-divider-text::before,.u-divider-text::after{content:"";flex:1;border-top:1px solid var(--u-line)}
```
