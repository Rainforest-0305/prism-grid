/**
 * 전면광고(인터스티셜) 게이트 v2 — 프리즘 그리드(prism-grid).
 *
 * ═══════════════════════════════════════════════════════════════════════════
 * v1 의 결함과 v2 의 설계
 * ═══════════════════════════════════════════════════════════════════════════
 * v1 은 「판 종료」를 «결과화면 버튼 click 리스너 안»에서만 셌다.
 * → 그 버튼을 «안 누르는» 모든 경로가 0 판으로 취급됐다(실측 6경로):
 *     일시정지→다시 하기 / 일시정지→스테이지 나가기 / 플레이 중 HUD 뒤로가기 /
 *     결과화면에서 하드웨어 뒤로가기 / 플레이 중 하드웨어 뒤로가기 /
 *     결과화면 뜬 채 «키보드 R» 재시작
 *
 * v2 는 「계수」와 「노출」을 «분리»한다.
 *   계수(count) : 「판 시작」 신호로 «직전 판»을 소급 확정한다. ★멱등
 *                 → 결과화면을 안 거치는 경로도 원리적으로 놓치지 않는다.
 *   노출(show)  : «클릭/키 가로채기» 시점에만. 게임이 다음 동작을 시작하기 «전».
 *
 * ═══════════════════════════════════════════════════════════════════════════
 * ★★★ 「판 시작」 훅 — 설계 정본의 「#hud 의 hidden 제거」는 «쓸 수 없다» ★★★
 * ═══════════════════════════════════════════════════════════════════════════
 * [실측 2026-08-14 · Chromium/Playwright] MutationObserver 발화 규칙:
 *     classList.toggle('hidden', false)  · 'hidden' 이 «없을» 때  →  레코드 «없음»
 *     classList.toggle('hidden', false)  · 'hidden' 이 «있을» 때  →  레코드 발생
 *     classList.toggle('hidden', true)   · 'hidden' 이 «없을» 때  →  레코드 발생
 *     classList.toggle('hidden', true)   · 'hidden' 이 «있을» 때  →  레코드 «없음»
 *     classList.remove('hidden')         · 'hidden' 이 «없을» 때  →  레코드 «발생»(!)
 *     setAttribute(name, «같은 값»)                              →  레코드 «항상» 발생
 *     el.textContent = «같은 문자열»                             →  childList «항상» 발생
 *
 * 게임의 화면 전환기는 `show(el,on){el.classList.toggle("hidden",!on)}`(js:1169)
 * «toggle» 이다. 그래서:
 *   · 헛계수 위험(remove 계열)은 «없다».
 *   · 대신 «미계수»가 난다 — 결과화면/일시정지에서 «제자리 재시작»(rRetry·rNext·
 *     pRetry·키보드 R)은 #hud 가 «이미 보이는» 상태라 `show($("hud"),true)` 가
 *     레코드를 «전혀 내지 않는다». #hud 만 보면 «콜드 스타트만» 잡힌다.
 *   → 「#hud 의 hidden 제거」 단독 훅은 «채택 불가». 아래 펄스 방식으로 대체한다.
 *
 * ═══ 채택한 「판 시작」 신호 (게임 js «0줄» 수정, 전부 DOM 관측) ═══
 *   resetRun()(js:1393)은 startStage()(js:1404)·startEndless()(js:1417)
 *   «두 곳에서만» 불린다(전수 grep 실측). 그 안에서 «항상» 실행되는 것:
 *       $("pauseBtn").textContent = "Ⅱ"          → #pauseBtn childList «항상»
 *   그 직후 startStage/startEndless 는 showScreen("game") → updateHUD() 를 부르고
 *   updateHUD()(js:1363)는 «항상» 실행한다:
 *       $("scoreVal").textContent = score        → #scoreVal childList «항상»
 *
 *   ★판 시작 = «한 MutationObserver 배치» 안에 #pauseBtn childList «와»
 *     #scoreVal childList 가 «둘 다» 있는 경우.
 *
 *   오검출 배제(코드 전수 실측):
 *     · togglePause()(js:1518) 는 #pauseBtn textContent 를 쓰지만 updateHUD 를
 *       «부르지 않는다» → #scoreVal 없음 → 배제. (pRetry 는 togglePause 뒤에
 *       retry() 까지 가므로 «진짜 판 시작»이 맞다 — 잡혀야 정상)
 *     · applyLang()(js:1269) 은 #pauseBtn «aria-label»만 쓰고 textContent 는
 *       «안 쓴다» → childList 없음 → 배제. (그래서 attributes 가 아니라
 *       «childList» 로 판정한다)
 *     · leaveGame()·pQuit 은 #pauseBtn textContent 를 «안 쓴다» → 배제.
 *
 *   ★보조 신호: #hud 가 hidden→visible 로 «실제 전이»한 배치도 판 시작으로 본다
 *     (콜드 스타트 이중화). 한 배치에서 beginRun() 은 «최대 1회»만 부르므로
 *     이중 신호가 겹쳐도 «두 번 세어질 수 없다».
 *     ★★「레코드가 왔다」 ≠ 「상태가 변했다」 — [실측] classList.remove 는 «이미 없는»
 *       클래스에도 레코드를 «낸다». 그래서 이 훅은 레코드를 «세지 않고», 정착된 DOM 을
 *       «다시 읽어»(classList.contains) «이전 상태 → 현재 상태» 전이만 센다.
 *       ⛔레코드 개수로 판정하도록 되돌리지 마라 — 화면 전환마다 헛계수 = «매판 광고»다.
 *
 * ═══ ★★이 설계가 «깨지는 조건» (규율 8 — 다음 사람이 알아야 한다) ═══
 *   ① resetRun() 의 `$("pauseBtn").textContent="Ⅱ"` 한 줄이 «판 시작 펄스»의 전부다.
 *      게임 js 에서 그 줄이 사라지거나 pauseBtn 이 없어지면 «조용히» 계수가 멈춘다.
 *   ② updateHUD() 의 `$("scoreVal").textContent=score` 가 «HUD 틱»의 전부다. 위와 같다.
 *   ③ togglePause() 가 «updateHUD 를 부르게» 바뀌면 일시정지/재개가 판 시작으로 «오검출»된다.
 *   ④ 이 근거는 「resetRun() 호출처가 startStage·startEndless «2곳뿐»」에 의존한다.
 *      화면 전환/시작 경로가 «하나라도» 추가되면 근거가 깨진다.
 *      ★피고지고(bloom-circuit)는 «같은 구조로 보였는데» 호출처 2곳 중 «1곳이 이어하기»여서
 *        이 방식이 그대로는 안 됐다 — 호출처 «수»만 세면 틀린다. 각 호출처가
 *        «진짜 새 판인지» 개별로 확인해야 한다(프리즘은 2곳 다 진짜 시작임을 실측했다).
 *   → 위 4가지는 «검증 스크립트가 잡는다»: _verify_evidence/adgate_v2_260814/verify.py 의
 *     ★2(경로 전수 단일 단언)와 ★3(헛계수 0). 게임 js 를 갱신하면 «반드시» 다시 돌려라.
 *
 * ═══ 「1수」 = 진행 신호 ═══
 *   place()(js:429)·doUndo()(js:1469)·doHint()(js:1516) 이 updateHUD() 를 부른다.
 *   → 판 시작 배치가 «아닌» 배치의 #scoreVal childList = 「유저가 한 수 뒀다」.
 *   게임 내부 «지역변수»에 접근하지 «않는다».
 *
 * ═══ 최소 자격 (게임별 실측으로 결정 — 스모/피고지고 값 복사 아님) ═══
 *   프리즘은 「스테이지 카드 → 뒤로 → pQuit」 3탭이면 «1초 미만»에 한 판을
 *   시작·포기할 수 있다(실측: 포기 경로에 애니메이션 지연이 «없다»).
 *   반면 «정상 종료»는 finish() 의 420~520ms + showResult() 의 480ms 때문에
 *   구조적으로 «0.9초 이상»이고, 그 전에 반드시 «1수 이상»이 들어간다.
 *   → 최소 조건은 «0수 포기»만 걸러낸다. 「스테이지를 훑어보다 잘못 눌렀다」를
 *     판으로 세지 않기 위해 도입한다.
 *
 * ═══════════════════════════════════════════════════════════════════════════
 * 노출 지점 — ⛔「플레이 중 광고」를 원천 차단하는 구조
 * ═══════════════════════════════════════════════════════════════════════════
 * MutationObserver 콜백은 «클릭 핸들러가 끝난 뒤» 마이크로태스크에서 돈다.
 * 즉 beginRun() 이 불리는 시점엔 «새 판이 이미 시작»돼 있다.
 * → ⛔beginRun() 에서는 «절대» 광고를 띄우지 않는다. beginRun 은 «계수 전용».
 * → 광고는 «가로챈 클릭/키» 안에서만 띄운다. 그 순간 게임 핸들러는 아직 «안 돌았고»
 *   화면은 결과화면 또는 일시정지 화면이다.
 * (Partner: 「광고가 최대 한 판 늦게 뜨는 건 감수한다. 플레이 중 광고 위반보다 훨씬 싸다」)
 *
 * 가로채는 지점 «전수»:
 *   결과화면 이탈 : rNext · rRetry · rList      (v1 부터 있던 것)
 *   일시정지 이탈 : pRetry · pQuit              (★v2 신규)
 *   HUD 뒤로가기  : backBtn — «결과화면이 떠 있을 때만»  (★v2 신규)
 *                   (플레이 중 backBtn 은 일시정지일 뿐 이탈이 아니라 통과시킨다)
 *   키보드        : KeyR — «결과화면이 떠 있을 때만»     (★v2 신규)
 *   하드웨어 뒤로 : ⛔광고 없음. pagehide/visibilitychange 로 «계수만» 한다.
 *
 * ═══════════════════════════════════════════════════════════════════════════
 * 재발화 (v1 회귀 보존)
 * ═══════════════════════════════════════════════════════════════════════════
 * 광고가 끝나면 «같은 버튼을 재발화»한다 → 원래 동작이 그대로 실행된다.
 * ★rNext 는 게임이 `btn.onclick = …` «프로퍼티»로 배선한다(showResult() 실측 —
 *   결과 종류에 따라 매번 재할당). stopImmediatePropagation() 이 그걸 막고,
 *   재발화가 «정확히 1번» 도는 것은 v1 에서 실브라우저로 실측됐다. 그 회귀를 지킨다.
 *
 * ═══════════════════════════════════════════════════════════════════════════
 * 세이브 안전
 * ═══════════════════════════════════════════════════════════════════════════
 * 게임 세이브 키는 `prismGridSave2` 다. 여기엔 «손대지 않는다».
 * 광고 카운터는 «별도 키 1개»(`prism:ads.v2`) 안에 {plays, debt} «필드»로 넣는다.
 * GAME_STORAGE_KEYS(게임 세이브 프라이밍 전용)에는 «추가하지 않는다».
 */
