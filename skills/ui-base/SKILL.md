---
name: ui-base
description: 웹이나 모바일 화면을 만들거나 고칠 때 쓴다. 버튼, 입력칸, 셀렉트박스, 탭, 모달, 바텀시트, 표, 토스트 같은 컴포넌트 43개와 색, 모서리, 모션, 한국어 문구 규칙이 들어 있다. 화면, UI, 페이지, 컴포넌트, 디자인, 랜딩, 관리자 얘기가 나오면 먼저 읽는다.
metadata:
  version: "0.1.1"
---

# ui-base

화면을 만들 때 이 순서로 한다.

1. [references/DESIGN.md](references/DESIGN.md)를 읽는다. 프로젝트에 `DESIGN.md`가 따로 있으면 그쪽 값이 먼저다.
2. `DESIGN.md`의 시작 화면을 그대로 쓴다. ui.css와 ui.js는 거기 적힌 주소로 부르고, 내용을 파일에 옮겨 적지 않는다. 인터넷 없이 써야 하면 `assets/`의 두 파일을 복사해 부른다. 이미 있으면 다시 넣지 않는다.
3. 아래 표에서 쓸 컴포넌트를 찾아 그 파일만 읽고 HTML을 그대로 가져온다. 새로 만들지 않는다.
4. 다 만들면 `node scripts/check.mjs 폴더`를 돌려 나온 것을 고친다. 일부러 어긴 줄에는 `ui-ok: 까닭`을 적는다.

React Native, Swift, Kotlin으로 만들 때는 같은 값과 모양으로 옮기고, 언제 쓰는지와 동작은 컴포넌트 파일에 적힌 대로 한다.

## 버튼

- [버튼 Button](references/parts/button.md): 누르면 일이 일어나는 것.
- [아이콘 버튼 Icon Button](references/parts/icon-button.md): 글자 없이 아이콘만 있는 버튼.

## 입력

- [인풋 Input, Text Field](references/parts/input.md): 한 줄짜리 글을 적는 칸.
- [텍스트 영역 Textarea](references/parts/textarea.md): 여러 줄을 적는 칸.
- [검색 Search](references/parts/search.md): 찾는 말을 적는 칸.
- [세그먼트 Segmented Control](references/parts/segment.md): 같은 내용을 보는 방법을 바꾼다.
- [셀렉트박스 Select, Picker](references/parts/select.md): 정해진 것 가운데 고른다.
- [날짜 선택 Date Picker, Calendar](references/parts/date-picker.md): 달력에서 날을 고른다.
- [체크박스 Checkbox](references/parts/checkbox.md): 켜고 끄는 것을 여러 개 고른다.
- [라디오 Radio](references/parts/radio.md): 여럿 가운데 하나만 고른다.
- [스위치 Switch, Toggle](references/parts/switch.md): 누르는 순간 켜지고 꺼진다.
- [슬라이더 Slider](references/parts/slider.md): 정확하지 않아도 되는 숫자를 끌어서 고른다.
- [스테퍼 Stepper, Quantity](references/parts/stepper.md): 개수를 하나씩 더하고 뺀다.
- [칩 Chip, Filter](references/parts/chip.md): 짧은 말 가운데 고르거나 거른다.

## 이동

- [탭 Tabs](references/parts/tabs.md): 한 화면 안에서 내용을 바꾼다.
- [상단 바 Top Navigation, App Bar](references/parts/top-bar.md): 앱 화면 맨 위. (모바일)
- [하단 탭 Bottom Navigation, Tab Bar](references/parts/bottom-nav.md): 앱의 큰 갈래를 옮겨 다닌다. (모바일)
- [헤더 Header, Global Navigation](references/parts/header.md): 웹 화면 맨 위. (웹)
- [사이드바 Sidebar](references/parts/sidebar.md): 일하는 화면 옆에 늘 있는 메뉴. (웹)
- [브레드크럼 Breadcrumb](references/parts/breadcrumb.md): 지금 어디 안에 있는지. (웹)
- [페이지네이션 Pagination](references/parts/pagination.md): 긴 목록을 쪽으로 나눠 넘긴다. (웹)

## 보여 주기

- [리스트 List](references/parts/list.md): 같은 종류가 위아래로 이어지는 것.
- [아코디언 Accordion](references/parts/accordion.md): 제목을 누르면 아래로 펼쳐진다.
- [카드 Card](references/parts/card.md): 한 덩어리로 다뤄지는 것.
- [테이블 Table](references/parts/table.md): 칸을 맞춰 여러 줄을 견준다. (웹)
- [배지 Badge, Tag](references/parts/badge.md): 상태나 갈래를 짧게 적은 표시.
- [아바타 Avatar](references/parts/avatar.md): 사람을 나타내는 동그란 사진이나 이름 글자.
- [밀어서 지우기 Swipe Action](references/parts/swipe-action.md): 목록 한 줄을 왼쪽으로 밀면 버튼이 나온다. (모바일)
- [사진 Image](references/parts/photo.md): 자리 크기를 먼저 정해 두고 그 안을 채우는 사진.
- [구분선 Divider, Separator](references/parts/divider.md): 내용을 나눈다.

## 띄우기

- [모달 Modal, Dialog](references/parts/modal.md): 하던 일을 멈추고 답해야 하는 창.
- [바텀시트 Bottom Sheet](references/parts/bottom-sheet.md): 아래에서 올라오는 창. (모바일)
- [액션시트 Action Sheet](references/parts/action-sheet.md): 한 가지에 할 수 있는 일을 아래에 모아 보여 준다. (모바일)
- [드로어 Drawer, Side Panel](references/parts/drawer.md): 옆에서 나오는 창. (웹)
- [드롭다운 메뉴 Dropdown Menu](references/parts/dropdown.md): 버튼 아래로 할 일이 펼쳐진다.
- [팝오버 Popover](references/parts/popover.md): 버튼 옆에 작은 칸이 떠서 그 자리에서 고른다.
- [툴팁 Tooltip](references/parts/tooltip.md): 마우스를 올리면 짧은 설명이 뜬다. (웹)

