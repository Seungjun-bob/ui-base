---
name: 날짜 정하기
en: Poll
on: app
look: club
order: 2
since: 0.1.0
---

되는 날을 여러 개 고르게 하고, 몇 명이 되는지 바로 보여 준다.

## 예

```html
<div class="u-screen">
  <header class="u-top-bar"><button class="u-icon-btn" type="button" aria-label="뒤로"><i class="u-icon u-icon--back" aria-hidden="true"></i></button><strong>날짜 정하기</strong></header>
  <div class="u-body">
    <h2>되는 날을 다 골라 주세요</h2>
    <div class="u-list">
      <label class="u-row u-check"><input type="checkbox" checked><span class="u-row-text"><b>12월 28일 월요일</b><small>하늘, 도윤</small></span><b>2명</b></label>
      <label class="u-row u-check"><input type="checkbox" checked><span class="u-row-text"><b>12월 29일 화요일</b><small>하늘, 도윤, 세아</small></span><b>3명</b></label>
      <label class="u-row u-check"><input type="checkbox"><span class="u-row-text"><b>12월 30일 수요일</b><small>세아</small></span><b>1명</b></label>
    </div>
    <p class="u-notice"><span>내일 밤 9시에 마감합니다.</span></p>
  </div>
  <div class="u-foot"><button class="u-btn u-full" type="button">2개 고르고 보내기</button></div>
</div>
```
