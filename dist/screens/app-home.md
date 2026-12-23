---
name: 첫 화면
en: Home
on: app
look: book
order: 1
since: 0.1.0
---

앱을 열면 처음 보이는 화면. 지금 할 일 하나를 맨 위에, 나머지는 줄로.

## 예

```html
<div class="u-screen">
  <header class="u-top-bar u-top-bar--home"><strong>예약</strong><button class="u-icon-btn" type="button" aria-label="알림"><i class="u-icon u-icon--bell" aria-hidden="true"></i></button></header>
  <div class="u-body">
    <article class="u-card">
      <small>12월 26일 토요일</small><b>커트 예약</b><span>오후 2:30, 40분쯤</span>
      <button class="u-btn u-btn--sub u-full" type="button">시간 바꾸기</button>
    </article>
    <h3>다가오는 일</h3>
    <div class="u-list">
      <div class="u-row"><span class="u-row-text"><b>겨울 코트 세탁</b><small>12월 26일까지</small></span><i class="u-icon u-icon--next" aria-hidden="true"></i></div>
      <div class="u-row"><span class="u-row-text"><b>치과 정기 검진</b><small>12월 30일 오전 10:00</small></span><i class="u-icon u-icon--next" aria-hidden="true"></i></div>
      <div class="u-row"><span class="u-row-text"><b>자동차 검사</b><small>1월 8일까지</small></span><i class="u-icon u-icon--next" aria-hidden="true"></i></div>
    </div>
  </div>
  <nav class="u-bottom-nav" aria-label="하단 탭">
    <button type="button" aria-current="page"><i class="u-icon u-icon--home" aria-hidden="true"></i>홈</button>
    <button type="button"><i class="u-icon u-icon--find" aria-hidden="true"></i>찾기</button>
    <button type="button"><i class="u-icon u-icon--cal" aria-hidden="true"></i>예약</button>
    <button type="button"><i class="u-icon u-icon--me" aria-hidden="true"></i>내 정보</button>
  </nav>
</div>
```
