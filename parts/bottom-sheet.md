---
name: 바텀시트
en: Bottom Sheet
group: 띄우기
on: app
since: 0.1.0
---

아래에서 올라오는 창. 모바일에서 고르거나 적을 때.

## 쓸 때

- 하던 화면을 보면서 하나만 정할 때.

## 쓰지 않을 때

- 화면을 거의 다 덮을 만큼 길면 새 화면으로 만든다.

## 예

### 예

```html full look=bottom
<section class="u-sheet">
  <h4>몇 시에 갈까요?</h4>
  <div class="u-chips" role="group">
    <label><input type="radio" name="sheet"><span>1:00</span></label>
    <label><input type="radio" name="sheet" checked><span>2:30</span></label>
    <label><input type="radio" name="sheet"><span>4:30</span></label>
  </div>
  <button class="u-btn u-full" type="button" data-close>이 시간으로</button>
</section>
```

### 예

```html
<button class="u-btn u-btn--sub" type="button" data-open="d-sheet">바텀시트 열기</button>
<dialog class="u-dialog u-dialog--sheet" id="d-sheet">
  <section class="u-sheet">
    <h4>몇 시에 갈까요?</h4>
    <div class="u-chips" role="group">
      <label><input type="radio" name="sheet"><span>1:00</span></label>
      <label><input type="radio" name="sheet" checked><span>2:30</span></label>
      <label><input type="radio" name="sheet"><span>4:30</span></label>
    </div>
    <button class="u-btn u-full" type="button" data-close>이 시간으로</button>
  </section>
</dialog>
```

## 생김새

```css
.u-dialog--sheet{width:min(420px,100vw);margin:auto auto 0;opacity:1;transform:translateY(102%)}
.u-dialog--sheet[open]{transform:none;@starting-style{opacity:1;transform:translateY(102%)}}
.u-sheet{display:grid;gap:14px;padding:24px 20px calc(20px + env(safe-area-inset-bottom));border-radius:var(--u-radius-lg) var(--u-radius-lg) 0 0;background:#fff}
```
