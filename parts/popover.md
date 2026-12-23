---
name: 팝오버
en: Popover
group: 띄우기
since: 0.1.0
---

버튼 옆에 작은 칸이 떠서 그 자리에서 고른다.

## 쓸 때

- 고를 것이 한두 가지일 때.

## 쓰지 않을 때

- 칸이 셋을 넘으면 웹은 [드로어](drawer.md), 모바일은 [바텀시트](bottom-sheet.md).

## 예

### 눌러서 열기

```html
<div class="u-anchor u-anchor--inline">
  <button class="u-btn u-btn--sub" type="button" data-menu aria-expanded="false"><i class="u-icon u-icon--filter" aria-hidden="true"></i>거르기</button>
  <div class="u-menu u-menu--panel" hidden>
    <b>몇 명이 가나요?</b>
    <div class="u-chips" role="group">
      <label><input type="radio" name="popover"><span>1명</span></label>
      <label><input type="radio" name="popover" checked><span>2명</span></label>
      <label><input type="radio" name="popover"><span>3명</span></label>
    </div>
    <button class="u-btn u-full" type="button" data-close>적용</button>
  </div>
</div>
```

### 열린 모습

```html look
<div class="u-menu u-menu--panel">
  <b>몇 명이 가나요?</b>
  <div class="u-chips" role="group">
    <label><input type="radio" name="popover"><span>1명</span></label>
    <label><input type="radio" name="popover" checked><span>2명</span></label>
    <label><input type="radio" name="popover"><span>3명</span></label>
  </div>
  <button class="u-btn u-full" type="button">적용</button>
</div>
```

## 생김새

```css
.u-menu.u-menu--panel{gap:12px;width:max-content;padding:14px}
```
