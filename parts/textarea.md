---
name: 텍스트 영역
en: Textarea
group: 입력
since: 0.1.0
---

여러 줄을 적는 칸.

## 쓸 때

- 요청 사항, 후기처럼 두 줄 넘게 적을 때.
- 글자 수에 끝이 있으면 칸 아래에 적는다.

## 쓰지 않을 때

- 이름, 주소처럼 한 줄이면 [인풋](input.md).

## 예

### 예

```html full
<label class="u-field">남길 말<textarea class="u-input" rows="4">문 앞에 두고 문자 주세요.</textarea><small class="u-help">200자까지 적을 수 있습니다.</small></label>
```

## 생김새

```css
textarea.u-input{min-height:84px;padding:10px calc(var(--u-height)*.32);line-height:1.5;resize:vertical}
:where([data-input=under]) textarea.u-input{padding:10px 2px}
```
