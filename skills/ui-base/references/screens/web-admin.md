---
name: 가게에서 쓰는 화면
en: Admin
on: web
look: work
order: 2
since: 0.1.0
---

하루에 몇 번씩 여는 화면. 숫자는 한 줄로 잇고 표가 바로 보이게 한다.

## 예

```html
<div class="u-split">
  <nav class="u-sidebar" aria-label="메뉴">
    <button type="button"><i class="u-icon u-icon--home" aria-hidden="true"></i>오늘</button>
    <button type="button" aria-current="page"><i class="u-icon u-icon--cal" aria-hidden="true"></i>예약</button>
    <button type="button"><i class="u-icon u-icon--me" aria-hidden="true"></i>손님</button>
    <button type="button"><i class="u-icon u-icon--bell" aria-hidden="true"></i>알림</button>
  </nav>
  <main class="u-main">
    <div class="u-head"><h2>12월 23일 예약</h2><span class="u-line"><button class="u-btn u-btn--sub u-btn--sm" type="button">내보내기</button><button class="u-btn u-btn--sm" type="button">예약 넣기</button></span></div>
    <dl class="u-stats"><div><dt>예약</dt><dd>8건</dd></div><div><dt>다녀감</dt><dd>5건</dd></div><div><dt>빈자리</dt><dd>2</dd></div></dl>
    <table class="u-table">
      <thead><tr><th>시간</th><th>이름</th><th>메뉴</th><th>상태</th><th>금액</th></tr></thead>
      <tbody>
        <tr><td>11:00</td><td>박하늘</td><td>커트</td><td>다녀감</td><td>22,000</td></tr>
        <tr><td>1:00</td><td>이도윤</td><td>펌</td><td>다녀감</td><td>95,000</td></tr>
        <tr><td>2:30</td><td>최세아</td><td>염색</td><td><em>취소</em></td><td>70,000</td></tr>
        <tr><td>4:30</td><td>한여름</td><td>커트</td><td>예약됨</td><td>22,000</td></tr>
      </tbody>
    </table>
  </main>
</div>
```
