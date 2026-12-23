---
name: 칩
en: Chip, Filter
group: 입력
wide: true
since: 0.1.0
---

짧은 말 가운데 고르거나 거른다.

## 쓸 때

- 메뉴, 시간, 지역처럼 서너 글자짜리.
- 한 줄을 넘으면 옆으로 밀게 하지 말고 줄을 바꾼다.

## 쓰지 않을 때

- 그냥 꾸미려고 붙이지 않는다. 안 눌리는 것은 [배지](badge.md).

## 동작과 접근성

- 마감된 시간처럼 못 고르는 것은 지우지 말고 `disabled`.
- 하나만 고르면 `type="radio"`, 여러 개면 `type="checkbox"`.

## 예

### 예

```html full
<div class="u-chips" role="group">
  <label><input type="radio" name="chip" checked><span>전체</span></label>
  <label><input type="radio" name="chip"><span>커트</span></label>
  <label><input type="radio" name="chip"><span>펌</span></label>
  <label><input type="radio" name="chip"><span>염색</span></label>
  <label><input type="radio" name="chip" disabled><span>드라이</span></label>
</div>
```

## 생김새

```css
.u-chips{display:flex;flex-wrap:wrap;gap:8px;width:100%}
.u-chips label{position:relative;flex:none;cursor:pointer}
.u-chips input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.u-chips span{display:grid;place-items:center;min-height:calc(var(--u-height) - 6px);padding:0 14px;border-radius:var(--u-radius-chip);background:#fff;box-shadow:inset 0 0 0 1px #b0b0b0;transition:background var(--u-fast),color var(--u-fast)}
.u-chips :checked+span{background:var(--u-main);color:var(--u-on-main);box-shadow:none;font-weight:600}
.u-chips :disabled+span{background:var(--u-fill);color:#6f6f6f;box-shadow:none;cursor:not-allowed}
.u-chips :focus-visible+span{outline:2px solid var(--u-ink);outline-offset:2px}
```
