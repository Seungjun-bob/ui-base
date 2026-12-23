---
name: 빈 화면
en: Empty State
group: 상태와 알림
since: 0.1.0
---

아직 아무것도 없을 때.

## 쓸 때

- 무엇이 없는지, 어떻게 하면 생기는지, 하는 버튼.

## 쓰지 않을 때

- 동그라미 안 아이콘이나 그림으로 채우지 않는다. 할 일이 먼저 보이게 한다.

## 예

### 예

```html full
<div class="u-empty"><b>아직 예약이 없습니다</b><p>예약하면 날짜와 시간이 여기에 나옵니다.</p><button class="u-btn" type="button">예약하기</button></div>
```

## 생김새

```css
.u-empty{display:grid;justify-items:start;gap:2px;width:100%;padding:20px 0}
.u-empty b{font-size:calc(var(--u-text) + 3px);letter-spacing:-.02em}
.u-empty p{color:var(--u-gray)}
.u-empty .u-btn{margin-top:14px}
```
