---
name: 툴팁
en: Tooltip
group: 띄우기
on: web
wide: true
since: 0.1.0
---

마우스를 올리면 짧은 설명이 뜬다.

## 쓸 때

- 아이콘 버튼의 이름, 줄여 쓴 말의 뜻.

## 쓰지 않을 때

- 꼭 알아야 하는 내용은 넣지 않는다. 폰에서는 안 보인다.

## 예

### 올려 보세요

```html
<span class="u-tooltip"><button class="u-btn u-btn--sub" type="button">쿠폰 받기</button>
<span role="tooltip">12월 31일까지 쓸 수 있습니다</span></span>
```

### 열린 모습

```html look
<span class="u-tooltip u-tooltip--on" style="margin-top:36px"><button class="u-icon-btn u-icon-btn--line" type="button" aria-label="알림"><i class="u-icon u-icon--bell" aria-hidden="true"></i></button>
<span role="tooltip">알림</span></span>
```

## 생김새

```css
.u-tooltip{position:relative;display:inline-block}
.u-tooltip>[role=tooltip]{position:absolute;left:50%;bottom:calc(100% + 8px);width:max-content;max-width:200px;padding:6px 10px;border-radius:min(calc(var(--u-radius)*.5),10px);background:#222;color:#fff;font-size:var(--u-text-sm);pointer-events:none;opacity:0;transform:translate(-50%,4px);transition:opacity var(--u-fast),transform var(--u-mid) var(--u-ease)}
.u-tooltip>[role=tooltip]::after{content:"";position:absolute;left:50%;top:100%;margin-left:-5px;border:5px solid transparent;border-top-color:#222}
.u-tooltip:is(:hover,:focus-within,.u-tooltip--on)>[role=tooltip]{opacity:1;transform:translate(-50%,0)}
```
