/**
 * 프리즘 그리드 — 「오늘의 스테이지」. 2026-08-22, Chief Secretary 재설계 지시 반영.
 *
 * ── 배경 ─────────────────────────────────────────────────────────────────
 * 출석(attendance.ts)을 「트래킹+배지 표시」로 좁힌 판단은 유지한다(근거:
 * undoLeft/hintLeft 는 스테이지 진입마다 무조건 재초기화되는 세션 변수라
 * "출석 보상=자원"이 아키텍처상 성립하지 않음 — attendance.ts 헤더 참고).
 * ★그러나 Chief 지적대로 「배지만」으로는 «돌아올 이유»가 안 된다. 스모의
 * 「오늘의 대결」과 같은 원리 — «신규 재화 신설 없이 기존 콘텐츠를 재료로
 * 매일 다른 조합을 노출»하는 패턴을 프리즘에도 적용한다.
 *
 * ── 설계(최소 침습) ──────────────────────────────────────────────────────
 * 매일(KST) 결정론적으로 스테이지 1~36 중 하나를 "오늘의 스테이지"로 고른다
 * (신규 재화·신규 게임모드·신규 세이브 필드 «전혀 없음» — 순수 UI 하이라이트).
 * game.js 는 «전혀 안 건드린다» — 스테이지 화면(#chapterList)이 렌더될 때마다
 * (언어전환·클리어 후 재빌드 등, «드문» 이벤트) 해당 번호 카드에 CSS 클래스만
 * 얹는다. 이미 잠긴 카드는 그대로 둔다(억지로 풀어주지 않음 — 진행 구조 보존).
 */

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function kstDateKeyForDaily(now = Date.now()): string {
  const kst = new Date(now + 9 * 60 * 60 * 1000);
  return `${kst.getUTCFullYear()}-${String(kst.getUTCMonth() + 1).padStart(2, '0')}-${String(kst.getUTCDate()).padStart(2, '0')}`;
}

const TOTAL_STAGES = 36;

/** 1~36 중 하나. 같은 날짜 문자열이면 항상 같은 값(결정론적) — 서버/저장 불요. */
export function getTodayStageIndex(now = Date.now()): number {
  const key = kstDateKeyForDaily(now);
  return (hashString(key) % TOTAL_STAGES) + 1;
}

function applyHighlight(): void {
  const n = getTodayStageIndex();
  const cards = document.querySelectorAll('.stage-card');
  cards.forEach((el) => el.classList.remove('daily-pick'));
  cards.forEach((el) => {
    const numEl = el.querySelector('.num');
    if (numEl && numEl.textContent === String(n) && !el.classList.contains('locked')) {
      el.classList.add('daily-pick');
      el.setAttribute('data-daily', '1');
    }
  });
}

export function initDailyStage(): void {
  const host = document.getElementById('chapterList');
  if (!host) return;
  // ★저빈도 관측 — #chapterList 는 스테이지 화면 진입/언어전환/스테이지 클리어
  // 후에만 통째로 다시 그려진다(renderStageList(), host.innerHTML="" 로 매번
  // 재생성). 게임 60fps 렌더 루프와 무관한 별도 트리(그리드 카드 DOM)만 본다.
  const mo = new MutationObserver(() => applyHighlight());
  mo.observe(host, { childList: true, subtree: true });
  applyHighlight();
}
