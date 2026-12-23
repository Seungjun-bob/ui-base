---
name: 글자 바꾸기
en: Text Rotate
group: 글자와 숫자
where: 한 줄로 여러 가지 소개
since: 0.1.0
---

## 쓸 때

- 짧은 말 두세 개를 번갈아 보여 줄 때.

## 쓰지 않을 때

- 읽어야 하는 내용. 바뀌기 전에 못 읽는다.

## 예

```html
<p class="u-m-rot">이번 주말 <span data-v="커트,펌,염색"><i>커트</i></span> 예약</p>
```

## 생김새

```css
.u-m-rot{font-size:17px;font-weight:600;white-space:nowrap}
.u-m-rot span{display:inline-grid;overflow:hidden;vertical-align:bottom;color:var(--u-on-soft);text-align:center}
.u-m-rot i{grid-area:1/1;font-style:normal}
.u-m-rot .u-m-in{animation:u-m-rin .35s cubic-bezier(.2,0,0,1)}
.u-m-rot .u-m-out{transform:translateY(-100%);transition:transform .35s cubic-bezier(.2,0,0,1)}
@keyframes u-m-rin{from{transform:translateY(100%)}}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const s = root.querySelector('span'), L = s.dataset.v.split(','); let k = 0; clearInterval(root.t); root.t = setInterval(() => { const a = s.querySelector('i:last-child'), b = document.createElement('i'); k = (k + 1) % L.length; b.textContent = L[k]; a.className = 'u-m-out'; b.className = 'u-m-in'; s.append(b); setTimeout(() => a.remove(), 400); if (!k) clearInterval(root.t) }, 1100) }
```
