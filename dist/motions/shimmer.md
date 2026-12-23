---
name: 반짝이는 글자
en: Shimmer Text
group: 글자와 숫자
where: 기다리는 동안
since: 0.1.0
---

## 쓸 때

- 답을 기다리는 동안의 한 줄.

## 쓰지 않을 때

- 멈춰 있는 제목.

## 예

```html
<p class="u-m-shim">사진을 정리하는 중</p>
```

## 생김새

```css
.u-m-shim{font-weight:600;color:transparent;background:linear-gradient(100deg,#8a8a8a 40%,#e4e4e4 50%,#8a8a8a 60%) 0 0/250% 100%;background-clip:text;-webkit-background-clip:text;animation:u-m-shim 1.8s linear infinite}
@keyframes u-m-shim{from{background-position:125% 0}to{background-position:-25% 0}}
```
