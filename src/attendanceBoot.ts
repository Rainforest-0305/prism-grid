/**
 * 출석 부팅. 2026-08-22.
 * ★sdk-boot.ts(전면광고 게이트 소유, 무접촉 원칙)에 얹지 않고 다른 신규
 *   기능들과 동일하게 별도 진입점으로 뺐다.
 */
import { checkIn } from './attendance';

function badgeText(streak: number): string {
  const ko = document.documentElement.lang !== 'en';
  return ko ? `연속 ${streak}일째 접속` : `${streak}-day streak`;
}

/**
 * ★2026-08-24(President 재지적 ②) — 이 알림은 이제 문서흐름 «밖»에 뜬다
 * (#titleScreen 기준 absolute, 하단 배너 «위»). 자세한 경위는 index.html 의
 * .attendance-badge 주석 참고.
 * 여기서 할 일은 «자기가 차지한 만큼»을 --att-res 로 되돌려 알리는 것뿐이다.
 * 안 알리면 시작화면 마지막 스탯카드 위에 그대로 얹힌다(1차 수정에서 실측).
 *   --att-res = 알약 높이 + 4px(배너와의 틈) + 10px(본문과의 틈)
 * ⛔알약 높이를 하드코딩하지 않는다 — ko/en·글자배율로 달라진다.
 */
const RES_PAD = 14;

function publishReserve(el: HTMLElement): void {
  const h = Math.round(el.getBoundingClientRect().height);
  if (h > 0) document.documentElement.style.setProperty('--att-res', h + RES_PAD + 'px');
}

async function run(): Promise<void> {
  const { streak, isNew } = await checkIn();
  if (!isNew) return;
  const el = document.getElementById('attendanceBadge');
  if (!el) return;
  el.textContent = badgeText(streak);
  el.classList.add('show');
  publishReserve(el);
  // 5초 후 자동으로 접힘 — 확인창 신설 금지 규칙(공통 요구)과 같은 맥락으로
  // 유저 조작 없이도 방해되지 않게 스스로 사라진다.
  setTimeout(() => {
    el.classList.remove('show');
    document.documentElement.style.removeProperty('--att-res');
  }, 5000);
}

void run();
