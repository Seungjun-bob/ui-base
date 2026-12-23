---
name: 손님이 찾는 화면
en: Search Results
on: web
look: book
order: 1
since: 0.1.0
---

찾은 가게를 줄로 보여 주고, 빈 시간을 그 줄에서 바로 누르게 한다. 같은 카드를 바둑판처럼 놓지 않는다.

## 예

```html
<div class="u-screen">
  <header class="u-header">
    <strong>로고</strong><a href="#" aria-current="page">가게 찾기</a><a href="#">내 예약</a>
    <span class="u-line"><button class="u-btn u-btn--text u-btn--sm" type="button">로그인</button></span>
  </header>
  <main class="u-main">
    <div class="u-head"><h2>연남동 미용실</h2><label class="u-search" style="width:240px"><i class="u-icon u-icon--find" aria-hidden="true"></i><input class="u-input" type="search" placeholder="가게 이름" aria-label="가게 이름"></label></div>
    <div class="u-chips" role="group" aria-label="메뉴">
      <label><input type="radio" name="menu" checked><span>전체</span></label>
      <label><input type="radio" name="menu"><span>커트</span></label>
      <label><input type="radio" name="menu"><span>펌</span></label>
      <label><input type="radio" name="menu"><span>염색</span></label>
    </div>
    <div class="u-list">
      <div class="u-row"><span class="u-row-text"><b>하늘 미용실</b><small>홍대입구역 3번 출구에서 걸어서 7분, 커트 22,000원</small></span><span class="u-line"><button class="u-btn u-btn--sub u-btn--sm" type="button">2:30</button><button class="u-btn u-btn--sub u-btn--sm" type="button">4:30</button></span></div>
      <div class="u-row"><span class="u-row-text"><b>도윤 헤어</b><small>연남동 주민센터 옆, 커트 18,000원</small></span><span class="u-line"><small>오늘 끝남</small><button class="u-btn u-btn--sub u-btn--sm" type="button">내일 11:00</button></span></div>
      <div class="u-row"><span class="u-row-text"><b>세아 살롱</b><small>경의선숲길 앞, 커트 35,000원</small></span><span class="u-line"><button class="u-btn u-btn--sub u-btn--sm" type="button">5:00</button></span></div>
    </div>
  </main>
</div>
```
