---
name: 버튼
en: Button
group: 버튼
wide: true
since: 0.1.0
---

누르면 일이 일어나는 것. 화면을 옮기기만 하면 링크를 쓴다.

## 쓸 때

- 기본 버튼(`u-btn`)은 한 화면에 하나. 그 화면에서 제일 중요한 일에만 쓴다.
- 나머지는 `u-btn--sub`, 덜 중요한 것은 `u-btn--text`, 지우거나 되돌릴 수 없는 일은 `u-btn--danger`.
- 이름은 누르면 일어나는 일로 적는다. "확인"보다 "예약하기".

## 쓰지 않을 때

- 목록의 한 줄 전체를 누를 때는 [리스트](list.md).
- 여럿 중에 고를 때는 [칩](chip.md)이나 [세그먼트](segment.md).
- 세 개 넘게 세로로 쌓지 않는다. 하나만 남기고 메뉴로 옮긴다.

## 동작과 접근성

- 기다리는 동안 `aria-busy="true"`를 넣으면 도는 표시가 나오고 다시 눌리지 않는다. 글자도 "보내는 중"처럼 바꾼다.
- 모바일에서는 높이가 44 밑으로 내려가지 않는다.

## 예

### 기본

```html
<button class="u-btn" type="button">예약하기</button>
```

### 보조

```html
<button class="u-btn u-btn--sub" type="button">시간 바꾸기</button>
```

### 글자만

```html
<button class="u-btn u-btn--text" type="button">비밀번호 찾기</button>
```

### 지우기

```html
<button class="u-btn u-btn--danger" type="button">탈퇴하기</button>
```

### 아이콘과 같이

```html
<button class="u-btn" type="button"><i class="u-icon u-icon--plus" aria-hidden="true"></i>기록하기</button>
```

### 기다리는 중

```html
<button class="u-btn" type="button" aria-busy="true">보내는 중</button>
```

### 못 누름

```html
<button class="u-btn" type="button" disabled>보내기</button>
```

### 크게

```html
<button class="u-btn u-btn--lg" type="button">예약하기</button>
```

### 작게

```html
<button class="u-btn u-btn--sm" type="button">예약하기</button>
```

## 생김새

```css
.u-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:var(--u-height);padding:0 calc(var(--u-height)*.42);border:0;border-radius:var(--u-radius);background:var(--u-main);color:var(--u-on-main);font-weight:600;text-decoration:none;white-space:nowrap;transition:transform var(--u-fast) var(--u-ease)}
.u-btn:active{transform:scale(.97)}
.u-btn--sub{background:#fff;color:var(--u-ink);box-shadow:inset 0 0 0 1px #b0b0b0}
:where([data-sub=gray]) .u-btn--sub{background:var(--u-fill);box-shadow:none}
:where([data-sub=soft]) .u-btn--sub{background:var(--u-soft);color:var(--u-on-soft);box-shadow:none}
.u-btn--text{background:none;color:var(--u-ink-2);text-decoration:underline;text-underline-offset:4px;font-weight:500}
.u-btn--danger{background:var(--u-danger);color:#fff}
.u-btn--sm{min-height:calc(var(--u-height) - 8px);padding:0 12px;font-size:var(--u-text-sm);border-radius:calc(var(--u-radius)*.8)}
.u-btn--lg{min-height:calc(var(--u-height) + 8px);padding:0 calc(var(--u-height)*.55);font-size:calc(var(--u-text) + 2px)}
.u-btn:disabled{background:var(--u-fill);color:#8a8a8a;box-shadow:none;cursor:not-allowed}
.u-btn[aria-busy=true]{pointer-events:none}
.u-btn[aria-busy=true]::before{content:"";width:18px;height:18px;border:2.5px solid;border-right-color:transparent;border-radius:50%;animation:u-spin .9s linear infinite}
.u-pair .u-btn{padding:0 12px}
```
