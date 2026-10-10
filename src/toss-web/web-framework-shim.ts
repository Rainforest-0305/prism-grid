/**
 * 프리즘 그리드 — 웹(GH Pages / MS Store PWA) 전용 `@apps-in-toss/web-framework`
 * 대체 shim. 2026-08-22, Chief Secretary 지시(스모 바운스 함정 5개 반영).
 *
 * ── 왜 필요한가 ───────────────────────────────────────────────────────────
 * `@apps-in-toss/web-framework` 는 `export * from '@apps-in-toss/web-bridge'`
 * 뿐인 배럴이라 트리셰이킹이 안 된다. 이 패키지를 import 하는 순간
 *  - 토스 광고 원격 스크립트 로더 URL(`static.toss.im/ads/sdk/...`)
 *  - 광고 트래킹 상수/호출부(`EVENT_TRACKING`/`RESULT_TRACKING`)
 *  - 전면광고/리워드광고/배너광고 SDK 함수 전체
 * 가 웹 번들에 통째로 딸려 들어간다(실측: territory-clash 기존 shim이 barrel
 * 만 가리고 이 패키지 직접 import 는 못 막아 웹 빌드에도 `ait.v2.live.*`
 * 라이브 ID 3개 + `loadFullScreenAd`/`static.toss.im` 그대로 검출됨 — 이
 * 세션에서 `npx vite build` 실측 재현).
 *
 * ── 이 프로젝트의 direct import 지점 (전수, grep 실측) ──────────────────────
 *   attendance.ts        → getServerTime
 *   rewardAds.ts          → GoogleAdMob
 *   startBanner.ts        → TossAds
 *   telemetry.ts          → eventLog
 *   toss/interstitialAd.ts→ loadFullScreenAd, showFullScreenAd  (★이 파일은
 *                            AD_GROUP_ID 라이브 리터럴을 직접 갖고 있어서
 *                            패키지 shim만으론 부족 — 모듈 자체를
 *                            interstitialAd-shim.ts 로 통째 교체한다.
 *                            그래서 이 shim은 loadFullScreenAd/showFullScreenAd
 *                            를 export «하지 않는다» — 참조하는 곳이 없어짐)
 *   toss/navigationBar.ts → graniteEvent, tdsEvent, partner (★전부 initNavigationBar()
 *                            의 `if (!isInToss()) return;` «앞»이 아니라 뒤에서만
 *                            호출돼 웹 모드에서 실행 자체가 안 됨 — 실측: 이
 *                            얼리리턴이 모든 graniteEvent/tdsEvent/partner 호출보다
 *                            앞선다. 안전하게 최소 스텁으로 둔다)
 *   toss/safeArea.ts      → SafeAreaInsets (.get 은 hasConstant 게이트 뒤,
 *                            .subscribe 는 게이트 없이 safeSync 로만 감싸져
 *                            «실제로 호출된다» — 반드시 안전한 값을 반환해야 함)
 *   toss/storage.ts       → Storage (전부 `if (!isInToss())` 게이트 뒤라
 *                            웹 모드에서 실행 안 됨)
 *
 * ── 타입 드리프트 방지 ────────────────────────────────────────────────────
 * `import type * as RealFramework` 로 원본 타입을 그대로 참조한다(런타임에는
 * 완전히 제거됨). 원본 시그니처가 바뀌면 여기 타입 캐스팅이 컴파일 에러로
 * 터진다. graniteEvent/tdsEvent/partner 는 실사용 표면이 0(위 근거)이라
 * 최소 스텁을 만들고 `as unknown as` 로 캐스팅한다 — 거대한 SDK 인터페이스
 * 전체를 흉내낼 필요가 없다(호출 자체가 안 되므로 값의 정확성이 무의미).
 */
import type * as RealFramework from '@apps-in-toss/web-framework';

