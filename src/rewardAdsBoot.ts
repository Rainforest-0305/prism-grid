/**
 * 리워드 광고(되돌리기/힌트 충전) 부팅. 2026-08-22.
 * ★sdk-boot.ts(전면광고 게이트 소유, 무접촉 원칙)에 얹지 않고 startBannerBoot.ts
 *   와 동일하게 별도 진입점으로 뺐다.
 * ★#undoAdBtn/#hintAdBtn 은 index.html 정적 마크업이라(게임이 만드는 요소가
 *   아님) 이 모듈이 게임 스크립트보다 먼저/나중에 실행되든 순서 무관 — 버튼
 *   자체는 항상 존재하고, rewardAds.ts 의 폴링이 상태를 보고 hidden 만 토글한다.
 */
import { initRewardAds } from './rewardAds';

initRewardAds();
