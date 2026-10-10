/**
 * 프리즘 그리드 — «시작화면 하단» 배너 1개.  2026-08-18
 *
 * President 지시: 「프리즘 그리드 하단에도 부탁해」
 *   대상 화면 = 타이틀 화면(#titleScreen) «하나». 스테이지·게임·결과 «무접촉».
 *   ★상단 배너 «없음» — President 가 하단만 지정했다.
 *
 * ── ★이 파일은 스모바운스 src/arenaBanner.ts 를 «구조 복제»한 것이다 ────────
 *  그쪽은 이미 라이브이고 함정을 다 먹은 코드다. 새로 설계하지 않았다.
 *   ① 지면 ID 를 «소스 리터럴»로 두지 않는다 → #ad-slots 의 data-* 에서 런타임에
 *      읽는다(번들러 «상수 접기»로 광고 호출이 통째로 사라진 다른 레인 실사고).
 *   ② initialize() → onInitialized 를 «기다린 뒤» attachBanner.
 *   ③ 등록을 attach «앞»에 — attachBanner 는 예외 시 onAdFailedToRender 를
 *      «동기»로 먼저 부르고 반환한다. 뒤에 등록하면 좀비 호스트가 남는다.
 *   ④ 숨김이 아니라 «destroy». 다른 화면에 터치 구멍을 남기지 않는다.
 *   ⑤ ⛔TossAds.destroyAll() 금지 — 자기 핸들만 파기한다.
 *
 * ── ★프리즘 그리드 고유 함정 3가지 (index.html 실측) ───────────────────────
 *  ㄱ) 스크롤 컨테이너가 «화면 자신»이 아니라 그 «자식» `.scroll` 이다
 *      (#titleScreen.screen > .scroll > .wrap > .hero). 자리 예약은 반드시
 *      `.scroll` 의 padding-bottom 에 걸어야 한다. 화면에 걸면 아무 효과가 없다.
 *  ㄴ) 지면을 `.scroll` «안»에 넣으면 «같이 스크롤»된다. body 에 position:fixed 로
 *      띄운다(땅따먹기에서 같은 실수를 실측으로 잡았다 — 360x640 에서 -28px).
 *  ㄷ) z-index 21. .screen 이 20 이다. 그 위에 떠야 한다.
 *      ⛔30 이상으로 올리지 마라 — .overlay(30)·#toast(35)·#lang-switcher(40)가
 *        배너를 «덮어야» 정상이다(모달이 광고 위).
 *  ㄹ) 상단 오프셋 없음 + granite.config.ts 의 transparentBackground:false 라
 *      웹뷰가 토스 검은 띠 «아래»에서 시작한다. 하단만이라 어차피 무관하다.
 *
 * ⛔public/game/prism-grid-game.js · src/toss/** · src/sdk-boot.ts ·
 *   src/exitConfirmUi.ts 전부 «무접촉».
 * ⛔MS Store 산출물 무접촉 — 이 파일은 앱스인토스 번들에만 들어간다.
 */
import { TossAds } from '@apps-in-toss/web-framework';

/** 이보다 낮게 그려지면 광고가 아니라 잔해다. 회수한다. */
const MIN_USEFUL = 24;
/** 배너와 칩 3개 사이 최소 숨돌릴 틈. */
const GAP = 8;
/** 고정 UI(#lang-switcher)와 로고 사이에 반드시 남길 틈. */
const FIXED_UI_GAP = 8;
const TITLE_ID = 'titleScreen';
/** body 배경 --bg2. 배너 뒤 «경계»를 이 색으로 만든다. 새 색을 만들지 않는다. */
const SCRIM = 'rgba(6,5,15,.97)';

let host: HTMLDivElement | null = null;
let inner: HTMLElement | null = null;
let handle: { destroy(): void } | null = null;
let inited = false;
let ready = false;
let dead = false;
let busy = false;

/** ★상수 접기 함정 회피: DOM 속성에서 런타임에 읽는다. */
function placementId(): string {
  const el = document.getElementById('ad-slots');
  if (!el) return '';
  return (el.getAttribute('data-ad-start-bottom') || '').trim();
}

function titleScreen(): HTMLElement | null {
  return document.getElementById(TITLE_ID);
}

