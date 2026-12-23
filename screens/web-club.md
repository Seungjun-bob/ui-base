---
name: 모임 찾기
en: Groups
on: web
look: club
order: 1
since: 0.1.0
---

언제 모이고 자리가 있는지를 줄에서 바로 보여 준다.

## 예

```html
<div class="u-screen">
  <header class="u-header">
    <strong>로고</strong><a href="#" aria-current="page">모임 찾기</a><a href="#">내 모임</a><a href="#">채팅</a>
    <span class="u-line"><button class="u-btn u-btn--text u-btn--sm" type="button">로그아웃</button></span>
  </header>
  <main class="u-main">
    <div class="u-head"><h2>마포구 모임</h2><button class="u-btn u-btn--sm" type="button">모임 만들기</button></div>
    <div class="u-chips" role="group" aria-label="종류">
      <label><input type="radio" name="kind" checked><span>전체</span></label>
      <label><input type="radio" name="kind"><span>운동</span></label>
      <label><input type="radio" name="kind"><span>책</span></label>
      <label><input type="radio" name="kind"><span>보드게임</span></label>
    </div>
    <div class="u-list">
      <div class="u-row"><span class="u-row-text"><b>토요일 아침 한강 달리기</b><small>토요일 오전 7시, 망원한강공원 주차장</small></span><span class="u-line"><small>8명 중 6명</small><button class="u-btn u-btn--sub u-btn--sm" type="button">같이 가기</button></span></div>
      <div class="u-row"><span class="u-row-text"><b>한 달에 한 권</b><small>매달 마지막 수요일 저녁 8시, 합정 카페</small></span><span class="u-line"><small>6명 중 4명</small><button class="u-btn u-btn--sub u-btn--sm" type="button">같이 가기</button></span></div>
      <div class="u-row"><span class="u-row-text"><b>보드게임 처음이어도 됨</b><small>일요일 오후 2시, 연남동</small></span><span class="u-line"><small>자리 없음</small><button class="u-btn u-btn--sub u-btn--sm" type="button">자리 나면 알림</button></span></div>
    </div>
  </main>
</div>
```
