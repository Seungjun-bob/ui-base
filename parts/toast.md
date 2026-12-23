---
name: 토스트
en: Toast, Snackbar
group: 상태와 알림
since: 0.1.0
---

잘 됐다고 잠깐 알려 주고 사라진다.

## 쓸 때

- 저장, 지움, 복사.
- 지웠을 때는 되돌리기를 같이.

## 쓰지 않을 때

- 오류는 토스트로 알리지 않는다. 읽기 전에 사라진다.

## 동작과 접근성

- 코드에서는 `UI.toast("저장했습니다")`, 되돌리기까지 있으면 `UI.toast("지웠습니다", 되돌리는 함수)`.
- 되돌리기가 있으면 5초, 없으면 2.6초 뒤에 사라진다.

## 예

### 예

```html full
<div class="u-toast"><span>한 개를 지웠습니다</span><button type="button" data-toast="되돌렸습니다">되돌리기</button></div>
```

### 예

```html
<button class="u-btn u-btn--sub" type="button" data-toast="저장했습니다">토스트 띄우기</button>
```

## 생김새

```css
.u-toast{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:calc(var(--u-height) + 2px);padding:0 16px;border-radius:min(var(--u-radius),16px);background:#222;color:#fff}
.u-toast button{min-height:var(--u-height);padding:0;border:0;background:none;color:#fff;font-weight:700;white-space:nowrap}
.u-toast-pop{position:fixed;left:50%;bottom:calc(var(--u-dock,0px) + 24px);z-index:9;width:min(340px,calc(100vw - 32px));transform:translateX(-50%);opacity:1;transition:opacity var(--u-mid),transform var(--u-slow) var(--u-ease-slow);@starting-style{opacity:0;transform:translate(-50%,24px)}}
.u-toast-pop--out{opacity:0;transform:translate(-50%,12px)}
```

## 움직이는 코드

```js
UI.toast = (text, undo) => {
  $('.u-toast-pop')?.remove(); const t = Object.assign(document.createElement('div'), { className: 'u u-toast-pop' }); t.setAttribute('role', 'status');
  t.innerHTML = `<div class="u-toast"><span></span>${undo ? '<button type="button">되돌리기</button>' : ''}</div>`; $('span', t).textContent = text; document.body.append(t);
  const bye = () => { t.classList.add('u-toast-pop--out'); setTimeout(() => t.remove(), 300) };
  $('button', t)?.addEventListener('click', () => { undo(); bye() }); setTimeout(bye, undo ? 5000 : 2600);
};
on('click', '[data-toast]', b => UI.toast(b.dataset.toast));
```
