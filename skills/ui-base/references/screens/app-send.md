---
name: 돈 보내기
en: Transfer
on: app
look: money
order: 2
since: 0.1.0
---

한 화면에 물음 하나. 버튼에 금액과 받는 사람을 그대로 적는다.

## 예

```html
<div class="u-screen">
  <header class="u-top-bar"><button class="u-icon-btn" type="button" aria-label="뒤로"><i class="u-icon u-icon--back" aria-hidden="true"></i></button><strong>보내기</strong></header>
  <div class="u-body">
    <div><small>박하늘, 계좌 끝자리 7890</small><h2>얼마를 보낼까요?</h2></div>
    <label class="u-field">금액<input class="u-input" inputmode="numeric" value="50,000"><small class="u-help">보낼 수 있는 돈 321,400원</small></label>
    <div class="u-line"><button class="u-btn u-btn--sub u-btn--sm" type="button">+1만</button><button class="u-btn u-btn--sub u-btn--sm" type="button">+5만</button><button class="u-btn u-btn--sub u-btn--sm" type="button">전액</button></div>
    <label class="u-field">받는 분 통장에 남길 말<input class="u-input" value="정세아"></label>
  </div>
  <div class="u-foot"><button class="u-btn u-full" type="button">박하늘에게 50,000원 보내기</button></div>
</div>
```
