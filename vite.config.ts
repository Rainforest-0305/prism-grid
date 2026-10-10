import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import { stripPublicGameJs, stripHtmlFileComments } from './scripts/stripBuildComments.mjs';

/**
 * 프리즘 그리드 — 웹(GH Pages / MS Store PWA) 빌드에서 토스 SDK(광고 포함)를
 * 통째로 들어낸다. 2026-08-22, Chief Secretary 지시(스모 바운스·땅따먹기
 * 함정 5개 반영, `_HANDOVER.md` §③ 참고).
 *
 * ── 이 파일이 신설되기 전 상태(위험했던 상태) ────────────────────────────────
 * vite.config.ts 가 «아예 없어서» `vite build`(= package.json `web:build`)가
 * 실운영 광고 ID·전면광고 게이트·리워드 SDK·계측을 전부 그대로 웹 번들에
 * 구웠다. GH Pages(`rainforest-0305.github.io/prism-grid/`)는 지금은 이
 * 프로젝트(build/prism-grid)가 아니라 Jul28 vanilla 원본을 서빙 중이라
 * 현재까지는 사고가 안 났지만(★2026-08-22 이 세션에서 실측 확인), MS Store
 * MSIX 4종은 HostId=PWA + `--app-fallback-url=...github.io/prism-grid/` 로
 * «설치된 앱이 실행 시점에 그 URL 을 부른다»(★AppxManifest.xml 실측 확인) —
 * 즉 이 프로젝트의 `dist`(web:build 산출물)를 그 경로에 배포하는 순간
 * 재심사 없이 즉시 반영된다. 그래서 «지금 사고가 없다」와 무관하게 미리
 * 막아둔다.
 *
 * ── 대체 지점 «전수» (grep 실측, 2026-08-22) ────────────────────────────────
 *   ① 패키지 자체       `@apps-in-toss/web-framework` (bare specifier)
 *      → src/toss-web/web-framework-shim.ts
 *      (attendance/rewardAds/startBanner/telemetry/toss/{safeArea,storage,
 *       navigationBar} 전부 이 패키지를 «직접» import 한다 — barrel(toss/
 *       index.ts) 경유가 아니다. barrel만 갈아끼우는 방식(땅따먹기 기존
 *       shim)은 이 프로젝트에 «안 통한다» — 실측: 그 방식 그대로 territory-
 *       clash를 web모드로 재빌드해보니 ait.v2.live.* 라이브 ID 3개가 그대로
 *       나왔다)
 *   ② src/toss/interstitialAd.ts (실운영 전면광고 ID 리터럴 소유)
 *      → src/toss-web/interstitialAd-shim.ts (①로는 리터럴 자체가 안 빠짐 —
 *        모듈째 교체해야 함)
 *   ③ src/adPlacements.ts (실운영 리워드광고 ID 2건 리터럴 소유,
 *      2026-08-22 Partner 확정 주입) → src/toss-web/adPlacements-shim.ts
 *   ④ index.html `#ad-slots[data-ad-start-bottom]` (실운영 시작배너 광고ID
 *      리터럴) → transformIndexHtml 로 값 제거(빈 문자열)
 *
 * ── 미니앱은 절대 이 경로를 타지 않는다 ─────────────────────────────────────
 *   vite build              → shim  (웹 / GH Pages / MS Store PWA)
 *   vite build --mode toss  → 원본  (`ait build` 가 이 모드로 부른다 —
 *                              granite.config.ts web.commands 에 --mode toss
 *                              를 반드시 넣어야 한다. 빠지면 `ait build` 가
 *                              shim 버전으로 미니앱을 만들어 «광고·계측이
 *                              없는» 토스 앱이 나가고 심사 반려된다)
 */
const FRAMEWORK_PKG = '@apps-in-toss/web-framework';
const INTERSTITIAL_SRC = '/src/toss/interstitialAd.ts';
const PLACEMENTS_SRC = '/src/adPlacements.ts';

const FRAMEWORK_SHIM = fileURLToPath(new URL('./src/toss-web/web-framework-shim.ts', import.meta.url));
const INTERSTITIAL_SHIM = fileURLToPath(new URL('./src/toss-web/interstitialAd-shim.ts', import.meta.url));
const PLACEMENTS_SHIM = fileURLToPath(new URL('./src/toss-web/adPlacements-shim.ts', import.meta.url));

function prismWebShim(): Plugin {
  return {
    name: 'prism-web-shim',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (!importer) return null;
      // shim 자신이 타입 재수출을 위해 원본을 참조한다 — 자기참조 무한루프 방지.
      if (importer.replace(/\\/g, '/').includes('/src/toss-web/')) return null;

      if (source === FRAMEWORK_PKG) return FRAMEWORK_SHIM;

      const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
      if (!resolved) return null;
      const id = resolved.id.replace(/\\/g, '/');
      if (id.endsWith(INTERSTITIAL_SRC)) return INTERSTITIAL_SHIM;
      if (id.endsWith(PLACEMENTS_SRC)) return PLACEMENTS_SHIM;
      return null;
    },
    transformIndexHtml(html) {
      // ★index.html 자체에 박힌 실운영 시작배너 광고ID 리터럴 제거(웹 모드만).
      return html.replace(
        /(data-ad-start-bottom=)"[^"]*"/,
        '$1""'
      );
    },
  };
}

