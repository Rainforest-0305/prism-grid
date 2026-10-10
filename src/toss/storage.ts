/**
 * 게임 필수 SDK ③ — 네이티브 Storage
 *
 * 미적용 시 앱인토스 심사 반려 사유다(원본 제출체크리스트 F2/F3).
 *
 * ── 왜 localStorage 로만 때우면 안 되는가 ────────────────────────────────────
 * 미니앱 WebView 의 localStorage 는 영속을 보장하지 않는다. 토스 앱이 WebView
 * 데이터를 비우거나 origin 이 바뀌면 통째로 날아간다. 네이티브 Storage 는
 * 앱 데이터 영역에 저장되어 살아남는다.
 *
 * ── 이 래퍼가 하는 일 (기본 구조는 트랙 D storage.ts 재사용) ─────────────────
 *  1) 토스 안 → 네이티브 Storage, 토스 밖 → localStorage 로 자동 분기.
 *  2) safeBridge 로 타임아웃(3초)+실패 흡수(절대 throw 안 함).
 *  3) 로컬에도 항상 같이 써서(localSet) 네이티브가 느리거나 실패해도 세션
 *     내에서는 값이 살아있게 한다.
 *
 * 출처/변경: 스모 바운스(sumo-bounce) src/toss/storage.ts 를 레시피(§11)
 * 그대로 재사용하고(venture-cto 지시), 네임스페이스만 'prism:' 로 바꿨다.
 * createCoalescedWriter 는 이 게임엔 필요 없어(원본 게임이 writeSave() 1곳
 * 에서만 저장을 부른다) 가져오지 않았다.
 *
 * ── 프리즘 그리드 전용 확장: primeGameStorage / mirrorGameWrite ─────────────
 * 원본 게임(public/game/prism-grid-game.js)은 localStorage 를 동기로 직접
 * 쓰는 loadSave()/writeSave() 함수를 그대로 갖고 있다(게임 코드는 안 건드림,
 * 미션 지시 — 단 writeSave() 안 setItem 직후 미러 훅 호출 1줄만 patch, 스모
 * 바운스의 lsSet 1줄 패치와 동일 패턴이나 원본에 lsSet 래퍼가 없어 writeSave
 * 자체에 patch했다). 그 함수가 이 파일의 `storage` 를 직접 부르진 않는다
 * — 대신:
 *   - writeSave() 가 매 쓰기마다 window.__nativeStorageMirror 훅을 통해
 *     mirrorGameWrite() 를 부른다 (sdk-boot.ts 가 훅을 연결).
 *   - 부팅 시 primeGameStorage() 가 네이티브에 미러링된 값을 읽어와
 *     localStorage 에 없는 키만 역주입한다(재설치 등 대비 안전망).
 * src/sdk/storage.ts(구버전) 의 "알려진 한계" 설명은 그대로 유효하다.
 */
import { Storage } from '@apps-in-toss/web-framework';
import { isInToss, safeBridge } from './env';

const NS = 'prism:';
/**
 * 원본 게임이 실제로 쓰는 localStorage 키(grep 실측, 원본 534~535행
 * loadSave/writeSave). 스모 바운스(3키)와 달리 **키 1개뿐** — 세이브
 * 전체가 JSON 직렬화되어 이 키 하나에 저장된다(사운드/언어 설정도
 * save 객체 필드로 포함, 별도 키 없음).
 */
export const GAME_STORAGE_KEYS = ['prismGridSave2'] as const;

function localGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function localSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* quota / private mode — 무시 */
  }
}

export const storage = {
  async getItem(key: string): Promise<string | null> {
    if (!isInToss()) return localGet(key);
    return safeBridge(`Storage.getItem(${key})`, () => Storage.getItem(key), localGet(key));
  },

  async setItem(key: string, value: string): Promise<void> {
    localSet(key, value);
    if (!isInToss()) return;
    await safeBridge(`Storage.setItem(${key})`, () => Storage.setItem(key, value), undefined);
  },

  async removeItem(key: string): Promise<void> {
    if (!isInToss()) return;
    await safeBridge(`Storage.removeItem(${key})`, () => Storage.removeItem(key), undefined);
  },
};

