---
name: 카드 넘기기
en: Carousel
group: 꾸미기
where: 사진, 배너
since: 0.1.0
---

## 쓸 때

- 사진 여러 장, 배너.

## 쓰지 않을 때

- 꼭 봐야 하는 내용. 두 번째 장부터는 거의 안 본다.

## 예

```html
<div class="u-m-swipe" tabindex="0" aria-label="사진 넘기기"><i>1</i><i>2</i><i>3</i><i>4</i></div>
```

## 생김새

```css
.u-m-swipe{display:flex;gap:10px;width:100%;padding:0 calc(50% - 60px);overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.u-m-swipe i{flex:none;display:grid;place-items:center;width:120px;height:106px;border-radius:var(--u-radius-lg);background:#e4e4e4;color:#6b6b6b;font-style:normal;font-weight:600;scroll-snap-align:center}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const b = root.firstElementChild, w = b.children[1].offsetLeft - b.children[0].offsetLeft; b.scrollTo({ left: b.scrollLeft + w > b.scrollWidth - b.clientWidth + 4 ? 0 : b.scrollLeft + w, behavior: 'smooth' }) }
```
