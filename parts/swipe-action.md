---
name: 밀어서 지우기
en: Swipe Action
group: 보여 주기
on: app
since: 0.1.0
---

목록 한 줄을 왼쪽으로 밀면 버튼이 나온다.

## 쓸 때

- 지우기, 보관처럼 자주 하는 일 하나.

## 쓰지 않을 때

- 이것으로만 지울 수 있게 하지 않는다. 안쪽 화면에도 같은 일을 둔다.

## 동작과 접근성

- `data-peek`를 넣으면 처음부터 밀린 채로 보인다. 처음 쓰는 사람에게 한 번 보여 줄 때 쓴다.

## 예

### 왼쪽으로 밀거나 누르기

```html full
<div class="u-swipe">
  <div class="u-row">
    <span class="u-row-text"><b>겨울 코트 세탁</b><small>12월 26일까지</small></span>
  </div>
  <button type="button" data-toast="지웠습니다">삭제</button>
</div>
<div class="u-swipe" data-peek>
  <div class="u-row">
    <span class="u-row-text"><b>엄마 생신 선물 고르기</b><small>1월 8일까지, 3만원 안팎</small></span>
  </div>
  <button type="button" data-toast="지웠습니다">삭제</button>
</div>
```

## 생김새

```css
.u-swipe{display:flex;width:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;border-bottom:1px solid var(--u-line)}
.u-swipe>.u-row{flex:0 0 calc(100% + 1px);scroll-snap-align:start;cursor:pointer}
.u-swipe>button{flex:0 0 76px;scroll-snap-align:end;border:0;background:var(--u-danger);color:#fff;font-weight:600}
```

## 움직이는 코드

```js
each('.u-swipe[data-peek]', x => x.scrollLeft = 99);
on('click', '.u-swipe>.u-row', r => { const w = r.parentNode; w.scrollTo({ left: w.scrollLeft > 10 ? 0 : 99, behavior: 'smooth' }) });
```
