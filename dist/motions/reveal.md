---
name: 글자 나타나기
en: Text Reveal
group: 글자와 숫자
where: 첫 화면 제목
since: 0.1.0
---

## 쓸 때

- 앱을 켠 첫 화면의 한 문장.

## 쓰지 않을 때

- 스크롤할 때마다 제목이 올라오게 하는 것.

## 예

```html
<p class="u-m-rev">토요일 오후 두 시, 연남동에서</p>
```

## 생김새

```css
.u-m-rev{font-size:18px;line-height:1.4;font-weight:700;letter-spacing:-.02em;text-align:center}
.u-m-rev span{display:inline-block;overflow:hidden;vertical-align:bottom}
.u-m-rev i{display:block;font-style:normal;animation:u-m-rev .6s cubic-bezier(.2,0,0,1) calc(var(--i)*80ms) backwards}
@keyframes u-m-rev{from{transform:translateY(105%)}}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { const b = root.firstElementChild, t = b.textContent.trim(); b.innerHTML = t.split(/\s+/).map((w, i) => `<span><i style="--i:${i}">${w}</i></span>`).join(' ') }
```
