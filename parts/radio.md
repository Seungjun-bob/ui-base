---
name: 라디오
en: Radio
group: 입력
since: 0.1.0
---

여럿 가운데 하나만 고른다. 고를 것이 다 보인다.

## 쓸 때

- 둘에서 다섯 개. 설명이 붙는 것.
- 처음에 하나를 골라 둔다.

## 쓰지 않을 때

- 짧은 말 몇 개면 [칩](chip.md)이 자리를 덜 쓴다.

## 예

### 예

```html full
<label class="u-check"><input type="radio" name="radio" checked><span>카드</span></label>
<label class="u-check"><input type="radio" name="radio"><span>계좌 이체</span></label>
<label class="u-check"><input type="radio" name="radio" disabled><span>휴대폰</span></label>
```

## 생김새

```css
.u-check input[type=radio]{border-radius:50%}
.u-check input[type=radio]:checked{border:6px solid var(--u-main)}
```
