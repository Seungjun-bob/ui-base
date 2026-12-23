---
version: alpha
name: ui-base
description: "색: 검정, 글꼴: Pretendard, 라운딩: 12, 그림자: 얇게, 웹 크기: 보통, 모바일 크기: 보통, 모션: 차분하게, 보조 버튼: 테두리, 입력칸: 테두리, 탭: 밑줄, 카드: 테두리, 리스트: 선"
colors:
  primary: "#111111"
  on-primary: "#ffffff"
  primary-soft: "#ececec"
  on-primary-soft: "#111111"
  surface: "#ffffff"
  on-surface: "#111111"
  muted: "#6b6b6b"
  line: "#e6e6e6"
  fill: "#f2f2f2"
  error: "#c4320a"
  on-error: "#ffffff"
typography:
  headline-md:
    fontFamily: "Pretendard Variable"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.5
  body-md:
    fontFamily: "Pretendard Variable"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Pretendard Variable"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: "Pretendard Variable"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.5
rounded:
  field: 8px
  md: 12px
  lg: 16px
  chip: 36px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
motion:
  state-change:
    duration: 120ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 300ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    height: 38px
  button-danger:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    rounded: "{rounded.md}"
    height: 38px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.field}"
    height: 38px
  chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.chip}"
---

# ui-base

## Overview

- 버튼, 셀렉트박스, 모달처럼 이미 있는 것은 새로 만들지 않고 가져다 쓴다. 없으면 가장 가까운 것을 고쳐 쓰고, 무엇이 없었는지 말한다.
- 색, 모서리, 크기는 숫자로 적지 않고 `--u-` 값으로 쓴다. 그래야 디자인을 바꿔도 화면 코드를 안 고친다.
- 화면을 만들기 전에 이 화면에서 할 일 하나를 정한다. 그 일의 버튼만 기본 버튼으로 한다.
- 이름, 금액, 후기, 숫자를 지어내지 않는다. 예시면 예시라고 적는다.

## Colors

대표 색 `#111111`, 그 위 글자 `#ffffff`, 연한 바탕 `#ececec`, 연한 바탕 위 글자 `#111111`. 글자 `#111111`, 설명 `#6b6b6b`, 선 `#e6e6e6`, 위험 `#c4320a`.

- 대표 색은 누르는 것과 고른 것에만 쓴다. 제목, 아이콘, 바탕을 물들이지 않는다.
- 나머지는 검정과 회색 세 단계로 한다. 회색은 설명 글에만 쓰고, 꼭 읽어야 하는 글은 검정으로.
- 빨강은 지우기와 오류에만. 할인이나 강조에 쓰지 않는다.
- 색만으로 뜻을 나누지 않는다. 글자를 같이 적는다.

## Typography

글꼴은 Pretendard. 웹은 본문 14px, 폰 너비에서는 16px.

- 글씨 크기는 본문(`--u-text`), 작은 글씨(`--u-text-sm`), 제목(`h1`, `h2`, `h3`)만 쓴다. 12px보다 작게 쓰지 않는다.
- 굵기는 400, 600, 700. 한 화면에서 굵은 글자가 절반을 넘으면 아무것도 안 보인다.
- 낱말 가운데서 줄이 안 바뀌게 되어 있다. 줄바꿈 규칙을 따로 적지 않는다.
- 목록, 표, 합계의 숫자는 폭이 이미 맞춰져 있다. 따로 적지 않는다.

## Layout

버튼과 입력칸 높이는 웹 38px, 폰 너비 48px.

- 모바일 화면은 `<div class="u-screen">` 안에 `u-top-bar`, `u-body`, `u-foot` 순서로 놓는다. 덩어리는 `u-body` 안에 `<section>`으로 나누고, 큰 버튼은 `u-foot`에 두면 아래에 붙는다. 폭과 간격, `body` 여백, `[hidden]`은 이미 맞춰져 있으니 다시 적지 않는다.
- 웹 화면은 `<div class="u-screen">` 안에 `u-header`와 `<main class="u-main">`. 옆 메뉴가 있으면 `u-split`.
- 옆으로 나란히 `u-line`, 반씩 `u-pair`, 양 끝으로 `u-head`, 위아래로 `u-stack`, 꽉 차게 `u-full`.
- 간격은 4, 8, 12, 16, 20, 24, 32만 쓴다. 가까운 것끼리 8, 덩어리 사이 16이나 24.
- 모바일은 좌우 20, 한 줄로. 웹은 가운데 1080 안에서 왼쪽에 맞춘다.
- 전부 가운데로 모으지 않는다. 가운데 정렬은 모달 한 개나 완료 화면처럼 짧은 것만.
- 덩어리마다 상자를 씌우지 않는다. 제목과 간격으로 나누고, 안 되면 선, 그래도 안 되면 카드.
- 모바일에서 누르는 것은 44px보다 작지 않게.

