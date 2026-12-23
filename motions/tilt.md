---
name: 기울기
en: Tilt
group: 꾸미기
where: 카드, 이용권
since: 0.1.0
---

## 쓸 때

- 이용권, 카드처럼 실물이 있는 것 하나.

## 쓰지 않을 때

- 목록의 카드마다.

## 예

```html
<div class="u-m-tilt"><div><b>이용권 10회</b><span>7회 남음</span></div></div>
```

## 생김새

```css
.u-m-tilt{perspective:600px;padding:8px}
.u-m-tilt>div{display:grid;align-content:end;gap:1px;width:136px;height:104px;padding:14px;border-radius:var(--u-radius-lg);color:var(--u-on-main);background:var(--u-main);transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .35s cubic-bezier(.2,0,0,1)}
.u-m-tilt span{font-size:var(--u-text-sm);opacity:.85}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const c = root.querySelector('.u-m-tilt>div'), set = (x, y) => { c.style.setProperty('--rx', -y * 16 + 'deg'); c.style.setProperty('--ry', x * 20 + 'deg') }; if (!root.on) { root.on = 1; root.addEventListener('pointermove', e => { const r = c.parentNode.getBoundingClientRect(); set(Math.max(-.5, Math.min(.5, (e.clientX - r.x) / r.width - .5)), Math.max(-.5, Math.min(.5, (e.clientY - r.y) / r.height - .5))) }); root.addEventListener('pointerleave', () => set(0, 0)) } [[-.4, -.3], [.4, .25], [0, 0]].forEach((p, i) => setTimeout(() => set(...p), i * 420)) }
```
