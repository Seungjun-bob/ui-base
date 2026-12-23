---
name: 주문서
en: Checkout
on: app
look: shop
order: 2
since: 0.1.0
---

이미 아는 것은 채워 두고 바꿀 수 있게만 한다.

## 예

```html
<div class="u-screen">
  <header class="u-top-bar"><button class="u-icon-btn" type="button" aria-label="뒤로"><i class="u-icon u-icon--back" aria-hidden="true"></i></button><strong>주문서</strong></header>
  <div class="u-body">
    <h3>받는 곳</h3>
    <div class="u-list"><div class="u-row"><span class="u-row-text"><b>정세아</b><small>집, 서울 마포구 연남동</small></span><button class="u-btn u-btn--sub u-btn--sm" type="button">바꾸기</button></div></div>
    <label class="u-field">배송 요청<select class="u-input"><option>문 앞에 두기</option><option>경비실에 맡기기</option><option>직접 받기</option></select></label>
    <h3>결제</h3>
    <div>
      <label class="u-check"><input type="radio" name="pay" checked><span>카드</span></label>
      <label class="u-check"><input type="radio" name="pay"><span>계좌 이체</span></label>
    </div>
  </div>
  <div class="u-foot"><button class="u-btn u-full" type="button">108,800원 결제하기</button></div>
</div>
```