// ★ 이 프로젝트는 «웹 래핑»이라 RN 패키지(@apps-in-toss/framework)를 쓰면
//   vite 가 react-native 를 끌어와 빌드가 죽는다(피고지고에서 실측 EXIT=1).
//   웹 배럴(@apps-in-toss/web-framework)이 web-bridge 를 재수출하며, 거기에
//   loadFullScreenAd/showFullScreenAd 가 «공식 export» 로 실재한다
//   (prism-grid/node_modules/@apps-in-toss/web-bridge/dist/index.d.ts:849,856 실측).
import { loadFullScreenAd, showFullScreenAd } from '@apps-in-toss/web-framework';
import { storage } from './storage';
// ★계측(2026-08-22, Chief Secretary 사양). 이 파일은 ①광고게이트 레인이 완료한
// 파일이라 게이트 로직(카운팅·타이밍)은 절대 안 건드리고, ad_request_fail 계측
// 호출만 각 실패 분기에 추가한다(순수 추가, 기존 흐름 변경 없음).
import { logAdRequestFail } from '../telemetry';

/* ─────────────────────── 상수 — «한 곳»에 모은다 ─────────────────────── */

/**
 * ═══ ★ «운영 ID» 상태다 (Partner 지시) ═══
 *   지면: 프리즘 그리드 전면형 · adFormat INTERSTITIAL · state ENABLED
 *
 * ★★★ 절대 금지 — 이 값이 박힌 번들을 «로컬에서 렌더하지 마라».
 *   `granite dev`·브라우저·헤드리스(Playwright 포함) «전부» 금지.
 *   실 광고단위를 등록되지 않은 매체에서 호출하는 것은 «계정 중단 사유»다.
 *   → 이 상태의 검증은 «번들 정적 검사»만 한다.
 *   → 동작 회귀를 봐야 하면 «테스트 ID 본»으로 되돌려서 봐라. 운영 ID 본은 «열지 마라».
 */
