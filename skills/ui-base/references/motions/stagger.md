---
name: 차례로 나타나기
en: Stagger
group: 화면 전환
where: 목록을 처음 열 때
since: 0.1.0
---

## 쓸 때

- 목록을 처음 열 때 한 번.

## 쓰지 않을 때

- 스크롤할 때마다. 내용이 늦게 나온다.

## 예

```html
<ul class="u-m-stag"><li style="--i:0">겨울 코트 세탁</li><li style="--i:1">치과 정기 검진</li><li style="--i:2">자동차 검사</li></ul>
```

## 생김새

```css
.u-m-stag{display:grid;gap:6px;width:100%;max-width:180px}
.u-m-stag li{padding:6px 12px;border-radius:min(var(--u-radius),12px);background:var(--u-fill);font-size:var(--u-text-sm)}
.u-m-stag.u-on li{animation:u-m-stag .4s var(--u-ease) calc(var(--i)*70ms) backwards}
@keyframes u-m-stag{from{opacity:0;transform:translateY(12px)}}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const b = root.firstElementChild; b.classList.remove('u-on'); void b.offsetWidth; b.classList.add('u-on') }
```
