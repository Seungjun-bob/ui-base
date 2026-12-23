---
name: 숫자 올라가기
en: Number Ticker
group: 글자와 숫자
where: 모은 금액, 통계
since: 0.1.0
---

## 쓸 때

- 모은 금액, 결과처럼 한 번 보여 주는 숫자.

## 쓰지 않을 때

- 소개 화면에 "10,000+ 고객" 같은 숫자를 돌리는 것. AI가 만든 화면의 흔한 표시다.

## 예

```html
<div class="u-m-num" role="img" data-v="32,000" aria-label="32,000원"></div>
```

## 생김새

```css
.u-m-num{display:flex;height:1.3em;overflow:hidden;font-size:30px;line-height:1.3;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.u-m-num i{display:block;font-style:normal;text-align:center}
.u-m-num.u-on i{transform:translateY(calc(var(--n)*-10%));animation:u-m-num .9s cubic-bezier(.2,0,0,1) calc(var(--i)*60ms) backwards}
@keyframes u-m-num{from{transform:none}}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const b = root.firstElementChild; b.innerHTML = [...b.dataset.v].map((c, i) => /\d/.test(c) ? `<span style="--n:${c};--i:${i}"><i>${[...'0123456789'].join('<br>')}</i></span>` : `<b>${c}</b>`).join('') + '<b>원</b>'; b.classList.remove('u-on'); void b.offsetWidth; b.classList.add('u-on') }
```
