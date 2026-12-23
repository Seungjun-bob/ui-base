---
name: 사진
en: Image
group: 보여 주기
wide: true
since: 0.1.0
---

자리 크기를 먼저 정해 두고 그 안을 채우는 사진.

## 쓸 때

- 상품, 가게, 사람처럼 실제로 찍은 사진.
- 자리 비율은 목록마다 하나로. 가로 사진은 기본(3:2), 목록 왼쪽은 `u-photo--square`.

## 쓰지 않을 때

- 빈 곳을 채우려고 넣지 않는다. AI로 만든 그림이나 뜻 없는 배경 사진도 안 쓴다.
- 사진이 없으면 회색 칸으로 두지 말고 글만 보여 준다. 회색 칸은 불러오는 동안에만.

## 동작과 접근성

- `alt`에 무엇이 찍혔는지 적는다. 옆에 같은 말이 있으면 `alt=""`.
- 사진이 오기 전에도 자리가 비어 있어 화면이 덜컹거리지 않는다.

## 예

### 불러오는 동안

```html half
<span class="u-photo"></span>
```

### 목록 왼쪽에

```html half
<div class="u-row"><span class="u-photo u-photo--square"></span><span class="u-row-text"><b>하늘 미용실</b><small>커트 22,000원</small></span></div>
```

## 생김새

```css
.u-photo{display:block;flex:none;width:100%;aspect-ratio:3/2;border-radius:var(--u-radius-field);background:#e4e4e4;overflow:hidden}
.u-photo--square{width:64px;aspect-ratio:1}
.u-photo img{display:block;width:100%;height:100%;object-fit:cover}
```
