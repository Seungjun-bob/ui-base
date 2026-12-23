---
name: 카드
en: Card
group: 보여 주기
wide: true
since: 0.1.0
---

한 덩어리로 다뤄지는 것. 통째로 누르거나, 안에 그것만의 버튼이 있을 때.

## 쓸 때

- 예약 한 건, 상품 하나처럼 따로 떼어 낼 수 있는 것.

## 쓰지 않을 때

- 묶어 보이게 하려고 쓰지 않는다. 간격과 제목으로 충분하다.
- 카드 안에 카드를 넣지 않는다.
- 똑같은 카드 세 개를 나란히 놓아 숫자를 보여 주지 않는다. 한 줄로 잇는다(`u-stats`).

## 예

### 기본

```html half
<article class="u-card">
  <small>12월 26일 토요일</small><b>커트 예약</b><span>오후 2:30, 40분쯤</span><button class="u-btn u-btn--sub u-full" type="button">시간 바꾸기</button>
</article>
```

### 사진과 같이

```html half
<article class="u-card">
  <span class="u-photo"></span><small>12월 26일 토요일</small><b>커트 예약</b><span>오후 2:30, 40분쯤</span><button class="u-btn u-btn--sub u-full" type="button">시간 바꾸기</button>
</article>
```

### 숫자는 한 줄로

```html half
<dl class="u-stats"><div><dt>오늘 예약</dt><dd>8건</dd></div><div><dt>다녀감</dt><dd>5건</dd></div><div><dt>빈자리</dt><dd>2</dd></div></dl>
```

## 생김새

```css
.u-card{display:grid;gap:2px;width:100%;padding:16px;border-radius:var(--u-radius-card);background:#fff;box-shadow:inset 0 0 0 1px var(--u-line-card)}
.u-card b{font-size:calc(var(--u-text) + 1px)}
.u-card .u-photo{margin-bottom:8px}
.u-card .u-btn{margin-top:12px}
:where([data-card=none]) .u-card{padding:0;border-radius:0;background:none;box-shadow:none}
:where([data-card=gray]) .u-card{background:var(--u-fill);box-shadow:none}
:where([data-card=gray]) .u-card .u-btn--sub{background:#fff}
:where([data-card=shadow]) .u-card{box-shadow:var(--u-shadow)}
.u-stats{display:flex;width:100%;margin:0;border-block:1px solid var(--u-line)}
.u-stats>div{flex:1;padding:12px 0 12px 16px}
.u-stats>div+div{border-left:1px solid var(--u-line)}
.u-stats>div:first-child{padding-left:0}
.u-stats dt{font-size:var(--u-text-sm);color:var(--u-gray)}
.u-stats dd{margin:0;font-size:calc(var(--u-text) + 7px);font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
```