## Elevation & Depth

뜨는 것의 그림자는 `0 1px 3px rgba(0,0,0,.14)`.

- 그림자는 떠 있는 것(메뉴, 팝오버)에만. 제자리에 있는 것은 선이나 간격으로.
- 테두리와 넓은 그림자를 한 곳에 같이 쓰지 않는다.

## Shapes

기본 모서리 12px.

- 모서리는 하는 일마다 다르다. 버튼은 `--u-radius`, 카드는 `--u-radius-card`, 입력칸과 그 안에 든 것은 `--u-radius-field`, 칩은 `--u-radius-chip`, 화면 위에 뜨는 큰 것은 `--u-radius-lg`.
- 안쪽 모서리는 바깥보다 작게 한다.

## Motion & Micro-interaction

누름 120ms, 메뉴 200ms, 모달과 바텀시트 300ms.

- 누른 것에 답할 때, 무엇이 어디로 갔는지 보여 줄 때만 움직인다.
- 튕기는 움직임은 스위치, 체크처럼 작은 것에만. 모달과 바텀시트는 튕기지 않는다.
- 스크롤할 때마다 내용이 떠오르게 하지 않는다.
- `prefers-reduced-motion`이면 멈춘다. `ui.css`에 들어 있다.

## Voice & Content Strategy

- 버튼은 누르면 일어나는 일로. "확인", "제출" 말고 "예약하기", "저장".
- 버튼에 적은 말이 끝까지 이어진다. "저장"을 누르면 "저장했습니다".
- 오류는 무엇이 안 됐고 어떻게 하면 되는지. "오류가 발생했습니다"로 끝내지 않는다.
- 빈 화면은 무엇이 없는지와 할 일 하나.
- 말끝은 한 화면에서 하나로. "합니다"와 "해요"를 섞지 않는다.
- 광고 말투("손쉽게", "특별한", "지금 바로"), 긴 줄표, 가운뎃점, 이모지를 쓰지 않는다.

## Components

