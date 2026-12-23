---
name: 타이핑
en: Typing
group: 글자와 숫자
where: 검색 예시, 챗봇
since: 0.1.0
---

## 쓸 때

- 검색칸에 찾는 말의 예를 보여 줄 때.

## 쓰지 않을 때

- 첫 화면 큰 제목. 커서가 깜빡이는 제목은 AI 티로 꼽힌다.

## 예

```html
<p class="u-m-type" data-v="근처 칼국수 맛집"><span></span></p>
```

## 생김새

```css
.u-m-type{width:100%;max-width:220px;white-space:nowrap;font-size:var(--u-text-sm);padding:9px 12px;border:1px solid var(--u-line-card);border-radius:var(--u-radius);background:#fff}
.u-m-type::after{content:"";display:inline-block;width:1.5px;height:1.1em;margin-left:1px;vertical-align:-.18em;background:var(--u-main);animation:u-m-blink 1s steps(1) infinite}
@keyframes u-m-blink{50%{opacity:0}}
```

## 움직임

`root`는 위 HTML을 감싼 요소다. 이 함수를 부르면 한 번 움직인다.

```js
root => { /* 한글은 자음, 모음, 받침 순서로 찍힌다 */
        const o = root.querySelector('span'), J = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', S = []; let done = '';
        for (const c of root.firstElementChild.dataset.v) { const k = c.charCodeAt(0) - 44032; if (k >= 0 && k < 11172) { S.push(done + J[k / 588 | 0], done + String.fromCharCode(44032 + k - k % 28)); if (k % 28) S.push(done + c) } else S.push(done + c); done += c }
        clearInterval(root.t); let i = 0; o.textContent = ''; root.t = setInterval(() => { o.textContent = S[i++]; if (i >= S.length) clearInterval(root.t) }, 65) }
```
