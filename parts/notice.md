---
name: 알림 상자
en: Alert, Callout
group: 상태와 알림
since: 0.1.0
---

그 자리에서 알아야 하는 것.

## 쓸 때

- 무엇이 일어났는지 굵게, 어떻게 하면 되는지 이어서.
- `--error`는 막힌 것, `--warn`은 곧 막힐 것, `--done`은 끝난 것.

## 쓰지 않을 때

- 노랑, 분홍, 초록 상자를 줄줄이 쌓지 않는다. 색은 굵은 글자에만.
- 왼쪽에 색 줄을 긋지 않는다.

## 예

### 예

```html full
<div class="u-stack">
  <p class="u-notice"><span>하루 전까지 바꿀 수 있습니다.</span></p>
  <p class="u-notice u-notice--warn"><b>곧 마감</b><span>오늘은 오후 6시에 문을 닫습니다.</span></p>
  <p class="u-notice u-notice--error"><b>결제 안 됨</b><span>카드 한도를 확인해 주세요.</span></p>
  <div class="u-notice u-notice--done">
    <b>예약됨</b><span>12월 26일 오후 2:30</span><button class="u-icon-btn" type="button" aria-label="닫기" data-dismiss><i class="u-icon u-icon--x" aria-hidden="true"></i></button>
  </div>
</div>
```

## 생김새

```css
.u-notice{display:flex;gap:4px 10px;width:100%;padding:11px 14px;border-radius:var(--u-radius-field);background:var(--u-fill);color:var(--u-ink)}
.u-notice b{flex:none;font-weight:700}
.u-notice>span{flex:1}
.u-notice--error b{color:var(--u-danger)}
.u-notice--warn b{color:#8a5a00}
.u-notice--done b{color:#0e6039}
.u-notice .u-icon-btn{width:28px;height:28px;margin:-4px -6px -4px 0}
```

## 움직이는 코드

```js
on('click', '[data-dismiss]', b => b.closest('.u-notice').hidden = true);
```
