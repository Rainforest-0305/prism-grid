/**
 * 개인정보처리방침 링크 배선 — 2026-08-23, Partner 지시(번들 동봉+상대경로,
 * 피고지고(bloom-circuit) 정본 최종형 이식). 정본 위치:
 * 11_기존게임4종_래핑/build/bloom-circuit/src/privacyLink.ts (2026-08-23 최종형).
 *
 * ── 왜 별도 파일인가 ────────────────────────────────────────────────────
 * exitConfirmUi.ts/startBanner.ts 와 같은 패턴 — 원본 게임 파일(public/game/
 * prism-grid-game.js) 무접촉, index.html 의 정적 마크업 위에 얹는다.
 * #linkPrivacy 는 index.html 에 <a href="./privacy.html" target="_blank">
 * 로 «이미» 정적으로 박혀 있다 — JS 가 실패해도 기본 앵커 동작이 살아있는
 * 게 기본값이다(폴백의 폴백). 이 모듈은 ko/en 텍스트를 실시간 반영하는
 * 것만 얹는다. 클릭 핸들러 없음 — preventDefault 를 아예 안 한다(팝업차단
 * 함정이 구조적으로 발생할 수 없다, PRIVACY_LINK_KIT.md 1절).
 *
 * ── target=_blank 채택 근거 [실측, 2026-08-23] ──────────────────────────
 * 프리즘은 스테이지 완료 시점(finish())에만 writeSave() 를 호출한다 —
 * 진행 중(미완료) 스테이지 상태는 메모리에만 있다(공식 저장 시점 없음).
 * headless Chromium 으로 same-tab 이동+goBack 실측: 로컬 스토리지(완료된
 * 별점/최고점수)는 보존되나, in-memory 신호(window 전역 마커)는 소실 —
 * 즉 bfcache 복원이 아니라 «완전 재로드»로 처리됨(재로드 후 타이틀 화면으로
 * 돌아감, 진행중이던 스테이지 상태 손실). ⇒ same-tab 은 안전하지 않음.
 * target=_blank(새 창) 유지가 맞다. [주의] 헤드리스 데스크톱 Chromium 측정
 * — 토스 실기기 WebView 의 bfcache 동작과 다를 수 있다(방향은 같을 가능성
 * 높음: 임베디드 WebView 가 데스크톱보다 bfcache 관대할 이유가 없음).
 *
 * ── ko/en 텍스트를 어떻게 따라가는가 ────────────────────────────────────
 * 원본 게임(public/game/prism-grid-game.js) 의 applyLang() 이 언어 전환마다
 * document.documentElement.lang 을 그 언어 코드로 갱신한다(1338행 실측,
 * 게임 코드 자체는 안 건드림). 이 모듈은 그 속성을 MutationObserver 로
 * «관측»만 한다.
 */

const LABEL: Record<string, string> = {
  ko: "개인정보처리방침",
  en: "Privacy Policy",
};

function currentLang(): string {
  const lang = document.documentElement.lang;
  return LABEL[lang] ? lang : "ko";
}

function syncLabel(link: HTMLAnchorElement): void {
  link.textContent = LABEL[currentLang()];
}

export function installPrivacyLink(): void {
  const link = document.getElementById("linkPrivacy") as HTMLAnchorElement | null;
  if (!link) return;

  syncLabel(link);

  const observer = new MutationObserver(() => syncLabel(link));
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  // 클릭 핸들러 없음 — 네이티브 <a href="./privacy.html" target="_blank">
  // 기본 동작에 전부 맡긴다(의도적, 위 설명 참고).
}
