/**
 * 리워드 광고 지면 ID — 단일 주입 지점. 2026-08-22.
 *
 * ⚠️Partner 승인 완료(기능), ★지면 ID 자체는 아직 미확정(create 응답은
 * 낙관적, 실제 반영까지 최대 2시간 — 별도 지시 문서 참고). Partner 가
 * `list` 로 state=ENABLED + groupId 채워짐을 확인해 확정 통보하기 «전까지»
 * 아래 값은 빈 문자열로 둔다.
 *
 * ⛔ID 를 다른 파일에 직접 박지 마라 — 이 파일 «한 곳만» 고치면 전체가
 * 갱신되는 구조를 유지한다(번들러 상수 접기로 통째로 사라진 다른 레인의
 * 실사고 재발 방지, index.html #ad-slots data-attribute 선례와 같은 이유로
 * «런타임에만» 읽는다 — 이 값 자체는 상수라도 소비하는 쪽이 매 호출마다
 * 이 모듈을 import 해서 쓰게 한다).
 */

/**
 * 게임 > 퍼즐(3844) — 되돌리기 충전. REWARDED · MOMENT_VIDEO · 되돌리기 ×1.
 * ★`: string` 명시 — 웹 shim(src/toss-web/adPlacements-shim.ts)이 빈 문자열
 *   `''` 로 값을 바꿔 끼우려면 리터럴 타입이 아니라 `string` 이어야 한다.
 */
export const PLACEMENT_UNDO_AD: string = 'ait.v2.live.XXXXXXXXXXXXXXXX';

/** 게임 > 퍼즐(3844) — 힌트 충전. REWARDED · MOMENT_VIDEO · 힌트 ×1. (위와 동일 이유로 `: string`) */
export const PLACEMENT_HINT_AD: string = 'ait.v2.live.XXXXXXXXXXXXXXXX';

/** 리워드 1회당 지급량 — 스테이지 기본 제공량(평균 4.3, 3~6)보다 작게 유지. */
export const REWARD_GRANT_AMOUNT = 1;

/** 일일 상한(지면별 독립). 근거: 스테이지 24개 전수 실측 기본 undo/hint 3~6,
 *  평균 4.3 — 광고 상한은 그보다 작아야 "부스트"지 "무한"이 안 된다. */
export const DAILY_CAP = 3;