/** 게임 전역 저장 키 정본(이 SDK 레이어 자체가 쓰는 키. 원본 게임 키와는 별도). */
export const KEYS = {
  /** SDK 연동 self-test 용 (심사/디버그 확인 목적) */
  sdkSelfTest: `${NS}sdkSelfTest`,
  /** 원본 게임 키를 네이티브에 미러링할 때 쓰는 접두사 */
  gameMirrorPrefix: `${NS}game.mirror.`,
  /**
   * 리워드 광고(되돌리기/힌트 충전) 일일 상한 카운터. 2026-08-22, Partner 승인.
   * ★게임 자체 save(prismGridSave2) 안에 «안 넣는다» — 스테이지 확장(24→36)
   * 마이그레이션과 물리적으로 겹치지 않게 하기 위한 설계 결정(별도 상신·승인
   * 완료). 값: JSON `{date:'YYYY-MM-DD', undo:number, hint:number}`.
   * ⚠️기기 시계를 앞으로 돌리면 상한이 우회된다. ⛔이건 «알고» 안 막기로
   * 한 결정이다(Partner 승인) — 랭킹·재화 거래가 없는 싱글플레이 카운터라
   * 서버 검증 비용 대비 실익이 없다는 비례성 판단. 다음 사람이 결함으로
   * 오인해 방어를 추가하지 말 것.
   */
  rewardAdsDaily: `${NS}rewardAdsDailyV1`,
  /**
   * 출석(연속 접속) 트래킹. 2026-08-22, Chief Secretary KST 사양.
   * ★역시 게임 save 와 분리 — 스테이지/코스 확장 마이그레이션과 안 겹친다
   * (세이브 스키마 통합설계 원칙 그대로). 값: JSON `{lastDate:'YYYY-MM-DD'(KST),
   * streak:number}`. 자원 지급 없음(트래킹+표시만, src/attendance.ts 헤더 참고).
   */
  attendance: `${NS}attendanceV1`,
  /**
   * 프로모션 「밀물의 아트리움 플레이하기」 지급 기록. ★2026-09-01 신설.
   * ★게임 save(prismGridSave2) «밖»의 독립 키다 — 위 두 키와 같은 이유
   *   (스테이지 확장 마이그레이션과 물리적으로 겹치지 않게 한다).
   * 값: JSON `{baseCode, baseDay, baseAt, grantedAt?, key?, code?}`.
   *   ★`code` 를 «반드시» 품는다. 프로모션을 교체했을 때 옛 기록이 새 코드
   *     지급을 영원히 막던 사고(미리 실측)를 구조로 차단한다.
   */
  promoAtrium: `${NS}promo.atrium.v1`,
} as const;

function nativeKeyFor(gameKey: string): string {
  return `${KEYS.gameMirrorPrefix}${gameKey}`;
}

/**
 * public/game/prism-grid-game.js 의 패치된 writeSave() 가 window 훅으로 호출한다.
 * Fire-and-forget — 게임 루프를 막지 않는다.
 */
export function mirrorGameWrite(key: string, value: string): void {
  void storage.setItem(nativeKeyFor(key), value);
}

/**
 * 부팅 시 1회. 네이티브에 미러링된 값이 있고 localStorage 에는 해당 키가
 * 아직 없을 때만 역주입한다(재설치/기기 저장소 초기화 대비 안전망).
 * 이미 localStorage 에 값이 있으면 그쪽이 정본이라 덮어쓰지 않는다.
 */
export async function primeGameStorage(keys: readonly string[] = GAME_STORAGE_KEYS): Promise<void> {
  await Promise.all(
    keys.map(async (key) => {
      if (localGet(key) !== null) return;
      const mirrored = await storage.getItem(nativeKeyFor(key));
      if (mirrored !== null) {
        localSet(key, mirrored);
      }
    })
  );
}
