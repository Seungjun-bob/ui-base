---
name: 검색
en: Search
group: 입력
since: 0.1.0
---

찾는 말을 적는 칸.

## 쓸 때

- 목록이 한 화면을 넘을 때.
- 안내 글에는 무엇으로 찾는지 적는다("가게 이름").

## 쓰지 않을 때

- 열 개 남짓이면 검색 대신 다 보여 준다.

## 예

### 예

```html full
<label class="u-search"><i class="u-icon u-icon--find" aria-hidden="true"></i><input class="u-input" type="search" placeholder="가게 이름" aria-label="검색"></label>
```

## 생김새

```css
.u-search{position:relative;display:block;width:100%}
.u-search>.u-icon{position:absolute;left:12px;top:calc(50% - 10px);color:var(--u-gray)}
.u-search>.u-input{padding-left:40px}
```
