"""보는 페이지와 복사한 코드 시험. 컴포넌트 목록은 페이지에서 읽으므로 새로 넣은 것도 저절로 잰다.
python3 test/test.py            전부(동시에)
python3 test/test.py 이름 ...    views picks menu press pressapp motion paste contrast phone 가운데
처음 한 번: pip install playwright && playwright install chromium webkit"""
import asyncio, re, sys, time
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent; URL = 'file://' + str(ROOT / 'dist/index.html'); FAIL = []
def ok(name, good, v=''):
    if not good: FAIL.append(f'{name} {v}')
    print('  통과' if good else '  실패', name, '' if good else v)
async def new(b, w=1360, h=900, on='web', **k):
    c = await b.new_context(viewport={'width': w, 'height': h}, **k); p = await c.new_page(); p.set_default_timeout(8000); p.err = []
    p.on('pageerror', lambda e: p.err.append(str(e)[:160])); p.on('console', lambda m: p.err.append(m.text[:160]) if m.type == 'error' else None)
    if on: await c.add_init_script(f'if(!localStorage["uibase.2.on"])localStorage["uibase.2.on"]="{on}"')
    await c.add_init_script('navigator.clipboard&&(navigator.clipboard.writeText=t=>{window.__c=t;return Promise.resolve()})')
    await p.goto(URL, timeout=30000); await p.wait_for_timeout(600); return p
pick = lambda p, k, v: p.evaluate(f'document.querySelector("[name=p-{k}][value={v}]").click()')
CHOICES = '[...document.querySelectorAll("#panel [type=radio]:not([name=p-look])")].map(x=>[x.name.slice(2),x.value])'
OVER = '''()=>{const W=innerWidth,o=[];if(document.documentElement.scrollWidth>W)o.push('가로로 넘침 '+document.documentElement.scrollWidth);
document.querySelectorAll('main .vs .u').forEach(u=>{const s=u.closest('.sec').id,z=u.closest('.desk')||u.querySelector('table');if(z&&W<1300)return;
u.querySelectorAll('*').forEach(e=>{if(e.closest('[hidden],dialog:not([open]),.u-swipe,.u-tooltip,svg')||!e.offsetWidth||e.matches('input,textarea,select,.u-icon,.u-row'))return;if(e.scrollWidth>e.clientWidth+1&&e.clientWidth&&getComputedStyle(e).display!='inline')o.push(s+' '+(e.className||e.tagName)+' "'+e.textContent.trim().slice(0,10)+'"')});
const r=u.getBoundingClientRect(),m=u.closest('main').getBoundingClientRect();if(r.right>m.right+1&&!z)o.push('밖으로 나감 '+s)});
document.querySelectorAll('#panel .g span').forEach(e=>{if(e.offsetParent&&e.scrollWidth>e.clientWidth+1)o.push('고르는 칸 '+e.textContent)});return [...new Set(o)].slice(0,8)}'''
DIM = '''()=>{const P=c=>{const m=c.match(/[\\d.]+/g).map(Number);return m.length<4?[...m,1]:m},L=c=>{const f=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]};
const o=[];document.querySelectorAll('main .u *, #panel *, .top *, .dock *').forEach(e=>{if(![...e.childNodes].some(n=>n.nodeType==3&&n.data.trim())||!e.checkVisibility({opacityProperty:true,visibilityProperty:true})||e.closest('.u-m-shim,.u-m-page,.u-m-conf,:disabled')||e.closest('label')?.querySelector(':disabled'))return;let x=e,b=null;while(x){const s=getComputedStyle(x);if(s.backgroundImage!='none')return;const c=P(s.backgroundColor);if(c[3]>.5){b=c;break}x=x.parentElement}b=b||[255,255,255];const f=P(getComputedStyle(e).color),a=L(f),z=L(b),r=(Math.max(a,z)+.05)/(Math.min(a,z)+.05);if(r<3)o.push((e.closest('.sec')?.id||'겉')+' "'+e.textContent.trim().slice(0,10)+'" '+r.toFixed(1))});return [...new Set(o)].slice(0,10)}'''

async def views(b, w):
    async def one(w, on): p = await new(b, w, on=on); o = await p.evaluate(OVER); ok(f'폭 {w} {on}', not o and not p.err, (o, p.err)); await p.context.close()
    await asyncio.gather(*[one(w, on) for w in (1520, 1360, 1100, 1000, 768, 390, 360) for on in ('web', 'app')])
