---
name: 드로어
en: Drawer, Side Panel
group: 띄우기
on: web
since: 0.1.0
---

옆에서 나오는 창. 웹에서 목록을 둔 채 거르거나 고칠 때.

## 쓸 때

- 고칠 칸이 서너 개를 넘어 모달이 좁을 때.

## 쓰지 않을 때

- 모바일은 [바텀시트](bottom-sheet.md).

## 예

### 예

```html full look=right
<section class="u-drawer">
  <h4>거르기</h4>
  <label class="u-check"><input type="checkbox" name="drawer" checked><span>지금 여는 곳</span></label>
  <label class="u-check"><input type="checkbox" name="drawer"><span>주차되는 곳</span></label>
  <label class="u-check"><input type="checkbox" name="drawer"><span>예약되는 곳</span></label>
  <button class="u-btn u-full" type="button" data-close>12곳 보기</button>
</section>
```

### 예

```html
<button class="u-btn u-btn--sub" type="button" data-open="d-drawer">드로어 열기</button>
<dialog class="u-dialog u-dialog--drawer" id="d-drawer">
  <section class="u-drawer">
    <h4>거르기</h4>
    <label class="u-check"><input type="checkbox" name="drawer" checked><span>지금 여는 곳</span></label>
    <label class="u-check"><input type="checkbox" name="drawer"><span>주차되는 곳</span></label>
    <label class="u-check"><input type="checkbox" name="drawer"><span>예약되는 곳</span></label>
    <button class="u-btn u-full" type="button" data-close>12곳 보기</button>
  </section>
</dialog>
```

## 생김새

```css
.u-dialog--drawer{width:min(320px,86vw);height:100dvh;margin:0 0 0 auto;opacity:1;transform:translateX(102%)}
.u-dialog--drawer[open]{transform:none;@starting-style{opacity:1;transform:translateX(102%)}}
.u-drawer{display:flex;flex-direction:column;gap:2px;width:100%;height:100%;padding:20px;background:#fff}
.u-drawer .u-btn{margin-top:auto}
```
