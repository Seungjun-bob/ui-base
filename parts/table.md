---
name: 테이블
en: Table
group: 보여 주기
on: web
wide: true
since: 0.1.0
---

칸을 맞춰 여러 줄을 견준다.

## 쓸 때

- 금액과 숫자는 오른쪽 끝에 맞춘다.
- 상태는 글자로만 적고, 눈에 띄어야 하는 것 하나만 색을 준다(`<em>`).

## 쓰지 않을 때

- 줄마다 색 배지를 달지 않는다. 다 튀면 아무것도 안 튄다.
- 폰에서는 [리스트](list.md).

## 예

### 예

```html wide
<table class="u-table">
  <thead>
    <tr>
      <th>날짜</th><th>이름</th><th>메뉴</th><th>상태</th><th>금액</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>12월 23일</td><td>박하늘</td><td>커트</td><td>예약됨</td><td>22,000</td>
    </tr>
    <tr>
      <td>12월 23일</td><td>이도윤</td><td>펌</td><td>다녀옴</td><td>95,000</td>
    </tr>
    <tr>
      <td>12월 22일</td><td>최세아</td><td>염색</td><td><em>취소</em></td><td>70,000</td>
    </tr>
    <tr>
      <td>12월 22일</td><td>한여름</td><td>커트</td><td>다녀옴</td><td>22,000</td>
    </tr>
  </tbody>
</table>
```

## 생김새

```css
.u-table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.u-table :is(th,td){padding:10px 12px 10px 0;border-bottom:1px solid var(--u-line);text-align:left}
.u-table :is(th,td):last-child{padding-right:0;text-align:right}
.u-table th{border-bottom-color:var(--u-ink);font-size:var(--u-text-sm);font-weight:500;color:var(--u-gray)}
.u-table em{font-style:normal;font-weight:600;color:var(--u-danger)}
```
