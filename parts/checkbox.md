---
name: 체크박스
en: Checkbox
group: 입력
since: 0.1.0
---

켜고 끄는 것을 여러 개 고른다. 저장을 눌러야 적용된다.

## 쓸 때

- 약관 동의, 여러 개 고르기.

## 쓰지 않을 때

- 누르는 순간 적용되면 [스위치](switch.md).
- 하나만 고르면 [라디오](radio.md).

## 예

### 예

```html full
<label class="u-check"><input type="checkbox" name="checkbox" checked><span>문 앞에 두기</span></label>
<label class="u-check"><input type="checkbox" name="checkbox"><span>할인 소식 받기</span></label>
<label class="u-check"><input type="checkbox" name="checkbox" disabled><span>품절</span></label>
```

## 생김새

```css
.u-check{display:flex;align-items:center;gap:10px;min-height:calc(var(--u-height) - 2px);cursor:pointer}
.u-check input{appearance:none;flex:none;width:20px;height:20px;margin:0;border:1.5px solid var(--u-line-strong);background:#fff;cursor:pointer;transition:border var(--u-mid) var(--u-ease),background var(--u-fast)}
.u-check:has(:disabled){color:#767676;cursor:default}
.u-check input:disabled{border-color:#cfcfcf;background:#f1f1f1;cursor:default}
.u-check input[type=checkbox]{display:grid;place-items:center;border-radius:min(calc(var(--u-radius)*.4),5px)}
.u-check input[type=checkbox]:checked{border-color:var(--u-main);background:var(--u-main)}
.u-check input[type=checkbox]::after{content:"";width:10px;height:5px;border:solid var(--u-on-main);border-width:0 0 2.5px 2.5px;transform:translateY(-1.5px) rotate(-45deg) scale(.3);opacity:0;transition:transform var(--u-mid) var(--u-ease),opacity var(--u-fast)}
.u-check input[type=checkbox]:checked::after{transform:translateY(-1.5px) rotate(-45deg);opacity:1}
```