// ── Storage — toss/storage.ts 는 isInToss() 게이트 뒤에서만 호출한다. ───────
export const Storage: typeof RealFramework.Storage = {
  async getItem(): Promise<string | null> {
    throw new Error('[web-shim] Storage unavailable outside Toss');
  },
  async setItem(): Promise<void> {
    throw new Error('[web-shim] Storage unavailable outside Toss');
  },
  async removeItem(): Promise<void> {
    throw new Error('[web-shim] Storage unavailable outside Toss');
  },
  async clearItems(): Promise<void> {
    throw new Error('[web-shim] Storage unavailable outside Toss');
  },
};

// ── SafeAreaInsets — .subscribe() 는 게이트 없이 safeSync 로만 호출된다.
//    실제로 실행되므로 절대 throw 하지 않고 안전한 no-op 구독을 반환한다.
export const SafeAreaInsets: typeof RealFramework.SafeAreaInsets = {
  get: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  subscribe: () => () => {},
};

// ── getServerTime — attendance.ts 가 safeBridge 로 감싸 호출한다. ──────────
export const getServerTime: typeof RealFramework.getServerTime = Object.assign(
  async (): Promise<number | undefined> => undefined,
  { isSupported: () => false }
) as typeof RealFramework.getServerTime;

// ── eventLog — telemetry.ts 가 try/catch 로 감싼다. 웹/스토어 빌드는
//    "데이터 수집 없음" 신고와 실제가 일치해야 하므로 네트워크 요청을
//    절대 하지 않는다(콘솔에만, 그것도 전송 아님을 명확히 표기).
export const eventLog: typeof RealFramework.eventLog = (async () => {
  /* 웹/스토어 빌드 — 계측 전송 없음(no data collection 신고와 일치) */
}) as typeof RealFramework.eventLog;

// ── GoogleAdMob — rewardAds.ts 의 `enabled` 계산은
//    `placementId !== '' && isInToss() && adApiSupported()` 순서라 web 모드
//    (adPlacements-shim.ts 가 placementId=='' 를 주므로) 첫 조건에서 이미
//    false 로 short-circuit 돼 아래 함수는 «호출되지 않는다». 방어적으로
//    안전한 no-op/미지원 스텁만 둔다.
export const GoogleAdMob = {
  loadAppsInTossAdMob: Object.assign(() => () => {}, { isSupported: () => false }),
  showAppsInTossAdMob: Object.assign(() => () => {}, { isSupported: () => false }),
  isAppsInTossAdMobLoaded: Object.assign(async () => false, { isSupported: () => false }),
} as unknown as typeof RealFramework.GoogleAdMob;

// ── TossAds — startBanner.ts sync() 는 TossAds.initialize.isSupported() 를
//    id 유무와 무관하게 호출한다. false 를 반환해 초기화 자체를 건너뛴다.
export const TossAds = {
  attachBanner: Object.assign(() => ({ destroy: () => {} }), { isSupported: () => false }),
  attach: Object.assign(() => {}, { isSupported: () => false }),
  initialize: Object.assign(() => {}, { isSupported: () => false }),
  destroy: () => {},
  destroyAll: () => {},
} as unknown as typeof RealFramework.TossAds;

// ── graniteEvent / tdsEvent / partner — navigationBar.ts initNavigationBar()
//    의 `if (!isInToss()) { ...; return dispose; }` 얼리리턴이 이 세
//    심볼 호출부 전부보다 앞선다(실측: 소스 73~80행). 웹 모드에서는 절대
//    실행되지 않으므로 최소 스텁 + 캐스팅으로 충분하다.
export const graniteEvent = {
  addEventListener: () => () => {},
} as unknown as typeof RealFramework.graniteEvent;

export const tdsEvent = {
  addEventListener: () => () => {},
} as unknown as typeof RealFramework.tdsEvent;

export const partner = {
  addAccessoryButton: async () => {},
  removeAccessoryButton: async () => {},
} as unknown as typeof RealFramework.partner;