const AD_GROUP_ID = 'ait.v2.live.XXXXXXXXXXXXXXXX';

/** 몇 판마다 띄울지. 「2판마다」 = President 지시. */
const AD_EVERY = 2;

/**
 * 광고 카운터 저장 키 v2 — 네이티브 Storage 미러 대상.
 * ★키를 «더 파지 않는다». plays·debt 는 이 «한 키 안의 필드»다.
 * ★게임 세이브 키(prismGridSave2)와 «명확히 다르다».
 */
const AD_STORAGE_KEY_V2 = 'prism:ads.v2';

/** v1 레거시 키(localStorage 전용). 하이드레이트 시 «무손실 이관»하고 그 뒤엔 안 읽는다. */
const AD_STORAGE_KEY_V1 = 'prismgrid.ads.v1';

/* ── ★DF-1: preload 재시도 ── */
/**
 * load 콜백 «무응답» 상한. ★이게 «먼저»여야 한다 —
 * loading 이 영구 true 로 굳으면 재시도가 `if (adReady || loading) return;` 에서
 * 전부 튕겨 나가서 백오프를 아무리 붙여도 «한 번도» 안 돈다.
 */
const PRELOAD_TIMEOUT_MS = 5000;
/**
 * 실패 n회 뒤 «최소 재시도 간격». ★타이머가 아니라 «유저 행동»이 트리거다.
 *
 * ★★[미검증] 이 수열은 Partner 가 정한 «임의값»이다. 업계 수치·SDK 문서 근거 «없음».
 *   실사용 데이터가 쌓이면 재검토할 것. 근거를 물으면 «없다»가 정답이다. (Partner 원문)
 */
const PRELOAD_BACKOFF_MS = [5000, 15000, 45000, 120000, 300000, 300000];
/**
 * 연속 실패 상한. 넘으면 이 세션에서는 더 시도하지 않는다. ⛔localStorage 에 넣지 않는다
 * (영구 소진 위험 — 한 번 6회 실패한 기기가 «영원히» 광고를 못 받게 된다).
 *
 * ★★[미검증] 값 6 도 위와 같다 — Partner 임의값. 근거 «없음».
 */
const MAX_PRELOAD_FAILS = 6;

/* ── ★DF-4: show 타임아웃 «분리» ── */
/**
 * 광고가 «열리지 않을» 때만의 상한. show/impression/clicked 가 오면 «해제»된다.
 * v1 은 이걸 5000ms «단일» 타이머로 두어서, 광고를 5초 넘게 보면 finish() 가
 * 돌고 → 재발화 → «게임이 광고 뒤에서 시작»됐다(=「플레이 중 금지」 위반).
 */
