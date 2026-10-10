/**
 * 프로모션 리워드 — 「밀물의 아트리움 플레이하기」 → 50원 (★2026-09-01 신설)
 *
 *   promotionCode : __PROMOTION_CODE__   (콘솔 미션명 「아트리움 플레이하기」)
 *   지급          : 50원 «고정». 게임 카테고리는 변동금액 불가.
 *   예산          : 3,000원 (= 60건). 소진되면 토스가 4112 로 닫는다.
 *
 * ── ★조건은 「클리어」가 아니라 「플레이」다 ────────────────────────────────
 *   콘솔 미션명도 「아트리움 «플레이»하기」로 등록돼 있다. 「클리어」 조건은
 *   앱스인토스 심사에서 반려된 이력이 있어 «일부러» 피한 것이다.
 *   ⇒ ⛔판정을 클리어로 좁히지 마라. **스테이지에 진입하면 그 순간 충족**이다.
 *     별을 땄는지·점수가 몇인지·이겼는지 «보지 않는다». 결과·등수 기준 지급을
 *     금지하는 토스 심사 체크리스트와도 정면으로 맞는다.
 *
 * ── ★「밀물의 아트리움」의 실체 (실측 2026-09-01) ───────────────────────────
 *   public/game/prism-grid-game.js
 *     I18N.ko.chapter3 = '밀물의 아트리움'  (en: 'Tidal Atrium')
 *     CHAPTERS[2]      = { key:'chapter3', theme:2 }
 *     STAGES 중 ch===2 인 것 = n 13·14·15·16·17·18  (6스테이지)
 *   ⇒ 즉 «3번째 갤러리»다. 판정은 스테이지 번호가 아니라 **stage.ch === 2**
 *     로 한다(스테이지 수가 24→36 으로 늘어난 이력이 있어 번호는 흔들린다).
 *   ⚠️해금 조건: isUnlocked(n) = starsOf(n-1) > 0. 즉 13 스테이지에 들어가려면
 *     1~12 를 클리어해야 한다. **이 미션은 가벼운 미션이 아니다.** 콘솔 등록이
 *     그렇게 돼 있어 그대로 구현했다 — 난이도 조정은 Partner 판단 사항이다.
 *
 * ── ★기준선 — 「개설 전에 이미 달성한 사람에게는 지급하지 않는다」 ─────────
 *   President 지시(2026-09-01). 이 미션은 «행위 실행형»이라 판정이 단순하다:
 *     ⇒ **기준선을 잡은 «뒤»에 실제로 일어난 스테이지 진입만 인정한다.**
 *     ⇒ ⛔게임 세이브(prismGridSave2)의 별·클리어 기록을 «절대 읽지 않는다».
 *       「아트리움을 이미 클리어했음」 같은 과거 기록으로 지급하면 안 된다.
 *       이 파일은 그 세이브를 import 조차 하지 않는다 — 구조로 막았다.
 *   기준선은 «코드별»(baseCode)이다. 미리의 「코드 무관 단일 키」 사고를 반복하지 않는다.
 *
 * ── ★저장 규율 ──────────────────────────────────────────────────────────────
 *   기존 키(`prismGridSave2`·`prism:attendanceV1`·`prism:rewardAdsDailyV1` 등)를
 *   **하나도 건드리지 않는다.** 새 키 `prism:promo.atrium.v1` 을 «추가»만 한다.
 *   지급 기록이 깨져도 게임 진행(별·해금)은 멀쩡해야 하므로 세이브 «밖»의 독립 키다.
 *
 * ── ⛔ 이 파일이 안고 가는 한계. 숨기지 않는다 ─────────────────────────────
 *   서버가 없다. 중복 지급 방지는 **로컬 저장 하나뿐**이다. 저장을 지우거나 앱을
 *   재설치하면 같은 사람이 다시 받을 수 있고, 우리도 토스도 그걸 못 막는다
 *   (토스 공식 답변 2026-03-06: 「프로모션 지급 내역 API를 제공하고 있지 않습니다」).
 *   ⇒ ★최종 방어선은 「콘솔 예산 3,000원」 하나다.
 *
 * ── ⛔ 프로모션 코드를 «상수»로 두지 않는 이유 ──────────────────────────────
 *   `const CODE = ''` 로 두면 번들러가 `if (!CODE) return;` 을 상수 접기로 판정해
 *   **지급 호출 블록을 통째로 삭제**한다(이 레포 광고 지면 ID 가 index.html 로
 *   빠진 것과 «같은» 이유 — startBanner.ts 주석 참고). 그래서 코드는 index.html
 *   body 의 data 속성에 두고 여기서 «읽기만» 한다.
 *
 * ── TESTONLY 완화 ────────────────────────────────────────────────────────────
 *   프로모션 `isTested` 는 앱이 `TEST_{code}` 로 지급 API 를 «실제로» 호출해야
 *   켜지는데, 아트리움은 1~12 스테이지를 클리어해야 들어갈 수 있다.
 *   ⇒ body 에 `data-promo-testonly="1"` 이 있으면 «아무 스테이지 진입»이나 인정한다.
 *   ⛔이 속성은 `*_TESTONLY.ait` 에만. 검수·정본 빌드에 절대 넣지 마라.
 */
