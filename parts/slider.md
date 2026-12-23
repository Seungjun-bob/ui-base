---
name: 슬라이더
en: Slider
group: 입력
since: 0.1.0
---

정확하지 않아도 되는 숫자를 끌어서 고른다.

## 쓸 때

- 예산, 거리, 소리 크기처럼 어림잡는 값.
- 고른 값을 글자로 같이 보여 준다.

## 쓰지 않을 때

- 정확한 숫자가 필요하면 [인풋](input.md).

## 동작과 접근성

- `data-unit`에 적은 말이 값 뒤에 붙는다.
- 키보드 화살표로도 움직인다.

## 예

### 예

```html full
<div class="u-slider">
  <p><b>한 달 예산</b><output></output></p>
  <input type="range" min="10" max="100" value="40" data-unit="만원" aria-label="한 달 예산">
</div>
```

## 생김새

```css
.u-slider{display:grid;gap:8px;width:100%}
.u-slider p{display:flex;justify-content:space-between}
.u-slider output{font-weight:600;font-variant-numeric:tabular-nums}
.u-slider input{appearance:none;width:100%;height:24px;margin:0;background:linear-gradient(var(--u-main),var(--u-main)) 0 50%/var(--p,40%) 4px no-repeat,linear-gradient(#d6d6d6,#d6d6d6) 0 50%/100% 4px no-repeat;cursor:pointer}
.u-slider input::-webkit-slider-thumb{appearance:none;width:20px;height:20px;border:0;border-radius:50%;background:var(--u-main);transition:transform var(--u-fast) var(--u-ease)}
.u-slider input::-moz-range-thumb{width:20px;height:20px;border:0;border-radius:50%;background:var(--u-main)}
.u-slider input:active::-webkit-slider-thumb{transform:scale(1.2)}
```

## 움직이는 코드

```js
const slide = r => {
  r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%');
  const o = $('output', r.closest('.u-slider')); if (o) o.textContent = r.value + (r.dataset.unit || '');
};
each('.u-slider input', slide);
on('input', '.u-slider input', slide);
```