const SHOW_OPEN_TIMEOUT_MS = 7000;
/** 광고가 «열린 뒤»의 안전망. 사실상 미발동 — 콜백이 영영 안 올 때만. */
const SHOW_HARD_CAP_MS = 180000;

/* ── ★최소 자격 (프리즘 실측으로 결정 · 상수 «2개로 분리») ── */
/** 0수로 끝난 판이 «이 시간 이상» 지속됐으면 판으로 센다. */
const MIN_PLAY_MS = 5000;
/** 「1수」(놓기·되돌리기·힌트) 가 이 횟수 이상이면 «시간과 무관하게» 판으로 센다. */
const MIN_PROGRESS_TICKS = 1;

/* ── DOM 훅 id ── */
/** resetRun() 이 textContent 를 «항상» 쓰는 요소 = 판 시작 펄스. */
const START_PULSE_ID = 'pauseBtn';
/** updateHUD() 가 textContent 를 «항상» 쓰는 요소 = HUD 틱. */
const HUD_TICK_ID = 'scoreVal';
/** 플레이 화면 컨테이너(보조 신호). */
const HUD_ID = 'hud';
/** 결과화면 컨테이너. */
const RESULT_OVERLAY_ID = 'resultOverlay';

/** 결과화면 «이탈» 버튼 — v1 부터 있던 것. */
const RESULT_BUTTON_IDS = ['rNext', 'rRetry', 'rList'] as const;
/** 일시정지 «이탈» 버튼 — ★v2 신규(v1 미계수 경로 2건). */
const PAUSE_EXIT_BUTTON_IDS = ['pRetry', 'pQuit'] as const;
/** 결과화면이 떠 있을 때만 이탈인 버튼 — ★v2 신규. */
const CONDITIONAL_EXIT_BUTTON_IDS = ['backBtn'] as const;

/* ─────────────────────────── 상태 (모듈 스코프) ─────────────────────────── */

let counter: { plays: number; debt: 0 | 1 } = { plays: 0, debt: 0 };
let hydrated = false;
/** ★하이드레이트 «전»에 확정된 판. 완료 시 그대로 재생한다(기존 위상 리셋 방지). */
let pendingPlays = 0;

let runPending: { startedAt: number; ticks: number } | null = null;

let adReady = false;
let loading = false;
let loadFails = 0;
let lastFailAt = 0;
let loadTimer: ReturnType<typeof setTimeout> | null = null;
let loadDispose: (() => void) | null = null;

/** 재발화 통과 플래그(클릭). ★없으면 「광고→재발화→가로채기→광고…」 무한 루프. */
let bypassOnce = false;
/** 재발화 통과 플래그(키보드). */
let bypassKeyOnce = false;

let nowFn: () => number = () => Date.now();

/* ─────────────────────────── 영속 ─────────────────────────── */

function parseCounter(raw: string | null): { plays: number; debt: 0 | 1 } | null {
  if (raw == null) return null;
  try {
    const o = JSON.parse(raw);
    const p = o?.plays;
    if (typeof p !== 'number' || !Number.isFinite(p) || p < 0) return null;
    return { plays: Math.floor(p), debt: o?.debt === 1 ? 1 : 0 };
  } catch {
    return null;
  }
}

function persist(): void {
  // storage.setItem 은 localStorage 에도 «항상» 같이 쓰고, 토스 안이면 네이티브에도 쓴다.
  // 절대 throw 하지 않는다(safeBridge). fire-and-forget — 게임 루프를 막지 않는다.
  try {
    void storage.setItem(AD_STORAGE_KEY_V2, JSON.stringify({ plays: counter.plays, debt: counter.debt }));
  } catch {
    /* 저장 실패는 삼킨다 — 광고가 덜 뜰 뿐, 게임은 계속돼야 한다. */
  }
}

/**
 * 네이티브에서 카운터를 복원한다. ★절대 throw 하지 않는다.
 * v2 키가 없으면 v1 레거시 키에서 «무손실 이관»한다.
 */
export async function hydrateAdCounter(): Promise<void> {
  if (hydrated) return;
  try {
    const raw = await storage.getItem(AD_STORAGE_KEY_V2);
    const parsed = parseCounter(raw);
    if (parsed) {
      counter = parsed;
    } else {
      // ★v1 → v2 이관. 기존 사용자의 누적 판수가 «날아가지 않는다».
      let legacy: string | null = null;
      try {
        legacy = window.localStorage.getItem(AD_STORAGE_KEY_V1);
      } catch {
        legacy = null;
      }
      const migrated = parseCounter(legacy);
      if (migrated) {
        counter = { plays: migrated.plays, debt: 0 };
        persist();
      }
    }
  } catch {
    /* 어떤 이유로든 실패하면 {plays:0, debt:0} 으로 시작한다. 앱을 막지 않는다. */
  }
  hydrated = true;
  // ★경합 해소: 하이드레이트 전에 확정된 판을 «지금» 반영한다.
  const replay = pendingPlays;
  pendingPlays = 0;
  for (let i = 0; i < replay; i++) applyPlay();
}

