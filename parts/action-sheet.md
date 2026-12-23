---
name: 액션시트
en: Action Sheet
group: 띄우기
on: app
since: 0.1.0
---

한 가지에 할 수 있는 일을 아래에 모아 보여 준다.

## 쓸 때

- 더 보기를 눌렀을 때. 셋에서 다섯.
- 지우기는 맨 아래, 빨간 글씨.

## 쓰지 않을 때

- 하나뿐이면 바로 버튼으로 둔다.

## 예

### 예

```html full look=bottom
<section class="u-action-sheet">
  <div>
    <button type="button" data-close>수정</button>
    <button type="button" data-close>공유</button>
    <button type="button" class="u-danger" data-close>삭제</button>
  </div>
  <button type="button" data-close>취소</button>
</section>
```

### 예

```html
<button class="u-btn u-btn--sub" type="button" data-open="d-acts">액션시트 열기</button>
<dialog class="u-dialog u-dialog--sheet" id="d-acts">
  <section class="u-action-sheet">
    <div>
      <button type="button" data-close>수정</button>
      <button type="button" data-close>공유</button>
      <button type="button" class="u-danger" data-close>삭제</button>
    </div>
    <button type="button" data-close>취소</button>
  </section>
</dialog>
```

## 생김새

```css
.u-action-sheet{display:grid;gap:8px;padding:0 12px calc(12px + env(safe-area-inset-bottom))}
.u-action-sheet>div{display:grid;border-radius:var(--u-radius-lg);background:#fff;overflow:hidden}
.u-action-sheet button{min-height:calc(var(--u-height) + 6px);border:0;background:#fff;color:var(--u-ink)}
.u-action-sheet>div button+button{border-top:1px solid var(--u-line)}
.u-action-sheet .u-danger{color:var(--u-danger)}
.u-action-sheet>button{border-radius:var(--u-radius-lg);font-weight:700}
```