import { storage, KEYS } from './toss/storage';
import { isInToss, safeBridge } from './toss/env';
import {
  grantPromotionReward,
  grantPromotionRewardForGame,
  type GrantPromotionResult,
} from './toss/bridge';
import { kstDateKey } from './attendance';

/** ★「밀물의 아트리움」 = CHAPTERS 인덱스 2 (chapter3). game.js 실측. */
export const ATRIUM_CHAPTER = 2;

export type AtriumOutcome =
  | 'granted' // 실제로 지급됐다
  | 'already' // 이미 받았다(같은 코드 기준, 또는 토스 4113)
  | 'not-atrium' // 아트리움이 아닌 스테이지(또는 무한 모드) — 조건 미충족
  | 'no-baseline' // 기준선이 아직 없다 → 이번 진입은 인정하지 않는다
  | 'unconfigured' // 프로모션 코드가 아직 안 꽂혔다
  | 'unsupported' // 토스 밖이거나 앱 버전 미달
  | 'failed'; // 지급 시도했으나 실패(다음 진입에서 재시도 가능)

interface AtriumRecord {
  /** ★기준선: 이 코드를 이 기기에서 처음 본 시점. 없으면 아직 인정하지 않는다. */
  baseCode?: string;
  baseDay?: string;
  baseAt?: number;
  /** 지급 확정 시각(ms). */
  grantedAt?: number;
  key?: string;
  /** ★어느 프로모션 코드의 지급인지. 없으면 옛 기록 → 새 코드를 막지 않는다. */
  code?: string;
  viaAlreadyGranted?: boolean;
}

/* ── 설정(DOM에서 런타임 읽기) ─────────────────────────────────────────────── */

function readConfig(): { code: string; amount: number; anyStage: boolean } {
  try {
    const b = document.body;
    const code = (b?.getAttribute('data-promo-code') || '').trim();
    const amount = Number.parseInt(b?.getAttribute('data-promo-amount') || '', 10);
    const testonly = (b?.getAttribute('data-promo-testonly') || '').trim() === '1';
    return {
      code,
      amount: Number.isFinite(amount) && amount > 0 ? amount : 0,
      anyStage: testonly,
    };
  } catch {
    return { code: '', amount: 0, anyStage: false };
  }
}

/* ── 저장 ──────────────────────────────────────────────────────────────────── */

