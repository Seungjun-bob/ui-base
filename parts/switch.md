---
name: 스위치
en: Switch, Toggle
group: 입력
since: 0.1.0
---

누르는 순간 켜지고 꺼진다.

## 쓸 때

- 알림, 자동 저장처럼 바로 적용되는 설정.

## 쓰지 않을 때

- 저장 버튼이 따로 있으면 [체크박스](checkbox.md).

## 동작과 접근성

- `role="switch"`와 `aria-label`을 넣는다. 꺼졌을 때 무슨 일이 생기는지는 줄 글에 적는다.

## 예

### 예

```html full
<div class="u-row">
  <span class="u-row-text"><b>예약 알림</b><small>하루 전에 보냅니다</small></span><input class="u-switch" type="checkbox" role="switch" aria-label="예약 알림" checked>
</div>
<div class="u-row">
  <span class="u-row-text"><b>할인 소식</b></span><input class="u-switch" type="checkbox" role="switch" aria-label="할인 소식">
</div>
```

## 생김새

```css
.u-switch{appearance:none;flex:none;position:relative;width:42px;height:26px;margin:0;border-radius:99px;background:#a8a8a8;cursor:pointer;transition:background var(--u-mid)}
.u-switch::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform var(--u-mid) var(--u-ease)}
.u-switch:checked{background:var(--u-main)}
.u-switch:checked::after{transform:translateX(16px)}
```
