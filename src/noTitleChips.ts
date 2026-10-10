/**
 * 프리즘 그리드 — 시작화면 «최하단 칩 3개» 제거 보조.  2026-08-18
 *
 * President 지시: 「최하단에 있는 "끌어서 놓기", "24 스테이지 + 무한",
 *                  "특수 타일 7종" 단추들을 «삭제»해.」
 *
 * ── ★왜 «이 파일이» 필요한가 (핵심) ────────────────────────────────────────
 *  칩은 index.html 의 `<div class="hintchips" id="titleChips">` 를 원본 게임이
 *  런타임에 채우는 구조다:
 *      public/game/prism-grid-game.js:1300  const el=$("titleChips");el.innerHTML="";
 *  index.html 에서 그 div 만 지우면 `el` 이 null 이 되어 `el.innerHTML` 에서
 *  TypeError 가 나고, 그 예외는
 *      showScreen("title") → renderTitle()  (game.js:1222)
 *  를 타고 IIFE «최상위»까지 올라간다. 최상위에는 부팅 마지막 두 줄
 *      showScreen("title"); … requestAnimationFrame(loop);
 *  이 있어서 ★게임 루프가 아예 시작되지 않는다 = 검은 화면. (실측으로 확인함)
 *
 *  ⚠️2026-08-22 정정(Chief Secretary 실측 지적) — 이 파일이 예전에 「원본 게임
 *  파일은 «md5 동결 대상»이라 한 글자도 못 고친다」라고 적어놨던 건 «오독»이다.
 *  README §5-5 를 다시 보면 game.js 는 **이미 한 번 직접 패치됐다**
 *  (`writeSave()` 함수 본문에 `__nativeStorageMirror` 미러훅 추가). §5 서두의
 *  「1바이트도 재작성하지 않고」는 «Games for Toss 원본 파일 → index.html/
 *  game.js 기계적 분리 작업 그 자체»가 무손실이었다는 «검증 기록»이지,
 *  「이후 game.js 를 절대 못 고친다」는 «규칙»이 아니다. 실제로 2026-08-22
 *  AI 티 작업에서 game.js 를 여러 곳 직접 수정했다(em-dash·아이콘·조합문자
 *  등, git 이력 참고) — 정상 동작 확인됨.
 *  ⇒ 이 파일이 굳이 game.js 를 안 건드리고 «문서 밖 싱크»로 우회한 이유는
 *  「불가능해서」가 아니라 **이 특정 패치(칩 3개 삭제)가 sink 트릭으로 더
 *  간단했기 때문**이다(§3, renderTitle() 자체를 고치는 대안보다 diff 가 작다).
 *  일반 원칙은 **README §5-5 선례처럼 «최소 diff 직접 수정»을 우선 검토**하고,
 *  이 파일 같은 문서 밖 싱크는 그게 더 간단하거나(예: 여러 호출 지점을 한
 *  곳에서 가로챌 때) 직접 수정이 오히려 위험할 때만 쓴다.
 *
 *  그래서 이 파일은 «문서 밖 싱크»를 준다. document.getElementById('titleChips')
 *  에만 «한 번도 문서에 붙지 않는» div 를 돌려준다.
 *    → 게임은 평소대로 span 3개를 만들어 넣지만 그 노드는 문서 트리에 «없다».
 *    → 렌더 트리·레이아웃·접근성 트리 어디에도 나타나지 않는다.
 *    → display:none / visibility / opacity 를 «쓰지 않는다»(지시 ①). 자리도 0.
 *
 * ── 규율 ──────────────────────────────────────────────────────────────────
 *  ★index.html 에서 sdk-boot.ts «위»에 놓아야 한다. sdk-boot 가 게임 스크립트를
 *    동적 주입하므로, module 문서 순서 실행 규칙에 의해 이 파일이 먼저 돈다.
 *  ★id 하나만 가로챈다. 나머지 호출은 네이티브 구현에 그대로 위임한다.
 *  ⛔배너·광고(src/startBanner*.ts, #ad-slots)·전면광고 게이트(src/sdk-boot.ts,
 *    src/toss/**) 무접촉 — 이건 «다른 레인 소관이라» 안 건드리는 것이지 파일
 *    자체가 편집 불가라서가 아니다. public/game/** 는 «이 파일의 목적상» 굳이
 *    안 건드린 것뿐, 필요하면(최소 diff 로) 직접 수정해도 된다.
 *
 *  ※칩이 다시 필요해지면: index.html 의 마크업/CSS 를 되살리고 이 파일과
 *    그 script 태그를 지우면 원상복구다.
 */

/** 원본 게임이 계속 찾는 id. 이 하나만 가로챈다. */
const SINK_ID = 'titleChips';

/** ★문서에 «절대» append 하지 않는다. 여기 들어간 노드는 화면에 없다. */
const sink = document.createElement('div');
sink.id = SINK_ID;

const native = Document.prototype.getElementById;

Object.defineProperty(document, 'getElementById', {
  configurable: true,
  writable: true,
  value: function getElementById(this: Document, elementId: string): HTMLElement | null {
    if (elementId === SINK_ID) return sink;
    return native.call(this, elementId);
  },
});