async function loadRecord(): Promise<AtriumRecord> {
  try {
    const raw = await storage.getItem(KEYS.promoAtrium);
    if (!raw) return {};
    const o = JSON.parse(raw) as AtriumRecord;
    return o && typeof o === 'object' ? o : {};
  } catch {
    // 저장소 실패·깨진 JSON 은 「아직 안 받았다」로 본다.
    // (반대로 「받았다」로 보면 저장소 사고 한 번에 전원이 영영 못 받는다)
    return {};
  }
}

async function saveRecord(rec: AtriumRecord): Promise<void> {
  try {
    await storage.setItem(KEYS.promoAtrium, JSON.stringify(rec));
  } catch (e) {
    console.error('[promo] 아트리움 기록 저장 실패:', e);
  }
}

/**
 * ★지급 기록은 «프로모션 코드별»이다.
 *   grantedAt 이 있어도 code 가 지금 코드와 다르면 「안 받았다」로 본다.
 *   옛 레코드(code 없음)·다른 코드의 레코드는 새 코드를 막지 «않는다».
 */
function grantedFor(rec: AtriumRecord, code: string): boolean {
  return !!rec.grantedAt && typeof rec.code === 'string' && rec.code !== '' && rec.code === code;
}

/**
 * 기준선을 잡는다. 부팅에서 «한 번». 이미 이 코드의 기준선이 있으면 아무것도 안 한다.
 * ⛔절대 throw 하지 않는다(부팅 경로).
 */
export async function initAtriumBaseline(): Promise<void> {
  try {
    const { code } = readConfig();
    if (!code) return;
    const rec = await loadRecord();
    if (rec.baseCode === code) return;
    const next: AtriumRecord = { ...rec, baseCode: code, baseDay: kstDateKey(), baseAt: Date.now() };
    await saveRecord(next);
    console.log(`[promo] 아트리움 기준선 설정 code=${code} baseDay=${next.baseDay}`);
  } catch (e) {
    console.warn('[promo] 아트리움 기준선 설정 실패:', e);
  }
}

/* ── 브릿지 응답 판별 ──────────────────────────────────────────────────────── */

function isSuccess(r: GrantPromotionResult): r is { key: string } {
  return !!r && r !== 'ERROR' && typeof (r as { key?: unknown }).key === 'string';
}
function isFailure(r: GrantPromotionResult): r is { errorCode: string; message: string } {
  return !!r && r !== 'ERROR' && typeof (r as { errorCode?: unknown }).errorCode === 'string';
}

/* ── 지급 ──────────────────────────────────────────────────────────────────── */

/** ★동시 호출 차단(메모리). 저장 왕복 사이에 두 번 불리면 두 번 요청한다. */
let inFlight: Promise<AtriumOutcome> | null = null;

/**
 * 스테이지에 «진입»했을 때 부른다. **절대 throw 하지 않고, 게임을 막지 않는다.**
 *
 * @param chapter game.js 의 `stage.ch`. 무한 모드는 chapter 를 주지 않는다.
 */
export async function claimAtrium(chapter: number | null): Promise<AtriumOutcome> {
  if (inFlight) return inFlight;
  inFlight = run(chapter);
  try {
    return await inFlight;
  } finally {
    inFlight = null;
  }
}

