---
name: 주문 내역
en: Orders
on: web
look: shop
order: 1
since: 0.1.0
---

어디까지 왔는지가 먼저다. 할 수 있는 일은 줄마다 하나.

## 예

```html
<div class="u-screen">
  <header class="u-header">
    <strong>로고</strong><a href="#" aria-current="page">주문 내역</a><a href="#">찜한 상품</a><a href="#">쿠폰</a>
    <span class="u-line"><button class="u-btn u-btn--text u-btn--sm" type="button">로그아웃</button></span>
  </header>
  <main class="u-main">
    <div class="u-head"><h2>주문 내역</h2><label class="u-search" style="width:240px"><i class="u-icon u-icon--find" aria-hidden="true"></i><input class="u-input" type="search" placeholder="상품 이름" aria-label="상품 이름"></label></div>
    <div class="u-tabs" role="tablist"><button type="button" role="tab" aria-selected="true">전체</button><button type="button" role="tab" aria-selected="false">배송 중</button><button type="button" role="tab" aria-selected="false">취소, 반품</button></div>
    <div class="u-list">
      <div class="u-row"><span class="u-row-text"><b>울 머플러 외 1개</b><small>12월 21일, 56,800원</small></span><span class="u-line"><b>내일 도착</b><button class="u-btn u-btn--sub u-btn--sm" type="button">배송 보기</button></span></div>
      <div class="u-row"><span class="u-row-text"><b>무선 다리미</b><small>12월 14일, 52,000원</small></span><span class="u-line"><small>12월 16일 도착함</small><button class="u-btn u-btn--sub u-btn--sm" type="button">후기 쓰기</button></span></div>
      <div class="u-row"><span class="u-row-text"><b>전기 포트</b><small>12월 2일, 34,900원</small></span><span class="u-line"><small>환불함</small><button class="u-btn u-btn--sub u-btn--sm" type="button">다시 담기</button></span></div>
    </div>
  </main>
</div>
```
