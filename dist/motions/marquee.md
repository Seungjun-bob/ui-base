---
name: 흐르는 띠
en: Marquee
group: 꾸미기
where: 후기, 로고 줄
since: 0.1.0
---

## 쓸 때

- 실제로 있는 짧은 말이 한 줄을 넘칠 때.

## 쓰지 않을 때

- "함께하는 회사" 로고 띠. AI 티로 꼽힌다.

## 예

```html
<div class="u-m-marq">
  <div>
    <ul>
      <li>커트</li>
      <li>펌</li>
      <li>염색</li>
      <li>드라이</li>
      <li>두피 관리</li>
    </ul>
    <ul aria-hidden="true">
      <li>커트</li>
      <li>펌</li>
      <li>염색</li>
      <li>드라이</li>
      <li>두피 관리</li>
    </ul>
  </div>
</div>
```

## 생김새

```css
.u-m-marq{width:100%;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 12% 88%,transparent)}
.u-m-marq>div{display:flex;width:max-content;animation:u-m-marq 14s linear infinite}
.u-m-marq:hover>div{animation-play-state:paused}
.u-m-marq ul{display:flex}
.u-m-marq li{margin-right:8px;padding:6px 14px;border-radius:calc(var(--u-radius)*1.5);box-shadow:inset 0 0 0 1px var(--u-line-card);white-space:nowrap}
@keyframes u-m-marq{to{transform:translateX(-50%)}}
```
