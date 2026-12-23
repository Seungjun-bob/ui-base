---
name: 아바타
en: Avatar
group: 보여 주기
since: 0.1.0
---

사람을 나타내는 동그란 사진이나 이름 글자.

## 쓸 때

- 사진이 없으면 성을 뺀 이름.

## 쓰지 않을 때

- 사람이 아닌 것에는 쓰지 않는다.
- 있지도 않은 "함께하는 사람들" 줄을 만들지 않는다.

## 예

### 예

```html full
<div class="u-line"><span class="u-avatar u-avatar--lg">하늘</span><span class="u-avatar">도윤</span><span class="u-avatar u-avatar--sm">세</span></div>
```

## 생김새

```css
.u-avatar{display:inline-grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%;background:var(--u-soft);color:var(--u-on-soft);font-weight:600;overflow:hidden}
.u-avatar--lg{width:56px;height:56px;font-size:calc(var(--u-text) + 3px)}
.u-avatar--sm{width:28px;height:28px;font-size:12px}
.u-avatar img{width:100%;height:100%;object-fit:cover}
```
