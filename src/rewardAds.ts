/**
 * 프리즘 그리드 — 리워드 광고(되돌리기/힌트 충전). 2026-08-22, Partner 승인.
 *
 * ── 배선 ─────────────────────────────────────────────────────────────────
 * SDK: GoogleAdMob.loadAppsInTossAdMob / showAppsInTossAdMob
 *   (@apps-in-toss/web-bridge, web-framework 가 재수출 — dist-web/index.js
 *   `export * from '@apps-in-toss/web-bridge'` 실측 확인. 전면광고가 쓰는
 *   loadFullScreenAd/showFullScreenAd 와는 «다른 API 패밀리».)
 * ★옵션 필드명 실측 정정: SDK 문서 예시 prose 는 show 쪽을 adUnitId 라고
 *   적어놨지만 실제 타입(@apps-in-toss/types/dist/index.d.ts ShowAdMobOptions)
 *   은 load 와 «동일하게» adGroupId 다. 문서 prose 를 믿지 말고 타입을 믿는다.
 *
 * ── 게임 상태 반영 경로 ──────────────────────────────────────────────────
 * public/game/prism-grid-game.js 에 추가한 훅(undoLeft 선언부 근처 주석 참고):
 *   window.__prismRewardNonce() → 1회용 토큰 발급
 *   window.__prismGrantUndo(tok, n) / __prismGrantHint(tok, n) → 토큰 검증 후 지급
 *
 * ── 일일 상한 ────────────────────────────────────────────────────────────
 * src/toss/storage.ts KEYS.rewardAdsDaily 에 게임 save 와 «분리»된 키로 저장.
 * 스테이지 확장(24→36) 마이그레이션과 물리적으로 안 겹친다(별도 설계 승인).
 *
 * ── UX 규칙 ──────────────────────────────────────────────────────────────
 *  ⛔소진 «전»에는 버튼 자체가 안 보인다(자발적 시청, UX 훼손 금지).
 *  ⛔지면 ID 가 비어있거나 토스 밖이면 버튼 자체가 안 보인다(유령 여백 0).
 *  ⛔로드 실패·미시청·중도이탈이면 보상 없음(멱등, userEarnedReward 플래그
 *     → dismissed 에서만 1회 지급 후 즉시 폐기).
 *  ⛔경고문구·확인창 신설 금지(공통 요구 사항).
 */
import { GoogleAdMob } from '@apps-in-toss/web-framework';
import { isInToss } from './toss/env';
import { storage, KEYS } from './toss/storage';
import { PLACEMENT_UNDO_AD, PLACEMENT_HINT_AD, REWARD_GRANT_AMOUNT, DAILY_CAP } from './adPlacements';
import { logAdRequestFail } from './telemetry';

type Kind = 'undo' | 'hint';

interface DailyRecord {
  date: string;
  undo: number;
  hint: number;
}

function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** 메모리 캐시. 이 모듈만 이 키를 쓰므로(단일 스레드 JS) 동시쓰기 경합 없음. */
let dailyCache: DailyRecord | null = null;

async function loadDaily(): Promise<DailyRecord> {
  const today = todayStr();
  if (dailyCache && dailyCache.date === today) return dailyCache;
  const raw = await storage.getItem(KEYS.rewardAdsDaily);
  let rec: DailyRecord = { date: today, undo: 0, hint: 0 };
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<DailyRecord>;
      if (parsed.date === today) {
        rec = { date: today, undo: parsed.undo || 0, hint: parsed.hint || 0 };
      }
      // 날짜가 다르면(자연 경과 또는 시계 조작) 새 날짜로 리셋 — 의도된 동작.
    } catch {
      /* 파손된 값 — 리셋값 사용 */
    }
  }
  dailyCache = rec;
  return rec;
}

async function bumpDaily(kind: Kind): Promise<void> {
  const rec = await loadDaily();
  rec[kind] += 1;
  dailyCache = rec;
  await storage.setItem(KEYS.rewardAdsDaily, JSON.stringify(rec));
}

async function remainingToday(kind: Kind): Promise<number> {
  const rec = await loadDaily();
  return Math.max(0, DAILY_CAP - rec[kind]);
}

function $(id: string): HTMLElement | null {
  return document.getElementById(id);
}

interface FlowConfig {
  kind: Kind;
  placementId: string;
  counterElId: string; // 예: undoCnt — 게임이 채우는 남은 횟수 텍스트
  btnElId: string; // 새로 추가한 광고 버튼
  lblElId: string; // 버튼 라벨 span
  grant: (tok: string, n: number) => unknown; // window.__prismGrantUndo / Hint
}

function adApiSupported(): boolean {
  try {
    return GoogleAdMob.loadAppsInTossAdMob.isSupported() && GoogleAdMob.showAppsInTossAdMob.isSupported();
  } catch {
    return false;
  }
}

function labelText(): string {
  return document.documentElement.lang === 'en' ? 'Ad +1' : '광고 +1';
}

function ariaText(kind: Kind): string {
  const ko = document.documentElement.lang !== 'en';
  if (kind === 'undo') return ko ? '광고 보고 되돌리기 1회 충전' : 'Watch an ad for +1 undo';
  return ko ? '광고 보고 힌트 1회 충전' : 'Watch an ad for +1 hint';
}