/** ★자리 예약 대상은 화면이 아니라 «스크롤 컨테이너» `.scroll` 이다. */
function scroller(): HTMLElement | null {
  return titleScreen()?.querySelector<HTMLElement>('.scroll') ?? null;
}

/**
 * 타이틀 화면이 «실제로» 떠 있는가.
 * ★.hidden 은 visibility:hidden 이라 «높이가 남는다» — 클래스로 먼저 판정한다.
 */
function isTitleNow(): boolean {
  const sc = titleScreen();
  if (!sc) return false;
  if (sc.classList.contains('hidden')) return false;
  return sc.getBoundingClientRect().height > 0;
}

/**
 * 배너가 «실제로 차지한» 만큼 스크롤 «영역 자체»를 줄인다(칩·버튼 재배치 없음).
 *
 * ── ★2026-08-24 재작업: padding-bottom → margin-bottom (President 재지적 ②) ──
 *  [버그·실측] 이전 구현은 `.scroll` 에 padding-bottom 을 걸어 자리를 «예약»했다.
 *  그런데 padding-bottom 은 «스크롤 가능한 길이»만 늘릴 뿐 «보이는 상자»를 줄이지
 *  않는다. `.scroll` 은 자식의 auto 마진으로 가운데 정렬하는데(아래 참고),
 *  «내용높이 + padBottom > 뷰포트» 가 되는 순간 auto 마진이 0 으로 풀리면서
 *  내용이 위에 붙고 «꼬리»가 그대로 고정 배너 밑으로 들어간다.
 *  첫 진입(scrollTop=0)에서 유저가 보는 게 정확히 그 상태다.
 *
 *  헤드리스 실측(광고 스텁 + SDK 가 꽂는 --sa-bottom 주입, 24 케이스 중 16 케이스 겹침):
 *    390x844 ko  ad76 sab34 : 출석문구 bottom 714.8 / 배너 top 712.0 → **-2.8px 겹침**
 *                             (= President 사진의 「약간 겹쳐」)
 *    390x844 en  ad76 sab34 : -17.8px
 *    390x652 ko  ad76 sab34 : -194.8px (출석문구는 물론 [플레이 방법] 버튼까지 배너 밑)
 *    360x600 ko  ad76 sab34 : -245.9px
 *  ⇒ 화면이 짧을수록·광고가 클수록·하단 세이프에어리어가 클수록 커진다.
 *    광고가 «자리를 먹은 상태»가 아니면 재현되지 않는다(광고 없이 재면 통과한다).
 *
 *  [고침] 「스크롤 꼬리에 있던 것」을 «꼬리에서 뺐다».
 *   ① #attendanceBadge 를 문서흐름 밖으로 옮겼다(#titleScreen 기준 absolute,
 *      bottom = 배너 실측높이 + 12px). 어떤 스크롤 위치에서도 배너 «위»에 뜬다.
 *      → 겹침이 구조적으로 불가능해진다(24 케이스 전부 GAP=+12px 실측).
 *   ② 자리 예약 자체는 «padding-bottom 그대로» 둔다.
 *      ⛔margin-bottom 으로 «상자 자체»를 줄이는 안도 만들어 재봤으나 되돌렸다 —
 *        390x844/sab34 에서 내용(720) > 상자(656) 라 스탯카드가 «숫자 한가운데»
 *        에서 잘리는 새 결함이 실렌더로 나왔다. padding 은 내용이 스크림 뒤로
 *        부드럽게 지나가게 두고 스크롤로 전부 도달 가능하게 한다(원래 의도).
 *  ★배너 높이는 하드코딩하지 않는다. 실제 렌더된 host 높이를 매번 읽어
 *    --ad-bottom-res 로 publish 한다(소재 리프레시·회전·세이프에어리어 변화가
 *    전부 자동 반영). 자리 예약도 알림 위치도 이 값 «하나»에서 파생된다.
 *
 * ── 위쪽 여백 보정(padTop)은 «#lang-switcher 가 fixed 일 때만» 돈다 ──────────
 *  원래 이 보정은 #lang-switcher 가 position:fixed 이던 시절, 아래 여백 때문에
 *  히어로가 위로 밀려 로고가 그 밑으로 파고드는 것을 막으려고 넣었다.
 *  2026-08-23 회귀 수정으로 #lang-switcher 는 in-flow(.wrap 안)로 돌아왔고,
 *  그 상태에서는 이 보정이 항상 0 이다(= 죽은 코드). 그런데도 매 250ms
 *  `sr.scrollTop = 0` 을 찍고 되돌리는 부작용이 남아 있어(iOS 관성 스크롤과
 *  다툴 수 있다) fixed 일 때만 돌도록 «가둔다». 다시 fixed 로 바뀌면 자동 부활.
 */
