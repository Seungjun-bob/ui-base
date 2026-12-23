---
name: 아코디언
en: Accordion
group: 보여 주기
since: 0.1.0
---

제목을 누르면 아래로 펼쳐진다.

## 쓸 때

- 꼭 필요할 때만 찾아보는 긴 설명.

## 쓰지 않을 때

- 화면 맨 아래에 "자주 묻는 질문"을 채우려고 쓰지 않는다. 정말 자주 묻는 것이면 그 자리에 적는다.
- 모두에게 필요한 내용은 접지 않는다.

## 예

### 예

```html full
<div class="u-accordion">
  <button type="button" aria-expanded="true">예약을 바꿀 수 있나요?<i class="u-icon u-icon--down" aria-hidden="true"></i></button>
  <div>
    <p>하루 전까지 앱에서 바꿀 수 있습니다. 당일에는 가게로 전화해 주세요.</p>
  </div>
</div>
<div class="u-accordion">
  <button type="button" aria-expanded="false">주차되나요?<i class="u-icon u-icon--down" aria-hidden="true"></i></button>
  <div>
    <p>건물 뒤에 두 대까지 됩니다. 두 시간 무료입니다.</p>
  </div>
</div>
<div class="u-accordion">
  <button type="button" aria-expanded="false">늦으면 어떻게 하나요?<i class="u-icon u-icon--down" aria-hidden="true"></i></button>
  <div>
    <p>15분이 지나면 다음 손님을 먼저 받습니다.</p>
  </div>
</div>
```

## 생김새

```css
.u-accordion{width:100%;border-bottom:1px solid var(--u-line)}
.u-accordion>button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:calc(var(--u-height) + 8px);padding:0;border:0;background:none;text-align:left;font-weight:600}
.u-accordion .u-icon{transition:transform var(--u-slow) var(--u-ease-slow)}
.u-accordion>div{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows var(--u-slow) var(--u-ease-slow),visibility var(--u-slow)}
.u-accordion p{overflow:hidden;color:var(--u-ink-2)}
.u-accordion p::after{content:"";display:block;height:14px}
.u-accordion>[aria-expanded=true]+div{grid-template-rows:1fr;visibility:visible}
.u-accordion>[aria-expanded=true] .u-icon{transform:rotate(180deg)}
```

## 움직이는 코드

```js
on('click', '.u-accordion>button', b => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'));
```
