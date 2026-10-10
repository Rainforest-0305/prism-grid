/**
 * 프리즘 그리드 — 웹(GH Pages / MS Store PWA) 전용 `toss/interstitialAd.ts`
 * 통째 대체. 2026-08-22, Chief Secretary 지시.
 *
 * ── 왜 «패키지 shim」만으론 부족한가 ─────────────────────────────────────────
 * 원본 `toss/interstitialAd.ts` 는 실운영 전면광고 지면 ID
 * `ait.v2.live.XXXXXXXXXXXXXXXX` 를 파일 «소스 안에 리터럴로» 갖고 있다
 * (`const AD_GROUP_ID = '...'`). `@apps-in-toss/web-framework` 패키지만
 * shim 으로 갈아끼워도 이 리터럴 자체는 우리 소스 코드라서 그대로 웹
 * 번들에 박힌다 — 반드시 «모듈 자체»를 교체해야 사라진다(Chief 지적,
 * 스모 바운스 함정②).
 *
 * ── 어떻게 갈아끼우는가 ─────────────────────────────────────────────────────
 * vite.config.ts 의 `prism-web-shim` 플러그인이 `src/toss/interstitialAd.ts`
 * 로 해석되는 import(= sdk-boot.ts 의 단 한 곳)를 이 파일로 되돌린다.
 *   vite build              → 이 shim   (웹 / GH Pages / MS Store PWA)
 *   vite build --mode toss  → 진짜 모듈 (`ait build` 가 이 모드로 부른다)
 *
 * ── 웹/스토어 빌드에서 전면광고가 없는 이유 ─────────────────────────────────
 * GH Pages/MS Store PWA 는 "광고 없음·데이터 수집 없음"으로 신고된 배포다
 * (제출체크리스트_MSStore.docx). 판 계수·게이트 로직 자체가 «광고를 트는
 * 것»을 전제하므로 웹에서는 걸 필요가 없다 — 게이트 설치를 통째로
 * no-op 으로 둔다(판 계수도 하지 않는다, 웹에는 카운터 UI 자체가 없음).
 *
 * ── 타입 드리프트 방지 ────────────────────────────────────────────────────
 * `import type * as RealInterstitialAd` 로 원본 함수 시그니처를 그대로
 * 붙인다. sdk-boot.ts 가 실제로 쓰는 건 이 두 함수뿐이다(grep 실측).
 */
import type * as RealInterstitialAd from '../toss/interstitialAd';

/** 웹/스토어 빌드 — 전면광고 게이트 설치 없음(판 계수도 안 함). */
export const installAdGateOnDocument: typeof RealInterstitialAd.installAdGateOnDocument = () => {};

/** 웹/스토어 빌드 — 광고 카운터 자체가 없으므로 하이드레이트할 것이 없다. */
export const hydrateAdCounter: typeof RealInterstitialAd.hydrateAdCounter = async () => {};
