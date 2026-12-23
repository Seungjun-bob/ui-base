---
name: 폭죽
en: Confetti
group: 꾸미기
where: 목표 달성, 첫 결제
since: 0.1.0
---

## 쓸 때

- 목표를 채웠거나 처음 해냈을 때 한 번.

## 쓰지 않을 때

- 저장, 로그인처럼 늘 하는 일.

## 예

```html
<div class="u-m-conf"><b>다 모았습니다</b></div>
```

## 생김새

```css
.u-m-conf{position:relative;font-size:17px}
.u-m-conf i{position:absolute;left:50%;top:50%;width:7px;height:10px;border-radius:1px}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const box = root.firstElementChild, C = [getComputedStyle(root).getPropertyValue('--u-main'), '#ffd43b', '#ff6b6b', '#4dabf7', '#51cf66']; for (let i = 0; i < 34; i++) { const p = document.createElement('i'), a = Math.PI * (1.15 + Math.random() * .7), v = 70 + Math.random() * 90; p.style.background = C[i % 5]; box.append(p); p.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v}px) rotate(${200 + Math.random() * 300}deg)`, opacity: 1, offset: .35, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * v * 1.5}px,90px) rotate(${500 + Math.random() * 500}deg)`, opacity: 0 }], { duration: 1300 + Math.random() * 500, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => p.remove() } }
```
