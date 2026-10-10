/**
 * 계측 부팅. 2026-08-22, Chief Secretary 사양.
 * ★sdk-boot.ts(전면광고 게이트 소유, 무접촉 원칙)에 얹지 않고 startBannerBoot.ts/
 *   rewardAdsBoot.ts 와 동일하게 별도 진입점으로 뺐다.
 */
import { initTelemetry } from './telemetry';

initTelemetry();
