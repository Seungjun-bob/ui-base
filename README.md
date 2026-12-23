# ui-base

AI한테 화면을 시킬 때마다 버튼이랑 색이 바뀌는 게 싫어서 만든 디자인 틀입니다.
느낌과 색을 한 번 골라 두면 다음에 시켜도 같은 모양으로 나옵니다.

[![버튼과 인풋 견본, 오른쪽에서 느낌과 색을 고른다](docs/web.png)](https://seisalab.com/ui/)

[seisalab.com/ui](https://seisalab.com/ui/)에서 고르고 "프롬프트 복사"를 눌러 ChatGPT나 Claude에 붙여 넣으면 됩니다.

## Claude Code, Codex

```sh
npx skills add Seungjun-bob/ui-base
```

프로젝트 폴더에서 한 번 실행해 두면 "예약 화면 만들어 줘"라고만 해도 이 디자인으로 만듭니다. 기본은 검정에 예약 느낌입니다. 다른 걸 골랐다면 같은 페이지에서 DESIGN.md를 복사해 프로젝트 맨 위에 두세요.

## HTML

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Seungjun-bob/ui-base@0.1.1/dist/ui.css">
<script src="https://cdn.jsdelivr.net/gh/Seungjun-bob/ui-base@0.1.1/dist/ui.js" defer></script>

<body class="u">
  <button class="u-btn" type="button">예약하기</button>
</body>
```

컴포넌트 코드는 [parts](parts), 고치는 법은 [AGENTS.md](AGENTS.md)에 있습니다.

## 라이선스

MIT. 상업용으로 써도 됩니다.