function reserve(): void {
  const sr = scroller();
  if (!sr || !host) return;
  const h = Math.round(host.getBoundingClientRect().height);
  if (h <= 0) return;
  // ★인라인 padding-bottom 을 «직접 쓰지 않는다». 예약은 index.html 의
  //   `#titleScreen .scroll{padding-bottom:calc(--ad-bottom-res + --att-res)}` 가
  //   한다 — 배너와 출석알림 두 예약을 «한 곳»에서 합치기 위해서다.
  sr.style.removeProperty('padding-bottom'); // 예전 인라인 잔재 정리
  sr.style.removeProperty('margin-bottom'); // margin 안(되돌림) 잔재 정리
  // ★배너가 «실제로» 먹은 높이를 문서 전체에 «단일 출처»로 알린다.
  //   - #titleScreen .scroll 이 이 값만큼 아래 자리를 예약하고
  //   - #attendanceBadge(출석 알림)가 이 값 «위»에 자기 bottom 을 잡는다
  //   ⛔어느 쪽에서도 배너 높이를 하드코딩하지 않기 위한 것이다.
  document.documentElement.style.setProperty('--ad-bottom-res', h + GAP + 'px');

  const ls = document.getElementById('lang-switcher');
  const mark = sr.querySelector<HTMLElement>('.brandmark');
  if (!ls || !mark || getComputedStyle(ls).position !== 'fixed') {
    sr.style.removeProperty('padding-top');
    return;
  }
  const prevScroll = sr.scrollTop;
  sr.scrollTop = 0; // ★맨 위에서의 겹침만 문제다. 스크롤 중 겹침은 원래 동작이다.
  let padTop = 0;
  sr.style.paddingTop = '0px';
  for (let i = 0; i < 4; i++) {
    const deficit = Math.round(
      ls.getBoundingClientRect().bottom + FIXED_UI_GAP - mark.getBoundingClientRect().top
    );
    if (deficit <= 0) break;
    padTop += deficit;
    sr.style.paddingTop = padTop + 'px';
  }
  if (padTop === 0) sr.style.removeProperty('padding-top');
  sr.scrollTop = prevScroll;
}

function unreserve(): void {
  // 인라인 값만 지운다 → 원래 CSS(.scroll 은 margin/padding 미지정)로 복귀.
  const sr = scroller();
  sr?.style.removeProperty('margin-bottom');
  sr?.style.removeProperty('padding-bottom');
  sr?.style.removeProperty('padding-top');
  // 배너가 사라지면 .scroll 은 원래 높이로, 출석 알림은 var() 폴백(--sab)으로.
  document.documentElement.style.removeProperty('--ad-bottom-res');
}

function teardown(): void {
  const h = handle;
  const el = host;
  handle = null;
  host = null; // ★먼저 비운다 — 콜백 재진입 방지
  inner = null;
  try {
    h?.destroy();
  } catch {
    /* SDK 내부 예외는 삼킨다 — 호스트 제거가 더 중요하다 */
  }
  el?.remove(); // ★호스트 제거 = 터치 영역 «구조적» 복원
  unreserve();
}

