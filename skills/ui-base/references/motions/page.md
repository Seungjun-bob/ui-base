---
name: 페이지 전환
en: Page Transition
group: 화면 전환
where: 목록에서 다음 화면으로
since: 0.1.0
---

## 쓸 때

- 목록에서 안쪽 화면으로 들어갈 때.

## 쓰지 않을 때

- 웹. 뒤로 가기와 어긋난다.

## 예

```html
<div class="u-m-page">
  <section>
    <b>예약</b><i></i><i></i><i></i>
  </section>
  <section>
    <b>커트 예약</b><i class="u-m-page__photo"></i><i></i>
  </section>
</div>
```

## 생김새

```css
.u-m-page{position:relative;width:84px;height:122px;overflow:hidden;border-radius:10px;box-shadow:0 0 0 1px var(--u-line-card)}
.u-m-page section{position:absolute;inset:0;display:grid;align-content:start;gap:6px;padding:9px;background:#fff;transition:transform .4s cubic-bezier(.32,.72,0,1)}
.u-m-page b{font-size:12px;line-height:1.4}
.u-m-page i{height:18px;border-radius:4px;background:#e4e4e4}
.u-m-page .u-m-page__photo{height:44px}
.u-m-page section+section{transform:translateX(102%);box-shadow:-4px 0 12px rgba(0,0,0,.12)}
.u-m-page.u-on section{transform:translateX(-28%)}
.u-m-page.u-on section+section{transform:none}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => root.firstElementChild.classList.toggle('u-on')
```
