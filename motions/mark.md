---
name: 형광펜
en: Highlight
group: 글자와 숫자
where: 긴 글에서 한 군데
since: 0.1.0
---

## 쓸 때

- 긴 약관이나 안내에서 꼭 볼 한 군데.

## 쓰지 않을 때

- 한 화면에 두 군데 넘게.

## 예

```html
<p class="u-m-mark">하루 전까지는 <mark>무료로 취소</mark>할 수 있습니다.</p>
```

## 생김새

```css
.u-m-mark{max-width:220px;text-align:center;font-weight:500}
.u-m-mark mark{color:inherit;background:linear-gradient(#ffe066,#ffe066) 0 88%/0 45% no-repeat}
.u-m-mark mark.u-on{background-size:100% 45%;transition:background-size .6s cubic-bezier(.2,0,0,1) .2s}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const b = root.querySelector('mark'); b.classList.remove('u-on'); void b.offsetWidth; b.classList.add('u-on') }
```
