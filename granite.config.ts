import { defineConfig } from '@apps-in-toss/web-framework/config';

/**
 * 트랙 K (기존 게임 4종 래핑) — 프리즘 그리드 / Prism Grid
 * 앱인토스 웹 프레임워크 설정 (RN/Granite 경로 아님)
 *
 * ★ 경로 선택: 웹(web-framework) 경로다. RN(@apps-in-toss/framework) 경로가 아니다.
 *   이 판단 근거(실측)는 스모 바운스(sumo-bounce) README.md "설계 결정 1" 참고.
 *   `ait build` 는 이 파일의 소스 문자열에 '@apps-in-toss/web-framework' 가
 *   들어있는지로 빌드 전략을 고른다(@apps-in-toss/cli/dist/index.js:1216-1218).
 *   위 import 문을 지우거나 경로를 바꾸면 RN 전략으로 떨어져 빌드가 깨진다.
 *
 * ★ 파일 이름이 granite.config.ts 인 것은 오타가 아니다. 웹 경로도 이 이름을 쓴다
 *   (@apps-in-toss/cli/dist/index.js:2100).
 *
 * 이 파일 구조는 스모 바운스(sumo-bounce) granite.config.ts 를 레시피(§11)
 * 그대로 따라 값만 이 게임에 맞게 바꾼 것이다.
 */
