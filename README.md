# ui-base

AI에게 화면을 시킬 때마다 디자인이 바뀌지 않게 하는 한국어 디자인 틀입니다.
느낌과 색을 고르면 버튼부터 표까지 한 벌로 맞춰지고, 그대로 AI에게 주거나 코드로 씁니다.

![느낌을 바꾼 네 화면](docs/preview.png)

설치할 것이 없습니다. HTML, CSS, 순수 자바스크립트이고 압축하면 11KB입니다. 상업용으로도 무료입니다(MIT).

## 쓰는 방법

### AI 채팅에 붙여 넣기

[`dist/index.html`](dist/index.html)을 내려받아 열고, 느낌과 색을 고른 뒤 "프롬프트 복사"를 누릅니다. ChatGPT나 Claude에 붙여 넣고 맨 윗줄에 만들 화면을 적습니다.

### Claude Code나 Codex에 넣어 두기

```
npx skills add Seungjun-bob/ui-base
```

프로젝트 폴더에서 한 번만 하면 됩니다. 그다음부터는 "예약 화면 만들어 줘"라고만 해도 이 디자인으로 만듭니다.
다른 느낌을 골랐으면 페이지에서 DESIGN.md를 복사해 프로젝트 맨 위에 두세요. 그 값이 먼저입니다.

### 직접 쓰기

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Seungjun-bob/ui-base@0.1.1/dist/ui.css">
<script src="https://cdn.jsdelivr.net/gh/Seungjun-bob/ui-base@0.1.1/dist/ui.js" defer></script>

<body class="u">
  <button class="u-btn" type="button">예약하기</button>
</body>
```

컴포넌트마다 HTML과 쓸 때, 쓰지 않을 때가 [`parts/`](parts)에 파일 하나씩 있습니다.

## 만든 화면 검사하기

```
node dist/check.mjs 폴더
```

새로 만든 버튼, 바로 적은 색, AI 티, 어색한 한국어 문구를 줄 번호와 함께 알려 줍니다.

## 더하고 고치기

컴포넌트 하나가 파일 하나입니다. 넣고 만들기만 하면 페이지, 프롬프트, 스킬, 검사, 시험에 저절로 들어갑니다.

```
node tools/new.mjs parts rating "별점" "Rating" 입력   # 빈 틀 만들기
node tools/build.mjs                                    # dist 새로 만들기
python3 test/test.py                                    # 시험
```

| 무엇 | 어디 |
|---|---|
| 컴포넌트, 모션, 화면 | `parts/` `motions/` `screens/` |
| 느낌, 색, 글꼴, 모서리 | `theme.json` |
| 규칙(색, 배치, 문구, AI 티) | `rules/` |
| 묶음과 순서, 판 번호 | `kit.json` |
| 채점 기준과 점수 | `test/SCORE.md` |
| 만들어진 것(직접 고치지 않음) | `dist/` `skills/` |

무거워지지 않게 `build`가 크기를 재고, 정한 것보다 커지면 멈춥니다.

## 라이선스

[MIT](LICENSE). 글꼴은 들어 있지 않고 각 글꼴의 주소로 부릅니다. Pretendard, Noto Sans KR, IBM Plex Sans KR, 나눔고딕, 고운바탕은 모두 SIL Open Font License입니다.
