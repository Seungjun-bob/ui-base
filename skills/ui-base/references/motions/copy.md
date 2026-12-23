---
name: 복사
en: Copy
group: 반응
where: 계좌, 주소, 링크
since: 0.1.0
---

## 쓸 때

- 계좌, 주소, 링크 복사.

## 쓰지 않을 때

- 복사 말고 다른 일. 바뀐 글자를 못 본다.

## 예

```html
<button class="u-m-copy" type="button"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h10v11H9zM15 9V4H5v11h4"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></i><span>복사</span></button>
```

## 생김새

```css
.u-m-copy{display:flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border:0;border-radius:var(--u-radius);background:var(--u-fill);font-weight:600}
.u-m-copy i{display:grid}
.u-m-copy svg{grid-area:1/1;transition:transform .25s var(--u-ease),opacity .15s}
.u-m-copy svg:last-child,.u-m-copy.u-on svg:first-child{transform:scale(.4);opacity:0}
.u-m-copy.u-on svg:last-child{transform:none;opacity:1}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const b = root.querySelector('button'); b.classList.add('u-on'); b.querySelector('span').textContent = '복사했습니다'; clearTimeout(b.t); b.t = setTimeout(() => { b.classList.remove('u-on'); b.querySelector('span').textContent = '복사' }, 1500) }
```
