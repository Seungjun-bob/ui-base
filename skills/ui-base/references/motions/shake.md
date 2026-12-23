---
name: 흔들기
en: Shake
group: 반응
where: 비밀번호가 틀렸을 때
since: 0.1.0
---

## 쓸 때

- 비밀번호나 번호가 틀렸을 때.

## 쓰지 않을 때

- 빈칸처럼 글로 알려 주면 되는 것.

## 예

```html
<div class="u-m-shake"><input type="password" value="123456" aria-label="비밀번호" readonly><small>비밀번호가 다릅니다.</small></div>
```

## 생김새

```css
.u-m-shake{display:grid;gap:5px;width:100%;max-width:170px}
.u-m-shake input{width:100%;height:40px;padding:0 12px;border:1px solid var(--u-line-strong);border-radius:var(--u-radius);background:#fff}
.u-m-shake small{color:var(--u-danger);opacity:0}
.u-m-shake.u-on input{border-color:var(--u-danger);animation:u-m-shake .4s linear}
.u-m-shake.u-on small{opacity:1;transition:opacity .2s .15s}
@keyframes u-m-shake{15%{transform:translateX(-7px)}35%{transform:translateX(6px)}55%{transform:translateX(-4px)}75%{transform:translateX(3px)}}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const b = root.firstElementChild; b.classList.remove('u-on'); void b.offsetWidth; b.classList.add('u-on') }
```
