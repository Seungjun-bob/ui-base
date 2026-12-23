---
name: 스켈레톤
en: Skeleton
group: 상태와 알림
since: 0.1.0
---

내용이 오기 전에 자리만 먼저 보여 준다.

## 쓸 때

- 목록, 카드처럼 모양이 정해진 화면.
- 올 내용과 같은 높이로 둔다. 다르면 화면이 덜컹거린다.

## 쓰지 않을 때

- 0.3초 안에 오면 안 쓴다. 깜빡이기만 한다.

## 예

### 예

```html full
<div class="u-row u-skeleton">
  <i class="u-skeleton__pic"></i><span class="u-row-text"><i style="width:62%"></i><i style="width:36%"></i></span>
</div>
<div class="u-row u-skeleton">
  <i class="u-skeleton__pic"></i><span class="u-row-text"><i style="width:48%"></i><i style="width:36%"></i></span>
</div>
<div class="u-row u-skeleton">
  <i class="u-skeleton__pic"></i><span class="u-row-text"><i style="width:55%"></i><i style="width:36%"></i></span>
</div>
```

## 생김새

```css
.u-skeleton{border:0!important}
.u-skeleton i{display:block;height:12px;border-radius:min(calc(var(--u-radius)*.4),5px);background:#e4e4e4;animation:u-fade 1.2s ease-in-out infinite alternate}
.u-skeleton .u-skeleton__pic{width:44px;height:44px}
.u-skeleton .u-row-text{gap:8px}
@keyframes u-fade{to{opacity:.45}}
```