async def picks(b, w):
    async def one(w, on):
        p = await new(b, w, on=on); bad = []; L = await p.evaluate(CHOICES)
        for k, v in L[::-1]:
            await pick(p, k, v); o = await p.evaluate(OVER)
            if o: bad.append((k, v, o))
            if not await p.evaluate(f'JSON.parse(localStorage["uibase.2"])["{k}"]=="{v}"'): bad.append((k, v, '저장 안 됨'))
        for l in await p.evaluate('D.theme.looks.map(x=>x.id)'):
            await pick(p, 'look', l); o = await p.evaluate(OVER)
            if o or await p.evaluate('document.querySelector("[name=p-look]:checked")?.value') != l: bad.append((l, o))
        z = 'size' if on == 'web' else 'sizeApp'
        for s in 'sl':
            for c in ('c0', 'c99'):
                for t in ('line', 'pill', 'dark'):
                    for f in ('nanum', 'gowun'):
                        for k, v in ((z, s), ('corner', c), ('tab', t), ('font', f)): await pick(p, k, v)
                        o = await p.evaluate(OVER)
                        if o: bad.append((s, c, t, f, o))
        ok(f'고르기 {len(L)}가지와 조합 24벌 {w} {on}', not bad and not p.err, (bad[:4], p.err)); await p.context.close()
    await asyncio.gather(*[one(w, on) for w in (1360, 390) for on in ('web', 'app')])
async def menu(b, w):
    """창을 낮게 해서 메뉴에 스크롤이 생기게 하고, 진짜 마우스로 누른다. 메뉴가 튀면 여기서 걸린다"""
    Q = '()=>{const s=document.querySelector("#side"),a=s.querySelector("[aria-current]"),q=s.getBoundingClientRect(),r=a.getBoundingClientRect();return {m:Math.round(s.scrollTop+s.scrollLeft),now:a.hash.slice(1),seen:r.top>=q.top-1&&r.bottom<=q.bottom+1&&r.left>=q.left-1&&r.right<=q.right+1,end:innerHeight+scrollY>=document.documentElement.scrollHeight-4}}'
    async def one(b, name, w, h, on):
        p = await new(b, w, h, on=on); ids = await p.evaluate('[...document.querySelectorAll("#side a")].map(a=>a.hash.slice(1))'); bad = []; line = 56 if w > 920 else 110
        for i in ids + ids[::-5]:
            a = p.locator(f'#side a[href="#{i}"]'); await a.scroll_into_view_if_needed(); m0 = (await p.evaluate(Q))['m']; await a.click(); T = []
            for _ in range(3): await p.wait_for_timeout(40); T.append(await p.evaluate(Q))
            y = await p.evaluate(f'document.getElementById("{i}").getBoundingClientRect().top'); r = T[-1]
            if any(abs(t['m'] - m0) > 2 for t in T): bad.append((i, '메뉴가 움직임', m0, [t['m'] for t in T]))
            if r['now'] != i or not r['seen']: bad.append((i, '표시가 다름', r))
            if abs(y - line) > 2 and not r['end']: bad.append((i, '도착이 다름', round(y)))
        if w > 920: await p.mouse.move(w / 2, h / 2)
        # 내용을 굴리면 표시가 따라오고, 메뉴 밖으로 안 나간다
        await p.evaluate('scrollTo({top:0,behavior:"instant"});dispatchEvent(new WheelEvent("wheel"))'); await p.wait_for_timeout(60); H = await p.evaluate('document.documentElement.scrollHeight'); seen = set()
        for y in range(0, H, 500):
            await p.evaluate(f'scrollTo({{top:{y},behavior:"instant"}})'); await p.wait_for_timeout(25); r = await p.evaluate(Q); seen.add(r['now'])
            if not r['seen']: bad.append((y, '표시가 메뉴 밖', r))
        ok(f'메뉴 {len(ids)}개 {name} {w}x{h} {on}, 굴릴 때 {len(seen)}곳', not bad and not p.err and len(seen) > 12, (bad[:4], p.err)); await p.context.close()
    async def hold(b, name):
        """크기와 글꼴을 바꿔도 보던 자리가 그대로인지"""
        p = await new(b, 1360, 800); bad = []
        for i in ('table', 'dropdown', 'm-2'):
            await p.evaluate(f'(()=>{{const e=document.getElementById("{i}");scrollTo({{top:e.getBoundingClientRect().top+scrollY-200,behavior:"instant"}});dispatchEvent(new WheelEvent("wheel"))}})()'); await p.wait_for_timeout(60)
            y = 'Math.round([...document.querySelectorAll(".sec")].find(e=>e.getBoundingClientRect().bottom>76).getBoundingClientRect().top)'
            for k, v in (('size', 'l'), ('font', 'gowun'), ('card', 'gray'), ('size', 's')):
                a = await p.evaluate(y); await pick(p, k, v); await p.wait_for_timeout(250); z = await p.evaluate(y)
                if abs(a - z) > 2: bad.append((i, k, v, a, z))
        ok(f'골라도 보던 자리 그대로 {name}', not bad, bad); h = await p.evaluate('document.querySelector("#main").offsetHeight'); await p.evaluate('document.querySelectorAll("[data-code],[data-mcode]").forEach(x=>x.click())'); await p.wait_for_timeout(100); ok(f'복사해도 줄이 안 밀림 {name}', h == await p.evaluate('document.querySelector("#main").offsetHeight')); await p.context.close()
    await asyncio.gather(one(b, '크롬', 1360, 620, 'web'), one(b, '크롬', 1360, 620, 'app'), one(b, '크롬', 390, 844, 'app'), one(w, '사파리', 1360, 620, 'web'), one(w, '사파리', 390, 844, 'app'), hold(b, '크롬'), hold(w, '사파리'))
