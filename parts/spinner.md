---
name: 스피너
en: Spinner
group: 상태와 알림
since: 0.1.0
---

기다리는 중.

## 쓸 때

- 1초 넘게 걸릴 때. 버튼을 눌러 시작했으면 그 버튼 안에서 돈다.

## 쓰지 않을 때

- 화면 전체를 기다릴 때는 [스켈레톤](skeleton.md).

## 예

### 예

```html full
<div class="u-line">
  <i class="u-spinner"></i><i class="u-spinner u-spinner--sm"></i><button class="u-btn" type="button" aria-busy="true">보내는 중</button>
</div>
```

## 생김새

```css
.u-spinner{display:block;flex:none;width:32px;height:32px;border:3px solid;border-right-color:transparent;border-radius:50%;color:var(--u-main);animation:u-spin .9s linear infinite}
.u-spinner--sm{width:20px;height:20px;border-width:2.5px}
```
