---
name: 거래 내역
en: Statement
on: web
look: money
order: 1
since: 0.1.0
---

기간을 고르면 표가 바로 바뀐다. 들어온 돈과 나간 돈은 부호로 나눈다.

## 예

```html
<div class="u-screen">
  <header class="u-header">
    <strong>로고</strong><a href="#" aria-current="page">거래 내역</a><a href="#">보내기</a><a href="#">카드</a>
    <span class="u-line"><button class="u-btn u-btn--text u-btn--sm" type="button">로그아웃</button></span>
  </header>
  <main class="u-main">
    <div class="u-head"><h2>거래 내역</h2><button class="u-btn u-btn--sub u-btn--sm" type="button">엑셀로 받기</button></div>
    <div class="u-segment" role="tablist" style="max-width:320px"><button type="button" role="tab" aria-selected="true">이번 달</button><button type="button" role="tab" aria-selected="false">지난달</button><button type="button" role="tab" aria-selected="false">3개월</button></div>
    <table class="u-table">
      <thead><tr><th>날짜</th><th>내용</th><th>방법</th><th>금액</th></tr></thead>
      <tbody>
        <tr><td>12월 23일</td><td>연남 식당</td><td>카드</td><td>-9,500</td></tr>
        <tr><td>12월 22일</td><td>박하늘</td><td>이체</td><td>+30,000</td></tr>
        <tr><td>12월 21일</td><td>월세</td><td>자동 이체</td><td>-550,000</td></tr>
        <tr><td>12월 20일</td><td>급여</td><td>입금</td><td>+2,840,000</td></tr>
      </tbody>
    </table>
  </main>
</div>
```
