---
name: 정보 적기
en: Form
on: app
look: book
order: 3
since: 0.1.0
---

칸은 위에서 아래로 한 줄씩. 버튼은 아래에 고정한다.

## 예

```html
<div class="u-screen">
  <header class="u-top-bar"><button class="u-icon-btn" type="button" aria-label="뒤로"><i class="u-icon u-icon--back" aria-hidden="true"></i></button><strong>예약 정보</strong></header>
  <div class="u-body">
    <label class="u-field">이름<input class="u-input" value="정세아"></label>
    <label class="u-field">담당<select class="u-input"><option>박하늘</option><option>이도윤</option><option>최세아</option></select></label>
    <label class="u-field">남길 말<textarea class="u-input" rows="3">앞머리는 그대로 두고 싶어요.</textarea></label>
    <label class="u-check"><input type="checkbox" checked><span>취소 규정을 읽었습니다</span></label>
  </div>
  <div class="u-foot u-pair"><button class="u-btn u-btn--sub" type="button">이전</button><button class="u-btn" type="button">다음</button></div>
</div>
```