## 상태와 알림

- [토스트 Toast, Snackbar](references/parts/toast.md): 잘 됐다고 잠깐 알려 주고 사라진다.
- [알림 상자 Alert, Callout](references/parts/notice.md): 그 자리에서 알아야 하는 것.
- [빈 화면 Empty State](references/parts/empty-state.md): 아직 아무것도 없을 때.
- [프로그레스 Progress](references/parts/progress.md): 얼마나 됐는지 보여 준다.
- [스피너 Spinner](references/parts/spinner.md): 기다리는 중.
- [스켈레톤 Skeleton](references/parts/skeleton.md): 내용이 오기 전에 자리만 먼저 보여 준다.

## 모션

필요한 것만 하나씩 가져다 쓴다. 한 화면에 하나.

- [좋아요 Like](references/motions/like.md): 찜, 좋아요
- [복사 Copy](references/motions/copy.md): 계좌, 주소, 링크
- [로딩 후 완료 Loading to Done](references/motions/done.md): 결제, 보내기
- [흔들기 Shake](references/motions/shake.md): 비밀번호가 틀렸을 때
- [숫자 올라가기 Number Ticker](references/motions/number.md): 모은 금액, 통계
- [글자 나타나기 Text Reveal](references/motions/reveal.md): 첫 화면 제목
- [타이핑 Typing](references/motions/type.md): 검색 예시, 챗봇
- [글자 바꾸기 Text Rotate](references/motions/rotate.md): 한 줄로 여러 가지 소개
- [반짝이는 글자 Shimmer Text](references/motions/shimmer.md): 기다리는 동안
- [형광펜 Highlight](references/motions/mark.md): 긴 글에서 한 군데
- [차례로 나타나기 Stagger](references/motions/stagger.md): 목록을 처음 열 때
- [항목 넣고 빼기 List Enter, Exit](references/motions/item.md): 장바구니, 할 일
- [카드 펼치기 Shared Layout](references/motions/card.md): 카드를 눌러 자세히 볼 때
- [페이지 전환 Page Transition](references/motions/page.md): 목록에서 다음 화면으로
- [흐르는 띠 Marquee](references/motions/marquee.md): 후기, 로고 줄
- [폭죽 Confetti](references/motions/confetti.md): 목표 달성, 첫 결제
- [기울기 Tilt](references/motions/tilt.md): 카드, 이용권
- [카드 넘기기 Carousel](references/motions/swipe.md): 사진, 배너

## 화면 예시

- [글 Article](references/screens/app-article.md): 글자를 크게, 버튼은 맨 끝에. 읽는 동안 끼어드는 것이 없다. (모바일)
- [장바구니 Cart](references/screens/app-cart.md): 무엇을 얼마에 사는지 줄로 보여 주고, 합계는 버튼 바로 위에 둔다. (모바일)
- [첫 화면 Home](references/screens/app-home.md): 앱을 열면 처음 보이는 화면. 지금 할 일 하나를 맨 위에, 나머지는 줄로. (모바일)
- [모임 Meetup](references/screens/app-meetup.md): 언제 어디서 누가 오는지. 답은 버튼 두 개로 끝낸다. (모바일)
- [이번 달 쓴 돈 Spending](references/screens/app-spending.md): 숫자 하나를 크게, 나머지는 날짜 순서로. (모바일)
- [오늘 할 일 Today](references/screens/app-work.md): 지금 해야 하는 것부터. 끝낸 것은 아래로 보낸다. (모바일)
- [글 목록 Articles](references/screens/web-articles.md): 제목이 곧 디자인이다. 상자와 그림 없이 글로만 나눈다. (웹)
- [모임 찾기 Groups](references/screens/web-club.md): 언제 모이고 자리가 있는지를 줄에서 바로 보여 준다. (웹)
- [주문 내역 Orders](references/screens/web-orders.md): 어디까지 왔는지가 먼저다. 할 수 있는 일은 줄마다 하나. (웹)
- [손님이 찾는 화면 Search Results](references/screens/web-search.md): 찾은 가게를 줄로 보여 주고, 빈 시간을 그 줄에서 바로 누르게 한다. 같은 카드를 바둑판처럼 놓지 않는다. (웹)
- [거래 내역 Statement](references/screens/web-statement.md): 기간을 고르면 표가 바로 바뀐다. 들어온 돈과 나간 돈은 부호로 나눈다. (웹)
- [날짜와 시간 고르기 Booking](references/screens/app-book.md): 고르는 것을 한 화면에 두고, 아래에 고정된 버튼 하나로 끝낸다. (모바일)
- [주문서 Checkout](references/screens/app-order.md): 이미 아는 것은 채워 두고 바꿀 수 있게만 한다. (모바일)
- [날짜 정하기 Poll](references/screens/app-poll.md): 되는 날을 여러 개 고르게 하고, 몇 명이 되는지 바로 보여 준다. (모바일)
- [돈 보내기 Transfer](references/screens/app-send.md): 한 화면에 물음 하나. 버튼에 금액과 받는 사람을 그대로 적는다. (모바일)
- [가게에서 쓰는 화면 Admin](references/screens/web-admin.md): 하루에 몇 번씩 여는 화면. 숫자는 한 줄로 잇고 표가 바로 보이게 한다. (웹)
- [정보 적기 Form](references/screens/app-form.md): 칸은 위에서 아래로 한 줄씩. 버튼은 아래에 고정한다. (모바일)
