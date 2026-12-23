---
name: 아이콘 버튼
en: Icon Button
group: 버튼
wide: true
since: 0.1.0
---

글자 없이 아이콘만 있는 버튼.

## 쓸 때

- 뒤로, 닫기, 공유, 더 보기처럼 누구나 아는 것만.
- 화면에 늘 떠 있어야 하는 일 하나에 `u-icon-btn--floating`.

## 쓰지 않을 때

- 뜻이 한 번에 안 떠오르면 글자를 같이 쓴다.
- 카드마다 아이콘 버튼을 줄줄이 달지 않는다. 더 보기 하나로 모은다.

## 동작과 접근성

- `aria-label`에 하는 일을 적는다. 숫자가 붙으면 숫자까지 적는다("알림 3개").

## 예

### 기본

```html
<button class="u-icon-btn" type="button" aria-label="알림"><i class="u-icon u-icon--bell" aria-hidden="true"></i></button>
```

### 테두리

```html
<button class="u-icon-btn u-icon-btn--line" type="button" aria-label="공유"><i class="u-icon u-icon--share" aria-hidden="true"></i></button>
```

### 회색

```html
<button class="u-icon-btn u-icon-btn--gray" type="button" aria-label="거르기"><i class="u-icon u-icon--filter" aria-hidden="true"></i></button>
```

### 진하게

```html
<button class="u-icon-btn u-icon-btn--solid" type="button" aria-label="더하기"><i class="u-icon u-icon--plus" aria-hidden="true"></i></button>
```

### 떠 있는 버튼

```html
<button class="u-icon-btn u-icon-btn--floating" type="button" aria-label="기록하기"><i class="u-icon u-icon--plus" aria-hidden="true"></i></button>
```

### 숫자와 같이

```html
<span class="u-count"><button class="u-icon-btn" type="button" aria-label="알림 3개"><i class="u-icon u-icon--bell" aria-hidden="true"></i></button>
<small>3</small></span>
```

## 생김새

```css
.u-icon-btn{display:inline-grid;place-items:center;width:calc(var(--u-height) - 4px);height:calc(var(--u-height) - 4px);padding:0;border:0;background:none;border-radius:50%;flex:none;transition:background var(--u-fast)}
.u-icon-btn:hover{background:var(--u-fill)}
.u-icon-btn--line{box-shadow:inset 0 0 0 1px #b0b0b0;border-radius:var(--u-radius)}
.u-icon-btn--gray{background:var(--u-fill);border-radius:var(--u-radius)}
.u-icon-btn--solid{background:var(--u-main);color:var(--u-on-main);border-radius:var(--u-radius)}
.u-icon-btn--floating{width:calc(var(--u-height) + 10px);height:calc(var(--u-height) + 10px);background:var(--u-main);color:var(--u-on-main);box-shadow:0 4px 14px rgba(0,0,0,.24)}
.u-icon-btn:disabled{opacity:.35;cursor:not-allowed}
.u-count{position:relative;display:inline-grid}
.u-count>small{position:absolute;right:0;top:0;min-width:18px;padding:0 4px;border-radius:9px;background:#d92d20;color:#fff;font-size:12px;line-height:18px;font-weight:700;text-align:center}
```
