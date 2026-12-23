---
name: 세그먼트
en: Segmented Control
group: 입력
needs: tabs
since: 0.1.0
---

같은 내용을 보는 방법을 바꾼다.

## 쓸 때

- 하루, 한 주, 한 달처럼 둘에서 넷.

## 쓰지 않을 때

- 내용이 아예 달라지면 [탭](tabs.md).

## 예

### 예

```html full
<div class="u-segment" role="tablist">
  <button type="button" role="tab" aria-selected="true">하루</button>
  <button type="button" role="tab" aria-selected="false">한 주</button>
  <button type="button" role="tab" aria-selected="false">한 달</button>
</div>
```

## 생김새

```css
.u-segment{position:relative;display:flex;gap:2px;width:100%;padding:3px;border-radius:var(--u-radius);background:#e9e9e9}
.u-segment button{position:relative;flex:1;min-height:calc(var(--u-height) - 6px);padding:0;border:0;border-radius:max(calc(var(--u-radius) - 3px),0px);background:none;font-weight:600;color:var(--u-ink-2);white-space:nowrap}
.u-segment [aria-selected=true]{background:#fff;color:var(--u-ink)}
.u-segment.u-moving [aria-selected=true]{background:none}
.u-segment.u-moving::before{content:"";position:absolute;left:0;top:3px;bottom:3px;width:var(--w);background:#fff;border-radius:max(calc(var(--u-radius) - 3px),0px);transform:translateX(var(--x));transition:transform var(--u-slow) var(--u-ease),width var(--u-slow) var(--u-ease)}
```
