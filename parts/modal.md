---
name: 모달
en: Modal, Dialog
group: 띄우기
wide: true
since: 0.1.0
---

하던 일을 멈추고 답해야 하는 창.

## 쓸 때

- 되돌릴 수 없는 일을 하기 전에.
- 제목은 물음으로, 버튼은 그 답으로("예약을 취소할까요?" / "취소하기").

## 쓰지 않을 때

- 알려 주기만 하면 [토스트](toast.md).
- 모바일에서 고르게 할 때는 [바텀시트](bottom-sheet.md).
- 창 위에 창을 띄우지 않는다.

## 동작과 접근성

- `<dialog>`를 쓴다. Esc로 닫히고, 열린 동안 뒤쪽은 눌리지 않는다.
- 여는 버튼에 `data-open="창 id"`, 닫는 버튼에 `data-close`. 바깥을 눌러도 닫힌다.

## 예

### 확인

```html half look=center
<section class="u-modal">
  <h4>예약을 취소할까요?</h4>
  <p>되돌릴 수 없습니다.</p>
  <div class="u-pair">
    <button class="u-btn u-btn--sub" type="button" data-close>닫기</button>
    <button class="u-btn" type="button" data-close>취소하기</button>
  </div>
</section>
```

### 적기

```html half look=center
<section class="u-modal">
  <h4>메모 남기기</h4>
  <div class="u-stack">
    <input class="u-input" placeholder="제목" aria-label="제목"><textarea class="u-input" placeholder="내용" aria-label="내용"></textarea>
    <div class="u-pair">
      <button class="u-btn u-btn--sub" type="button" data-close>닫기</button>
      <button class="u-btn" type="button" data-close>저장</button>
    </div>
  </div>
</section>
```

### 눌러서 열기

```html half
<div class="u-line">
  <button class="u-btn u-btn--sub" type="button" data-open="d-ask">확인 모달</button>
  <button class="u-btn u-btn--sub" type="button" data-open="d-form">적기 모달</button>
</div>
<dialog class="u-dialog" id="d-ask">
  <section class="u-modal">
    <h4>예약을 취소할까요?</h4>
    <p>되돌릴 수 없습니다.</p>
    <div class="u-pair">
      <button class="u-btn u-btn--sub" type="button" data-close>닫기</button>
      <button class="u-btn" type="button" data-close>취소하기</button>
    </div>
  </section>
</dialog>
<dialog class="u-dialog" id="d-form">
  <section class="u-modal">
    <h4>메모 남기기</h4>
    <div class="u-stack">
      <input class="u-input" placeholder="제목" aria-label="제목"><textarea class="u-input" placeholder="내용" aria-label="내용"></textarea>
      <div class="u-pair">
        <button class="u-btn u-btn--sub" type="button" data-close>닫기</button>
        <button class="u-btn" type="button" data-close>저장</button>
      </div>
    </div>
  </section>
</dialog>
```

## 생김새

```css
.u-dialog{width:min(340px,calc(100vw - 32px));max-width:none;max-height:none;margin:auto;padding:0;border:0;background:none;overflow:visible;opacity:0;transform:scale(.97);transition:opacity var(--u-mid),transform var(--u-slow) var(--u-ease-slow),overlay var(--u-slow) allow-discrete,display var(--u-slow) allow-discrete}
.u-dialog[open]{opacity:1;transform:none;@starting-style{opacity:0;transform:scale(.97)}}
.u-dialog::backdrop{background:rgba(0,0,0,0);transition:background var(--u-slow),overlay var(--u-slow) allow-discrete,display var(--u-slow) allow-discrete}
.u-dialog[open]::backdrop{background:rgba(0,0,0,.5);@starting-style{background:rgba(0,0,0,0)}}
.u-modal{width:100%;padding:20px;border-radius:var(--u-radius-lg);background:#fff}
.u-modal h4,.u-sheet h4,.u-drawer h4{margin:0;padding:0 0 4px;font-size:calc(var(--u-text) + 3px);font-weight:700;color:var(--u-ink)}
.u-modal p{margin-bottom:18px;color:var(--u-ink-2)}
.u-modal .u-stack{margin-top:8px}
```

## 움직이는 코드

```js
on('click', '[data-open]', b => document.getElementById(b.dataset.open)?.showModal());
on('click', 'dialog', (d, e) => { if (e.target === d || e.target.closest('[data-close]')) d.close() });
```
