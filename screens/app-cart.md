---
name: 장바구니
en: Cart
on: app
look: shop
order: 1
since: 0.1.0
---

무엇을 얼마에 사는지 줄로 보여 주고, 합계는 버튼 바로 위에 둔다.

## 예

```html
<div class="u-screen">
  <header class="u-top-bar"><button class="u-icon-btn" type="button" aria-label="뒤로"><i class="u-icon u-icon--back" aria-hidden="true"></i></button><strong>장바구니</strong></header>
  <div class="u-body">
    <label class="u-check"><input type="checkbox" checked><span>전체 3개</span></label>
    <div class="u-list">
      <div class="u-row"><span class="u-row-text"><b>울 머플러</b><small>차콜, 1개</small></span><b>39,000</b></div>
      <div class="u-row"><span class="u-row-text"><b>기모 양말 3켤레</b><small>260mm, 2개</small></span><b>17,800</b></div>
      <div class="u-row"><span class="u-row-text"><b>무선 다리미</b><small>다음 주 화요일 도착</small></span><b>52,000</b></div>
    </div>
    <p class="u-notice"><span>오늘 오후 3시 전에 주문하면 내일 옵니다.</span></p>
  </div>
  <div class="u-foot u-stack"><div class="u-head"><span>배송비 무료</span><b>108,800원</b></div><button class="u-btn u-full" type="button">108,800원 주문하기</button></div>
</div>
```
