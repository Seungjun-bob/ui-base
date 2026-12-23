---
name: 로딩 후 완료
en: Loading to Done
group: 반응
where: 결제, 보내기
since: 0.1.0
---

## 쓸 때

- 결제, 보내기처럼 한 번 눌러 끝나는 일.

## 쓰지 않을 때

- 0.3초 안에 끝나는 일. 기다림만 늘어난다.

## 예

```html
<button class="u-m-done" type="button"><span>보내기</span><i></i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></button>
```

## 생김새

```css
.u-m-done{display:grid;place-items:center;width:132px;height:44px;padding:0;border:0;border-radius:22px;background:var(--u-main);color:var(--u-on-main);font-weight:600;transition:width .35s var(--u-ease)}
.u-m-done>*{grid-area:1/1;transition:opacity .15s,transform .3s var(--u-ease)}
.u-m-done i{width:20px;height:20px;border:2.5px solid;border-right-color:transparent;border-radius:50%;animation:u-spin .8s linear infinite;opacity:0}
.u-m-done svg{opacity:0;transform:scale(.4)}
.u-m-done[data-s]{width:44px}
.u-m-done[data-s] span{opacity:0}
.u-m-done[data-s="1"] i{opacity:1}
.u-m-done[data-s="2"] svg{opacity:1;transform:none}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const b = root.querySelector('button'); if (b.dataset.s) return; b.dataset.s = 1; setTimeout(() => b.dataset.s = 2, 1100); setTimeout(() => delete b.dataset.s, 2600) }
```
