---
name: Prism Grid — cut-glass block puzzle in a dark gallery
surface: game (canvas board + HTML overlay UI), mobile portrait first, Toss mini-app WebView
reference: Ketchapp-grade 2D (Neon Thread pilot 2026-08-29 — bloom post layer, background depth, palette discipline, juice, SFX)
family: awesome-claude-design «cinematic» (dark canvas, few saturated accents, hairline borders) — structure borrowed from
  awesome-design-md raycast (near-black canvas · 1px hairlines · soft accents on dark) and toss playful (mobile-first density,
  4px base, one confident action color, tabular numerals). Brand colors/fonts NOT copied. «glass» family rejected for game UI
  (backdrop-filter shares the GPU with the game loop).
mode: Operate (menus, stage list, result) / Experience (board)
colors:
  bg-top: "#140f30"        # overlay tokens (--bg0); in-game sky comes from THEMES[*].bg0 (8 chapter tints, all ≤ L 0.12)
  bg-mid: "#0b0918"
  bg-bot: "#07061a"        # --bg2, theme-color, deepest
  plate: "rgba(12,10,28,.88)"   # HUD chips / tool dock / attendance strip — opaque enough that no blur is needed
  ink: "#f5f3ff"
  ink2: "#c3bde0"
  ink3: "#8e88ad"
  # ── block palette (5) — game COLORS and CSS vars are 1:1. Distinguishability first (protan/deutan: blue axis + luminance).
  cyan:   "#5fe0ff"  # facet: diagonal bar
  rose:   "#ff6b8f"  # facet: dot            (vs violet: B143 vs B255)
  gold:   "#ffcd4f"  # facet: horizontal band (vs mint: B79 vs B154, L.70 vs L.66)
  violet: "#a48bff"  # facet: triangle
  mint:   "#4de89a"  # facet: two thin lines
  grad-cta: "linear-gradient(135deg,#5fe0ff,#8f9bff 46%,#c39cff)"   # primary CTA; ink-on-cta #0e0a20 (≥ 8:1)
  line: "rgba(198,206,255,.13)"
  card: "rgba(255,255,255,.055)"
  grad-mid: "#8f9bff"           # CTA gradient middle stop
  grad-end: "#c39cff"           # CTA gradient end stop
  shadow: "rgba(4,3,12,.45)"    # neutral elevation
  shadow-soft: "#0006"
  scrim: "rgba(6,5,16,.74)"     # overlay behind cards (no blur)
  card-top: "rgba(38,28,72,.97)"
  card-line: "rgba(198,190,255,.18)"
  row: "rgba(16,13,36,.92)"     # result stat rows
  toast: "rgba(16,12,40,.94)"
  toast-ink: "#efeaff"
  warn-ink: "#ffc0cd"           # moves-left warning chip text
  ink-on-mint: "#062a17"
  ink-on-cyan: "#062230"
  ink-on-gold: "#3a2600"
  ink-soft: "#e6e1f7"          # secondary copy on tinted cards (endless card)
typography:
  display: '"Outfit", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, sans-serif'
  body: 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans KR", "Malgun Gothic", "Noto Sans JP", sans-serif'
  weights: [600, 700]   # Outfit variable, latin subset self-hosted (32KB), Korean falls back to system Gothic
  numerals: tabular everywhere a number changes (score, stars, streak, stats)
  tracking: 0 on labels; display -0.035em max; NO uppercase eyebrows
rounded: { control: 15px, card: 18px, panel: 26px, sheet: 34px, pill: 999px }
spacing: 4px base (6 / 8 / 10 / 12 / 14 / 16 / 20 / 26)
glow:
  bloom-threshold: 0.70   # gem faces (L ≈ .45–.62) never bloom; only specular rims, white sweep cores, sparks, hint ring do
  bloom-knee: 0.20
  bloom-tight: 0.55       # 1/4-res pass — hot edge
  bloom-wide: 0.42        # 1/8-res pass — halo
  bright-pass: 1/2 res (quality 2) · 1/4 res direct (quality 1) · off (quality 0)
  dpr-cap: 2 (quality 2) · 1.5 (quality 1)
  canvas-shadowBlur: 0 when bloom on; fallback only (hint ring 14px, shard star .3×cell)
  idle: canvas renders at 20Hz when nothing moves (dirty flag), 60Hz while any effect/drag/animation is live