async function run(chapter: number | null): Promise<AtriumOutcome> {
  try {
    const { code, amount, anyStage } = readConfig();

    // ① 아트리움인가. ★클리어가 아니라 «진입»이면 충족이다.
    if (!anyStage && chapter !== ATRIUM_CHAPTER) return 'not-atrium';

    // ② 이미 «이 코드로» 받았는가.
    const rec = await loadRecord();
    if (grantedFor(rec, code)) return 'already';

    // ③ ★기준선 — 이 진입이 「기준선 이후」인가.
    //    ⛔게임 세이브의 과거 클리어 기록은 «보지 않는다». 지금 이 순간의 진입만 센다.
    //    기준선이 없다면(부팅 init 실패 등) 지금 잡고, «이번 진입은 인정하지 않는다» —
    //    「기준선 이후」를 보장하려면 기준선이 먼저 있어야 한다.
    if (rec.baseCode !== code) {
      if (code) {
        await saveRecord({ ...rec, baseCode: code, baseDay: kstDateKey(), baseAt: Date.now() });
        console.warn('[promo] 기준선이 없어 이번 진입은 인정하지 않는다 — 다음 진입부터 유효');
      }
      return 'no-baseline';
    }

    // ④ 설정이 꽂혔는가.
    if (!code || amount <= 0) {
      console.warn(
        '[promo] 프로모션 코드/금액 미설정 — 지급 요청 생략. index.html 의 data-promo-* 확인',
      );
      return 'unconfigured';
    }

    // ⑤ 토스 밖(로컬 dev / itch.io / MS Store)이면 브릿지 자체가 없다.
    if (!isInToss()) return 'unsupported';

    console.log(`[promo] 아트리움 진입 — 지급 요청 code=${code} amount=${amount}`);

    let res = await safeBridge<GrantPromotionResult>(
      'grantPromotionReward',
      () => grantPromotionReward({ params: { promotionCode: code, amount } }),
      undefined,
    );

    if (res === undefined || res === 'ERROR') {
      console.warn('[promo] grantPromotionReward 미응답/오류 — 레거시(ForGame)로 폴백');
      res = await safeBridge<GrantPromotionResult>(
        'grantPromotionRewardForGame',
        () => grantPromotionRewardForGame({ params: { promotionCode: code, amount } }),
        undefined,
      );
    }

    // ⑥ 판정. ⚠️«성공했다고 가정하지 않는다» — 반드시 «형태»로 가른다.
    if (isSuccess(res)) {
      await saveRecord({ ...rec, grantedAt: Date.now(), key: res.key, code });
      console.log('[promo] 지급 성공 key=', res.key);
      return 'granted';
    }

    if (isFailure(res)) {
      console.error(`[promo] 지급 실패 code=${res.errorCode} msg=${res.message}`);
      if (res.errorCode === '4113') {
        await saveRecord({ ...rec, grantedAt: Date.now(), viaAlreadyGranted: true, code });
        return 'already';
      }
      if (res.errorCode === '4112') {
        console.warn('[promo] 프로모션 예산 소진 — 더 지급하지 않는다');
      }
      // 일시적 실패는 기록하지 «않는다» → 다음 진입에서 재시도된다.
      return 'failed';
    }

    if (res === undefined) {
      console.warn('[promo] 토스 앱 버전이 낮아 프로모션 미지원(5.232.0+ 필요) — 건너뛴다');
      return 'unsupported';
    }

    console.error('[promo] 알 수 없는 오류(ERROR) — 지급되지 않았다');
    return 'failed';
  } catch (e) {
    console.warn('[promo] 처리 중 예외 — 무시하고 게임을 계속한다:', e);
    return 'failed';
  }
}

/** 이 코드로 이미 받았는지(읽기 전용). */
export async function atriumRewarded(): Promise<boolean> {
  return grantedFor(await loadRecord(), readConfig().code);
}

/**
 * 부팅. game.js 가 스테이지 진입 때 부르는 훅에 «올라탄다».
 *
 * ★훅 이름이 telemetry 와 «다르다»(`__prismPromoStageEnter`). 같은 이름을 쓰면
 *   나중에 부팅되는 쪽이 먼저 쪽을 «덮어써서» 한쪽이 조용히 죽는다 —
 *   telemetryBoot 와 이 파일의 실행 순서에 의존하지 않도록 별도 훅으로 뺐다.
 */
export function initAtriumPromo(): void {
  window.__prismPromoStageEnter = (_stageN: number, chapter: number): void => {
    void claimAtrium(typeof chapter === 'number' ? chapter : null);
  };
  void initAtriumBaseline();
}

declare global {
  interface Window {
    __prismPromoStageEnter?: (stageN: number, chapter: number) => void;
  }
}
