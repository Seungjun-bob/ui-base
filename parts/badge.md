---
name: 배지
en: Badge, Tag
group: 보여 주기
since: 0.1.0
---

상태나 갈래를 짧게 적은 표시. 눌리지 않는다.

## 쓸 때

- 한 줄에 하나. 두세 글자에서 다섯 글자.

## 쓰지 않을 때

- 제목 위에 장식으로 얹지 않는다.
- 모든 줄에 붙을 것이면 배지 말고 글자로.

## 예

### 예

```html full
<div class="u-line">
  <span class="u-badge">예약됨</span><span class="u-badge u-badge--solid">사흘 뒤</span><span class="u-badge u-badge--line">다녀옴</span><span class="u-badge u-badge--danger">오늘까지</span>
</div>
```

## 생김새

```css
.u-badge{display:inline-flex;align-items:center;min-height:24px;padding:0 7px;border-radius:min(calc(var(--u-radius)*.4),8px);background:var(--u-fill);color:var(--u-ink);font-size:var(--u-text-sm);font-weight:600;white-space:nowrap}
.u-badge--solid{background:var(--u-main);color:var(--u-on-main)}
.u-badge--line{background:none;box-shadow:inset 0 0 0 1px #b0b0b0}
.u-badge--danger{background:var(--u-danger);color:#fff}
```
