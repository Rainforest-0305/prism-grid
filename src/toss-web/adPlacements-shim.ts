/**
 * 프리즘 그리드 — 웹(GH Pages / MS Store PWA) 전용 `src/adPlacements.ts`
 * 통째 대체. 2026-08-22, Chief Secretary 지시.
 *
 * ── 왜 필요한가 ───────────────────────────────────────────────────────────
 * 원본 `adPlacements.ts` 는 실운영 리워드 광고 지면 ID 2건을 리터럴로
 * 갖고 있다(`ait.v2.live.XXXXXXXXXXXXXXXX` / `ait.v2.live.XXXXXXXXXXXXXXXX`,
 * 2026-08-22 Partner 확정 주입). 패키지(`@apps-in-toss/web-framework`)만
 * shim 해도 이 리터럴은 우리 소스라서 그대로 남는다 — 모듈째 교체한다
 * (interstitialAd-shim.ts 와 동일 이유).
 *
 * rewardAds.ts 의 `enabled = placementId !== '' && isInToss() && ...` 는
 * 왼쪽부터 평가되는 short-circuit 이라, 여기서 빈 문자열을 주면 두 번째·
 * 세 번째 조건(isInToss/adApiSupported, 즉 GoogleAdMob 호출)까지 아예
 * 평가되지 않는다 — 버튼도 안 만들어진다(유령 여백 0, 원본과 동일 동작).
 *
 * ── 타입 드리프트 방지 ────────────────────────────────────────────────────
 * `import type * as RealAdPlacements` 로 원본 상수 타입을 그대로 붙인다.
 * REWARD_GRANT_AMOUNT/DAILY_CAP 은 광고 자체가 안 뜨니 무의미하지만,
 * rewardAds.ts 가 import 하는 이상 값을 제공은 해야 컴파일된다 — 원본과
 * 동일 값을 그대로 둔다(드리프트 시 원본을 그대로 복사해오면 됨, 별도
 * 판단 로직 없음).
 */
import type * as RealAdPlacements from '../adPlacements';

export const PLACEMENT_UNDO_AD: typeof RealAdPlacements.PLACEMENT_UNDO_AD = '';
export const PLACEMENT_HINT_AD: typeof RealAdPlacements.PLACEMENT_HINT_AD = '';
export const REWARD_GRANT_AMOUNT: typeof RealAdPlacements.REWARD_GRANT_AMOUNT = 1;
export const DAILY_CAP: typeof RealAdPlacements.DAILY_CAP = 3;
