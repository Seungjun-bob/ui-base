---
name: 리스트
en: List
group: 보여 주기
since: 0.1.0
---

같은 종류가 위아래로 이어지는 것. 폰에서 제일 많이 쓴다.

## 쓸 때

- 한 줄에 이름 하나, 설명 하나, 오른쪽에 하나만.
- 눌러서 들어가면 오른쪽에 `u-icon--next`.

## 쓰지 않을 때

- 칸이 넷을 넘으면 웹에서는 [테이블](table.md).

## 예

### 예

```html full
<div class="u-list">
  <div class="u-row">
    <span class="u-row-text"><b>겨울 코트 세탁</b><small>12월 26일까지</small></span><span class="u-badge">사흘 뒤</span>
  </div>
  <div class="u-row">
    <span class="u-row-text"><b>치과 정기 검진</b><small>12월 30일 오전 10:00</small></span><i class="u-icon u-icon--next" aria-hidden="true"></i>
  </div>
  <div class="u-row">
    <span class="u-row-text"><b>자동차 검사</b><small>1월 8일까지</small></span><i class="u-icon u-icon--next" aria-hidden="true"></i>
  </div>
</div>
```

## 생김새

```css
.u-list{display:grid;width:100%;margin:0;padding:0;list-style:none}
.u-row{display:flex;align-items:center;gap:12px;width:100%;min-height:calc(var(--u-height) + 6px);padding:7px 0}
.u-row+.u-row{border-top:1px solid var(--u-line)}
.u-row b{font-weight:600}
.u-row>.u-icon{color:var(--u-gray)}
.u-row-text{flex:1;display:grid}
:where([data-list=none]) .u-list>.u-row{border:0}
:where([data-list=box]) .u-list{gap:8px}
:where([data-list=box]) .u-list>.u-row{padding:9px 14px;border:0;border-radius:var(--u-radius-card);box-shadow:inset 0 0 0 1px var(--u-line-card)}
```