async def contrast(b, w):
    async def one(on):
        p = await new(b, on=on); await p.evaluate('document.querySelectorAll("main .u .u-menu[hidden]").forEach(x=>x.hidden=false)'); bad = {}
        await p.add_style_tag(content='*{transition:none!important}')
        for k, v in await p.evaluate(CHOICES):
            if k in ('color', 'sub', 'input', 'tab', 'card', 'list'):
                await pick(p, k, v); await p.wait_for_timeout(60); o = await p.evaluate(DIM)
                if o: bad[f'{k} {v}'] = o
        ok(f'글씨가 묻히는 곳 {on}', not bad, bad); await p.context.close()
    await asyncio.gather(one('web'), one('app'))
MOVES = '''async([r,b])=>{const e=document.querySelector(r),btn=document.querySelector(b),look=()=>{const o=[];e.querySelectorAll('*').forEach(x=>{const q=x.getBoundingClientRect(),c=getComputedStyle(x);o.push([Math.round(q.x*4),Math.round(q.y*4),Math.round(q.width*4),Math.round(q.height*4),c.opacity,c.fill,c.backgroundPosition,c.backgroundSize,c.transform,x.scrollLeft].join())});return o.join('|')+e.textContent};
for(let k=0;k<2;k++){const S=new Set([look()]);btn?.click();const t=performance.now();while(performance.now()-t<1500){await new Promise(requestAnimationFrame);S.add(look())}if(S.size>4)return true}return false}'''
async def motion(b, w):
    async def part(k, w):
        p = await new(b, w); I = (await p.evaluate('D.motions.map(x=>x.id)'))[k::6]; bad = []
        for i in I:
            await p.locator(f'#mo-{i}').scroll_into_view_if_needed(); await p.wait_for_timeout(2600)
            if not await p.evaluate(MOVES, [f'#mo-{i}', f'[data-again={i}]']): bad.append((i, '안 움직임'))
        await p.context.close(); return bad, p.err, len(I)
    X = await asyncio.gather(*[part(k, w) for k in range(6) for w in (1360,)]); ok(f'모션 {sum(x[2] for x in X)}개 다 움직임', not any(x[0] or x[1] for x in X), [x for x in X if x[0] or x[1]])