export default defineConfig({
  /**
   * appName: 콘솔에 등록한 appName 과 글자 그대로 일치해야 한다(불일치 시
   * 서버 컴파일 단계에서 BUILD_FAILED — miri 실측 이력).
   *
   * ★ "appName은 kebab-case 강제"라는 이전 프로젝트(sumo-bounce/bloom-circuit/
   *   neon-thread 초기 버전)의 주석은 틀린 전제였다(2026-08-02 Chief 실사고
   *   정정, 이후 3개 프로젝트 전부 정정 완료). 강제 규칙이 아니라 **콘솔에
   *   등록된 값을 그대로 쓰는 것뿐**이다. 프리즘 그리드는 착수 시점에 이미
   *   venture-cto(트랙 K 오너)로부터 콘솔 실조회 정본을 전달받아 처음부터
   *   아래 값으로 진행했다(추정 진행 후 재수정한 앞 3개와 달리 재빌드 불요).
   */
  appName: 'prismgrid',

  brand: {
    displayName: '프리즘 그리드',
    /**
     * 원본 게임 index.html :root 변수 실측(--bg2:#06050f 짙은 남보라 배경,
     * --cyan:#5ce1e6/--rose:#ff708f/--gold:#ffd166/--violet:#ae8cff/
     * --mint:#72f1a8 5색 팔레트, --grad:linear-gradient(135deg,#5ce1e6,
     * #8f9bff 46%,#c98cff) 가 주 CTA 그라데이션). primaryColor 는 이 --grad
     * 의 시작색이자 .btn-primary/진행바/랭바 active 등 핵심 인터랙션 요소에
     * 반복 사용되는 --cyan(#5ce1e6) 으로 선택(원색 중 가장 원자적인 "프리즘"
     * 강조색 — 이름 자체가 프리즘/시안 계열과 맞닿음). --gold(#ffd166) 는
     * grep 실측 원문 히트 수(9회)가 더 많지만 별점/포커스 링 등 "보상" 신호
     * 색으로 국한돼 브랜드 대표색으로는 --grad 시작색인 cyan 을 채택했다
     * (스모 바운스/네온스레드와 동일 "그라데이션 시작색 우선" 방법론).
     * TODO(콘솔등록): 콘솔 브랜드 컬러 확정 시 교체.
     */
    primaryColor: '#5ce1e6',
    /**
     * ★ 2026-08-02 Chief → Partner 콘솔 실조회로 확보(재질의 금지). miniAppId
     *   58898 등록 아이콘의 실제 publicUrl. 빌드타임 인라인이라 이 값을 넣고
     *   반드시 재빌드해야 반영된다.
     */
    icon: 'https://static.toss.im/appsintoss/63105/7c81a46b-c7fc-4772-8905-86fe97d2c1eb.png',
  },

  web: {
    host: 'localhost',
    port: 5176,
    /**
     * ★ 이 명령들은 npm run 이 아니라 npx 로 실행된다
     *   (@apps-in-toss/cli/dist/index.js:1274-1278 -> web-config/dist/index.js:78,
     *   npm 환경에서 packageManager 가 "npx" 로 치환됨). 'run web:build' 처럼
     *   쓰면 `npx run web:build` 가 되어 실패한다. 반드시 실행 파일명만 쓴다.
     *
     * ★★★ --mode toss 절대 지우지 마라 (2026-08-22 추가, Chief Secretary 지시).
     *   vite.config.ts 가 mode==='toss' 일 때만 실 SDK(광고 포함)를 쓰고,
     *   그 외(web/GH Pages/MS Store)에는 shim(src/toss-web/**)으로 갈아끼운다.
     *   이 플래그가 빠지면 `ait build`(미니앱 빌드)가 shim 버전으로 만들어져
     *   토스 앱에서 광고·계측이 통째로 사라지고 심사 반려 사유가 된다.
     */
    commands: {
      dev: 'vite --mode toss',
      build: 'vite build --mode toss',
    },
  },

  /**
   * permissions: 빈 배열. 프리즘 그리드는 블록 퍼즐 게임이라 위치·카메라·
   * 마이크·연락처·사진 어느 것도 쓰지 않는다(원본 index.html 에 네트워크/
   * 소켓 요청 0건 — 완전 오프라인 단일 HTML 게임, 스모 바운스/네온스레드와
   * 동일 패턴).
   */
  permissions: [],

  /**
   * webViewProps — ★ 게임 판정의 전부다.
   *
   *   type: 'game' 이 없으면 기본값 'partner' 로 떨어지고 게임으로 인식되지
   *   않는다(@apps-in-toss/web-framework/dist/config/index.d.ts 의
   *   webViewProps.type JSDoc: `@default 'partner'`, 'game' 은 실제로는
   *   deprecated 표기가 있으나 — "Use 'partner' instead" — 게임 판정 로직
   *   자체는 여전히 'game' 문자열을 요구한다:
   *     @apps-in-toss/cli/dist/index.js:1246
   *       const isGame = config.webViewProps?.type === "game";
   *   즉 deprecated 경고는 "웹뷰 프레임 스타일" 관점의 안내이고, .ait 메타의
   *   isGame 플래그는 여전히 이 값으로만 결정된다. 이 프로젝트는 게임이므로
   *   'game' 을 명시적으로 쓴다.
   *
   *   ※ 웹 경로 config 에는 appType 이 존재하지 않는다(AppsInTossWebConfig 가
   *     Omit<AppsInTossPluginOptions, 'appType' | 'target'> 를 확장). RN
   *     경로에서 쓰는 appType: 'game' 을 여기 쓰면 타입 에러다.
   *
   *   아래 나머지 옵션은 전부 "기본값이 게임에 해로운" 것들이라 명시적으로 끈다:
   *     bounces                              기본 true     -> iOS 고무줄 스크롤
   *     pullToRefreshEnabled                 기본 true     -> 당겨서 새로고침(오작동)
   *     overScrollMode                       기본 'always' -> Android 오버스크롤 글로우
   *     allowsBackForwardNavigationGestures  기본 true     -> 가로 스와이프로 화면 이탈
   *       (프리즘 그리드는 조각을 보드로 드래그해서 놓는 조작이 핵심이라
   *        스모 바운스/네온스레드와 동일하게 특히 위험 — 원본 제출체크리스트
   *        "J. 게임별 특기사항" 조작 리스크 항목과 직결)
   *     mediaPlaybackRequiresUserAction      기본 true     -> BGM/효과음 자동재생 차단
   */
  webViewProps: {
    type: 'game',
    allowsInlineMediaPlayback: true,
    mediaPlaybackRequiresUserAction: false,
    bounces: false,
    pullToRefreshEnabled: false,
    overScrollMode: 'never',
    allowsBackForwardNavigationGestures: false,
  },

  /**
   * navigationBar — 빌드타임 고정값. 런타임/화면별 동적 전환 API가 없다.
   *
   * theme: 'dark' — 뒤로가기 아이콘 색만 결정한다.
   *   light = #191F28(어두운 아이콘), dark = #FFFFFF(흰 아이콘).
   *   게임 배경 --bg2:#06050f (원본 index.html <style> 블록 :root 변수,
   *   html/body 실제 렌더 배경 — 스모 바운스의 #0b0e14, 네온스레드의
   *   #040718 과 다른 값이라 이 세션에서 재계산, 레시피 §11 지시대로) 기준
   *   WCAG 대비비 실측(python colorimetry, 이 세션 직접 계산):
   *     #FFFFFF(흰 아이콘) on #06050f   ->  20.26 : 1   PASS (기준 4.5:1)
   *     #191F28(검정 아이콘) on #06050f ->   1.22 : 1   FAIL
   *   흰 아이콘 쪽이 압도적으로 우세해 dark 로 확정(앞 3개 게임과 결론은
   *   같지만 배경색이 달라 대비비 수치는 다시 계산한 결과다).
   *
   * withBackButton: true  — 미니앱은 자체 나가기 수단이 필요하다.
   * withTitle: false      — 게임 자체 타이틀 화면(#titleScreen, grep 실측)이
   *   있어 중복 방지.
   * transparentBackground: false — 배경이 단색에 가까운 짙은 남보라 톤이라
   *   네비바와 끊겨 보일 위험이 낮다고 판단. 실기기에서 끊김이 확인되면 재판단.
   */
  navigationBar: {
    withBackButton: true,
    withTitle: false,
    transparentBackground: false,
    theme: 'dark',
  },

  /**
   * outdir: 웹 빌드 산출물 디렉터리. vite 기본 출력(dist)과 일치해야 한다.
   *
   * ★ 함정: ait build 는 outdir 안의 내용을 outdir/web/ 으로 옮긴 뒤
   *   outdir/web/index.html 존재를 요구한다. 그런데 이미 dist/web/index.html 이
   *   있으면 웹 빌드를 통째로 건너뛴다(early return) — 게임 코드를 고치고
   *   재빌드할 때 옛 게임이 담긴 .ait 가 조용히 나올 수 있다.
   *   => 재빌드 전 반드시 `npm run clean && npm run build`.
   */
  outdir: 'dist',
});
