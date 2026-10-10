#!/usr/bin/env node
/**
 * 프리즘 그리드 그래픽 고도화(2026-08-30) — index.html «스타일·스크립트 태그·출석표 CSS»만 패치.
 * 광고 지면(#ad-slots data-ad-start-bottom)·모든 id·module 스크립트 순서·문구는 무접촉(끝에서 검증한다).
 *   node scripts/gfx_patch_html.mjs
 * 입력: scripts/_pristine_index_20260824.html  출력: index.html
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const SRC = resolve(ROOT, 'scripts/_pristine_index_20260824.html');
const OUT = resolve(ROOT, 'index.html');
let html = readFileSync(SRC, 'utf8');
const crlf = html.includes('\r\n');
html = html.replace(/\r\n/g, '\n');
const log = [];
function count(s, sub) { return s.split(sub).length - 1; }
function patch(name, oldS, newS, times = 1) {
  const n = count(html, oldS);
  if (n !== times) throw new Error(`«${name}» anchor found ${n} times (need ${times})`);
  html = html.split(oldS).join(newS);
  log.push(`${name} ×${n}`);
}
function rep(name, oldS, newS, min = 1) {
  const n = count(html, oldS);
  if (n < min) throw new Error(`«${name}» found ${n} (< ${min})`);
  html = html.split(oldS).join(newS);
  log.push(`${name} ×${n}`);
}
/* 보존 대상 스냅샷(패치 전) */
const adSlot = html.match(/<div id="ad-slots"[\s\S]*?>/)[0];
const ids = (html.match(/ id="[^"]+"/g) || []).sort();
const moduleScripts = html.match(/<script type="module"[^>]*><\/script>/g);
const symbols = html.match(/<symbol id="pg-[^"]+"/g);

/* ── 1. 토큰: 블록 5색 재조정 + 디스플레이 서체 변수 ── */
patch('tokens',
`    --cyan:#5ce1e6;--rose:#ff708f;--gold:#ffd166;--violet:#ae8cff;--mint:#72f1a8;`,
`    /* 그래픽 고도화(2026-08-30) DESIGN.md §2 — 블록 5색과 같은 값(게임 COLORS 와 1:1). 변수 이름은 유지. */
    --cyan:#5fe0ff;--rose:#ff6b8f;--gold:#ffcd4f;--violet:#a48bff;--mint:#4de89a;
    --display:"Outfit",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",system-ui,sans-serif;`);
patch('grad', `    --grad:linear-gradient(135deg,#5ce1e6,#8f9bff 46%,#c98cff);`, `    --grad:linear-gradient(135deg,#5fe0ff,#8f9bff 46%,#c39cff);`);
patch('bg tokens', `    --bg0:#100c26;--bg1:#0b0918;--bg2:#06050f;`, `    --bg0:#140f30;--bg1:#0b0918;--bg2:#07061a;`);
patch('theme-color', `<meta name="theme-color" content="#0b0a1c">`, `<meta name="theme-color" content="#07061a">`);
rep('gold rgba', 'rgba(255,209,102,', 'rgba(255,205,79,', 8);
rep('cyan rgba', 'rgba(92,225,230,', 'rgba(95,224,255,', 4);
rep('mint rgba', 'rgba(114,241,168,', 'rgba(77,232,154,', 2);
rep('violet rgba', 'rgba(174,140,255,', 'rgba(164,139,255,', 3);

/* ── 2. 폰트(self-host, OFL) — Outfit 가변(600–700) latin 서브셋 32KB, 외부 요청 0 ── */
patch('font-face', `<style>\n  :root{`,
`<style>
  /* Outfit (Google Fonts, SIL OFL 1.1) — 가변 서체 latin 서브셋만 self-host(32KB, 외부 요청 0).
     한글은 unicode-range 밖이라 시스템 한글 폰트로 폴백된다. 숫자·영문·버튼만 디스플레이체. */
  @font-face{font-family:"Outfit";font-style:normal;font-weight:600 700;font-display:swap;
    src:url(./fonts/outfit-600-700-latin.woff2) format("woff2");
    unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
  :root{`);

/* ── 3. 디스플레이 서체 적용(제목·버튼·숫자) ── */
patch('btn font', `  .btn{position:relative;display:inline-flex;`, `  .btn{font-family:var(--display);position:relative;display:inline-flex;`);
patch('topbar h2 font', `  .topbar h2{flex:1;margin:0;`, `  .topbar h2{font-family:var(--display);flex:1;margin:0;`);
patch('starcount font', `  .starcount{display:inline-flex;`, `  .starcount{font-family:var(--display);font-variant-numeric:tabular-nums;display:inline-flex;`);
patch('statcard v font', `  .statcard .v{font-size:clamp(18px,3vmin,23px);font-weight:900;letter-spacing:-.02em;color:var(--ink)}`,
  `  .statcard .v{font-family:var(--display);font-size:clamp(19px,3vmin,24px);font-weight:700;letter-spacing:-.01em;color:var(--ink);font-variant-numeric:tabular-nums}`);
patch('scorebox v font', `  .scorebox .v{display:block;font-size:18px;font-weight:900;letter-spacing:-.03em;font-variant-numeric:tabular-nums;line-height:1.15}`,
  `  .scorebox .v{font-family:var(--display);display:block;font-size:19px;font-weight:700;letter-spacing:-.01em;font-variant-numeric:tabular-nums;line-height:1.15;
    transform-origin:right center}
  /* 점수 펀치 — 게임 js 가 점수 증가를 관찰해 punch/punch2 를 번갈아 붙인다(재트리거용 2개). */
  .scorebox .v.punch{animation:scorePunch .24s var(--ease)}
  .scorebox .v.punch2{animation:scorePunch2 .24s var(--ease)}
  @keyframes scorePunch{0%{transform:scale(1)}35%{transform:scale(1.22)}100%{transform:scale(1)}}
  @keyframes scorePunch2{0%{transform:scale(1)}35%{transform:scale(1.22)}100%{transform:scale(1)}}`);
patch('stage num font', `  .stage-card .num{font-size:clamp(19px,3.4vmin,23px);font-weight:900;letter-spacing:-.03em;line-height:1}`,
  `  .stage-card .num{font-family:var(--display);font-size:clamp(20px,3.4vmin,24px);font-weight:700;letter-spacing:-.01em;line-height:1}`);
patch('gb-name font', `  .gb-name{font-size:clamp(17px,3vmin,20px);font-weight:900;letter-spacing:-.028em;`, `  .gb-name{font-family:var(--display);font-size:clamp(17px,3vmin,20px);font-weight:700;letter-spacing:-.02em;`);
patch('gb-star font', `  .gb-star{flex:0 0 auto;font-size:13.5px;font-weight:900;`, `  .gb-star{font-family:var(--display);flex:0 0 auto;font-size:13.5px;font-weight:700;`);
patch('card h3 font', `  .card h3{margin:0 0 4px;font-size:clamp(24px,4.6vmin,32px);font-weight:900;letter-spacing:-.035em;word-break:keep-all}`,
  `  .card h3{font-family:var(--display);margin:0 0 4px;font-size:clamp(25px,4.6vmin,33px);font-weight:700;letter-spacing:-.025em;word-break:keep-all;text-wrap:balance}`);
patch('statlist b font', `  .statlist .row b{font-size:15px;font-weight:900;letter-spacing:-.02em;font-variant-numeric:tabular-nums}`,
  `  .statlist .row b{font-family:var(--display);font-size:16px;font-weight:700;letter-spacing:-.01em;font-variant-numeric:tabular-nums}`);
patch('mchip b font', `  .mchip b{color:var(--ink);font-weight:900}`, `  .mchip b{font-family:var(--display);color:var(--ink);font-weight:700}`);
patch('goalnum font', `  .goalchip .gt i{font-style:normal;margin-left:auto;flex:0 0 auto;color:var(--cyan);font-weight:900;font-variant-numeric:tabular-nums}`,
  `  .goalchip .gt i{font-family:var(--display);font-style:normal;margin-left:auto;flex:0 0 auto;color:var(--cyan);font-weight:700;font-variant-numeric:tabular-nums}`);
patch('endless bs font', `  .endless-card .bs{font-size:12px;font-weight:900;color:var(--gold);white-space:nowrap}`,
  `  .endless-card .bs{font-family:var(--display);font-size:12.5px;font-weight:700;color:var(--gold);white-space:nowrap;font-variant-numeric:tabular-nums}`);
patch('cnt font', `    background:var(--grad);color:#0e0a20;font-size:9px;font-weight:900;line-height:15px;text-align:center}`,
  `    background:var(--grad);color:#0e0a20;font-family:var(--display);font-size:9.5px;font-weight:700;line-height:15px;text-align:center}`);

/* ── 4. AI 티 해소 — 그라데이션 제목·아이브로우·트래킹 대문자·제로오프셋 글로우·헤어라인+광폭 섀도 ── */
patch('title solid',
`  h1.title{margin:0;font-size:clamp(40px,10.5vw,68px);line-height:.94;letter-spacing:-.045em;font-weight:900;
    background:linear-gradient(120deg,#ffffff,#9ff3f6 34%,#b79bff 66%,#ff9bb4);-webkit-background-clip:text;background-clip:text;color:transparent;
    word-break:keep-all;overflow-wrap:break-word}`,
`  /* ⛔그라데이션 텍스트 없음 — 단색 잉크 + 오프셋 있는 두 겹 그림자(프리즘 «분광» 은유는 색 오프셋으로). */
  h1.title{font-family:var(--display);margin:0;font-size:clamp(40px,10.5vw,68px);line-height:.96;letter-spacing:-.035em;font-weight:700;
    color:var(--ink);text-shadow:2px 2px 0 rgba(95,224,255,.42),-2px 2px 0 rgba(255,107,143,.34),0 10px 30px rgba(4,3,12,.6);
    word-break:keep-all;overflow-wrap:break-word;text-wrap:balance}`);
patch('kicker restyle',
`  .kicker{font-weight:900;letter-spacing:.22em;font-size:clamp(10px,1.6vmin,12px);color:var(--cyan);margin-bottom:12px;text-transform:uppercase}`,
`  /* 태그라인 — 제목 «아래» 본문형 한 줄(아이브로우 아님: 대문자·자간 없음). */
  .kicker{font-weight:700;letter-spacing:0;font-size:clamp(13px,1.9vmin,15px);color:var(--cyan);margin:12px 0 0}
  #resultOverlay .kicker{margin:0 0 10px;font-size:12.5px;color:var(--ink3)}`);
patch('kicker below h1',
`    <div class="kicker" id="kicker">놓기 · 터뜨리기 · 연쇄</div>
    <h1 class="title" id="gameTitle">프리즘 그리드</h1>`,
`    <h1 class="title" id="gameTitle">프리즘 그리드</h1>
    <div class="kicker" id="kicker">놓기 · 터뜨리기 · 연쇄</div>`);
patch('result kicker below h3',
`  <div class="kicker" id="resultKicker"></div>
  <h3 id="resultTitle"></h3>`,
`  <h3 id="resultTitle"></h3>
  <div class="kicker" id="resultKicker"></div>`);
patch('lede spacing', `  .lede{max-width:30em;margin:16px auto 0;`, `  .lede{max-width:30em;margin:14px auto 0;`);
patch('statcard k', `  .statcard .k{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;color:var(--ink3);
    text-transform:uppercase;margin-bottom:6px;word-break:keep-all}`,
  `  .statcard .k{display:block;font-size:11.5px;font-weight:700;letter-spacing:0;color:var(--ink3);margin-bottom:6px;word-break:keep-all}`);
patch('scorebox k', `  .scorebox .k{display:block;font-size:9.5px;font-weight:800;letter-spacing:.08em;color:var(--ink3);text-transform:uppercase}`,
  `  .scorebox .k{display:block;font-size:10.5px;font-weight:700;letter-spacing:0;color:var(--ink3)}`);
patch('sechead', `  .sechead{margin:22px 0 10px;font-size:11px;font-weight:900;letter-spacing:.14em;color:var(--ink3);text-transform:uppercase;text-align:left}`,
  `  .sechead{margin:22px 0 10px;font-size:13px;font-weight:800;letter-spacing:0;color:var(--ink2);text-align:left}`);
patch('lang-btn tracking', `    color:var(--ink3);font-size:11px;font-weight:800;letter-spacing:.04em;transition:.16s var(--ease)}`,
  `    color:var(--ink3);font-family:var(--display);font-size:11.5px;font-weight:700;letter-spacing:0;transition:.16s var(--ease)}`);
patch('primary shadow', `  .btn-primary{background:var(--grad);color:#0e0a20;box-shadow:0 12px 34px rgba(120,110,255,.32),inset 0 1px 0 rgba(255,255,255,.45)}
  .btn-primary:hover{filter:brightness(1.08);box-shadow:0 16px 42px rgba(120,110,255,.42)}`,
  `  .btn-primary{background:var(--grad);color:#0e0a20;box-shadow:0 10px 24px rgba(4,3,12,.45),inset 0 1px 0 rgba(255,255,255,.45)}
  .btn-primary:hover{filter:brightness(1.08);box-shadow:0 14px 30px rgba(4,3,12,.55)}`);
patch('brandmark shadow', `    box-shadow:0 18px 46px rgba(120,110,255,.34),inset 0 2px 0 rgba(255,255,255,.5);`, `    box-shadow:0 14px 34px rgba(4,3,12,.5),inset 0 2px 0 rgba(255,255,255,.5);`);
patch('stars glow', `  .stage-card .stars b{color:var(--gold);font-weight:400;text-shadow:0 0 10px rgba(255,205,79,.5)}`,
  `  .stage-card .stars b{color:var(--gold);font-weight:400;text-shadow:0 1px 6px rgba(255,205,79,.45)}`);
patch('bigstar glow', `  .bigstar.on{color:var(--gold);text-shadow:0 0 22px rgba(255,205,79,.65)}`, `  .bigstar.on{color:var(--gold);text-shadow:0 3px 16px rgba(255,205,79,.6)}`);
patch('daily glow', `    background:var(--gold);box-shadow:0 0 8px rgba(255,205,79,.8)}`, `    background:var(--gold);box-shadow:0 1px 6px rgba(255,205,79,.7)}`);
patch('card shadow', `    border:1px solid rgba(198,190,255,.18);box-shadow:0 30px 90px #000a,0 0 80px rgba(120,92,255,.1);`,
  `    border:1px solid rgba(198,190,255,.18);box-shadow:0 24px 56px rgba(0,0,0,.6);`);
patch('lang shadow', `    background:rgba(12,10,30,.94);box-shadow:0 12px 34px #0007;overflow-x:auto;scrollbar-width:none;`,
  `    background:rgba(12,10,30,.94);box-shadow:0 8px 20px #0006;overflow-x:auto;scrollbar-width:none;`);
patch('stage-card hover shadow', `box-shadow:0 12px 28px #0006}`, `box-shadow:0 10px 22px #0006}`);
patch('cur card shadow', `  .stage-card.cur{border-color:rgba(95,224,255,.55);box-shadow:0 0 0 1px rgba(95,224,255,.28),0 12px 30px rgba(95,224,255,.14)}`,
  `  .stage-card.cur{border-color:rgba(95,224,255,.55);box-shadow:0 0 0 1px rgba(95,224,255,.28),0 10px 24px rgba(4,3,12,.4)}`);
patch('daily card shadow', `  .stage-card.daily-pick{border-color:rgba(255,205,79,.6);box-shadow:0 0 0 1px rgba(255,205,79,.3),0 12px 30px rgba(255,205,79,.16)}`,
  `  .stage-card.daily-pick{border-color:rgba(255,205,79,.6);box-shadow:0 0 0 1px rgba(255,205,79,.3),0 10px 24px rgba(4,3,12,.4)}`);
patch('toast shadow', `    box-shadow:0 12px 34px #0008;max-width:88vw;word-break:keep-all}`, `    box-shadow:0 10px 24px #0008;max-width:88vw;word-break:keep-all}`);
patch('tools shadow', `    box-shadow:0 12px 34px #0007;transition:opacity .25s var(--ease)}`, `    box-shadow:0 10px 24px #0007;transition:opacity .25s var(--ease)}`);
/* 결과 카드 오라: 16초 무한 filter 애니메이션은 GPU 를 계속 깨운다(게임 루프와 공유, 유휴 20Hz 설계와 충돌) → 정적. */
patch('card aura static', `    background:conic-gradient(from 90deg,transparent,rgba(95,224,255,.09),transparent,rgba(255,112,143,.08),transparent);
    animation:auraHue 16s linear infinite}`,
  `    background:conic-gradient(from 90deg,transparent,rgba(95,224,255,.09),transparent,rgba(255,107,143,.08),transparent)}`);
patch('aura keyframes', `  @keyframes auraHue{to{filter:hue-rotate(1turn)}}\n`, ``);

/* ── 5. backdrop-filter 전량 제거(게임 루프와 GPU 공유, 60fps 절대 조건) — 불투명도로 대비 확보 ── */
patch('goalchip no blur', `  .goalchip{flex:1 1 auto;min-width:0;max-width:560px;padding:8px 14px 9px;border-radius:var(--r-m);background:rgba(14,11,32,.72);
    border:1px solid var(--line);backdrop-filter:blur(14px)}`,
  `  .goalchip{flex:1 1 auto;min-width:0;max-width:560px;padding:8px 14px 9px;border-radius:var(--r-m);background:rgba(12,10,28,.88);
    border:1px solid var(--line)}`);
patch('scorebox no blur', `  .scorebox{padding:7px 13px;border-radius:var(--r-m);background:rgba(14,11,32,.72);border:1px solid var(--line);
    backdrop-filter:blur(14px);text-align:right;min-width:78px}`,
  `  .scorebox{padding:7px 13px;border-radius:var(--r-m);background:rgba(12,10,28,.88);border:1px solid var(--line);
    text-align:right;min-width:78px}`);
patch('mchip no blur', `    border:1px solid var(--line2);font-size:11px;font-weight:800;color:var(--ink2);backdrop-filter:blur(10px);`,
  `    border:1px solid var(--line2);font-size:11px;font-weight:800;color:var(--ink2);`);
patch('tools no blur', `    padding:6px;border-radius:999px;background:rgba(14,11,32,.78);border:1px solid var(--line);backdrop-filter:blur(14px);`,
  `    padding:6px;border-radius:999px;background:rgba(12,10,28,.9);border:1px solid var(--line);`);
patch('overlay no blur', `    padding:calc(var(--sat) + 8px) 16px calc(var(--sab) + 8px);background:rgba(6,5,16,.58);backdrop-filter:blur(11px);`,
  `    padding:calc(var(--sat) + 8px) 16px calc(var(--sab) + 8px);background:rgba(6,5,16,.74);`);
patch('mchip bg', `  .mchip{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:999px;background:rgba(14,11,32,.7);`,
  `  .mchip{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:999px;background:rgba(12,10,28,.86);`);

/* ── 6. 출석표(사이클 스트립) + 메뉴 미니 표시 — DOM 은 public/game/attend-ui.js 가 만든다(읽기 전용, src 무접촉) ── */
patch('attend css', `  .footpad{height:10px}`,
`  .footpad{height:10px}
  /* ---------- 출석표 (2026-08-30) ----------
     읽기 전용 UI. 규칙·기록은 src/attendance.ts(무접촉)가 쓴 prism:attendanceV1 을 그대로 읽는다.
     7칸 사이클: 받은 날 체크·오늘 강조·마지막(7) 칸 크게. 배경 위에 뜨므로 자기 불투명 판을 깐다. */
  .attend{max-width:420px;margin:14px auto 0;padding:13px 14px 12px;border-radius:var(--r-m);
    background:rgba(12,10,28,.72);border:1px solid var(--line2);text-align:left}
  .attend-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:10px}
  .attend-head b{font-family:var(--display);font-size:14.5px;font-weight:700;letter-spacing:-.01em;color:var(--ink);word-break:keep-all}
  .attend-head span{font-family:var(--display);font-size:12.5px;font-weight:700;color:var(--ink3);font-variant-numeric:tabular-nums;white-space:nowrap}
  .attend-days{display:grid;grid-template-columns:repeat(6,1fr) 1.35fr;gap:6px;align-items:end}
  .ad{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
    min-height:44px;border-radius:12px;background:var(--card2);border:1px solid var(--line2);color:var(--ink3)}
  .ad span{font-family:var(--display);font-size:11px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums}
  .ad i{display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:rgba(255,255,255,.06);color:transparent}
  .ad i .pgi{width:11px;height:11px;stroke-width:2.6}
  .ad.done{background:rgba(77,232,154,.13);border-color:rgba(77,232,154,.34);color:var(--ink2)}
  .ad.done i{background:var(--mint);color:#062a17}
  .ad.today{background:rgba(95,224,255,.14);border-color:rgba(95,224,255,.7);color:var(--ink);
    box-shadow:0 0 0 1px rgba(95,224,255,.35),0 6px 16px rgba(4,3,12,.4)}
  .ad.today i{background:var(--cyan);color:#062230}
  .ad.last{min-height:56px;border-radius:14px;background:rgba(255,205,79,.1);border-color:rgba(255,205,79,.38)}
  .ad.last i{width:24px;height:24px;background:rgba(255,205,79,.18);color:var(--gold)}
  .ad.last i .pgi{width:14px;height:14px}
  .ad.last.done i,.ad.last.today i{background:var(--gold);color:#3a2600}
  .ad.last span{color:var(--gold)}
  .attend-foot{margin:10px 0 0;font-size:12px;font-weight:600;color:var(--ink3);line-height:1.5;word-break:keep-all}
  .attend-foot b{color:var(--ink2);font-weight:800}
  /* 스테이지 화면 한 줄 미니 표시 */
  .attend-mini{display:inline-flex;align-items:center;gap:7px;margin:0 0 12px;padding:6px 12px;border-radius:999px;
    background:rgba(12,10,28,.8);border:1px solid var(--line2);color:var(--ink2);font-size:12px;font-weight:700;word-break:keep-all}
  .attend-mini .pgi{width:13px;height:13px;stroke-width:2.4;color:var(--mint)}
  .attend-mini b{font-family:var(--display);font-weight:700;color:var(--ink);font-variant-numeric:tabular-nums}
  .attend-mini:empty,.attend.hidden,.attend-mini.hidden{display:none}`);
/* 체크 아이콘 심볼 추가(같은 규격) */
patch('check symbol', `<symbol id="pg-prism" viewBox="0 0 24 24">`,
  `<symbol id="pg-check" viewBox="0 0 24 24"><path d="m5 12.5 4.6 4.6L19 7.6"/></symbol>
<symbol id="pg-prism" viewBox="0 0 24 24">`);

/* ── 7. 스크립트: 블룸 레이어 + GSAP (classic) — sdk-boot.ts(module)가 게임을 동적 로드하기 «전»에 실행 ── */
patch('scripts head', `<canvas id="game" aria-label=""></canvas>`,
`<canvas id="game" aria-label=""></canvas>
<!-- 그래픽 고도화(2026-08-30): 블룸 후처리 레이어 + GSAP(Standard "No Charge" 라이선스, 상업 무료).
     둘 다 classic script — sdk-boot.ts(module, deferred)가 게임을 동적 로드하기 «전»에 실행된다.
     WebGL 이 없으면 PrismPost.init 이 false 를 돌려주고 게임은 예전 단일 캔버스 경로로 간다. -->
<script src="./vendor/gsap.min.js"></script>
<script src="./game/prism-post.js"></script>`);
patch('attend script', `<div id="lang-switcher"></div>\n`,
`<div id="lang-switcher"></div>
<!-- 출석표 UI(읽기 전용). src/attendance.ts 가 기록한 prism:attendanceV1 을 그대로 읽어 그린다. 규칙·저장 무접촉. -->
<script src="./game/attend-ui.js"></script>
`);


/* ── 8. impeccable 검출기 잔여(r1 실측 7건) 해소 ── */
/* 8a. 레이아웃 속성 트랜지션 제거 — 값은 JS(updateHUD/renderStageList, 무접촉)가 width/height 로 꽂는다.
       transform 으로 못 바꾸므로 «즉시 반영»으로 간다(4~7px 바, 시각 손실 미미). */
patch('gbar no transition', `  .goalchip .gbar i{display:block;height:100%;width:0;border-radius:2px;background:var(--grad);transition:width .35s var(--ease)}`,
  `  .goalchip .gbar i{display:block;height:100%;width:0;border-radius:2px;background:var(--grad)}`);
patch('gb-fill no transition', `    background:linear-gradient(0deg,var(--c3-fill),transparent);
    transition:height .5s var(--ease)}`, `    background:linear-gradient(0deg,var(--c3-fill),transparent)}`);
patch('gb-bar no transition', `  .gb-bar i{display:block;height:100%;border-radius:4px;background:var(--c3);
    transition:width .5s var(--ease)}`, `  .gb-bar i{display:block;height:100%;border-radius:4px;background:var(--c3)}`);
patch('gb reduced motion', `  @media (prefers-reduced-motion:reduce){
    .gb-bar i,.gb-fill{transition:none}
  }\n`, ``);
patch('scroll no padding transition', `    padding-bottom:calc(var(--ad-bottom-res,0px) + var(--att-res,0px));
    transition:padding-bottom .28s var(--ease)}`, `    padding-bottom:calc(var(--ad-bottom-res,0px) + var(--att-res,0px))}`);
/* 8b. 상단바 뒤로 버튼 — «타일»이 아니라 맨 아이콘(토스 문법). 터치 타깃 46px 유지. */
patch('topbar back bare', `  .topbar h2{font-family:var(--display);flex:1;margin:0;`,
  `  .topbar .icon-btn{background:transparent;border-color:transparent}
  .topbar .icon-btn:hover{background:rgba(255,255,255,.08)}
  .topbar h2{font-family:var(--display);flex:1;margin:0;`);
/* 8c. 헤어라인+광폭 섀도: 카드는 «엘리베이션»에 커밋(테두리 삭제, 안쪽 1px 하이라이트), 출석 배지는 섀도 축소 */
patch('card no border', `    border:1px solid rgba(198,190,255,.18);box-shadow:0 24px 56px rgba(0,0,0,.6);`,
  `    box-shadow:0 24px 56px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.08);`);
patch('badge shadow', `    box-shadow:0 10px 26px rgba(0,0,0,.45);`, `    box-shadow:0 8px 18px rgba(0,0,0,.45);`);
/* 8d. 색 글로우 → 중립 그림자 */
patch('stars neutral', `  .stage-card .stars b{color:var(--gold);font-weight:400;text-shadow:0 1px 6px rgba(255,205,79,.45)}`,
  `  .stage-card .stars b{color:var(--gold);font-weight:400;text-shadow:0 1px 2px rgba(0,0,0,.5)}`);
patch('bigstar neutral', `  .bigstar.on{color:var(--gold);text-shadow:0 3px 16px rgba(255,205,79,.6)}`, `  .bigstar.on{color:var(--gold);text-shadow:0 3px 12px rgba(0,0,0,.55)}`);
patch('daily neutral', `    background:var(--gold);box-shadow:0 1px 6px rgba(255,205,79,.7)}`, `    background:var(--gold);box-shadow:0 1px 3px rgba(0,0,0,.5)}`);
/* 8e. 본문 서체 스택 — 한글 시스템 서체를 앞에(검출기 «roboto 주서체» 오판 해소, 실렌더는 동일 기기 서체) */
patch('font stack', `    --font:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans KR","Malgun Gothic","Noto Sans JP","Hiragino Sans","Yu Gothic",Meiryo,Arial,sans-serif;`,
  `    --font:system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic","Segoe UI","Noto Sans JP","Hiragino Sans","Yu Gothic",Meiryo,Arial,sans-serif;`);


/* ── 9. 검출기 잔여 3건(r3) — 상단바 뒤로 = 맨 아이콘 버튼(타일 아님) · 테두리 있는 요소의 섀도 ≤ 14px ── */
patch('stagesBack class', `<button id="stagesBack" class="icon-btn" aria-label="">`, `<button id="stagesBack" class="back-btn" aria-label="">`);
patch('back-btn css', `  .topbar .icon-btn{background:transparent;border-color:transparent}
  .topbar .icon-btn:hover{background:rgba(255,255,255,.08)}
`, `  /* 상단바 뒤로 — 토스 문법의 «맨 chevron». 타일(배경·테두리) 없음, 터치 타깃 44×46 유지. */
  .back-btn{display:inline-flex;align-items:center;justify-content:center;width:44px;height:46px;flex:0 0 44px;margin-left:-6px;
    color:var(--ink2);font-size:22px;transition:color .16s var(--ease),transform .16s var(--ease)}
  .back-btn:hover{color:#fff}
  .back-btn:active{transform:scale(.92)}
`);
patch('tools shadow 14', `    box-shadow:0 10px 24px #0007;transition:opacity .25s var(--ease)}`, `    box-shadow:0 8px 14px #0007;transition:opacity .25s var(--ease)}`);
patch('cur shadow 14', `  .stage-card.cur{border-color:rgba(95,224,255,.55);box-shadow:0 0 0 1px rgba(95,224,255,.28),0 10px 24px rgba(4,3,12,.4)}`,
  `  .stage-card.cur{border-color:rgba(95,224,255,.55);box-shadow:0 0 0 1px rgba(95,224,255,.28),0 8px 14px rgba(4,3,12,.4)}`);
patch('daily shadow 14', `  .stage-card.daily-pick{border-color:rgba(255,205,79,.6);box-shadow:0 0 0 1px rgba(255,205,79,.3),0 10px 24px rgba(4,3,12,.4)}`,
  `  .stage-card.daily-pick{border-color:rgba(255,205,79,.6);box-shadow:0 0 0 1px rgba(255,205,79,.3),0 8px 14px rgba(4,3,12,.4)}`);
patch('hover shadow 14', `box-shadow:0 10px 22px #0006}`, `box-shadow:0 8px 14px #0006}`);
patch('badge shadow 14', `    box-shadow:0 8px 18px rgba(0,0,0,.45);`, `    box-shadow:0 6px 14px rgba(0,0,0,.45);`);
patch('lang shadow 14', `    background:rgba(12,10,30,.94);box-shadow:0 8px 20px #0006;overflow-x:auto;scrollbar-width:none;`,
  `    background:rgba(12,10,30,.94);box-shadow:0 6px 14px #0006;overflow-x:auto;scrollbar-width:none;`);
patch('toast shadow 14', `    box-shadow:0 10px 24px #0008;max-width:88vw;word-break:keep-all}`, `    box-shadow:0 8px 14px #0008;max-width:88vw;word-break:keep-all}`);
patch('endless hover 14', `  .endless-card:hover{transform:translateY(-2px);box-shadow:0 16px 36px #0006}`, `  .endless-card:hover{transform:translateY(-2px);box-shadow:0 8px 14px #0006}`);
patch('ad today 12', `    box-shadow:0 0 0 1px rgba(95,224,255,.35),0 6px 16px rgba(4,3,12,.4)}`, `    box-shadow:0 0 0 1px rgba(95,224,255,.35),0 5px 12px rgba(4,3,12,.4)}`);


/* ── 10. 대비 실측(contrast_new, 실렌더 픽셀) 보정 — 라이브에도 있던 4.5:1 미달 4곳 ── */
patch('endSub contrast', `  .endless-card .tx small{display:block;margin-top:3px;font-size:12px;color:var(--ink3);line-height:1.5;word-break:keep-all}`,
  `  .endless-card .tx small{display:block;margin-top:3px;font-size:12px;color:#e6e1f7;line-height:1.5;word-break:keep-all}`);
patch('statcard k contrast', `  .statcard .k{display:block;font-size:11.5px;font-weight:700;letter-spacing:0;color:var(--ink3);margin-bottom:6px;word-break:keep-all}`,
  `  .statcard .k{display:block;font-size:11.5px;font-weight:700;letter-spacing:0;color:var(--ink2);margin-bottom:6px;word-break:keep-all}`);
patch('privacy contrast', `    color:var(--ink3);font-size:12px;font-weight:600;text-decoration:none;border-radius:8px;transition:.16s var(--ease)}`,
  `    color:var(--ink2);font-size:12px;font-weight:600;text-decoration:none;border-radius:8px;transition:.16s var(--ease)}`);
patch('locked card contrast', `  .stage-card.locked{opacity:.42;background:var(--card2)}
  .stage-card.locked .num{color:var(--ink3);opacity:.85}`,
  `  .stage-card.locked{opacity:.5;background:var(--card2)}
  .stage-card.locked .num{color:var(--ink2)}`);
patch('attend span contrast', `  .ad span{font-family:var(--display);font-size:11px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums}`,
  `  .ad span{font-family:var(--display);font-size:11px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums;color:var(--ink2)}`);


/* ── 11. 타이틀 레이아웃 -16 (2026-08-30, President: 「출석판이 첫 화면에 안 보인다 — 2×2 격자 없애고 위로 땡겨서 한 눈에」) ──
   목표: 375×812 / 390×844 / 430×932(+실기기 430×829) 에서 하단 배너(실측 host 163px)가 자리를 먹어도
   출석 카드(7칸 + 「내일 오면」)가 스크롤 없이 첫 화면에 전부 보인다.
   수단: 2×2 로고 삭제(제목이 곧 로고) · KO/EN + 개인정보처리방침을 상단 한 줄(≤36px) · 제목/설명/버튼 간격 축소
        (터치 타깃 ≥44 유지) · 통계 3칸을 출석 카드 «아래» 한 줄 미니 표기로 · 출석 카드 대비 강화.
   무접촉: 게임 로직·출석 규칙·광고 지면·src/·블룸. 하단 예약은 기존 단일 출처(--ad-bottom-res + --att-res) 그대로. */
/* 11a. 상단 한 줄 — #lang-switcher(왼쪽) + #privacyRow(오른쪽). game.js syncLangPos() 가 타이틀에서 lang-switcher 를
       privacyRow «앞» 형제로 옮기므로 .wrap 을 flex-wrap 으로 두면 두 요소가 한 줄, .hero 는 다음 줄 전폭. JS 0. */
patch('title wrap flex', `  .wrap{width:min(100%,780px);margin:0 auto;padding:0 clamp(16px,4.5vw,28px)}`,
`  .wrap{width:min(100%,780px);margin:0 auto;padding:0 clamp(16px,4.5vw,28px)}
  #titleScreen .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between}
  #titleScreen .hero,#titleScreen .footpad{flex:1 0 100%}`);
patch('lang title row', `  .wrap>#lang-switcher{margin-top:4px}`,
  `  .wrap>#lang-switcher{margin:calc(var(--sat) - 4px) 0 0;padding:3px}`);
patch('lang pad', `  #lang-switcher{display:flex;gap:3px;width:fit-content;max-width:min(94vw,640px);margin:0 auto 4px;padding:4px;`,
  `  #lang-switcher{display:flex;gap:3px;width:fit-content;max-width:min(94vw,640px);margin:0 auto 4px;padding:3px;`);
patch('lang-btn compact', `  .lang-btn{flex:0 0 auto;min-width:38px;min-height:32px;padding:0 10px;border-radius:999px;background:transparent;`,
  `  .lang-btn{flex:0 0 auto;min-width:36px;min-height:28px;padding:0 9px;border-radius:999px;background:transparent;`);
patch('privacy row right', `  #privacyRow{display:flex;justify-content:center;margin:0 0 6px}`,
  `  #privacyRow{display:flex;justify-content:flex-end;margin:calc(var(--sat) - 4px) 0 0}`);
patch('privacy link', `  #privacyRow a{display:inline-flex;align-items:center;min-height:36px;padding:.2em .7em;`,
  `  #privacyRow a{display:inline-flex;align-items:center;min-height:34px;padding:.2em .6em;margin-right:-.6em;`);
/* 11b. 2×2 로고 삭제 — CSS·DOM 둘 다(「지웠는데 자리는 남았다」 방지). src/startBanner.ts 의 .brandmark 조회는 null 이면 조기 반환(죽은 보정 경로). */
patch('brandmark css', `  .brandmark{width:76px;height:76px;margin:0 auto 20px;border-radius:24px;position:relative;
    background:linear-gradient(150deg,rgba(95,224,255,.9),rgba(164,139,255,.9));
    box-shadow:0 14px 34px rgba(4,3,12,.5),inset 0 2px 0 rgba(255,255,255,.5);
    display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:6px;padding:16px}
  .brandmark i{display:block;border-radius:6px;background:rgba(10,8,26,.55)}
  .brandmark i:nth-child(1){background:rgba(10,8,26,.2)}
  .brandmark i:nth-child(4){background:rgba(10,8,26,.75)}
`, ``);
patch('brandmark dom', `    <div class="brandmark"><i></i><i></i><i></i><i></i></div>\n`, ``);
patch('brandmark mq', `  @media (max-height:560px){.hero{padding-top:calc(var(--sat) + 4px)}.brandmark{width:56px;height:56px;margin-bottom:12px;padding:12px}}`,
  `  @media (max-height:560px){.hero{padding-top:0}}`);
/* 11c. 히어로 수직 리듬 — 상단 줄이 세이프에어리어를 이미 먹었으므로 히어로 위 여백은 작게. */
patch('hero pad', `  .hero{padding:calc(var(--sat) + 18px) 0 26px;text-align:center}`, `  .hero{padding:8px 0 12px;text-align:center}`);
patch('h1 size', `  h1.title{font-family:var(--display);margin:0;font-size:clamp(40px,10.5vw,68px);line-height:.96;letter-spacing:-.035em;font-weight:700;`,
  `  h1.title{font-family:var(--display);margin:0;font-size:clamp(40px,10.4vw,60px);line-height:1;letter-spacing:-.035em;font-weight:700;`);
patch('kicker gap', `  .kicker{font-weight:700;letter-spacing:0;font-size:clamp(13px,1.9vmin,15px);color:var(--cyan);margin:12px 0 0}`,
  `  .kicker{font-weight:700;letter-spacing:0;font-size:clamp(13px,1.9vmin,15px);color:var(--cyan);margin:8px 0 0}`);
patch('lede gap', `  .lede{max-width:30em;margin:14px auto 0;color:var(--ink2);font-size:clamp(14px,1.9vmin,16.5px);line-height:1.65;`,
  `  .lede{max-width:30em;margin:10px auto 0;color:var(--ink2);font-size:clamp(14px,1.9vmin,16.5px);line-height:1.5;`);
patch('menu gap', `  .menu{display:flex;flex-direction:column;gap:11px;max-width:420px;margin:26px auto 0}`,
  `  .menu{display:flex;flex-direction:column;gap:8px;max-width:420px;margin:16px auto 0}
  .menu .btn{min-height:46px}
  .menu .btn-lg{min-height:50px}`);
/* 11d. 통계 3칸 → 출석 카드 «아래» 한 줄 미니 표기(카드 3장 → 라벨+숫자 3쌍). id·텍스트 노드는 renderTitle()(무접촉)이 그대로 채운다. */
patch('statrow mini', `  .statrow{display:flex;gap:10px;max-width:420px;margin:20px auto 0}
  .statcard{flex:1;padding:14px 12px;border-radius:var(--r-m);background:var(--card);border:1px solid var(--line2);text-align:center}
  .statcard .k{display:block;font-size:11.5px;font-weight:700;letter-spacing:0;color:var(--ink2);margin-bottom:6px;word-break:keep-all}
  .statcard .v{font-family:var(--display);font-size:clamp(19px,3vmin,24px);font-weight:700;letter-spacing:-.01em;color:var(--ink);font-variant-numeric:tabular-nums}`,
`  .statrow{display:flex;justify-content:space-between;align-items:center;gap:10px;max-width:420px;margin:10px auto 0;padding:0 4px}
  .statcard{display:flex;align-items:baseline;gap:5px;min-width:0}
  .statcard .k{font-size:11.5px;font-weight:700;letter-spacing:0;color:var(--ink2);white-space:nowrap}
  .statcard .v{font-family:var(--display);font-size:15px;font-weight:700;letter-spacing:-.01em;color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}`);
/* 11e. 출석 카드 — 첫 화면의 두 번째 초점(CTA 다음). 불투명 판 + 시안 헤어라인 + 오프셋 그림자(≤14px). 칸 높이 44 유지. */
patch('attend focal', `  .attend{max-width:420px;margin:14px auto 0;padding:13px 14px 12px;border-radius:var(--r-m);
    background:rgba(12,10,28,.72);border:1px solid var(--line2);text-align:left}`,
`  .attend{max-width:420px;margin:12px auto 0;padding:12px 14px 11px;border-radius:var(--r-m);
    background:rgba(14,11,34,.9);border:1px solid rgba(95,224,255,.3);text-align:left;
    box-shadow:0 8px 14px rgba(4,3,12,.45),inset 0 1px 0 rgba(255,255,255,.06)}`);
patch('attend head gap', `  .attend-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:10px}`,
  `  .attend-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:8px}`);
patch('attend last h', `  .ad.last{min-height:56px;border-radius:14px;background:rgba(255,205,79,.1);border-color:rgba(255,205,79,.38)}`,
  `  .ad.last{min-height:52px;border-radius:14px;background:rgba(255,205,79,.1);border-color:rgba(255,205,79,.38)}`);
patch('attend foot gap', `  .attend-foot{margin:10px 0 0;font-size:12px;font-weight:600;color:var(--ink3);line-height:1.5;word-break:keep-all}`,
  `  .attend-foot{margin:8px 0 0;font-size:12px;font-weight:600;color:var(--ink3);line-height:1.5;word-break:keep-all}`);


/* ── 12. -17 (2026-08-30, President 판정 「좀 심심한데 아예 없애지 말고 그냥 잘 조정해서 한 판에 나오게」) ──
   2×2 로고를 «작게»(56px, 원래 76px·마진 20 → 56·마진 8) 제목 «위»에 복귀. 광택(inset 하이라이트)·그라데이션·오프셋 그림자 유지.
   시안 A(위 60px)/B(왼쪽 56px) 둘 다 title_fit 8/8 PASS(round3/harness/out/v17a, v17b) — 원래 구도(위)를 택하고 56px 로 6px 회수. */
patch('brandmark small css', `  .hero{padding:8px 0 12px;text-align:center}`,
`  .hero{padding:6px 0 12px;text-align:center}
  .brandmark{width:56px;height:56px;margin:0 auto 8px;border-radius:18px;position:relative;
    background:linear-gradient(150deg,rgba(95,224,255,.9),rgba(164,139,255,.9));
    box-shadow:0 8px 14px rgba(4,3,12,.5),inset 0 2px 0 rgba(255,255,255,.5);
    display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:5px;padding:11px}
  .brandmark i{display:block;border-radius:5px;background:rgba(10,8,26,.55)}
  .brandmark i:nth-child(1){background:rgba(10,8,26,.2)}
  .brandmark i:nth-child(4){background:rgba(10,8,26,.75)}`);
patch('brandmark small dom', `    <h1 class="title" id="gameTitle">`,
`    <div class="brandmark" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <h1 class="title" id="gameTitle">`);

/* ── 13. -18 (2026-08-30, President 실기기(430×829) 판정 「좀 아래쪽이 비어 보이지 않아?」 — 통계 한 줄과 배너 사이 빈 띠) ──
   원인: .wrap 을 auto 마진으로 «세로 가운데» 두어 남는 예산이 위·아래로 나뉘었고(430×829 실기기 약 54/72px),
        통계가 한 줄 미니라 아래가 비어 보였다.
   수단: ① 가운데 정렬 폐기 — .wrap 이 .scroll 내용상자(= 화면 − 배너 예약)를 «채우고»(flex:1 0 auto),
           .wrap 은 grid(상단 한 줄 / 히어로 1fr / footpad). 히어로는 flex column 으로 남는 예산을 «4개 auto 마진»
           (로고 위 · 버튼 그룹 위 · 출석 카드 위 · 통계 위)에 균등 분배 → 어느 구간도 단일 빈 띠가 예산/4 를 넘지 않는다.
           넘칠 때(글자배율) auto 마진은 0 으로 풀려 정상 스크롤(-04 «가운데 정렬+넘침» 함정 그대로 회피).
         ② 배너 위 여백 고정 = hero pb 6 + footpad 8 + 예약 슬랙 8 = 22px(12~24 규격).
         ③ 단계형 확장(뷰포트 기준 — 컨테이너 쿼리는 배너 부착·출석알림 5초 예약 때 «두 번 뒤집혀» 채택 안 함):
           B ≥400w×≥800h(430×829 실기기, 예산 44/68px): 로고 64 · 버튼 54/54/50 만 — 1차 시도(3카드까지)는 헤드리스 3줄에서 36px 넘침(round5 fit_try1)
           C ≥400w×≥900h(430×932, 예산 ≥120px): 로고 72 · 버튼 56/56/52 · 통계 3카드 복귀 · 출석 칸 48/56 · 여백 +2 · gap 10.  375/390 은 -17 컴팩트 그대로.
   무접촉: 게임 js·attend-ui.js·src/·광고 지면·출석 규칙. */
patch('title wrap grid', `  #titleScreen .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between}
  #titleScreen .hero,#titleScreen .footpad{flex:1 0 100%}`,
`  #titleScreen .wrap{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;align-items:center}
  #titleScreen .wrap>#lang-switcher{grid-area:1/1/2/2}
  #titleScreen #privacyRow{grid-area:1/2/2/3}
  #titleScreen .hero{grid-area:2/1/3/3;align-self:stretch;display:flex;flex-direction:column;align-items:stretch;row-gap:8px}
  #titleScreen .footpad{grid-area:3/1/4/3;height:8px}`);
patch('title scroll fill', `  #titleScreen .scroll>*{flex:0 0 auto}
  #titleScreen .scroll>*:first-child{margin-top:auto}
  #titleScreen .scroll>*:last-child{margin-bottom:auto}`,
`  /* -18(2026-08-30): 세로 가운데 정렬 폐기. .wrap 이 내용상자를 «채우고»(flex:1 0 auto) 히어로 안 auto 마진 4곳이
     남는 예산을 나눠 갖는다. 넘치면 auto 마진이 0 으로 풀려 위 «가운데 정렬+넘침» 함정과 무관하게 정상 스크롤된다. */
  #titleScreen .scroll>*{flex:1 0 auto;margin:0}`);
patch('hero pad 18', `  .hero{padding:6px 0 12px;text-align:center}`, `  .hero{padding:2px 0 6px;text-align:center}`);
patch('brandmark top auto', `  .brandmark{width:56px;height:56px;margin:0 auto 8px;border-radius:18px;position:relative;`,
  `  .brandmark{width:56px;height:56px;margin:auto auto 0;border-radius:18px;position:relative;`);
patch('kicker gap 18', `color:var(--cyan);margin:8px 0 0}`, `color:var(--cyan);margin:0}`);
patch('lede gap 18', `  .lede{max-width:30em;margin:10px auto 0;`, `  .lede{width:100%;max-width:30em;margin:2px auto 0;`);
patch('menu auto', `  .menu{display:flex;flex-direction:column;gap:8px;max-width:420px;margin:16px auto 0}`,
  `  .menu{display:flex;flex-direction:column;gap:8px;width:100%;max-width:420px;margin:auto auto 0;padding-top:8px}`);
patch('statrow auto', `  .statrow{display:flex;justify-content:space-between;align-items:center;gap:10px;max-width:420px;margin:10px auto 0;padding:0 4px}`,
  `  .statrow{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;max-width:420px;margin:auto auto 0;padding:0 4px}`);
patch('attend auto', `  .attend{max-width:420px;margin:12px auto 0;padding:12px 14px 11px;`,
  `  .attend{width:100%;max-width:420px;margin:auto auto 0;padding:12px 14px 11px;`);
patch('title tiers', `  @media (max-height:560px){.hero{padding-top:0}}`,
`  @media (max-height:560px){.hero{padding-top:0}}
  /* -18 단계형 확장 — 뷰포트 예산이 큰 화면만(430 계열). 375/390 은 위 컴팩트 그대로.
     B(≥400w×≥800h, 430×829 실기기): 예산 약 44px(헤드리스 3줄)/68px(실기기 2줄) → 로고 64·버튼 54/54/50 만(비용 20px).
     C(≥400w×≥900h, 430×932): 예산 ≥120px → -15 식 통계 3카드 복귀·로고 72·버튼 56/56/52·출석 칸 48/56·여백 +2. */
  @media (min-width:400px) and (min-height:800px){
    .brandmark{width:64px;height:64px;border-radius:20px;padding:12px;gap:5px}
    .menu .btn{min-height:50px}
    .menu .btn-lg{min-height:54px}
  }
  @media (min-width:400px) and (min-height:900px){
    #titleScreen .hero{row-gap:10px}
    .brandmark{width:72px;height:72px;border-radius:23px;padding:14px;gap:6px}
    .menu .btn{min-height:52px}
    .menu .btn-lg{min-height:56px}
    .statrow{padding:0}
    .statcard{flex:1;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:64px;padding:8px 6px;
      border-radius:var(--r-m);background:var(--card);border:1px solid var(--line2);text-align:center}
    .statcard .v{font-size:clamp(19px,3vmin,22px)}
    .ad{min-height:48px}
    .ad.last{min-height:56px}
    .attend{padding:14px 14px 13px}
    .attend-head{margin-bottom:10px}
    .attend-foot{margin-top:10px}
  }`);

/* ── 검증: 광고 지면·id 집합·module 스크립트·심볼 무변경 ── */
const adSlot2 = html.match(/<div id="ad-slots"[\s\S]*?>/)[0];
if (adSlot2 !== adSlot) throw new Error('ad slot changed');
const ids2 = (html.match(/ id="[^"]+"/g) || []).sort();
const added = ids2.filter((x) => !ids.includes(x)), removed = ids.filter((x) => !ids2.includes(x));
if (removed.length || added.join() !== ' id="pg-check"') throw new Error('id set changed: +' + JSON.stringify(added) + ' -' + JSON.stringify(removed));
const ms2 = html.match(/<script type="module"[^>]*><\/script>/g);
if (ms2.join() !== moduleScripts.join()) throw new Error('module scripts changed');
const sym2 = html.match(/<symbol id="pg-[^"]+"/g);
if (sym2.length !== symbols.length + 1) throw new Error('symbol count');
if (/backdrop-filter:/.test(html)) throw new Error('backdrop-filter still present');
writeFileSync(OUT, crlf ? html.replace(/\n/g, '\r\n') : html);
console.log(`patched ${log.length} → ${OUT}\n  ` + log.join('\n  '));