async def press(b, w):
    p = await new(b); q = p.evaluate; V = lambda s: p.locator(s); W = p.wait_for_timeout
    await V('#slider input').fill('70'); ok('슬라이더 값', await V('#slider output').inner_text() == '70만원')
    a = V('#select [data-menu]').nth(0); await a.click(); await W(300); await V('#select .u-anchor .u-menu').nth(0).locator('button').nth(2).click(); await W(300); ok('셀렉트 고르고 닫힘', await a.inner_text() == '최세아' and not await V('#select .u-anchor .u-menu').nth(0).is_visible())
    await a.focus(); await p.keyboard.press('Enter'); [await p.keyboard.press(k) for k in ('ArrowDown', 'ArrowDown', 'Enter')]; ok('셀렉트 키보드', await a.inner_text() == '이도윤', await a.inner_text())
    m = V('#select [data-menu]').nth(1); await m.click(); await V('#select .u-menu--checks label').nth(2).click(); ok('셀렉트 여러 개', await m.inner_text() == '박하늘, 이도윤, 최세아'); await p.keyboard.press('Escape'); await W(300); ok('Esc로 닫힘', not await V('#select .u-menu--checks').is_visible())
    d = V('#date-picker [data-menu]'); await d.click(); await V('#date-picker .u-anchor header button').nth(1).click(); mon = await V('#date-picker .u-anchor header b').inner_text(); await V('#date-picker .u-anchor .u-calendar>div button').nth(8).click(); await W(300); ok('달 넘기고 날짜 고름', (await d.inner_text()).startswith(mon + ' 9일') and not await V('#date-picker .u-anchor .u-menu').is_visible(), await d.inner_text())
    await V('#tabs .u button').nth(1).click(); await W(400); r = await q('(()=>{const t=document.querySelector("#tabs .u-tabs"),b=t.children[1];return [t.style.getPropertyValue("--x"),b.offsetLeft+"px",b.getAttribute("aria-selected")]})()'); ok('탭 표시 이동', r[0] == r[1] and r[2] == 'true', r)
    await V('#pagination .u button').nth(6).click(); ok('다음 쪽', await V('#pagination [aria-current]').inner_text() == '2')
    await V('#sidebar .u button').nth(3).click(); ok('사이드바', await V('#sidebar [aria-current]').inner_text() == '알림')
    H = 'document.querySelectorAll("#accordion .u-accordion>div")[1].offsetHeight'; h = await q(H); await V('#accordion .u button').nth(1).click(); await W(450); ok('아코디언', h == 0 and await q(H) > 10)
    for sec, n in (('modal', 0), ('modal', 1), ('drawer', 0)):
        await V(f'#{sec} [data-open]').nth(n).click(); await W(400); o = await V('dialog[open]').count(); await V('dialog[open] [data-close]').last.click(); await W(500); ok(f'{sec} {n} 여닫기', o == 1 and await q('[...document.querySelectorAll("dialog")].every(x=>getComputedStyle(x).display=="none")'))
    await V('#modal [data-open]').nth(0).click(); await W(350); await p.mouse.click(300, 300); await W(400); ok('바깥 눌러 닫기', await V('dialog[open]').count() == 0)
    await V('#dropdown [data-menu]').click(); await V('#dropdown .u-anchor .u-menu button').nth(1).click(); await W(300); ok('드롭다운', not await V('#dropdown .u-anchor .u-menu').is_visible())
    await V('#popover [data-menu]').click(); await V('#popover .u-anchor label').nth(2).click(); o = await V('#popover .u-anchor .u-menu').is_visible(); await V('#popover .u-anchor [data-close]').click(); await W(300); ok('팝오버', o and not await V('#popover .u-anchor .u-menu').is_visible())
    await V('#tooltip .u-tooltip button').nth(0).hover(); await W(300); ok('툴팁', await q('getComputedStyle(document.querySelector("#tooltip [role=tooltip]")).opacity') == '1')
    await V('#toast [data-toast]').last.click(); await W(300); o = await V('.u-toast-pop').count(); await W(3100); ok('토스트 떴다 사라짐', o == 1 and await V('.u-toast-pop').count() == 0)
    s = V('#stepper .u-stepper').nth(0); [await s.locator('button').nth(0).click() for _ in range(2)]; ok('스테퍼 끝에서 꺼짐', await s.locator('output').inner_text() == '0' and await s.locator('button').nth(0).is_disabled()); await s.locator('button').nth(1).click(); ok('스테퍼 더하기', await s.locator('output').inner_text() == '1' and not await s.locator('button').nth(0).is_disabled())
    c = await q('(()=>{const c=document.createElement("div");c.className="u-calendar";c.dataset.day="2027-03-10";c.dataset.min="2027-03-05";c.dataset.max="2027-03-20";document.querySelector("#stepper .u").append(c);UI.init(c.parentNode);const n=[...c.querySelectorAll("div>button")].filter(b=>!b.disabled).map(b=>+b.textContent);c.remove();return [n[0],n.at(-1)]})()'); ok('달력에서 고를 수 있는 날', c == [5, 20], c)
    seen = []
    for l in ('shop', 'read', 'club', 'money'): await pick(p, 'look', l); await W(80); seen.append(await q('(()=>{const c=getComputedStyle(document.querySelector("#button .u-btn"));return [c.backgroundColor,c.borderRadius,c.fontFamily].join()})()'))
    ok('느낌마다 버튼이 다름', len(set(seen)) == 4, seen)
    await pick(p, 'corner', 'c0'); await W(80); ok('하나 고치면 느낌 표시가 풀림', await q('!document.querySelector("[name=p-look]:checked")')); await V('[data-sk]').click(); ok('명령 복사', (await q('window.__c')).startswith('npx skills add ')); await V('[data-start]').click(); ok('시작 화면 복사', '/ui.js"' in await q('window.__c'))
    await V('#notice [data-dismiss]').click(); ok('알림 닫기', not await V('#notice .u-notice--done').is_visible())
    await V('[data-about=button]').click(); ok('쓰는 법 펼치기', await V('#ab-button').is_visible()); await V('#ab-button a').first.click(); await W(100); ok('쓰는 법의 링크', await q('document.querySelector("#side [aria-current]").hash') == '#list')
    await V('#take').click(); ok('프롬프트 복사', '<!-- 스테퍼' in await q('window.__c')); await V('#more').click(); await V('#panel [data-file="DESIGN.md"]').click(); ok('자세히에서 DESIGN.md 복사', (await q('window.__c')).startswith('---\nversion: alpha'))
    await q('localStorage.removeItem("uibase.2.more")')
    await q('(()=>{const c=document.querySelector(".my input");c.value="#7a5c00";c.dispatchEvent(new Event("input",{bubbles:true}))})()'); await W(300); await p.reload(); await W(500); ok('직접 고른 색이 새로고침 뒤에도', await q('getComputedStyle(document.querySelector("#button .u-btn")).backgroundColor') == 'rgb(122, 92, 0)'); ok('누르는 동안 오류 없음', not p.err, p.err)