function makeHost(): void {
  const d = document.createElement('div');
  d.id = 'start-ad-bottom';
  d.setAttribute('role', 'complementary');
  d.setAttribute('aria-label', 'AD');
  // ★position:fixed — .scroll «안»에 넣으면 같이 스크롤된다.
  // ★height 를 고정하지 «않는다». SDK 래퍼가 height:100% 라 고정하면 소재가
  //   칸 한가운데 떠서 죽은 여백이 생긴다(arenaBanner.ts 실기기 확인 함정).
  // ★비어 있으면 padding 만 남고 배경이 «없어» 화면에 아무것도 안 보인다.
  d.style.cssText =
    'position:fixed;left:0;right:0;bottom:0;z-index:21;pointer-events:auto;height:auto;overflow:hidden;' +
    'padding:12px var(--sar) calc(var(--sab) + 10px) var(--sal);';
  // 게임이 window 레벨 포인터 리스너를 쓰는 경우를 대비해 배너 자리 입력을 끊는다.
  (['touchstart', 'mousedown', 'pointerdown'] as const).forEach((ev) => {
    d.addEventListener(ev, (e: Event) => e.stopPropagation(), { passive: true });
  });
  const i = document.createElement('div');
  i.style.cssText = 'max-width:520px;margin:0 auto;'; // .hintchips 와 같은 폭
  d.appendChild(i);
  document.body.appendChild(d);
  host = d;
  inner = i;
}

function attach(): void {
  if (dead || host) return;
  const id = placementId();
  if (!id) return;
  if (!TossAds.attachBanner.isSupported()) return;
  if (!scroller()) return;

  makeHost(); // ★등록(=host 설정)을 attach «앞»에 — 동기 실패 콜백 대비
  if (!host || !inner) return;

  const reclaim = (): void => {
    dead = true; // ★재시도 금지. 폴링이 다시 붙이면 깜빡임이 된다.
    teardown();
  };

  try {
    const res = TossAds.attachBanner(id, inner, {
      theme: 'dark', // 보라 그라디언트 다크(--bg2 #06050f)
      variant: 'card',
      callbacks: {
        onAdRendered: () => {
          if (!host) return;
          if (host.getBoundingClientRect().height < MIN_USEFUL) {
            reclaim();
            return;
          }
          // ★렌더 «성공 뒤»에만 경계를 만든다. 내용이 스크롤로 배너 뒤를 지날 때
          //   글자가 겹쳐 보이는 것을 막는다.
          //   ⛔렌더 «전»에 칠하면 노필일 때 빈 띠가 남는다.
          // ★2026-08-24: backdrop-filter blur(6px) «제거». 이 화면은 게임 캔버스
          //   위에 얹히고 GPU 를 공유한다 — 60fps 가 절대 조건이라 장식용 blur 는
          //   순수 손해다(impeccable: 유리질감은 «목적 있을 때만»).
          //   대신 페이드 구간을 22px→26px 로 넓혀 blur 없이도 부드럽게 끊는다.
          host.style.background =
            `linear-gradient(0deg,${SCRIM} 0,${SCRIM} calc(100% - 26px),rgba(6,5,15,0) 100%)`;
          host.style.removeProperty('backdrop-filter');
          host.style.removeProperty('-webkit-backdrop-filter');
          reserve();
        },
        onNoFill: reclaim,
        onAdFailedToRender: reclaim,
      },
    });
    if (host) {
      handle = res;
    } else {
      // 콜백이 «이미» 회수했다 — 늦게 받은 핸들도 확실히 파기한다.
      try {
        res.destroy();
      } catch {
        /* ignore */
      }
    }
  } catch {
    reclaim();
  }
}

function sync(): void {
  if (busy) return;
  busy = true;
  try {
    if (!isTitleNow()) {
      if (host) teardown(); // ⛔숨김이 아니라 destroy
      return;
    }
    if (dead) return;
    if (host) {
      reserve(); // 소재 리프레시로 높이가 바뀌면 예약도 따라간다
      return;
    }
    if (!inited) {
      if (!TossAds.initialize.isSupported()) return;
      inited = true;
      TossAds.initialize({
        callbacks: {
          onInitialized: () => {
            ready = true;
          },
          onInitializationFailed: () => {
            dead = true; // 초기화 실패 = 광고 없음. 자국도 남기지 않는다.
          },
        },
      });
      return;
    }
    if (!ready) return;
    attach();
  } finally {
    busy = false;
  }
}

export function installStartBanner(): void {
  // 게임에 화면 전이 이벤트가 없다. arenaBanner.ts 와 같은 250ms 폴링을 쓴다.
  window.setInterval(sync, 250);
  let raf = 0;
  const relayout = (): void => {
    window.cancelAnimationFrame(raf);
    raf = window.requestAnimationFrame(() => {
      if (host) reserve();
    });
  };
  window.addEventListener('resize', relayout);
  window.addEventListener('orientationchange', () => window.setTimeout(relayout, 300));
}