/* ─────────────────────────── 강제 옵션 ─────────────────────────── */

type ForceMode = 'off' | 'always' | 'normal';

function forceMode(): ForceMode {
  try {
    const q = new URLSearchParams(window.location.search);
    if (q.get('ads') === 'off') return 'off';
    if (q.get('ads') === '1') return 'always';
  } catch {
    /* URL 파싱 실패는 무시하고 기본 동작 */
  }
  return 'normal';
}

let mode: ForceMode = 'normal';

/**
 * 이 판수에서 광고를 띄울 차례인가.
 * ★ 첫 판은 제외한다 — count 1 에서는 안 띄우고 2, 4, 6 … 에서 띄운다.
 */
export function shouldShow(count: number, m: ForceMode = 'normal'): boolean {
  if (m === 'off') return false;
  if (m === 'always') return true;
  if (count < AD_EVERY) return false; // 첫 판 제외
  return count % AD_EVERY === 0;
}

/* ─────────────────────────── 카운트 (★멱등성이 생명) ─────────────────────────── */

/**
 * ★★★ 판수를 «올리는 유일한 함수». 다른 어디에서도 counter.plays 를 증가시키지 않는다.
 *   (증명: `grep -n "plays += 1" interstitialAd.ts` → 이 줄 «1개»뿐)
 */
function applyPlay(): void {
  if (!hydrated) {
    // ★하이드레이트 «전»이면 카운터가 아직 {0,0} 일 수 있다. 여기서 올리면
    //   기존 유저의 누적 판수가 «리셋»된다. 미뤘다가 하이드레이트 직후 재생한다.
    pendingPlays += 1;
    return;
  }
  counter.plays += 1;
  if (shouldShow(counter.plays, 'normal')) counter.debt = 1;
  persist();
}

/**
 * ★한 판을 «정확히 한 번» 확정한다. 어디서 몇 번 불려도 안전.
 * 「판 시작」·「이탈 지점」 어디서 불러도 결과가 같아야 한다.
 */
function finalizeRun(): void {
  const r = runPending;
  if (!r) return; // ★★멱등성의 핵심 — 이미 확정됐으면 «즉시» 반환
  runPending = null; // ★먼저 비운다. 아래에서 재진입해도 두 번 안 센다
  const qualified = r.ticks >= MIN_PROGRESS_TICKS || nowFn() - r.startedAt >= MIN_PLAY_MS;
  if (!qualified) return; // 시작하자마자 나간 판(0수·5초 미만)은 안 센다
  applyPlay();
}

/** 「판 시작」이 발화한 «횟수». 관측 전용 — 로직은 이 값을 «읽지 않는다»(헛계수 검출용). */
let beginCount = 0;

/** 「판 시작」 훅. ⛔여기서 광고를 띄우지 «않는다» — 이미 플레이가 시작된 뒤다. */
function beginRun(): void {
  beginCount += 1;
  finalizeRun(); // ① 직전 판을 소급 확정 (멱등)
  runPending = { startedAt: nowFn(), ticks: 0 }; // ② 새 판 시작
  preload(); // ③ ★재시도 트리거 = 유저 행동
}

/** 「1수」 신호. */
function markProgress(): void {
  if (runPending) runPending.ticks += 1;
}

/* ─────────────────────────── 광고 로드 (★DF-1) ─────────────────────────── */

function adSupported(): boolean {
  // ⛔isSupported 로 «게이트 전체»를 죽이지 않는다 — 판 계수는 항상 돌아야 한다.
  //   isSupported 는 «로드/표시»에만 적용한다.
  try {
    return loadFullScreenAd.isSupported() && showFullScreenAd.isSupported();
  } catch {
    return false;
  }
}

function clearLoadTimer(): void {
  if (loadTimer !== null) {
    clearTimeout(loadTimer);
    loadTimer = null;
  }
}

function noteLoadFail(): void {
  loadFails += 1;
  lastFailAt = nowFn();
}

/**
 * 다음 광고를 미리 로드해 둔다. 실패해도 «조용히» 넘어간다(광고만 안 뜬다).
 * ★트리거는 «타이머가 아니라 유저 행동»(판 시작·이탈 지점·광고 종료)이다 —
 *   앱이 놀 때 배터리를 안 먹고, 판 하나가 최소 수십 초라 연타가 구조적으로 불가능하다.
 *   PRELOAD_BACKOFF_MS 는 «같은 판 안에서 연달아 불릴 때»의 하한선으로만 쓴다.
 */