/**
 * 출하 번들 주석 제거 — 2026-08-22, 스모 바운스 공용 키트 이식
 * (`build/sumo-bounce/_COMMENT_STRIP_KIT.md` 그대로 따름, 파일은
 * `scripts/stripBuildComments.mjs` 원본 무수정 복사).
 *
 * ── 왜 필요한가 (스모 실측 그대로 적용) ──────────────────────────────────────
 * `public/game/prism-grid-game.js` 는 vite publicDir 경로라 esbuild 번들을
 * «안 타서» 원본 그대로 dist 에 복사된다 — 조직 내부 주석(트랙·Partner·
 * President·Chief·무접촉 등)이 그대로 유저 번들에 실린다(preflight_ait.py
 * 실측: 주석 109개 중 26개 내부 표지). `index.html` 도 두 갈래로 샌다:
 * <style>/<script> 밖 HTML 주석 + <style> 인라인 CSS 안의 블록 주석
 * (★프리즘도 <style> 인라인 1개 존재, 8~361행 실측 확인 — 스모와 동일 함정).
 *
 * ── 토스판·웹판 «둘 다» 건다 ──────────────────────────────────────────────
 * public/ 정적 복사는 mode 와 무관하게 항상 일어난다 — mode==='toss' 분기
 * 밖(prismWebShim)과 무관하게 이 플러그인은 plugins 배열에 «항상» 포함한다.
 *
 * ── 절대 하지 않는 것 ─────────────────────────────────────────────────────
 * 정규식 통짜 제거(문자열/URL 안의 슬래시-슬래시 오삭제 위험) — 이 키트는
 * JS는 terser 진짜 파서(compress:false, mangle:false, comments:false만),
 * CSS는 esbuild CSS 파서(minifyWhitespace만)를 쓴다. 소스(src/**, public/**)는
 * 안 건드리고 «빌드 산출물」(closeBundle 시점의 dist/**)만 처리한다.
 */
function stripBuildCommentsPlugin(): Plugin {
  return {
    name: 'strip-build-comments',
    apply: 'build',
    async closeBundle() {
      // ★closeBundle 은 vite 가 dist/**(에셋 번들 + publicDir 복사본)를 전부
      //   디스크에 쓴 «뒤» 실행되는 마지막 훅 — public/game/*.js 가 이미
      //   dist 에 복사돼 있는 시점에 정확히 걸린다(스모 실측 확인).
      //   ait build 가 dist/* 를 dist/web/* 로 «이동»시키는 건 이 훅 «다음»
      //   이라 여기 경로는 항상 vite 의 outDir 기준('dist')으로 잡는다.
      const outDir = 'dist';
      const jsResults = await stripPublicGameJs(outDir, 'game');
      for (const r of jsResults) {
        if (!r.ok) this.error(`[strip-comments] ${r.file} 실패: ${String(r.error)}`);
      }
      const htmlResult = await stripHtmlFileComments(path.join(outDir, 'index.html'));
      if (!htmlResult.ok) this.warn(`[strip-comments] index.html 스킵: ${String(htmlResult.error)}`);
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [...(mode === 'toss' ? [] : [prismWebShim()]), stripBuildCommentsPlugin()],

  /**
   * base: './'  ← 반드시 상대경로.
   *   `.ait` 안 웹 산출물은 `web/` 하위에 통째로 zip 되고, 토스 앱이
   *   file:// 또는 임의 origin 아래에서 index.html 을 연다. 절대경로('/')로
   *   두면 자산 404 가 나면서 흰 화면만 뜬다. GH Pages 서브패스 배포에도
   *   상대경로가 안전하다(프로젝트 페이지 경로 접두어와 무관해짐).
   */
  base: './',

  build: {
    // granite.config.ts 의 outdir('dist')과 반드시 동일해야 한다.
    outDir: 'dist',
    emptyOutDir: true,
    // .ait 는 구형 WebView(RN 0.72.6)에서도 떠야 한다 — 최신 문법 방지.
    target: 'es2019',
    /**
     * ★sourcemap: false — 2026-08-22 Chief Secretary 지시(preflight_ait.py
     * 실측: web/assets/index-*.js.map 의 sourcesContent 에 원본 TS 전문
     * 151,064자, 조직 내부 표지 다수 포함해 통째로 유출 + .ait 전체 바이트의
     * 69.2%가 소스맵). 이 vite.config.ts 는 이 세션에서 신설한 파일이라
     * territory-clash 선례(sourcemap:true)를 그대로 복사했는데, ★이전(이
     * 파일이 없을 때 = vite 기본값 false)에는 없던 유출을 «내가 만든» 것이었다
     * (실측: 라이브 배포 01a01481 세대의 web/assets 에는 .map 파일 자체가
     * 없다 — _ait_deploy_evidence_260822/prism-grid_extract/web/assets 확인).
     * ⛔우리 로컬 보관본(dist/)에서도 지우라는 게 아니다 — 출하물(.ait)에
     * 소스맵이 안 실리게만 하면 된다. false 로 두면 애초에 안 만들어진다.
     */
    sourcemap: false,
    modulePreload: { polyfill: false },
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },

  server: {
    // granite.config.ts 의 web.port 와 반드시 동일해야 한다.
    host: 'localhost',
    port: 5176,
  },
}));