async def pressapp(b, w):
    p = await new(b, on='app'); q = p.evaluate; V = lambda s: p.locator(s); W = p.wait_for_timeout
    await V('#bottom-nav .u button').nth(2).click(); ok('하단 탭', await V('#bottom-nav [aria-current]').inner_text() == '예약')
    a = V('#select [data-open]').nth(0); await a.click(); await W(400); await V('dialog[open] .u-options button').nth(2).click(); await W(500); ok('셀렉트 바텀시트', await a.inner_text() == '최세아' and await V('dialog[open]').count() == 0)
    m = V('#select [data-open]').nth(1); await m.click(); await W(400); await V('dialog[open] label').nth(2).click(); await V('dialog[open] [data-close]').click(); await W(500); ok('여러 개 바텀시트', await m.inner_text() == '박하늘, 이도윤, 최세아')
    d = V('#date-picker [data-open]'); await d.click(); await W(400); await V('dialog[open] .u-calendar header button').nth(1).click(); await V('dialog[open] .u-calendar>div button').nth(8).click(); await W(500); ok('날짜 바텀시트', ' 9일' in await d.inner_text() and await V('dialog[open]').count() == 0)
    for sec in ('bottom-sheet', 'action-sheet', 'modal'):
        await V(f'#{sec} [data-open]').first.click(); await W(450); o = await V('dialog[open]').count(); await V('dialog[open] [data-close]').last.click(); await W(500); ok(f'{sec} 여닫기', o == 1 and await V('dialog[open]').count() == 0)
    r = await q('(()=>{const d=document.createElement("div");d.innerHTML=`<header class="u-top-bar"><strong>예약 내용</strong></header>`;document.querySelector("#top-bar .u").append(d);const h=d.firstChild,s=h.firstChild.getBoundingClientRect(),b=h.getBoundingClientRect();const o=[Math.round(s.x+s.width/2-b.x-b.width/2),s.width>150];d.remove();return o})()'); ok('뒤로 버튼이 없어도 이름이 가운데', abs(r[0]) <= 1 and r[1], r)
    r = await q('(()=>{const b=[...document.querySelectorAll("#date-picker .u-calendar>div button")].filter(x=>x.offsetWidth)[9];return [b.offsetWidth,b.offsetHeight]})()'); ok('폰 달력 칸 44px', min(r) >= 44, r)
    S = '[...document.querySelectorAll("#swipe-action .u-swipe")].map(x=>Math.round(x.scrollLeft))'; r0 = await q(S); await V('#swipe-action .u-swipe>.u-row').nth(0).click(); await W(600); r1 = await q(S); ok('밀어서 지우기', r0[0] == 0 and r0[1] > 60 and r1[0] > 60, [r0, r1])
    await V('.pf label').nth(0).click(); await W(300); ok('웹으로 바꾸기', await V('#sidebar').count() == 1 and await V('#bottom-nav').count() == 0); ok('누르는 동안 오류 없음(모바일)', not p.err, p.err)