export function preload(): void {
  if (mode === 'off') return;
  if (adReady || loading) return;
  if (loadFails >= MAX_PRELOAD_FAILS) return; // ⛔무한 재시도 금지
  if (loadFails > 0) {
    const wait = PRELOAD_BACKOFF_MS[Math.min(loadFails - 1, PRELOAD_BACKOFF_MS.length - 1)];
    if (nowFn() - lastFailAt < wait) return; // 백오프 하한
  }
  if (!adSupported()) {
    logAdRequestFail('interstitial', 'unsupported');
    return;
  }

  // ★재시도 시 «구독 중첩»을 막으려면 반드시 이전 «해지 함수»를 부른다.
  //   loadFullScreenAd 의 반환값 = 해지 함수(web-bridge d.ts:849-854 실측).
  //   v1 은 이 반환값을 «버렸다».
  try {
    loadDispose?.();
  } catch {
    /* 해지 실패는 무시 */
  }
  loadDispose = null;

  loading = true;
  // ★DF-1 선행: 콜백이 «아예 안 오는» 경우 loading 이 영구 true 로 굳는 것을 막는다.
  loadTimer = setTimeout(() => {
    loadTimer = null;
    if (!loading) return;
    loading = false;
    noteLoadFail();
    logAdRequestFail('interstitial', 'timeout');
  }, PRELOAD_TIMEOUT_MS);

  try {
    const dispose = loadFullScreenAd({
      options: { adGroupId: AD_GROUP_ID },
      onEvent: (e) => {
        if (e?.type === 'loaded') {
          clearLoadTimer();
          adReady = true;
          loading = false;
          loadFails = 0; // 성공 → 백오프 리셋
        }
      },
      onError: () => {
        clearLoadTimer();
        adReady = false;
        loading = false;
        noteLoadFail();
        logAdRequestFail('interstitial', 'onError');
      },
    });
    loadDispose = typeof dispose === 'function' ? dispose : null;
  } catch {
    clearLoadTimer();
    adReady = false;
    loading = false;
    noteLoadFail();
    logAdRequestFail('interstitial', 'onError');
  }
}

/* ─────────────────────────── 광고 표시 (★DF-4) ─────────────────────────── */

/**
 * 광고를 보여주고, «끝나면» done() 을 부른다.
 * 성공/실패/타임아웃 «어느 경우에도» done() 은 «정확히 한 번» 불린다 —
 * 그래야 유저가 광고에 갇히지 않는다.
 *
 * ★DF-4: 타이머를 «2개로 분리»한다.
 *   openTimer  — 광고가 «열리지 않을» 때만. show/impression/clicked 오면 «해제».
 *   capTimer   — 열린 뒤의 안전망. 사실상 미발동.
 *   v1 은 단일 5초 타이머라 「광고를 5초 넘게 보면 게임이 광고 뒤에서 시작」됐다.
 */
function show(done: () => void): void {
  let finished = false;
  let opened = false;
  let openTimer: ReturnType<typeof setTimeout> | null = null;
  let capTimer: ReturnType<typeof setTimeout> | null = null;
  let dispose: (() => void) | null = null;

  const finish = () => {
    if (finished) return;
    finished = true;
    if (openTimer !== null) clearTimeout(openTimer);
    if (capTimer !== null) clearTimeout(capTimer);
    try {
      dispose?.();
    } catch {
      /* 해지 실패 무시 */
    }
    adReady = false;
    preload(); // ★「닫힌 뒤에는 다시 load 필요」(문서) + 유저 행동 트리거
    done();
  };

  openTimer = setTimeout(() => {
    openTimer = null;
    if (opened) return; // ★열렸으면 이 타이머는 «아무 일도 하지 않는다»
    logAdRequestFail('interstitial', 'timeout');
    finish();
  }, SHOW_OPEN_TIMEOUT_MS);
  capTimer = setTimeout(finish, SHOW_HARD_CAP_MS);

  try {
    const d = showFullScreenAd({
      options: { adGroupId: AD_GROUP_ID },
      onEvent: (e) => {
        const t = e?.type;
        // show·impression·clicked = 「광고가 실제로 열렸다」 → open 타임아웃 해제
        if (t === 'show' || t === 'impression' || t === 'clicked') {
          opened = true;
          if (openTimer !== null) {
            clearTimeout(openTimer);
            openTimer = null;
          }
          return;
        }
        if (t === 'failedToShow') logAdRequestFail('interstitial', 'noFill');
        // dismissed / failedToShow 는 «끝»이다.
        if (t === 'dismissed' || t === 'failedToShow') finish();
      },
      onError: () => {
        logAdRequestFail('interstitial', 'onError');
        finish();
      },
    });
    dispose = typeof d === 'function' ? d : null;
  } catch {
    logAdRequestFail('interstitial', 'onError');
    finish();
  }
}

/* ─────────────────────────── 노출 결정 (★DF-2) ─────────────────────────── */

let isReadyRef: () => boolean = () => adReady;
let showAdRef: (done: () => void) => void = show;

/**
 * 지금 «가로채서» 광고를 띄울 것인가.
 * 가로채기 «전»에 물어야 한다 — 아니면 stopImmediatePropagation 을 걸어놓고
 * 곧바로 재발화하는 헛일이 된다.
 */
function adWouldShow(): boolean {
  if (mode === 'off') return false;
  if (!adSupported()) return false;
  if (!isReadyRef()) return false;
  if (mode === 'always') return true;
  return counter.debt === 1;
}

/**
 * 합법 노출 지점에서만 호출. done() 은 «반드시 정확히 한 번» 불린다.
 *
 * ★★★DF-2 — adPending 은 «boolean» 이다.
 *   「정수 카운터로 만들면 빚이 쌓여 매판 광고가 터진다」
 *   adPending && !isReady() 면 «빚을 소비하지 마라». 다음 지점에서 재시도한다.
 */
