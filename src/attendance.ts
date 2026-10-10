/**
 * 프리즘 그리드 — 출석(연속 접속) 트래킹. 2026-08-22, Chief Secretary KST 사양.
 *
 * ── 스코프(의도된 축소) ──────────────────────────────────────────────────
 * 이번 라운드는 «트래킹 + 화면 표시»까지만 구현한다. 게임 자원(되돌리기/힌트)
 * 자동 지급은 «안 한다» — 이유: undoLeft/hintLeft 는 startStage() 가 매번
 * stage.undo||3 으로 «무조건 재초기화»하는 세션 변수라(game.js:undoLeft 선언부
 * 근처 참고), 타이틀 화면에서 미리 얹어놔도 스테이지 진입 즉시 사라진다 —
 * 이 아키텍처에서 "출석 보상 = 자원 지급"은 설계가 성립하지 않는다(실측
 * 확인). 억지로 넣으면 죽은 기능이 된다. 보상 종류는 후속 결정 대기.
 *
 * ── 날짜 기준: KST 고정, 로컬 로캘 무관 ─────────────────────────────────
 * Chief 사양 그대로 — UTC getter 로 +9h 오프셋을 고정한다(로컬 getFullYear
 * 금지, 기기 로캘/타임존 설정과 무관하게 항상 같은 결과).
 *
 * ── 시계 조작 방어(경량) ──────────────────────────────────────────────────
 * getServerTime() 지원 시 그 값을 우선 쓰고, 실패하면 기기 시계로 폴백한다.
 * ★「뒤로 가는 날짜」는 무시한다(연속기록을 갱신하지 않고 조용히 리턴) —
 * 그 이상의 방어(서버 검증 등)는 비례하지 않는다. rewardAds.ts 의 일일상한
 * 카운터와 같은 방침(시계를 «앞으로» 돌려 새 날짜를 만드는 것까지는 막지
 * 않는다 — 조직 기존 결정과 일관되게 간다).
 */
import { getServerTime } from '@apps-in-toss/web-framework';
import { isInToss, safeBridge } from './toss/env';
import { storage, KEYS } from './toss/storage';
import { logAttendanceClaim } from './telemetry';

export function kstDateKey(now = Date.now()): string {
  const kst = new Date(now + 9 * 60 * 60 * 1000);
  return `${kst.getUTCFullYear()}-${String(kst.getUTCMonth() + 1).padStart(2, '0')}-${String(kst.getUTCDate()).padStart(2, '0')}`;
}

interface AttendanceRecord {
  lastDate: string; // KST YYYY-MM-DD, 마지막으로 출석 처리된 날짜
  streak: number;
}

async function nowMs(): Promise<number> {
  if (!isInToss()) return Date.now();
  const t = await safeBridge('getServerTime', () => getServerTime(), undefined);
  return typeof t === 'number' && t > 0 ? t : Date.now();
}

async function loadRecord(): Promise<AttendanceRecord> {
  const raw = await storage.getItem(KEYS.attendance);
  if (!raw) return { lastDate: '', streak: 0 };
  try {
    const parsed = JSON.parse(raw) as Partial<AttendanceRecord>;
    return { lastDate: parsed.lastDate || '', streak: parsed.streak || 0 };
  } catch {
    return { lastDate: '', streak: 0 };
  }
}

async function saveRecord(rec: AttendanceRecord): Promise<void> {
  await storage.setItem(KEYS.attendance, JSON.stringify(rec));
}

/** 하루 1일 차이인지(YYYY-MM-DD 문자열 기준 달력일 차이) 계산 */
function daysBetween(prevKey: string, curKey: string): number {
  const p = Date.parse(prevKey + 'T00:00:00Z');
  const c = Date.parse(curKey + 'T00:00:00Z');
  if (Number.isNaN(p) || Number.isNaN(c)) return Infinity;
  return Math.round((c - p) / 86400000);
}

/**
 * 부팅 시 1회 호출. 오늘 아직 출석 처리를 안 했으면 처리하고 결과를 반환한다.
 * ⛔되로 가는 날짜(diff<0)는 무시 — 레코드 변경도, 계측도 안 한다.
 */
export async function checkIn(): Promise<{ streak: number; isNew: boolean }> {
  const ms = await nowMs();
  const today = kstDateKey(ms);
  const rec = await loadRecord();

  if (rec.lastDate === today) {
    return { streak: rec.streak || 1, isNew: false };
  }

  if (rec.lastDate) {
    const diff = daysBetween(rec.lastDate, today);
    if (diff < 0) {
      // 시계가 뒤로 감 — 조용히 무시(갱신도 계측도 안 함)
      return { streak: rec.streak || 1, isNew: false };
    }
    rec.streak = diff === 1 ? rec.streak + 1 : 1;
  } else {
    rec.streak = 1;
  }
  rec.lastDate = today;
  await saveRecord(rec);
  logAttendanceClaim(rec.streak);
  return { streak: rec.streak, isNew: true };
}
