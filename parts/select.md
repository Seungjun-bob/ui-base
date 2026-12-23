---
name: 셀렉트박스
en: Select, Picker
group: 입력
wide: true
since: 0.1.0
---

정해진 것 가운데 고른다. 웹은 아래로 펼쳐지고 모바일은 바텀시트로 열린다.

## 쓸 때

- 고를 것이 다섯 개를 넘을 때.
- 간단하면 `<select class="u-input">`을 그대로 쓴다. 폰에서는 기기의 고르는 창이 뜬다.

## 쓰지 않을 때

- 네 개 이하면 펼쳐 놓는다. [라디오](radio.md)나 [칩](chip.md).

## 동작과 접근성

- 하나만 고르면 바로 닫힌다(`u-anchor--pick`). 여러 개면 열린 채로 두고 고른 것을 쉼표로 이어 보여 준다.
- 화살표로 옮기고 Enter로 고르고 Esc로 닫는다.

## 예

### 하나 고르기

```html half web
<div class="u-field" role="group" aria-label="담당">
  담당
  <div class="u-anchor u-anchor--pick">
    <button type="button" class="u-input u-input--picker" data-menu aria-expanded="false"><span>박하늘</span></button>
    <div class="u-menu" role="listbox" aria-label="담당" hidden>
      <button type="button" role="option" aria-selected="true">박하늘</button>
      <button type="button" role="option" aria-selected="false">이도윤</button>
      <button type="button" role="option" aria-selected="false">최세아</button>
      <button type="button" role="option" aria-selected="false">한여름</button>
    </div>
  </div>
</div>
```

### 여러 개 고르기

```html half web
<div class="u-field" role="group" aria-label="담당">
  담당
  <div class="u-anchor">
    <button type="button" class="u-input u-input--picker" data-menu aria-expanded="false"><span>박하늘, 이도윤</span></button>
    <div class="u-menu u-menu--checks" hidden>
      <label class="u-check"><input type="checkbox" name="select" checked><span>박하늘</span></label>
      <label class="u-check"><input type="checkbox" name="select" checked><span>이도윤</span></label>
      <label class="u-check"><input type="checkbox" name="select"><span>최세아</span></label>
      <label class="u-check"><input type="checkbox" name="select"><span>한여름</span></label>
    </div>
  </div>
</div>
```

### 열린 모습

```html half look web
<div class="u-menu u-menu--open" role="listbox" aria-label="담당">
  <button type="button" role="option" aria-selected="true">박하늘</button>
  <button type="button" role="option" aria-selected="false">이도윤</button>
  <button type="button" role="option" aria-selected="false">최세아</button>
  <button type="button" role="option" aria-selected="false">한여름</button>
</div>
```

### 하나 고르기

```html half app
<div class="u-field" role="group" aria-label="담당">
  담당
  <div class="u-anchor u-anchor--pick">
    <button type="button" class="u-input u-input--picker" data-open="d-one"><span>박하늘</span></button>
    <dialog class="u-dialog u-dialog--sheet" id="d-one">
      <section class="u-sheet">
        <h4>담당</h4>
        <div class="u-options" role="listbox" aria-label="담당">
          <button type="button" role="option" aria-selected="true">박하늘</button>
          <button type="button" role="option" aria-selected="false">이도윤</button>
          <button type="button" role="option" aria-selected="false">최세아</button>
          <button type="button" role="option" aria-selected="false">한여름</button>
        </div>
      </section>
    </dialog>
  </div>
</div>
```

### 여러 개 고르기

```html half app
<div class="u-field" role="group" aria-label="담당">
  담당
  <div class="u-anchor">
    <button type="button" class="u-input u-input--picker" data-open="d-many"><span>박하늘, 이도윤</span></button>
    <dialog class="u-dialog u-dialog--sheet" id="d-many">
      <section class="u-sheet">
        <h4>담당</h4>
        <div class="u-options u-options--checks">
          <label class="u-check"><input type="checkbox" name="select" checked><span>박하늘</span></label>
          <label class="u-check"><input type="checkbox" name="select" checked><span>이도윤</span></label>
          <label class="u-check"><input type="checkbox" name="select"><span>최세아</span></label>
          <label class="u-check"><input type="checkbox" name="select"><span>한여름</span></label>
        </div>
        <button class="u-btn u-full" type="button" data-close>완료</button>
      </section>
    </dialog>
  </div>
</div>
```

## 생김새

```css
select.u-input,.u-input--picker{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-position:right 12px center;background-size:18px;background-repeat:no-repeat;padding-right:36px}
.u-input--picker{display:flex;align-items:center;text-align:left}
:where([data-input=under]) :is(select.u-input,.u-input--picker){background-position-x:right}
.u-menu.u-menu--checks{padding:4px 12px}
.u-options{display:grid;gap:2px;margin:0 -8px}
.u-options--checks{margin:0}
.u-options>button{display:flex;align-items:center;justify-content:space-between;min-height:calc(var(--u-height) + 2px);padding:0 8px;border:0;border-radius:var(--u-radius-field);background:none;text-align:left}
.u-options [aria-selected=true]{font-weight:700;color:var(--u-on-soft)}
.u-options [aria-selected=true]::after{content:"";width:12px;height:6px;margin:0 6px 4px 0;border:solid var(--u-main);border-width:0 0 2.5px 2.5px;transform:rotate(-45deg)}
```

## 움직이는 코드

```js
on('click', '.u-anchor--pick :is(.u-menu,.u-options)>button', b => {
  const a = b.closest('.u-anchor'); $('.u-input--picker span', a).textContent = b.textContent;
  $$(':is(.u-menu,.u-options)>button', a).forEach(x => x.setAttribute('aria-selected', x === b));
  b.closest('dialog')?.close(); $('.u-input--picker', a).focus();
});
on('change', '.u-anchor :is(.u-menu--checks,.u-options--checks) input', i => {
  const a = i.closest('.u-anchor'), L = $$(':is(.u-menu--checks,.u-options--checks) input:checked', a);
  $('.u-input--picker span', a).textContent = L.map(x => x.nextElementSibling.textContent).join(', ') || '고르기';
});
```