function maybeShowAd(done: () => void): void {
  if (mode === 'off') return done();
  if (mode !== 'always' && counter.debt !== 1) return done();
  if (!adSupported() || !isReadyRef()) {
    preload(); // ★유저 행동 트리거로 재시도
    return done(); // ★빚을 «소비하지 않는다»
  }
  if (mode !== 'always') {
    counter.debt = 0;
    persist();
  }
  loadFails = 0; // 표시 성공 → 백오프 리셋
  showAdRef(done);
}

/* ─────────────────────────── 게이트 설치 ─────────────────────────── */

export interface AdGateDeps {
  doc?: Document;
  /** 테스트 주입용 */
  isReady?: () => boolean;
  showAd?: (done: () => void) => void;
  mode?: ForceMode;
  now?: () => number;
}

type Btn = {
  addEventListener: (type: string, fn: (e: any) => void, capture?: boolean) => void;
  click: () => void;
};

function isVisible(doc: Document, id: string): boolean {
  const el = doc.getElementById(id);
  return el !== null && !el.classList.contains('hidden');
}

/**
 * 「이탈 지점」 공통 핸들러.
 *   ① 직전 판을 «확정»한다(멱등) — 그래야 이 자리에서 빚을 알 수 있다.
 *   ② 띄울 게 없으면 «가로채지 않는다» = 원래 동작 그대로.
 *   ③ 띄울 거면 가로채고, 광고가 끝난 뒤 «같은 버튼을 재발화»한다.
 */
function makeExitHandler(btn: Btn, guard?: () => boolean) {
  return (event: { stopImmediatePropagation?: () => void; preventDefault?: () => void }) => {
    if (bypassOnce) {
      bypassOnce = false;
      return; // 재발화로 들어온 클릭 — «그대로 통과»(루프 방지)
    }
    if (guard && !guard()) return; // 이탈이 아닌 상태 → 통과
    finalizeRun(); // ★멱등. 「판 시작」에서 또 불려도 두 번 안 센다.
    if (!adWouldShow()) {
      preload();
      return;
    }
    event.stopImmediatePropagation?.();
    event.preventDefault?.();
    maybeShowAd(() => {
      // ★★DF-5 «검토 후 미적용» — 근거를 남긴다(규율 5·8).
      //   다른 레인(스모)에서 「동기 재발화가 «click in progress» 플래그에 삼켜진다」는
      //   보고가 있었고 setTimeout(...,0) 으로 바꾸라는 지시가 내려왔다.
      //   ★프리즘에서 직접 재본 결과 [실측 2026-08-14 · Chromium · df5_probe.py]:
      //     배선 2종(addEventListener / onclick 프로퍼티) × 트리거 2종 «전수»
      //       ★사용자 «탭»(신뢰 이벤트) + 동기 재발화 → 2/2 «정상 동작»
      //       프로그램적 .click()        + 동기 재발화 → 2/2 «삼켜짐»
      //   근거(HTML 표준 HTMLElement.click()): 「click in progress」 플래그는
      //     ★HTMLElement.click() 이 set 하고 ★사용자 입력은 «건드리지 않는다».
      //   → 프리즘 실사용의 트리거는 «사용자 탭»이고, 게임 js·src 안의 프로그램적
      //     .click() 은 «바로 아래 재발화 1건»뿐이다(grep 실측) → 결함이 «발현하지 않는다».
      //   ⛔그래서 setTimeout 을 넣지 «않는다» — 넣으면 광고가 닫힌 직후 유저 탭과
      //     재발화가 «둘 다» 돌아 「원래 동작 2회 실행」 창구가 «새로» 열린다.
      //   ★전제가 무너지면 잡히게 해뒀다: verify.py ★13 이 트리거 2종을 «전수»로 재고,
      //     build.sh 가 「소스 안 .click() 호출 = 1건」을 검사한다. 2건이 되면 빨간불이다.
      bypassOnce = true;
      btn.click();
    });
  };
}

/**
 * ★판 시작·진행 관측기.
 * 「판 시작」은 «한 배치당 최대 1회»만 발화한다 → 한 판이 두 번 세어질 수 «없다».
 */
function installRunObserver(doc: Document): MutationObserver | null {
  const root = doc.body;
  if (!root || typeof MutationObserver === 'undefined') return null;

  let hudVisible = isVisible(doc, HUD_ID);

  const obs = new MutationObserver((records) => {
    let pulse = false; // #pauseBtn childList  = resetRun() 또는 togglePause()
    let hudTick = false; // #scoreVal childList = updateHUD()
    let hudTurnedOn = false; // #hud 가 hidden→visible «실제 전이»

    for (const m of records) {
      const el = m.target as Element | null;
      if (el == null || el.nodeType !== 1) continue;
      const id = (el as HTMLElement).id;
      if (m.type === 'childList') {
        if (id === START_PULSE_ID) pulse = true;
        else if (id === HUD_TICK_ID) hudTick = true;
      } else if (m.type === 'attributes' && id === HUD_ID) {
        const nowVisible = !el.classList.contains('hidden');
        if (nowVisible && !hudVisible) hudTurnedOn = true;
        hudVisible = nowVisible;
      }
    }

    // ★배치당 beginRun() «최대 1회». 두 신호가 겹쳐도 한 번이다.
    if ((pulse && hudTick) || hudTurnedOn) {
      beginRun();
      return;
    }
    if (hudTick) markProgress();
  });

  obs.observe(root, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class'],
  });
  return obs;
}

