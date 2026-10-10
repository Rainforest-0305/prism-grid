/**
 * 프로모션(「밀물의 아트리움 플레이하기」) 부팅. ★2026-09-01.
 * ★sdk-boot.ts(전면광고 게이트 소유, 무접촉 원칙)에 얹지 않고 다른 부팅들과
 *   동일하게 «별도 진입점»으로 뺐다(startBannerBoot/rewardAdsBoot/telemetryBoot 선례).
 */
import { initAtriumPromo } from './promoAtrium';

initAtriumPromo();