모양은 이렇게 골랐다: 보조 버튼 테두리, 입력칸 테두리, 탭 밑줄, 카드 테두리, 리스트 선. 화면은 이렇게 시작한다. `<style>`의 값과 `<body>`의 속성이 고른 디자인이다. 아이콘은 `<i class="u-icon u-icon--이름" aria-hidden="true"></i>`이고 이름은 back, next, down, x, more, menu, find, plus, minus, filter, home, cal, me, bell, photo, share.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Seungjun-bob/ui-base@0.1.1/dist/ui.css">
<style>
:root { --u-main: #111111; --u-on-main: #ffffff; --u-soft: #ececec; --u-on-soft: #111111; --u-font: "Pretendard Variable",Pretendard,sans-serif; --u-radius: 12px; --u-shadow: 0 1px 3px rgba(0,0,0,.14); --u-fast: 120ms; --u-mid: 200ms; --u-slow: 300ms; --u-ease: cubic-bezier(.2,0,0,1); --u-height: 38px; --u-text: 14px; --u-text-sm: 13px }
@media (max-width: 600px) { :root { --u-height: 48px; --u-text: 16px; --u-text-sm: 14px } }
</style>
<script src="https://cdn.jsdelivr.net/gh/Seungjun-bob/ui-base@0.1.1/dist/ui.js" defer></script>
</head>
<body class="u">

</body>
</html>
```

| 이름 | 클래스 | 쓰는 때 |
|---|---|---|
| 버튼 | `u-btn`, `u-btn--sub` | 누르면 일이 일어나는 것. |
| 아이콘 버튼 | `u-icon-btn`, `u-icon-btn--line` | 글자 없이 아이콘만 있는 버튼. |
| 인풋 | `u-field`, `u-input` | 한 줄짜리 글을 적는 칸. |
| 텍스트 영역 | `u-field`, `u-input` | 여러 줄을 적는 칸. |
| 검색 | `u-search` | 찾는 말을 적는 칸. |
| 세그먼트 | `u-segment` | 같은 내용을 보는 방법을 바꾼다. |
| 셀렉트박스 | `u-input--picker`, `u-options` | 정해진 것 가운데 고른다. |
| 날짜 선택 | `u-calendar` | 달력에서 날을 고른다. |
| 체크박스 | `u-check` | 켜고 끄는 것을 여러 개 고른다. |
| 라디오 | `u-check` | 여럿 가운데 하나만 고른다. |
| 스위치 | `u-switch` | 누르는 순간 켜지고 꺼진다. |
| 슬라이더 | `u-slider` | 정확하지 않아도 되는 숫자를 끌어서 고른다. |
| 스테퍼 | `u-stepper` | 개수를 하나씩 더하고 뺀다. |
| 칩 | `u-chips` | 짧은 말 가운데 고르거나 거른다. |
| 탭 | `u-tabs` | 한 화면 안에서 내용을 바꾼다. |
| 상단 바 | `u-top-bar`, `u-top-bar--home` (모바일) | 앱 화면 맨 위. |
| 하단 탭 | `u-bottom-nav` (모바일) | 앱의 큰 갈래를 옮겨 다닌다. |
| 헤더 | `u-header`, `u-header-menu` (웹) | 웹 화면 맨 위. |
| 사이드바 | `u-sidebar` (웹) | 일하는 화면 옆에 늘 있는 메뉴. |
| 브레드크럼 | `u-breadcrumb` (웹) | 지금 어디 안에 있는지. |
| 페이지네이션 | `u-pagination` (웹) | 긴 목록을 쪽으로 나눠 넘긴다. |
| 리스트 | `u-list`, `u-row` | 같은 종류가 위아래로 이어지는 것. |
| 아코디언 | `u-accordion` | 제목을 누르면 아래로 펼쳐진다. |
| 카드 | `u-card`, `u-stats` | 한 덩어리로 다뤄지는 것. |
| 테이블 | `u-table` (웹) | 칸을 맞춰 여러 줄을 견준다. |
| 배지 | `u-badge`, `u-badge--solid` | 상태나 갈래를 짧게 적은 표시. |
| 아바타 | `u-avatar`, `u-avatar--lg` | 사람을 나타내는 동그란 사진이나 이름 글자. |
| 밀어서 지우기 | `u-swipe` (모바일) | 목록 한 줄을 왼쪽으로 밀면 버튼이 나온다. |
| 사진 | `u-photo`, `u-photo--square` | 자리 크기를 먼저 정해 두고 그 안을 채우는 사진. |
| 구분선 | `u-divider`, `u-divider--thick` | 내용을 나눈다. |
| 모달 | `u-dialog`, `u-modal` | 하던 일을 멈추고 답해야 하는 창. |
| 바텀시트 | `u-dialog--sheet`, `u-sheet` (모바일) | 아래에서 올라오는 창. |
| 액션시트 | `u-action-sheet` (모바일) | 한 가지에 할 수 있는 일을 아래에 모아 보여 준다. |
| 드로어 | `u-dialog--drawer`, `u-drawer` (웹) | 옆에서 나오는 창. |
| 드롭다운 메뉴 | `u-anchor`, `u-anchor--inline` | 버튼 아래로 할 일이 펼쳐진다. |
| 팝오버 | `u-anchor`, `u-anchor--inline` | 버튼 옆에 작은 칸이 떠서 그 자리에서 고른다. |
| 툴팁 | `u-tooltip` (웹) | 마우스를 올리면 짧은 설명이 뜬다. |
| 토스트 | `u-toast`, `u-toast-pop` | 잘 됐다고 잠깐 알려 주고 사라진다. |
| 알림 상자 | `u-notice` | 그 자리에서 알아야 하는 것. |
| 빈 화면 | `u-empty` | 아직 아무것도 없을 때. |
| 프로그레스 | `u-progress`, `u-ring` | 얼마나 됐는지 보여 준다. |
| 스피너 | `u-spinner`, `u-spinner--sm` | 기다리는 중. |
| 스켈레톤 | `u-skeleton` | 내용이 오기 전에 자리만 먼저 보여 준다. |

## Do's and Don'ts

하지 않을 것

- 보라로 번지는 색, 크림색 바탕, 번지는 글자, 뿌연 유리
- 똑같은 카드 세 개 나란히. 아이콘, 제목, 설명 두 줄이 되풀이되는 것
- 숫자 카드 줄, "10,000+ 고객" 같은 지어낸 숫자
- 왼쪽에 색 줄을 그은 상자, 노랑과 초록과 분홍 상자 쌓기
- 제목 위 작은 영어 대문자, 제목 위 알약 배지
- 동그라미 안 아이콘, 이모지 아이콘, 버튼 끝 화살표 글자
- 흐르는 로고 띠, 깜빡이는 커서 제목, 스크롤할 때마다 떠오르기
- 모든 것을 가운데로, 모든 모서리를 똑같이

대신 할 것

- 그 서비스에만 있는 것을 먼저 보여 준다. 가게라면 빈 시간, 영수증이라면 금액.
- 실제 물건이나 화면에서 모양을 가져온다.
- 하나를 크게, 나머지는 조용히.
