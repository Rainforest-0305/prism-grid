/**
 * 프리즘 그리드 — 부팅 엔트리 (index.html 이 로드하는 유일한 모듈 스크립트)
 *
 * 이 파일이 하는 일:
 *   1. src/toss (게임 필수 SDK 4종 통합 부트스트랩) 가동 — 사용자 식별키·
 *      Safe Area·네이티브 Storage self-test·내비게이션 바 back/home 배선.
 *      전부 절대 throw 하지 않는다(src/toss/index.ts 참고) — 토스 밖(로컬
 *      dev)에서도 폴백으로 동작한다는 걸 스모 바운스 세션에서 Playwright 로
 *      실측했고(레시피 §11 재사용), 이 프로젝트에서도 동일 검증을 반복한다.
 *   2. 종료 확인 모달 배선(G3) — src/toss 의 pushBackHandler 위에 얹는다.
 *   3. 원본 게임의 writeSave()(localStorage) 을 네이티브 Storage 로
 *      미러링하는 훅 노출 + 프라이밍(await, 게임 스크립트 주입 전에 완료돼야
 *      한다 — src/toss/storage.ts 의 주석 참고).
 *   4. 원본 게임 스크립트(public/game/prism-grid-game.js, 원본 index.html
 *      의 <script> 내용을 그대로 옮긴 것 + writeSave() 1줄 패치)를 동적으로
 *      주입해 실행한다.
 *
 * ★ 게임 로직 자체는 이 파일에 없다. 원본 게임이 이미 완성돼 있고, 미션
 *   지시가 "게임 코드는 그대로 두고 래핑만"이기 때문이다.
 */
import { initTossSdk, primeGameStorage, mirrorGameWrite, GAME_STORAGE_KEYS } from './toss';
import { installAdGateOnDocument, hydrateAdCounter } from './toss/interstitialAd';
import { installExitConfirm } from './exitConfirmUi';
import { installPrivacyLink } from './privacyLink';
// 트랙 K 긴급수정(2026-08-03): 화면 진단패널(mountDiagPanel) import 완전 삭제.
// 실기기에서 좌상단에 노출된 게 President 스크린샷으로 확인돼 검수요청이
// 취소됐다. 파일은 `_disabled_diagnostic/`으로 옮겨 보존, 복구 절차는 그
// 폴더의 README.md 참고.

declare global {
  interface Window {
    /** public/game/prism-grid-game.js 의 패치된 writeSave() 가 호출하는 훅. */
    __nativeStorageMirror?: (key: string, value: string) => void;
  }
}

function injectGameScript(): void {
  const script = document.createElement('script');
  script.src = '/game/prism-grid-game.js';
  script.onerror = () => {
    console.error('[sdk-boot] failed to load /game/prism-grid-game.js');
  };
  document.body.appendChild(script);
}

async function boot(): Promise<void> {
  // 1+2. SDK 4종 부트스트랩 + 종료확인 모달 배선.
  //    initTossSdk() 는 절대 throw 하지 않지만(내부 전부 safeBridge/safeSync),
  //    혹시 모를 예상 밖 예외까지 여기서 한 번 더 막는다 — 이게 실패해도
  //    게임 자체는 반드시 떠야 한다(injectGameScript 는 아래에서 별도로 돈다).
  try {
    const runtime = await initTossSdk();
    console.log('[sdk-boot] toss sdk ready:', runtime.selfTest);
  } catch (e) {
    console.error('[sdk-boot] initTossSdk() threw unexpectedly:', e);
  }
  installExitConfirm();
  installPrivacyLink();

  // 3. 네이티브 Storage 미러 훅 노출 + 프라이밍.
  //    게임 스크립트가 실행되기 전에 완료돼야 하므로 여기서 await 한다.
  //    primeGameStorage 는 내부적으로 safeBridge(3초 타임아웃)를 쓰므로
  //    네이티브가 응답을 안 줘도 무한 대기하지 않는다.
  window.__nativeStorageMirror = mirrorGameWrite;
  await primeGameStorage(GAME_STORAGE_KEYS);

  // 3-a. ★광고 카운터 하이드레이트 — 게이트 설치 «전»에 await 한다.
  //    네이티브 Storage 에 남은 누적 판수/빚을 복원한다. 이게 게이트 «뒤»로 밀리면
  //    하이드레이트가 끝나기 전에 유저가 결과버튼을 눌렀을 때 카운터가 {plays:0} 인
  //    채로 세어져 «기존 유저의 위상이 리셋»된다(경합). 여기서 막는다.
  //    hydrateAdCounter() 는 절대 throw 하지 않고, 내부 safeBridge(3초 타임아웃)라
  //    네이티브가 응답을 안 줘도 무한 대기하지 않는다.
  try {
    await hydrateAdCounter();
  } catch (e) {
    console.error('[sdk-boot] hydrateAdCounter failed (게임은 계속 진행):', e);
  }

  // 3-b. 전면광고 게이트 설치 — ★반드시 injectGameScript() «전»이어야 한다.
  //    결과 화면 버튼(rNext·rRetry·rList)·일시정지 버튼(pRetry·pQuit)·backBtn 은
  //    index.html 에 «정적»으로 있고 게임 스크립트는 아래에서 «주입»된다.
  //    여기서 리스너를 먼저 달아야 게임 리스너보다 앞선다(등록 순서).
  //    ★ 원본 게임 파일은 «한 글자도» 고치지 않는다. 자세한 설계는 toss/interstitialAd.ts.
  //    ★ v2: 미지원 환경이어도 «게이트를 건다» — 판 계수는 광고 지원 여부와 무관하게
  //      항상 돌아야 한다. isSupported 는 «로드/표시»에만 적용된다.
  try {
    installAdGateOnDocument();
  } catch (e) {
    // 광고 때문에 게임이 안 뜨면 안 된다. 삼키고 계속한다.
    console.error('[sdk-boot] installAdGate failed (게임은 계속 진행):', e);
  }

  // 4. 원본 게임 스크립트 실행.
  injectGameScript();
}

void boot();
