---
name: 스테퍼
en: Stepper, Quantity
group: 입력
since: 0.1.0
---

개수를 하나씩 더하고 뺀다.

## 쓸 때

- 장바구니 수량, 인원처럼 열 안쪽의 개수.
- 목록 한 줄의 오른쪽에 그대로 놓는다.

## 쓰지 않을 때

- 스무 개를 넘기기 쉬우면 숫자를 적는 [인풋](input.md).
- 정확하지 않아도 되는 값은 [슬라이더](slider.md).

## 동작과 접근성

- `data-min`, `data-max`를 적으면 끝에서 버튼이 저절로 꺼진다. 안 적으면 0부터 99까지.
- 바뀌면 `pick` 이벤트가 난다(`e.detail`이 개수). 코드로 바꿀 때는 `output`의 글자를 바꾸고 `UI.init()`.
- `role="group"`의 `aria-label`에 무엇의 개수인지 적는다.

## 예

### 기본

```html
<div class="u-stepper" role="group" aria-label="소금빵 개수" data-min="0" data-max="10">
  <button class="u-icon-btn u-icon-btn--line" type="button" aria-label="빼기"><i class="u-icon u-icon--minus" aria-hidden="true"></i></button>
  <output>2</output>
  <button class="u-icon-btn u-icon-btn--line" type="button" aria-label="더하기"><i class="u-icon u-icon--plus" aria-hidden="true"></i></button>
</div>
```

### 더 뺄 수 없을 때

```html look
<div class="u-stepper" role="group" aria-label="바게트 개수" data-min="0" data-max="10">
  <button class="u-icon-btn u-icon-btn--line" type="button" aria-label="빼기" disabled><i class="u-icon u-icon--minus" aria-hidden="true"></i></button>
  <output>0</output>
  <button class="u-icon-btn u-icon-btn--line" type="button" aria-label="더하기"><i class="u-icon u-icon--plus" aria-hidden="true"></i></button>
</div>
```

## 생김새

```css
.u-stepper{display:inline-flex;align-items:center;gap:4px;flex:none}
.u-stepper output{min-width:28px;text-align:center;font-weight:700;font-variant-numeric:tabular-nums}
```

## 움직이는 코드

```js
const edge = (s, v) => { const [a, b] = $$('button', s); a.disabled = v <= +(s.dataset.min ?? 0); b.disabled = v >= +(s.dataset.max ?? 99) };
each('.u-stepper', s => edge(s, +$('output', s).textContent));
on('click', '.u-stepper button', b => {
  const s = b.closest('.u-stepper'), o = $('output', s), v = +o.textContent + (b === $('button', s) ? -1 : 1);
  o.textContent = v; edge(s, v); s.dispatchEvent(new CustomEvent('pick', { bubbles: true, detail: v }));
});
```