/**
 * 게이트 설치. ⛔isSupported 로 «전체»를 죽이지 않는다 —
 *   판 계수는 광고 지원 여부와 «무관하게» 항상 돌아야 한다.
 * @returns 해제 함수
 */
export function installAdGate(deps: AdGateDeps = {}): () => void {
  const doc = deps.doc ?? document;
  mode = deps.mode ?? forceMode();
  if (deps.isReady) isReadyRef = deps.isReady;
  if (deps.showAd) showAdRef = deps.showAd;
  if (deps.now) nowFn = deps.now;

  // 하이드레이트가 아직이면 여기서라도 건다(경합 방어 — applyPlay 가 미뤄준다).
  if (!hydrated) void hydrateAdCounter();

  const obs = installRunObserver(doc);

  const bind = (id: string, guard?: () => boolean) => {
    const btn = doc.getElementById(id) as unknown as Btn | null;
    if (!btn) return;
    // ★capture — 게임 리스너보다 «먼저» 잡아야 한다.
    //   (같은 요소에 걸린 리스너는 «등록 순서»로 돈다. 게이트는 게임 스크립트
    //    «주입 전»에 설치되므로 항상 우리가 먼저다 — v1 에서 실브라우저 실측.)
    btn.addEventListener('click', makeExitHandler(btn, guard), true);
  };

  for (const id of RESULT_BUTTON_IDS) bind(id);
  for (const id of PAUSE_EXIT_BUTTON_IDS) bind(id);
  // backBtn 은 «결과화면이 떠 있을 때만» 이탈이다(그 외엔 일시정지일 뿐).
  for (const id of CONDITIONAL_EXIT_BUTTON_IDS) bind(id, () => isVisible(doc, RESULT_OVERLAY_ID));

  // ★키보드 R 재시작 — v1 이 «완전 우회»하던 경로(js:1613).
  const onKeyDown = (e: KeyboardEvent) => {
    if (bypassKeyOnce) {
      bypassKeyOnce = false;
      return;
    }
    if (e.code !== 'KeyR') return;
    if (!isVisible(doc, RESULT_OVERLAY_ID)) return; // 결과화면일 때만 재시작이다
    finalizeRun();
    if (!adWouldShow()) {
      preload();
      return;
    }
    e.stopImmediatePropagation?.();
    e.preventDefault?.();
    maybeShowAd(() => {
      // ★키보드 경로는 dispatchEvent 라 「click in progress」 플래그와 «무관»하다.
      //   클릭 경로와 동일하게 «동기»로 둔다(불필요한 차이를 만들지 않는다).
      bypassKeyOnce = true;
      try {
        window.dispatchEvent(
          new KeyboardEvent('keydown', { code: 'KeyR', key: 'r', bubbles: true, cancelable: true })
        );
      } catch {
        bypassKeyOnce = false;
      }
    });
  };
  window.addEventListener('keydown', onKeyDown, true);

  // ★이탈 훅 — 하드웨어 뒤로가기·앱 종료·백그라운드. ⛔광고는 띄우지 «않는다».
  //   계수만 확정해 「빚」이 다음 세션으로 넘어가게 한다.
  const onPageHide = () => finalizeRun();
  const onVisibility = () => {
    if (doc.hidden) finalizeRun();
  };
  window.addEventListener('pagehide', onPageHide);
  doc.addEventListener('visibilitychange', onVisibility);

  preload();

  return () => {
    obs?.disconnect();
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('pagehide', onPageHide);
    doc.removeEventListener('visibilitychange', onVisibility);
  };
}

/** 브라우저에서 실제로 부르는 진입점. */
export function installAdGateOnDocument(): void {
  installAdGate();
}

/* ─────────────────────────── 테스트 전용 ─────────────────────────── */

/** 테스트 전용 — 모듈 상태를 초기화한다. */
export function __resetForTest(): void {
  bypassOnce = false;
  bypassKeyOnce = false;
  adReady = false;
  loading = false;
  loadFails = 0;
  lastFailAt = 0;
  clearLoadTimer();
  loadDispose = null;
  runPending = null;
  beginCount = 0;
  counter = { plays: 0, debt: 0 };
  hydrated = false;
  pendingPlays = 0;
  mode = 'normal';
  nowFn = () => Date.now();
  isReadyRef = () => adReady;
  showAdRef = show;
}

/** 테스트 전용 — 관측용 스냅샷. 프로덕션 로직은 이걸 «쓰지 않는다». */
export function __peekForTest(): {
  plays: number;
  debt: 0 | 1;
  hydrated: boolean;
  pendingPlays: number;
  runPending: boolean;
  ticks: number;
  beginCount: number;
  adReady: boolean;
  loading: boolean;
  loadFails: number;
} {
  return {
    plays: counter.plays,
    debt: counter.debt,
    hydrated,
    pendingPlays,
    runPending: runPending !== null,
    ticks: runPending?.ticks ?? 0,
    beginCount,
    adReady,
    loading,
    loadFails,
  };
}
