---
name: 좋아요
en: Like
group: 반응
where: 찜, 좋아요
since: 0.1.0
---

## 쓸 때

- 찜, 좋아요를 누른 순간.

## 쓰지 않을 때

- 숫자가 바뀌지 않는 곳.

## 예

```html
<button class="u-m-like" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C5 15.500 3 12 3 8.700A4.700 4.700 0 0 1 12 6.800a4.700 4.700 0 0 1 9 1.900c0 3.300-2 6.800-9 11.800z"/></svg><span>12</span></button>
```

## 생김새

```css
.u-m-like{display:flex;align-items:center;gap:7px;min-height:40px;padding:0 16px;border:1px solid var(--u-line-card);border-radius:99px;background:#fff;font-weight:600;font-variant-numeric:tabular-nums}
.u-m-like[aria-pressed=true] svg{fill:#e5384f;stroke:#e5384f;animation:u-m-pop .45s var(--u-ease)}
@keyframes u-m-pop{0%{transform:scale(.6)}45%{transform:scale(1.3)}100%{transform:scale(1)}}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const b = root.querySelector('button'), on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? 13 : 12 }
```
