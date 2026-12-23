---
name: 인풋
en: Input, Text Field
group: 입력
since: 0.1.0
---

한 줄짜리 글을 적는 칸.

## 쓸 때

- 이름은 칸 위에 늘 보이게 둔다(`u-field`).
- 틀리면 `aria-invalid="true"`와 `u-error`로 어떻게 고치는지 적는다.

## 쓰지 않을 때

- 안내 글(placeholder)만으로 이름을 대신하지 않는다. 적기 시작하면 사라진다.
- 고를 것이 정해져 있으면 [셀렉트박스](select.md)나 [칩](chip.md).

## 동작과 접근성

- 폰에서는 글씨가 16px 밑으로 내려가지 않는다. 더 작으면 아이폰이 화면을 확대한다.
- 전화번호는 `inputmode="tel"`, 금액은 `inputmode="numeric"`을 넣는다.

## 예

### 기본

```html full
<label class="u-field">이름<input class="u-input" placeholder="예약하는 분"></label>
```

### 틀렸을 때

```html full
<label class="u-field">이메일<input class="u-input" value="sea@" aria-invalid="true"><small class="u-error">@ 뒤를 마저 적어 주세요.</small></label>
```

### 못 고침

```html full
<label class="u-field">가게<input class="u-input" value="연남점" disabled></label>
```

## 생김새

```css
.u-field{display:grid;gap:6px;width:100%;font-size:var(--u-text-sm);font-weight:600;color:var(--u-ink-2)}
.u-input{width:100%;min-height:var(--u-height);padding:0 calc(var(--u-height)*.32);border:1px solid var(--u-line-strong);border-radius:var(--u-radius-field);background:#fff;color:var(--u-ink);font-size:var(--u-text);font-weight:400}
.u-input::placeholder{color:var(--u-gray);opacity:1}
.u-input:focus{outline:2px solid var(--u-main);outline-offset:-1px}
:where([data-input=fill]) .u-input{background-color:var(--u-fill);border-color:transparent}
:where([data-input=under]) .u-input{border-width:0 0 1.5px;border-color:var(--u-ink);border-radius:0;padding:0 2px;background-color:transparent}
.u-input[aria-invalid=true]{border-color:var(--u-danger);box-shadow:inset 0 0 0 1px var(--u-danger)}
:where([data-input=under]) .u-input[aria-invalid=true]{box-shadow:none}
.u-input:disabled{background-color:#f4f4f4;color:#767676;border-color:#d9d9d9;opacity:1}
.u-error{color:var(--u-danger);font-weight:400;font-size:var(--u-text-sm)}
.u-help{color:var(--u-gray);font-weight:400;font-size:var(--u-text-sm)}
@media(max-width:600px){.u-input{font-size:max(16px,var(--u-text))}}
```
