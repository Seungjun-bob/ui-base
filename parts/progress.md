---
name: 프로그레스
en: Progress
group: 상태와 알림
since: 0.1.0
---

얼마나 됐는지 보여 준다.

## 쓸 때

- 10초 넘게 걸리는 일.
- 몇 개 중 몇 개인지 숫자로도.

## 쓰지 않을 때

- 얼마나 남았는지 모르면 [스피너](spinner.md).

## 동작과 접근성

- 값은 `style="--p:42%"`로 준다. `role="progressbar"`와 `aria-valuenow`를 같이 넣는다.

## 예

### 예

```html full
<div class="u-progress" role="progressbar" aria-valuenow="42" aria-label="사진 올리는 중">
  <p><b>사진 올리는 중</b><span>12장 중 5장</span></p>
  <i style="--p:42%"></i>
</div>
```

### 예

```html
<span class="u-ring" style="--p:68%">68%</span>
```

## 생김새

```css
.u-progress{width:100%}
.u-progress p{display:flex;justify-content:space-between;margin-bottom:8px}
.u-progress>i{display:block;height:6px;border-radius:9px;background:linear-gradient(var(--u-main),var(--u-main)) 0/var(--p) 100% no-repeat #dcdcdc}
.u-ring{display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:radial-gradient(#fff 58%,transparent 59%),conic-gradient(var(--u-main) var(--p),#dcdcdc 0);font-weight:700}
```
