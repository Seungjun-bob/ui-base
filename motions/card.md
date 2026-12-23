---
name: 카드 펼치기
en: Shared Layout
group: 화면 전환
where: 카드를 눌러 자세히 볼 때
since: 0.1.0
---

## 쓸 때

- 카드를 눌러 그 자리에서 커질 때.

## 쓰지 않을 때

- 다른 화면으로 넘어갈 때.

## 예

```html
<div class="u-m-card">
  <button type="button" aria-expanded="false"><i></i><b>커트 예약</b><span>토요일 오후 2:30</span><small>연남동에서 걸어서 7분, 주차는 두 시간까지</small></button>
</div>
```

## 생김새

```css
.u-m-card{position:relative;width:100%;max-width:176px;height:122px}
.u-m-card button{position:absolute;left:4%;top:34px;width:92%;height:54px;padding:0;overflow:hidden;text-align:left;border:0;border-radius:var(--u-radius-lg);background:#fff;box-shadow:0 0 0 1px var(--u-line-card);transition:all .4s var(--u-ease)}
.u-m-card button>*{position:absolute;transition:all .4s var(--u-ease)}
.u-m-card i{left:0;top:0;width:54px;height:54px;background:#dcdcdc}
.u-m-card b{left:62px;top:7px;font-size:var(--u-text);line-height:1.4}
.u-m-card span{left:62px;top:28px;font-size:var(--u-text-sm);line-height:1.4;color:var(--u-gray)}
.u-m-card small{left:14px;right:12px;top:84px;line-height:1.35;opacity:0}
.u-m-card [aria-expanded=true]{left:0;top:-7px;width:100%;height:136px}
.u-m-card [aria-expanded=true] i{width:100%;height:36px}
.u-m-card [aria-expanded=true] b{left:14px;top:42px}
.u-m-card [aria-expanded=true] span{left:14px;top:62px}
.u-m-card [aria-expanded=true] small{opacity:1;transition-delay:.1s}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const b = root.querySelector('button'); b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true') }
```