particles:
  logic bursts (spawnBurst, untouched): ≤320 objects, drawn as squares
  sparks pool: 240 typed (streaks along velocity, life .18–.40s) + glass shards (rotating quads, gravity 420, life .35–.75s)
  line sweep pool: 24 — additive white→accent bar, expands from the line centre over 260ms, only on full lines (≥70% of a row/col cleared)
  placement ripple pool: 12 — one ring at the piece centroid
  zero runtime allocation in new pools; observe logic events (clearFx / cell.a) instead of hooking logic
---

# Prism Grid — DESIGN.md (그래픽 고도화, 2026-08-30)

## 1. 세계관 한 줄
「어두운 갤러리, 컷 유리 블록이 빛을 받는다 — 줄이 완성되면 빛이 «지나간다».」
블록이 화면에서 가장 밝은 것이어야 한다. 배경은 어둡고 깊고, 강조색은 블록 5색 계열 안에서만 배역을 바꾼다.

## 2. 팔레트 규율 — 블록 5색 + 테마 3톤
- 블록 5색은 «게임 규칙»이 참조하는 정보다(색 목표·물감 프리즘). 값은 재조정했지만 key·순서는 불변.
- 색약 대비: 로즈/바이올렛은 파랑 축(B143 vs B255), 민트/골드는 파랑 축+명도. 그 위에 색마다 다른 컷 하이라이트(facet)
  — 색이 안 보여도 «모양»으로 갈린다. 색 이름은 goalColor 텍스트가 이미 말해 준다.