PROPS = ['background-color', 'color', 'border-radius', 'font-size', 'font-weight', 'font-family', 'padding-left', 'box-shadow', 'border-top-color', 'gap', 'background-image', 'transition-duration', 'min-height']
READ = '([r,P])=>[...document.querySelectorAll(r+" [class]")].filter(e=>!e.closest("svg")).map(e=>{const c=getComputedStyle(e);return [[...e.classList].filter(x=>x.startsWith("u-")&&x!="u-moving").join(" ")+"|"+(e.type||"")+(e.disabled||"")+(e.checked||"")+[...e.attributes].filter(a=>a.name.startsWith("aria-")&&a.name!="aria-label").map(a=>a.name+a.value).join(),...P.map(k=>c.getPropertyValue(k))]})'
async def paste(b, w):
    """복사한 것을 빈 페이지에 붙여 원래와 같은지. 하나씩, 그리고 ui.css 와 ui.js 로"""
    async def blank(h, w=900):
        q = await b.new_page(viewport={'width': w, 'height': 900}); q.err = []; q.on('pageerror', lambda e: q.err.append(str(e)[:120])); await q.set_content('<!DOCTYPE html><meta charset=utf-8><body style="margin:20px">' + h); await q.wait_for_timeout(350); return q
    async def one(on):
        p = await new(b, on=on)
        for k, v in dict(color='green', corner='c8', shadow='mid', sub='soft', input='fill', tab='dark', card='shadow', font='noto', motion='spring').items(): await pick(p, k, v)
        await p.wait_for_timeout(500); ids = await p.evaluate('[...document.querySelectorAll("[data-code]")].map(x=>x.dataset.code)'); bad = []; size = []
        async def part(i):
            h = await p.evaluate(f'(()=>{{document.querySelector("[data-code={i}]").click();return window.__c}})()'); size.append(len(h)); A = {}; [A.setdefault(x[0], []).append(x[1:]) for x in await p.evaluate(READ, [f'#{i} .vs', PROPS])]
            q = await blank(h); T = await q.evaluate(READ, ['.u', PROPS]); d = [(i, x[0][:50], [(PROPS[n], v, A[x[0]][0][n]) for n, v in enumerate(x[1:]) if v != A[x[0]][0][n]][:2]) for x in T if x[0] in A and x[1:] not in A[x[0]]]
            if d or q.err or not T: bad.append((d[:2], q.err, len(T)))
            await q.close()
        for k in range(0, len(ids), 8): await asyncio.gather(*[part(i) for i in ids[k:k + 8]])
        ok(f'하나씩 붙여도 똑같음 {on} {len(ids)}개({min(size) // 1000}~{max(size) // 1000}천 자)', not bad, bad[:4]); await p.context.close()
    async def whole():
        p = await new(b); css, js, body = [await p.evaluate(x) for x in ('KIT(D).uiCss(D.theme.default,"web")', 'KIT(D).uiJs("web")', 'D.parts.map(p=>KIT(D).html(p,"web")).join("")')]
        body = re.search(r'```html[^\n]*\n(.*?)\n```', (ROOT / 'screens/web-search.md').read_text(), re.S)[1] + body
        q = await blank(f'<style>{css}</style><div class="u">{body}</div><script>{js}</script>'); a = q.locator('.u-anchor--pick .u-input--picker').first; await a.click(); await q.locator('.u-anchor--pick .u-menu button').nth(2).click(); await q.locator('[data-open=d-drawer]').click(); await q.wait_for_timeout(400); ok('ui.css, ui.js 만으로 셀렉트와 드로어', await a.inner_text() == '최세아' and await q.locator('dialog[open]').count() == 1 and not q.err, q.err)
        t = await p.evaluate('KIT(D).forAI(D.theme.default,"web")'); ok(f'AI에게 줄 글 {len(t) // 1000}천 자', '{{' not in t and 'undefined' not in t and '/ui.css' in t and len(t) < 22000); await q.set_viewport_size({'width': 390, 'height': 800}); await q.wait_for_timeout(200); ok('폰 너비에서 모바일 크기', await q.evaluate('document.querySelector(".u-btn:not(.u-btn--sm)").offsetHeight') == 48)
    async def mot():
        p = await new(b); ids = await p.evaluate('D.motions.map(x=>x.id)'); bad = []
        async def m(i):
            h = await p.evaluate(f'(()=>{{document.querySelector("[data-mcode={i}]").click();return window.__c}})()'); q = await blank(h, 300)
            await q.wait_for_timeout(2600)
            if not await q.evaluate(MOVES, ['.u-motion', '.u-motion']) or q.err: bad.append((i, q.err))
            await q.close()
        for k in range(0, len(ids), 6): await asyncio.gather(*[m(i) for i in ids[k:k + 6]])
        ok(f'모션 {len(ids)}개를 붙여도 움직임', not bad, bad)
    await asyncio.gather(one('web'), one('app'), whole(), mot())