function createFlow(cfg: FlowConfig): { poll: () => void } {
  const { kind, placementId, counterElId, btnElId, lblElId, grant } = cfg;
  const enabled = placementId !== '' && isInToss() && adApiSupported();

  if (!enabled) {
    // ⛔지면 미확정/토스 밖 — 버튼을 아예 안 만든다(유령 여백 0).
    // placementId 가 빈 값(지면 미확정)이면 계측을 스킵한다 — 결함이 아니라
    // 의도된 대기 상태라 잡음(noise) 방지가 더 중요하다.
    if (placementId !== '') logAdRequestFail('reward', 'unsupported');
    return { poll: () => {} };
  }

  let ready = false; // 광고 사전로드 완료
  let loading = false;
  let earnedThisShow = false;
  let disposeLoad: (() => void) | null = null;
  let disposeShow: (() => void) | null = null;

  let loadTimer: ReturnType<typeof setTimeout> | null = null;

  function clearLoadTimer(): void {
    if (loadTimer !== null) {
      clearTimeout(loadTimer);
      loadTimer = null;
    }
  }

  function preload(): void {
    if (ready || loading) return;
    loading = true;
    try {
      disposeLoad?.();
    } catch {
      /* noop */
    }
    clearLoadTimer();
    // ★DF-1 선행(interstitialAd.ts 선례) — 콜백이 아예 안 오면 loading 이
    // 영구 true 로 굳는 걸 막는다. 8초 안에 loaded 가 안 오면 timeout 으로 간주.
    loadTimer = setTimeout(() => {
      loadTimer = null;
      if (!loading) return;
      loading = false;
      logAdRequestFail('reward', 'timeout');
    }, 8000);
    disposeLoad = GoogleAdMob.loadAppsInTossAdMob({
      options: { adGroupId: placementId },
      onEvent: (e) => {
        if (e?.type === 'loaded') {
          clearLoadTimer();
          ready = true;
          loading = false;
        }
      },
      onError: () => {
        clearLoadTimer();
        ready = false;
        loading = false;
        logAdRequestFail('reward', 'onError');
      },
    });
  }

  async function applyReward(): Promise<void> {
    const tokFn = window.__prismRewardNonce;
    if (typeof tokFn !== 'function') return;
    const tok = tokFn();
    const ok = grant(tok, REWARD_GRANT_AMOUNT);
    if (ok) await bumpDaily(kind);
    void updateButtonVisibility();
  }

  function showAd(): void {
    if (!ready) return; // 아직 로드 안 됐으면 조용히 무시(확인창 신설 금지 규칙)
    earnedThisShow = false;
    try {
      disposeShow?.();
    } catch {
      /* noop */
    }
    disposeShow = GoogleAdMob.showAppsInTossAdMob({
      options: { adGroupId: placementId },
      onEvent: (e) => {
        if (e.type === 'userEarnedReward') {
          earnedThisShow = true;
          return;
        }
        if (e.type === 'failedToShow') {
          logAdRequestFail('reward', 'noFill');
        }
        if (e.type === 'dismissed') {
          ready = false;
          if (earnedThisShow) {
            earnedThisShow = false; // 멱등 — 같은 dismissed 로 두 번 지급 안 되게 즉시 리셋
            void applyReward();
          }
          preload(); // 다음 시청을 위해 미리 다시 로드
        }
        // clicked / impression / requested — 별도 처리 불요(보상 없음이 기본값)
      },
      onError: () => {
        ready = false;
        earnedThisShow = false;
        logAdRequestFail('reward', 'onError');
        preload();
      },
    });
  }

  async function updateButtonVisibility(): Promise<void> {
    const btn = $(btnElId);
    const counterEl = $(counterElId);
    if (!btn || !counterEl) return;
    const exhausted = (counterEl.textContent || '').trim() === '0';
    const left = await remainingToday(kind);
    const shouldShow = exhausted && left > 0;
    if (shouldShow) {
      btn.hidden = false;
      btn.setAttribute('aria-label', ariaText(kind));
      const lbl = $(lblElId);
      if (lbl) lbl.textContent = labelText();
      preload(); // 노출 시점에 미리 로드해 둔다(탭 즉시 반응)
    } else {
      btn.hidden = true;
    }
  }

  const btn = $(btnElId);
  if (btn && !btn.dataset.wired) {
    btn.dataset.wired = '1';
    btn.addEventListener('click', () => showAd());
  }

  return { poll: () => void updateButtonVisibility() };
}

export function initRewardAds(): void {
  const undoFlow = createFlow({
    kind: 'undo',
    placementId: PLACEMENT_UNDO_AD,
    counterElId: 'undoCnt',
    btnElId: 'undoAdBtn',
    lblElId: 'undoAdLbl',
    grant: (tok, n) => window.__prismGrantUndo?.(tok, n),
  });
  const hintFlow = createFlow({
    kind: 'hint',
    placementId: PLACEMENT_HINT_AD,
    counterElId: 'hintCnt',
    btnElId: 'hintAdBtn',
    lblElId: 'hintAdLbl',
    grant: (tok, n) => window.__prismGrantHint?.(tok, n),
  });

  // ★MutationObserver 대신 저빈도 폴링(700ms) — 되돌리기/힌트 소진은 유저가 조각을
  // 놓을 때만 바뀌는 «드문» 이벤트라 광범위 옵저버보다 이쪽이 예측 가능하고 저비용
  // (게임 렌더 루프·60fps 예산과 무관, 성능 레인과 겹치지 않는다).
  setInterval(() => {
    undoFlow.poll();
    hintFlow.poll();
  }, 700);
}

declare global {
  interface Window {
    __prismRewardNonce?: () => string;
    __prismGrantUndo?: (tok: string, n: number) => boolean;
    __prismGrantHint?: (tok: string, n: number) => boolean;
  }
}