- 테마 8종(id·순서·motif 불변): bg 3톤은 전부 L ≤ .12, grid/accent/glow 는 블록 5색 계열(로즈·골드·시안·바이올렛·민트)만.
  네 번째 계열(라임 #dfff5b 등)은 «만들지 않는다». 갤러리 배너·BGM 키는 THEMES 인덱스를 그대로 읽는다.
- 위험 = 로즈(수 부족 경고), 보상 = 골드(별·최고·출석 7일), 진행/오늘 = 시안, 완료 = 민트.

## 3. 글로우(블룸) 규칙
- 후처리 한 장(`public/game/prism-post.js`, WebGL). 캔버스 `shadowBlur` 는 블룸이 켜져 있으면 0.
- 문턱 .70: 유리 «면»은 번지지 않고 «림·스펙큘러·흰 코어»만 번진다. 글자(점수 팝·등급 배너·정보판)는 #game(블룸 뒤)에 그린다.
- 품질 3단계: 2(1/2 bright, DPR 2) → 1(1/4 bright, DPR 1.5) → 0(꺼짐). 플레이 중 «움직이는» 프레임의 간격이 22ms 초과 25%/90프레임이면 한 단계 내린다.
- 유휴(변화 없음)엔 20Hz. 퍼즐은 정적 프레임이 대부분이라 배터리·발열의 본체다.

## 4. 배경 깊이 (3층, 테마×크기당 1회 래스터)
1. 정적 캐시: 라디얼 그라데이션 + 큰 프리즘 파편 실루엣 4장(알파 .075) + 도트 격자 + 비네트.
2. 굴절 광원 3개: 1/4 해상도 스프라이트 3장을 움직여 가산(그라데이션 생성 0/프레임).
3. 떠다니는 폴리오미노 11개: 모양×색×크기 스프라이트, 회전 drawImage.
보드 판은 별도 캐시(판·격자·구멍) — 매 프레임 drawImage 1회.

## 5. 주스(Juice)
| 사건 | 연출 |
|---|---|
| 조각 배치 | 스쿼시(가로 +16%/세로 −10%, cell.a 곡선) + 중심 리플 1개 + 놓기 효과음(ZzFX, 칸 수에 따라 음높이) |
| 줄 완성 | 광 스윕(중앙→양끝, 가산, 흰 코어=블룸) + 칸마다 스파크 2 + 유리 파편 1 + 기존 링/버스트 + 보드 흔들림(기존 addShake) + 등급 배너(백-아웃 팝, 단색 잉크+accent 스트로크) |
| 점수 | HUD 숫자 펀치(스케일 1.22, 240ms, punch/punch2 교대) |
| 결과 | 카드 back-out 팝 → 제목 → 통계 행 스태거 → 숫자 카운트업(GSAP) → 별 팝(기존) |
| 트레이 | 새 조각 back-out 등장(260ms), 선택 슬롯 accent 림 |
| 풀 | 스파크 240 · 스윕 24 · 리플 12 — 런타임 할당 0 |

## 6. 타이포
- 디스플레이/숫자/버튼: Outfit 600–700(가변, latin 서브셋 self-host, OFL). 한글은 시스템 고딕 폴백.
- 본문: 시스템 스택. 숫자는 항상 tabular.
- 제목은 «단색» 잉크 + 시안/로즈 2px 오프셋 그림자(분광 은유). 그라데이션 텍스트·트래킹 대문자 아이브로우 없음.

## 7. UI 오버레이 규칙(게임 제약)
- `backdrop-filter` 0건(라이브 5곳 제거) — 판 불투명도 .86~.9 로 대비 확보.
- 터치 타깃 ≥ 24 CSS px, 주요 버튼 ≥ 44(.btn 52, .tool 64×50, .icon-btn 46, 출석 칸 44/56).
- 배경을 가정하지 않는다: HUD·출석표·미니 칩은 자기 판을 깐다.
- 결과 카드 오라: 정적(라이브의 16s 무한 filter 애니메이션은 GPU 를 계속 깨웠다).

## 8. 출석표
- 읽기 전용(`public/game/attend-ui.js`). 규칙·기록은 `src/attendance.ts`(무접촉). 이 게임엔 «보상 금액이 없다» — 표도 만들어 내지 않는다.
- 7칸 사이클 스트립: 받은 날 민트 체크, 오늘 시안 강조(aria-current), 7번째 칸 크게(골드, spark 아이콘), 아래 한 줄 「내일 오면 N일째예요」.
- 스테이지 화면엔 한 줄 미니 칩 「출석 N일째 · d/7」.
- 기록 없음(옛 세이브·첫 방문)은 빈 스트립 + 「매일 접속하면 연속 기록이 쌓여요」.

## 9. 하지 않는 것
- 이미지 에셋 0장. 규칙·점수·조작·저장·리워드/계측 훅·`src/` 바이트 무접촉(`scripts/check_logic_bytes.mjs`).
- 3D·원근 없음. 렌더 기법만.

## 6. 타이틀 첫 화면 (-16, 2026-08-30)
- 로고 = 2×2 격자 마크 **56px**(그라데이션 시안→바이올렛, inset 광택, 오프셋 그림자 0 8 14) + 제목 글자(`h1.title`, 단색 잉크 + 시안/로즈 오프셋 그림자). -16 에서 마크를 뺐다가 President 판정(「심심하다」)으로 -17 에서 작게 복귀. 마크~제목 8px, 히어로 위 6px.
- 상단 한 줄: KO/EN 칩(왼쪽, 28px) · 개인정보처리방침(오른쪽, 34px). 히어로 위 여백 8px.
- 위계: 제목 → CTA 3(50/50/46) → **출석 카드**(판 rgba(14,11,34,.9)·시안 헤어라인 .3·그림자 0 8 14) → 통계 한 줄 미니(라벨 11.5 ink2 + 숫자 15 display).
- 합격선: 하단 배너(host 163px)가 자리를 먹은 상태에서 375×812 이상이면 출석 카드 7칸 + 발문이 스크롤 없이 보인다(카드~배너 ≥ 30px 구조적).
- **-18 세로 예산 분배(2026-08-30)**: 가운데 정렬 없음. `.wrap` 이 내용상자를 채우고 히어로(flex column, gap 8)가 남는 예산을 auto 마진 4곳(로고·버튼 그룹·출석 카드·통계 위)에 균등 분배 — 단일 빈 띠 ≤ 예산/4(실측 최대 24px). 배너 위 여백 **22px 고정**(hero pb 6 + footpad 8 + 슬랙 8).
- 단계형 확장(뷰포트): ≥400×800 로고 64·버튼 54/54/50 · ≥400×900 로고 72·버튼 56/56/52·통계 3카드(64px, `var(--card)` + `--line2` 헤어라인)·출석 칸 48/56. 375/390 은 컴팩트(로고 56·버튼 50/50/46·통계 한 줄).