async def phone(b, w):
    p = await new(b, 390, 844, on=None, has_touch=True, is_mobile=True); q = p.evaluate; ok('폰에서는 모바일부터', await q('document.querySelector("[name=on]:checked").value') == 'app'); ok('폰 가로', await q('document.documentElement.scrollWidth') == 390)
    await p.locator('[data-dock=look]').click(); await p.locator('[name=p-look][value=money]').click(); ok('아래 칸에서 느낌', await p.locator('[data-dock=look] b').inner_text() == '금융' and await p.locator('[data-dock=color] b').inner_text() == '파랑'); await p.locator('[data-more]').click(); await p.locator('[data-dock=tab]').click(); await p.locator('[name=p-tab][value=dark]').click(); ok('아래 칸에서 고름', await p.locator('[data-dock=tab] b').inner_text() == '진하게'); await p.mouse.click(200, 300); ok('바깥 눌러 닫힘', await p.locator('.pk.on').count() == 0)
    await q('document.querySelector("[name=on][value=web]").click()'); await p.wait_for_timeout(300); await p.locator('#side a[href="#header"]').click(); await p.wait_for_timeout(200); await p.locator('#header .u-header-menu>[data-menu]').click(); await p.wait_for_timeout(350)
    ok('폰 너비 헤더 메뉴가 끝까지 보임', await q('(()=>{const b=[...document.querySelectorAll("#header .u-header-menu .u-menu button")].at(-1),r=b.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===b})()')); ok('폰 오류 없음', not p.err, p.err)
ALL = dict(views=views, picks=picks, menu=menu, contrast=contrast, motion=motion, press=press, pressapp=pressapp, paste=paste, phone=phone)
async def main():
    names = sys.argv[1:] or list(ALL); t = time.time()
    async with async_playwright() as pw:
        b, w = await pw.chromium.launch(), await pw.webkit.launch() if 'menu' in names else None
        async def run(n):
            try: await ALL[n](b, w)
            except Exception as e: ok(n, False, ' '.join(str(e).split())[:400])
        await asyncio.gather(*[run(n) for n in names]); await b.close()
        if w: await w.close()
    print(f'\n{time.time() - t:.0f}초.', f'실패 {len(FAIL)}: ' + ' / '.join(x[:300] for x in FAIL) if FAIL else '전부 통과'); sys.exit(bool(FAIL))
asyncio.run(main())
