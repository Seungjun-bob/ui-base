---
name: 항목 넣고 빼기
en: List Enter, Exit
group: 화면 전환
where: 장바구니, 할 일
since: 0.1.0
---

## 쓸 때

- 장바구니, 할 일에서 줄이 생기고 없어질 때.

## 쓰지 않을 때

- 한꺼번에 스무 줄이 바뀔 때.

## 예

```html
<ul class="u-m-item"><li><div>치과 정기 검진</div></li><li><div>자동차 검사</div></li></ul>
```

## 생김새

```css
.u-m-item{display:grid;align-content:center;width:100%;max-width:180px;height:118px}
.u-m-item li{display:grid;grid-template-rows:1fr;padding-bottom:6px;transition:grid-template-rows .32s cubic-bezier(.2,0,0,1),padding .32s cubic-bezier(.2,0,0,1),opacity .2s,transform .32s var(--u-ease)}
.u-m-item li.u-off{grid-template-rows:0fr;padding-bottom:0;opacity:0;transform:scale(.94)}
.u-m-item div{overflow:hidden;line-height:34px;padding:0 12px;border-radius:min(var(--u-radius),12px);background:var(--u-fill);font-size:var(--u-text-sm)}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const u = root.firstElementChild; if (u.children.length > 2) return; const li = document.createElement('li'); li.className = 'u-off'; li.innerHTML = '<div>겨울 코트 세탁</div>'; u.prepend(li); void li.offsetWidth; li.className = ''; setTimeout(() => { li.className = 'u-off'; setTimeout(() => li.remove(), 350) }, 1700) }
```
