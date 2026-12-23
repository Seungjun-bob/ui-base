---
name: 날짜와 시간 고르기
en: Booking
on: app
look: book
order: 2
since: 0.1.0
---

고르는 것을 한 화면에 두고, 아래에 고정된 버튼 하나로 끝낸다.

## 예

```html
<div class="u-screen">
  <header class="u-top-bar"><button class="u-icon-btn" type="button" aria-label="뒤로"><i class="u-icon u-icon--back" aria-hidden="true"></i></button><strong>예약하기</strong></header>
  <div class="u-body">
    <div class="u-tabs" role="tablist"><button type="button" role="tab" aria-selected="true">커트</button><button type="button" role="tab" aria-selected="false">펌</button><button type="button" role="tab" aria-selected="false">염색</button></div>
    <div class="u-calendar" data-day="+3"></div>
    <div class="u-chips" role="group" aria-label="시간">
      <label><input type="radio" name="time"><span>11:00</span></label>
      <label><input type="radio" name="time"><span>1:00</span></label>
      <label><input type="radio" name="time" checked><span>2:30</span></label>
      <label><input type="radio" name="time"><span>4:30</span></label>
    </div>
  </div>
  <div class="u-foot"><button class="u-btn u-full" type="button">2:30으로 예약하기</button></div>
</div>
```
