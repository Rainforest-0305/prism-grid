/**
 * 프리즘 그리드 — 계측(telemetry). 2026-08-22, Chief Secretary 사양 확정분.
 *
 * SDK: eventLog (@apps-in-toss/web-bridge, web-framework 가 재수출).
 * ⚠️재수출 배럴 함정 — web-framework/dist-web/index.d.ts 는 "export *" 2줄뿐이라
 *   그 파일만 보고 "없다"고 판단하면 안 된다(Chief 지적). 실측 확인:
 *   web-bridge/dist/bridge.js 본문에 export var eventLog=createAsyncBridge("eventLog")
 *   가 있고, web-bridge/dist/index.js 가 export * from './bridge.js' 로 재수출 —
 *   web-framework 에서 import 가능함을 소스로 확인.
 *
 * ── 이벤트 표준(5개 게임 공통, 이름 고정) ────────────────────────────────────
 *  app_enter / run_start / run_end / stage_enter / stage_exit / screen_view /
 *  ad_request_fail / attendance_claim — Chief 사양 그대로.
 *
 * ── 규율 ─────────────────────────────────────────────────────────────────
 *  ⛔매 프레임·매 틱 호출 금지 — «상태 전이» 시점에만(게임 hook 또는 저빈도
 *    폴링, 둘 다 60fps 렌더 루프와 무관).
 *  🚨PII 통제는 이 모듈 책임 — params 엔 «익명 카운터·enum만» 넣는다. 유저
 *    식별자·좌표·자유텍스트 절대 금지.
 *  ⛔토스 밖(샌드박스)에서도 안 죽는다(SDK 자체가 콘솔 출력으로 대체) — 그래도
 *    방어적으로 try/catch 는 유지한다(Chief 지시).
 */
import { eventLog } from '@apps-in-toss/web-framework';

const GAME = 'prism';

type LogType = 'debug' | 'info' | 'warn' | 'error' | 'event' | 'screen' | 'impression' | 'click' | 'popup';
type Prim = string | number | boolean | null | undefined;

async function log(log_name: string, log_type: LogType, params: Record<string, Prim> = {}): Promise<void> {
  try {
    await eventLog({ log_name, log_type, params: { game: GAME, ...params } });
  } catch {
    /* 샌드박스/네트워크 실패 — 무음 흡수. 계측 실패가 게임 진행에 영향을 주면 안 된다. */
  }
}

export function logAppEnter(): void {
  void log('app_enter', 'event');
}

export function logRunStart(runNo: number, stageOrCourse: number | string): void {
  void log('run_start', 'event', { run_no: runNo, id: stageOrCourse });
}

export function logRunEnd(
  result: 'success' | 'fail',
  stageOrCourse: number | string,
  durationMs: number
): void {
  void log('run_end', 'event', { result, stage_or_course: stageOrCourse, duration_ms: Math.round(durationMs) });
}

export function logStageEnter(id: number | string): void {
  void log('stage_enter', 'event', { id });
}

export function logStageExit(id: number | string, reason: 'quit' | 'fail'): void {
  void log('stage_exit', 'event', { id, reason });
}

export function logScreenView(screen: string): void {
  void log('screen_view', 'screen', { screen });
}

export function logAdRequestFail(
  kind: 'interstitial' | 'reward' | 'banner',
  reason: 'unsupported' | 'timeout' | 'onError' | 'noFill'
): void {
  void log('ad_request_fail', 'error', { kind, reason });
}

export function logAttendanceClaim(streakDay: number): void {
  void log('attendance_claim', 'event', { streak_day: streakDay });
}

/* ------------------------- 게임 hook 수신부 ------------------------- */

let runNoCounter = 0;
let runStartedAt = 0;

function onStageEnter(id: number | string): void {
  runNoCounter += 1;
  runStartedAt = Date.now();
  logStageEnter(id);
  logRunStart(runNoCounter, id);
}

function onRunEnd(id: number | string, win: boolean, _reason: string): void {
  const dur = runStartedAt ? Date.now() - runStartedAt : 0;
  logRunEnd(win ? 'success' : 'fail', id, dur);
}

function onStageQuit(id: number | string): void {
  logStageExit(id, 'quit');
}

/* ------------------------- 화면 전환(screen_view) ------------------------- */

const SCREEN_IDS = ['titleScreen', 'stageScreen', 'howModal', 'pauseOverlay', 'resultOverlay'] as const;
const seenVisible = new Set<string>();

function pollScreens(): void {
  for (const id of SCREEN_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const visible = !el.classList.contains('hidden');
    if (visible && !seenVisible.has(id)) {
      seenVisible.add(id);
      logScreenView(id);
    } else if (!visible && seenVisible.has(id)) {
      seenVisible.delete(id);
    }
  }
}

export function initTelemetry(): void {
  logAppEnter();

  window.__prismTelemetryStageEnter = onStageEnter;
  window.__prismTelemetryRunEnd = onRunEnd;
  window.__prismTelemetryStageQuit = onStageQuit;

  // ★MutationObserver 대신 저빈도 폴링(1000ms) — 화면 전환은 유저 조작 단위로
  // «드물게»(수 초에 한 번) 일어난다. 게임 60fps 렌더 루프와 완전히 무관한
  // 별도 타이머라 성능 레인의 프레임 예산을 침범하지 않는다.
  setInterval(pollScreens, 1000);
  pollScreens();
}

declare global {
  interface Window {
    __prismTelemetryStageEnter?: (id: number | string) => void;
    __prismTelemetryRunEnd?: (id: number | string, win: boolean, reason: string) => void;
    __prismTelemetryStageQuit?: (id: number | string) => void;
  }
}
