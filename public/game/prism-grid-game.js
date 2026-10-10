(() => {
"use strict";
const I18N={"ko":{"name":"프리즘 그리드","title":"프리즘 그리드 · 블록 퍼즐 모험","ariaGame":"프리즘 그리드 블록 퍼즐 보드","ariaSound":"소리 켜기/끄기","ariaPause":"일시정지","ariaResume":"계속하기","ariaBack":"뒤로","ariaUndo":"마지막 수 되돌리기","ariaHint":"힌트 보기","ariaRotate":"선택한 조각 회전","kicker":"놓기 / 터뜨리기 / 연쇄","intro":"프리즘 조각을 보드에 놓아 가로·세로 줄을 채우고 터뜨리세요. 직접 설계한 36개 스테이지와 무한 모드에서 연쇄를 이어가세요.","btnStages":"스테이지 모드","btnEndless":"무한 모드","btnHow":"플레이 방법","progressLabel":"클리어","starsLabel":"획득한 별","howTitle":"플레이 방법","how1":"트레이의 조각을 보드로 끌어다 놓거나, 조각을 누른 뒤 칸을 누르세요.","how2":"가로·세로 줄을 가득 채우면 빛과 함께 사라집니다.","how3":"연속으로 줄을 지우면 연쇄 배수가 올라갑니다.","how4":"선택한 조각을 다시 누르거나 R 키를 누르면 회전합니다.","how5":"되돌리기와 힌트는 횟수 제한이 있으니 막힐 때 쓰세요.","how6":"트레이의 어떤 조각도 놓을 수 없으면 스테이지가 끝납니다.","legendTitle":"특수 타일","btnClose":"확인","stagesTitle":"스테이지 모드","stagesSub":"여섯 개의 갤러리, 직접 설계한 36개 보드.","chapter1":"여명의 갤러리","chapter2":"불씨의 전당","chapter3":"밀물의 아트리움","chapter4":"노바의 첨탑","chapter5":"황혼의 회랑","chapter6":"태양의 성소","locked":"잠김","nowPlaying":"진행 중","lockedHint":"앞 스테이지를 클리어하면 열립니다.","stageWord":"스테이지","bestWord":"최고","endlessTitle":"무한 모드","endlessSub":"9×9 보드 하나, 제한 없음. 연쇄를 얼마나 이어갈 수 있나요?","btnPlay":"플레이","goal":"목표","score":"점수","best":"최고","moves":"수","combo":"연쇄","lines":"줄","goalScore":"{n}점 달성하기","goalLines":"{n}줄 지우기","goalColor":"{c} 색이 든 {n}줄 지우기","goalMoves":"{m}번 안에 {n}점 달성하기","goalSpecial":"특수 타일 모두 지우기","goalCombo":"×{n} 연쇄 만들기","goalClearBoard":"처음 놓인 블록 모두 지우기","goalCollect":"파편 {n}개 모으기","goalMulti":"한 번에 {n}줄 지우기","colorCyan":"시안","colorRose":"로즈","colorGold":"골드","colorViolet":"바이올렛","colorMint":"민트","cellWall":"현무암 벽","cellLock":"잠긴 프리즘","cellIce":"서리 칸","cellBomb":"폭발 코어","cellBonus":"보너스 프리즘","cellPaint":"물감 프리즘","cellStar":"파편","cellSpectrum":"스펙트럼 프리즘","descWall":"절대 부서지지 않습니다. 피해서 줄을 만드세요.","descLock":"줄을 여러 번 지워야 비로소 깨집니다.","descIce":"얼어붙은 칸입니다. 바로 옆 줄을 지우면 녹습니다.","descBomb":"지워질 때 주변 여덟 칸을 함께 터뜨립니다.","descBonus":"이 타일이 사라진 줄의 점수를 두 배로 올립니다.","descPaint":"같은 가로·세로 줄 전체를 자기 색으로 물들입니다.","descStar":"모아서 파편 목표를 채우세요.","descSpectrum":"모든 색으로 인정됩니다. 사라질 때 옆 칸 하나를 무작위 색으로 물들입니다.","grade1":"클리어","grade2":"그레이트","grade3":"엑설런트","grade4":"어메이징","grade5":"스펙터큘러","grade6":"프리즈매틱","undoOk":"되돌렸습니다","undoNone":"되돌리기를 다 썼습니다","hintNone":"힌트를 다 썼습니다","hintNoMove":"놓을 곳이 없습니다","rotateNo":"회전할 수 없는 조각입니다","comboSaved":"연쇄 유지!","unlocked":"스테이지 {n} 해금","newBest":"최고 점수 경신!","allStars":"모든 갤러리를 정복했습니다!","paused":"일시정지","resumeHint":"보드를 누르거나 P 키를 눌러 계속하세요.","btnResume":"계속하기","btnRetry":"다시 하기","btnQuit":"스테이지 나가기","clearTitle":"스테이지 클리어!","failTitle":"더 놓을 곳이 없습니다","failMoves":"남은 수가 없습니다","kickerWin":"스테이지 결과","kickerLose":"플레이 결과","btnNext":"다음 스테이지","btnAgain":"한 번 더","btnStages2":"스테이지 목록","statScore":"점수","statCombo":"최고 연쇄","statLines":"지운 줄","statMoves":"사용한 수","starHint2":"★★ {n}점부터","starHint3":"★★★ {n}점부터","endlessOver":"도전 종료","dockUndo":"되돌리기","dockRotate":"회전","dockHint":"힌트","dockSound":"소리","tipTouch":"끌어서 놓기","tipKeys":"방향키 · Enter · R","tipStages":"36 스테이지 + 무한","tipSpecial":"특수 타일 7종"},"en":{"name":"Prism Grid","title":"Prism Grid · Block Puzzle Campaign","ariaGame":"Prism Grid block puzzle board","ariaSound":"Toggle sound","ariaPause":"Pause","ariaResume":"Resume","ariaBack":"Back","ariaUndo":"Undo last move","ariaHint":"Show a hint","ariaRotate":"Rotate the selected piece","kicker":"PLACE / SHATTER / CASCADE","intro":"Drop prism pieces onto the grid, shatter full rows and columns, and keep the cascade alive across 36 hand-built stages and an endless run.","btnStages":"Campaign","btnEndless":"Endless mode","btnHow":"How to play","progressLabel":"Stages cleared","starsLabel":"Stars earned","howTitle":"How to play","how1":"Drag a piece from the tray onto the grid, or tap a piece and then a cell.","how2":"Fill a whole row or column and it shatters into light.","how3":"Shatter lines on back-to-back moves to raise the cascade multiplier.","how4":"Tap the selected piece again, or press R, to rotate it.","how5":"Undo and hints are limited; spend them when the board tightens.","how6":"A stage ends when no piece in the tray fits anywhere.","legendTitle":"Special tiles","btnClose":"Got it","stagesTitle":"Campaign","stagesSub":"36 hand-built boards across six galleries.","chapter1":"Dawn Gallery","chapter2":"Ember Vault","chapter3":"Tidal Atrium","chapter4":"Nova Spire","chapter5":"Dusk Corridor","chapter6":"Solar Sanctum","locked":"Locked","nowPlaying":"In progress","lockedHint":"Clear the previous stage to unlock this one.","stageWord":"Stage","bestWord":"Best","endlessTitle":"Endless mode","endlessSub":"One 9×9 board, no limits. How long can you keep the cascade alive?","btnPlay":"Play","goal":"Goal","score":"Score","best":"Best","moves":"Moves","combo":"Cascade","lines":"Lines","goalScore":"Reach {n} points","goalLines":"Shatter {n} lines","goalColor":"Shatter {n} lines containing a {c} block","goalMoves":"Reach {n} points within {m} moves","goalSpecial":"Shatter every special tile","goalCombo":"Chain a ×{n} cascade","goalClearBoard":"Shatter every block the stage starts with","goalCollect":"Collect {n} shards","goalMulti":"Clear {n} lines in one move","colorCyan":"cyan","colorRose":"rose","colorGold":"gold","colorViolet":"violet","colorMint":"mint","cellWall":"Basalt wall","cellLock":"Locked prism","cellIce":"Frost cell","cellBomb":"Blast core","cellBonus":"Bonus prism","cellPaint":"Paint prism","cellStar":"Shard","cellSpectrum":"Spectrum prism","descWall":"Never breaks. Build your lines around it.","descLock":"Needs several line clears before it breaks apart.","descIce":"A frozen cell. Shatter a line next to it to thaw it.","descBomb":"When it is cleared, it destroys the eight tiles around it.","descBonus":"Doubles the score of the clear that removes it.","descPaint":"Repaints its whole row and column in its own colour.","descStar":"Gather these to finish shard goals.","descSpectrum":"Counts as any colour. When cleared, it tints one neighbouring cell a random colour.","grade1":"CLEAR","grade2":"GREAT","grade3":"EXCELLENT","grade4":"AMAZING","grade5":"SPECTACULAR","grade6":"PRISMATIC","undoOk":"Move undone","undoNone":"No undos left","hintNone":"No hints left","hintNoMove":"Nothing fits anywhere","rotateNo":"This piece has only one shape","comboSaved":"Cascade held!","unlocked":"Stage {n} unlocked","newBest":"New best score!","allStars":"Every gallery mastered!","paused":"Paused","resumeHint":"Tap the board or press P to keep playing.","btnResume":"Resume","btnRetry":"Retry","btnQuit":"Leave stage","clearTitle":"Stage clear!","failTitle":"Out of space","failMoves":"Out of moves","kickerWin":"STAGE REPORT","kickerLose":"RUN REPORT","btnNext":"Next stage","btnAgain":"Play again","btnStages2":"Stage list","statScore":"Score","statCombo":"Best cascade","statLines":"Lines shattered","statMoves":"Moves used","starHint2":"★★ from {n} points","starHint3":"★★★ from {n} points","endlessOver":"Run over","dockUndo":"Undo","dockRotate":"Rotate","dockHint":"Hint","dockSound":"Sound","tipTouch":"Drag & drop to place","tipKeys":"Arrows · Enter · R","tipStages":"36 stages + endless","tipSpecial":"7 special tiles"}};
const LANG_ORDER=['ko','en'],LANG_LABEL={ja:"JP"};
let curLang='ko';
const $=id=>document.getElementById(id);
function t(k){const d=I18N[curLang]||I18N.ko;return d[k]!==undefined?d[k]:(I18N.en[k]!==undefined?I18N.en[k]:k)}
function tf(k,vars){let s=t(k);for(const key in vars)s=s.split("{"+key+"}").join(vars[key]);return s}
/* ============================ DATA ============================ */
/* Fixed block palette — colour names are referenced by stage goals, so they never change with theme. */
/* 그래픽 고도화(2026-08-30) DESIGN.md §2 — key(목표 텍스트 참조)는 그대로, 값만 재조정.
   적록색약(protan/deutan)은 파랑 축·명도로 구분한다: 로즈(B143) vs 바이올렛(B255), 민트(B154, L.66) vs
   골드(B79, L.70). 그 위에 색마다 «다른 컷 하이라이트»(facet)를 얹어 색이 안 보여도 모양으로 갈린다. */
const COLORS=[
 {hex:"#5fe0ff",lit:"#d6f8ff",key:"colorCyan",  facet:"bar"},
 {hex:"#ff6b8f",lit:"#ffd3dd",key:"colorRose",  facet:"dot"},
 {hex:"#ffcd4f",lit:"#fff1c2",key:"colorGold",  facet:"band"},
 {hex:"#a48bff",lit:"#e0d7ff",key:"colorViolet",facet:"tri"},
 {hex:"#4de89a",lit:"#c6ffe0",key:"colorMint",  facet:"lines"}
];
/* 테마는 id·순서·motif 를 유지한다(BGM_ROOT 인덱스·CHAPTERS.theme·갤러리 배너가 참조). 값만 재조정:
   배경 3톤은 «진짜 어둡게»(블록이 가장 밝은 것이 되도록), grid/accent/glow 는 블록 5색 계열 안에서 배역만 바꾼다. */
const THEMES=[
 {id:"dawn", bg0:"#251b52",bg1:"#140f30",bg2:"#07061a",panel:"#0d0a26",grid:"#a48bff",accent:"#5fe0ff",glow:"#a48bff",deep:"#1a1440",motif:0},
 {id:"ember",bg0:"#4a2020",bg1:"#26121c",bg2:"#100810",panel:"#1c0f18",grid:"#ff8a7a",accent:"#ffcd4f",glow:"#ff6b8f",deep:"#3a1622",motif:1},
 {id:"tidal",bg0:"#0d3a52",bg1:"#082236",bg2:"#04101d",panel:"#071b2c",grid:"#5fbce8",accent:"#4de89a",glow:"#5fe0ff",deep:"#0c2f4a",motif:2},
 {id:"nova", bg0:"#3a1150",bg1:"#1c0f36",bg2:"#09071b",panel:"#150c2a",grid:"#d066ff",accent:"#ffcd4f",glow:"#ff6b8f",deep:"#2e1350",motif:3},
 {id:"aurora",bg0:"#10362f",bg1:"#092223",bg2:"#040f12",panel:"#061e1c",grid:"#4de89a",accent:"#5fe0ff",glow:"#4de89a",deep:"#0c2f2b",motif:2},
 {id:"dusk", bg0:"#221a52",bg1:"#150e2e",bg2:"#070518",panel:"#0e0a24",grid:"#8f9bff",accent:"#ff6b8f",glow:"#a48bff",deep:"#1a1544",motif:0},
 {id:"solar",bg0:"#4d360f",bg1:"#291c0e",bg2:"#120c06",panel:"#1e1408",grid:"#ffcd4f",accent:"#fff1c2",glow:"#ffb347",deep:"#3f2c0d",motif:1},
 {id:"abyss",bg0:"#0c2148",bg1:"#08142c",bg2:"#030812",panel:"#051027",grid:"#4f8bff",accent:"#5fe0ff",glow:"#a48bff",deep:"#0b1c40",motif:3}
];
/* special tile types */
const T_NONE=0,T_WALL=1,T_LOCK=2,T_ICE=3,T_BOMB=4,T_BONUS=5,T_PAINT=6,T_STAR=7,T_SPECTRUM=8;
const SPECIAL_META=[
 null,
 {t:T_WALL, name:"cellWall", desc:"descWall", svg:"wall",  tint:"#6d6a85", destructible:false},
 {t:T_LOCK, name:"cellLock", desc:"descLock", svg:"lock",  tint:"#c9c2e8", destructible:true},
 {t:T_ICE,  name:"cellIce",  desc:"descIce",  svg:"snow",  vshape:"snow",   tint:"#a9e4ff", destructible:true},
 {t:T_BOMB, name:"cellBomb", desc:"descBomb", svg:"bomb",  vshape:"burst8", tint:"#ff8a6b", destructible:true},
 {t:T_BONUS,name:"cellBonus",desc:"descBonus",svg:"spark", vshape:"spark",  tint:"#ffd166", destructible:true},
 {t:T_PAINT,name:"cellPaint",desc:"descPaint",svg:"paint", tint:"#c98cff", destructible:true},
 {t:T_STAR, name:"cellStar", desc:"descStar", svg:"shard", tint:"#8ef7c8", destructible:true},
 {t:T_SPECTRUM,name:"cellSpectrum",desc:"descSpectrum",svg:"prism", vshape:"burst6", tint:"#f0e8ff", destructible:true}
];
/* 2026-08-22 Partner 지시 — 실코드 글리프(❄✸✦✳) 기기 폰트 의존 제거.
   위 4종 icon 필드를 vshape 키로 교체(순수 CSS/canvas 벡터 도형으로 그림).
   ▧⊘◈◆ 는 preflight_ait.py EMOJI 정규식 범위 밖이라 원본 그대로 유지
   (범위 밖 = 오탐 아님, 손 안 댐 — 스코프 최소화). */
function drawVectorGlyph(ctx,kind,cx,cy,r,color){
 ctx.save();ctx.fillStyle=color;ctx.strokeStyle=color;
 function bar(w,rot){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);
  ctx.fillRect(-w/2,-r,w,r*2);ctx.restore()}
 if(kind==="spark"){
  ctx.beginPath();ctx.moveTo(cx,cy-r);ctx.lineTo(cx+r,cy);ctx.lineTo(cx,cy+r);ctx.lineTo(cx-r,cy);
  ctx.closePath();ctx.fill();
 }else if(kind==="burst6"){
  bar(r*.34,0);bar(r*.34,Math.PI/3);bar(r*.34,Math.PI*2/3);
 }else if(kind==="snow"){
  bar(r*.22,0);bar(r*.22,Math.PI/3);bar(r*.22,Math.PI*2/3);
  for(let i=0;i<6;i++){const a=i*Math.PI/3,tx=cx+Math.cos(a)*r*.86,ty=cy+Math.sin(a)*r*.86;
   ctx.beginPath();ctx.arc(tx,ty,r*.12,0,6.283);ctx.fill()}
 }else if(kind==="burst8"){
  bar(r*.4,0);bar(r*.4,Math.PI/3);bar(r*.4,Math.PI*2/3);
  ctx.beginPath();ctx.arc(cx,cy,r*.3,0,6.283);ctx.fill();
 }else if(kind==="clock"){
  ctx.lineWidth=Math.max(1,r*.22);ctx.beginPath();ctx.arc(cx,cy,r*.82,0,6.283);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx,cy-r*.55);ctx.moveTo(cx,cy);ctx.lineTo(cx+r*.4,cy);ctx.stroke();
 }else if(kind==="bolt"){
  ctx.beginPath();ctx.moveTo(cx+r*.05,cy-r);ctx.lineTo(cx+r*.85,cy-r);ctx.lineTo(cx+r*.05,cy+r*.05);
  ctx.lineTo(cx+r*.7,cy+r*.05);ctx.lineTo(cx-r*.15,cy+r);ctx.lineTo(cx+r*.05,cy+r*.15);
  ctx.lineTo(cx-r*.6,cy+r*.15);ctx.closePath();ctx.fill();
 }
 ctx.restore();
}
/* ---- shape catalogue: 31 base polyomino families, expanded to all unique rotations ---- */
const SHAPE_DEFS=[
 {k:"dot",tier:0,c:[[0,0]]},
 {k:"d2", tier:0,c:[[0,0],[1,0]]},
 {k:"dg2",tier:0,c:[[0,0],[1,1]]},
 {k:"i3", tier:1,c:[[0,0],[1,0],[2,0]]},
 {k:"l3", tier:1,c:[[0,0],[0,1],[1,1]]},
 {k:"dg3",tier:2,c:[[0,0],[1,1],[2,2]]},
 {k:"o4", tier:1,c:[[0,0],[1,0],[0,1],[1,1]]},
 {k:"i4", tier:2,c:[[0,0],[1,0],[2,0],[3,0]]},
 {k:"t4", tier:2,c:[[0,0],[1,0],[2,0],[1,1]]},
 {k:"l4", tier:2,c:[[0,0],[0,1],[0,2],[1,2]]},
 {k:"j4", tier:2,c:[[1,0],[1,1],[0,2],[1,2]]},
 {k:"s4", tier:2,c:[[1,0],[2,0],[0,1],[1,1]]},
 {k:"z4", tier:2,c:[[0,0],[1,0],[1,1],[2,1]]},
 {k:"i5", tier:3,c:[[0,0],[1,0],[2,0],[3,0],[4,0]]},
 {k:"l5", tier:3,c:[[0,0],[0,1],[0,2],[0,3],[1,3]]},
 {k:"j5", tier:3,c:[[1,0],[1,1],[1,2],[0,3],[1,3]]},
 {k:"v5", tier:2,c:[[0,0],[0,1],[0,2],[1,2],[2,2]]},
 {k:"t5", tier:3,c:[[0,0],[1,0],[2,0],[1,1],[1,2]]},
 {k:"x5", tier:3,c:[[1,0],[0,1],[1,1],[2,1],[1,2]]},
 {k:"u5", tier:2,c:[[0,0],[2,0],[0,1],[1,1],[2,1]]},
 {k:"z5", tier:3,c:[[0,0],[1,0],[1,1],[1,2],[2,2]]},
 {k:"s5", tier:3,c:[[1,0],[2,0],[1,1],[0,2],[1,2]]},
 {k:"w5", tier:3,c:[[0,0],[0,1],[1,1],[1,2],[2,2]]},
 {k:"p5", tier:2,c:[[0,0],[1,0],[0,1],[1,1],[0,2]]},
 {k:"q5", tier:2,c:[[0,0],[1,0],[0,1],[1,1],[1,2]]},
 {k:"y5", tier:3,c:[[1,0],[0,1],[1,1],[1,2],[1,3]]},
 {k:"n5", tier:3,c:[[1,0],[1,1],[0,1],[0,2],[0,3]]},
 {k:"f5", tier:3,c:[[1,0],[2,0],[0,1],[1,1],[1,2]]},
 {k:"e5", tier:3,c:[[0,0],[1,0],[1,1],[2,1],[1,2]]},
 {k:"r23",tier:3,c:[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]]},
 {k:"r33",tier:3,c:[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]]},
 /* ★신규 조각 2종(2026-08-22, tier:4 — pool:"expansion" 전용,
    기존 24개 스테이지에서는 절대 안 나온다 — POOLS 주석 참고). */
 {k:"t6", tier:4,c:[[0,0],[1,0],[2,0],[1,1],[1,2],[1,3]]},
 {k:"w6", tier:4,c:[[0,0],[0,1],[1,1],[1,2],[2,2],[2,3]]}
];
function normCells(c){let mx=1e9,my=1e9;for(const[x,y]of c){if(x<mx)mx=x;if(y<my)my=y}
 return c.map(([x,y])=>[x-mx,y-my]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])}
function rotCells(c){let my=0;for(const[,y]of c)if(y>my)my=y;return normCells(c.map(([x,y])=>[my-y,x]))}
function cellsKey(c){return c.map(p=>p.join(",")).join("|")}
const SHAPES=SHAPE_DEFS.map(d=>{
 const seen=new Set(),vars=[];let cur=normCells(d.c);
 for(let i=0;i<4;i++){const k=cellsKey(cur);if(!seen.has(k)){seen.add(k);vars.push(cur)}cur=rotCells(cur)}
 return {k:d.k,tier:d.tier,size:d.c.length,vars}
});
/* difficulty pools: relative weight per tier */
const POOLS={
 basic:[4,4,1,0],
 core :[2,4,3,1],
 wide :[1,3,4,2],
 heavy:[1,2,4,4],
 /* ★신규 확장 pool(2026-08-22, 스테이지 25~36 전용).
    기존 4개 pool 배열은 길이 4(인덱스 0~3)로 그대로 둔다 —
    tier4 새 shape 들은 w[4]===undefined 가 되어 pickShape() 의
    for(let k=0;k<weight;k++) 루프가 k<undefined(=false) 로 항상 0회 실행된다
    — 기존 24개 스테이지 풀링에 절대 안 섞인다(소스 실측 확인). */
 expansion:[1,2,4,4,3]
};
/* ---- 아이콘 (2026-08-23, President 지시 — 글리프/CSS도형 혼용 폐기) ----
   이전: GOAL_ICON 글리프(◇≡●▣◆) + GOAL_VSHAPE CSS 도형(.vg--*) 혼용.
     획 두께·광학 크기·은유가 제각각이었고, .vg--snow/burst6/burst8 은
     세로획을 «요소 자신의 background» 로 그려서 범례 스와치의
     인라인 background(타일 tint)에 «덮여 지워졌다».
   이제: index.html 의 SVG 심볼셋 하나만 쓴다. id 는 양쪽이 같이 바뀌어야 한다. */
function svgIcon(key){return '<svg class="pgi" aria-hidden="true"><use href="#pg-'+key+'"></use></svg>'}
function setIcon(el,key){if(el)el.innerHTML=svgIcon(key||"score")}
const GOAL_SVG={score:"score",lines:"lines",color:"color",moves:"clock",special:"spark",
 combo:"bolt",clearBoard:"board",collect:"shard",multi:"burst"};
/* ---- 24 stages across 4 chapters ---- */
function ST(o){return o}
const STAGES=[
/* ---------- Chapter 1 · Dawn Gallery (8x8) ---------- */
ST({n:1,ch:0,cols:8,rows:8,pool:"basic",goal:{type:"score",n:1000},s2:1400,s3:1900,undo:5,hint:5}),
ST({n:2,ch:0,cols:8,rows:8,pool:"basic",goal:{type:"lines",n:8},s2:1500,s3:2100,undo:4,hint:4}),
ST({n:3,ch:0,cols:8,rows:8,pool:"basic",goal:{type:"color",n:4,color:0},s2:1600,s3:2200,undo:4,hint:4,
 map:["........","........","...11...","..1..1..","..1..1..","...11...","........","........"]}),
ST({n:4,ch:0,cols:8,rows:8,pool:"core",goal:{type:"special"},s2:1700,s3:2400,undo:4,hint:4,
 map:["........",".L....L.","........","....K...","........","........",".L....L.","........"]}),
ST({n:5,ch:0,cols:8,rows:8,pool:"core",goal:{type:"moves",n:1600,m:24},moves:24,s2:2000,s3:2500,undo:3,hint:3}),
ST({n:6,ch:0,cols:8,rows:8,pool:"core",goal:{type:"clearBoard"},s2:1600,s3:2300,undo:5,hint:4,
 map:["........","........","........","........","..2222..","33.3333.","4444.444","5555555."]}),
/* ---------- Chapter 2 · Ember Vault (9x9) ---------- */
ST({n:7,ch:1,cols:9,rows:9,pool:"core",goal:{type:"score",n:2000},s2:2600,s3:3300,undo:4,hint:4,
 map:["XX.....XX","X.......X",".........",".........",".........",".........",".........","X.......X","XX.....XX"]}),
ST({n:8,ch:1,cols:9,rows:9,pool:"core",goal:{type:"special"},s2:2200,s3:3000,undo:4,hint:4,
 map:[".........","...B.B...",".........",".B..B..B.",".........","....B....",".........",".........","........."]}),
ST({n:9,ch:1,cols:9,rows:9,pool:"core",goal:{type:"combo",n:4},s2:2000,s3:2900,undo:4,hint:4}),
ST({n:10,ch:1,cols:9,rows:9,pool:"wide",goal:{type:"lines",n:12},s2:2200,s3:3100,undo:4,hint:4,
 map:["###...###","###...###","###...###",".........",".........",".........","###...###","###...###","###...###"]}),
ST({n:11,ch:1,cols:9,rows:9,pool:"core",goal:{type:"collect",n:6},s2:2400,s3:3200,undo:4,hint:4,
 map:[".........","..*...*..",".........",".........","*...*...*",".........",".........","..*...*..","........."]}),
ST({n:12,ch:1,cols:9,rows:9,pool:"core",goal:{type:"clearBoard"},s2:2400,s3:3400,undo:5,hint:5,
 map:[".........",".........",".........",".........","...111...","..22.22..",".333.333.","44444.444","555.55555"]}),
/* ---------- Chapter 3 · Tidal Atrium ---------- */
ST({n:13,ch:2,cols:9,rows:9,pool:"wide",goal:{type:"special"},s2:2400,s3:3300,undo:4,hint:4,
 map:[".........","..I...I..",".........",".........","...III...",".........",".........","..I...I..","........."]}),
ST({n:14,ch:2,cols:10,rows:10,pool:"wide",goal:{type:"score",n:3000},s2:3800,s3:4800,undo:4,hint:4}),
ST({n:15,ch:2,cols:10,rows:10,pool:"wide",goal:{type:"lines",n:14},s2:2800,s3:3900,undo:4,hint:4,
 map:["####..####","###....###","##......##","#........#","..........","..........","#........#","##......##","###....###","####..####"]}),
ST({n:16,ch:2,cols:9,rows:9,pool:"wide",goal:{type:"color",n:6,color:3},s2:2800,s3:3800,undo:4,hint:4,
 map:[".........",".........","..P...P..",".........",".........",".........","..P...P..",".........","........."]}),
ST({n:17,ch:2,cols:10,rows:10,pool:"wide",goal:{type:"collect",n:6},s2:3000,s3:4200,undo:4,hint:4,
 map:["..........",".*..XX..*.","..........","..*.BB.*..","..........","..........","..*.$$.*..","..........",".*..LL..*.",".........."]}),
ST({n:18,ch:2,cols:9,rows:9,pool:"wide",goal:{type:"moves",n:2600,m:26},moves:26,s2:3100,s3:3900,undo:3,hint:3}),
/* ---------- Chapter 4 · Nova Spire (10x10) ---------- */
ST({n:19,ch:3,cols:10,rows:10,pool:"heavy",goal:{type:"score",n:3800},s2:4600,s3:5600,undo:4,hint:4,
 map:["..........",".X......X.","..........","...X..X...","..........","..........","...X..X...","..........",".X......X.",".........."]}),
ST({n:20,ch:3,cols:10,rows:10,pool:"heavy",goal:{type:"special"},s2:3600,s3:4800,undo:5,hint:5,
 map:["..........",".X.L..K.X.","..........","....BB....","..I....I..","....PP....","..........","...$..$...",".X.*..*.X.",".........."]}),
ST({n:21,ch:3,cols:10,rows:10,pool:"heavy",goal:{type:"combo",n:5},s2:3400,s3:4600,undo:4,hint:4,
 map:["..........","..........","..######..","..######..","..######..","..######..","..######..","..######..","..........",".........."]}),
ST({n:22,ch:3,cols:10,rows:10,pool:"heavy",goal:{type:"clearBoard"},s2:3600,s3:5000,undo:6,hint:5,
 map:["..........","..........","..........","..........","...1111...","..22.2222.",".3333.333.","444.444444","55555.5555","1.11111111"]}),
ST({n:23,ch:3,cols:10,rows:10,pool:"heavy",goal:{type:"collect",n:12},s2:4200,s3:5600,undo:5,hint:5,
 map:["..*....*..","..........","*..*..*..*","..........","..*....*..","..*....*..","..........","*..*..*..*","..........","..*....*.."]}),
ST({n:24,ch:3,cols:10,rows:10,pool:"heavy",goal:{type:"moves",n:5000,m:40},moves:40,s2:6000,s3:7200,undo:5,hint:5,
 map:["X........X",".L......K.","..B....B..","...$..$...","....II....","....II....","...$..$...","..P....P..",".*......*.","X........X"]}),
/* ---------- Chapter 5 · Dusk Corridor (10x10) — 신규(2026-08-22, President
   지시 반영: 24→36 확장은 기존 맵 재배열만이 아니라 신규 목표유형
   (multi)·신규 특수타일(T_SPECTRUM/S)·신규 조각 2종(t6/w6, pool:"expansion")
   을 실제로 구현해 쓴다. 기존 1~24번 정의는 한 글자도 안 건드렸다. ---------- */
ST({n:25,ch:4,cols:10,rows:10,pool:"heavy",goal:{type:"score",n:4200},s2:5000,s3:6200,undo:5,hint:5}),
ST({n:26,ch:4,cols:10,rows:10,pool:"heavy",goal:{type:"multi",n:2},s2:5200,s3:6500,undo:5,hint:4}),
ST({n:27,ch:4,cols:10,rows:10,pool:"heavy",goal:{type:"color",n:6,color:2},s2:5400,s3:6700,undo:4,hint:5,
 map:["..S....S..","..........","S..S..S..S","..........","..S....S..","..S....S..","..........","S..S..S..S","..........","..S....S.."]}),
ST({n:28,ch:4,cols:10,rows:10,pool:"heavy",goal:{type:"special"},s2:5600,s3:7000,undo:5,hint:5,
 map:["..........",".L.....I..","..........","...BB.....","..S....S..","...BB.....","..........",".I.....L..","..........",".........."]}),
ST({n:29,ch:4,cols:10,rows:10,pool:"expansion",goal:{type:"combo",n:6},s2:5800,s3:7300,undo:4,hint:4}),
ST({n:30,ch:4,cols:10,rows:10,pool:"expansion",goal:{type:"clearBoard"},s2:6000,s3:7600,undo:6,hint:5,
 map:["..........","..........","..........","...2222...","..333333..",".44444444.","5555555555",".11111111.","..222222..","...33333.."]}),
/* ---------- Chapter 6 · Solar Sanctum (10x10) — 신규, 최종 난이도 ---------- */
ST({n:31,ch:5,cols:10,rows:10,pool:"expansion",goal:{type:"score",n:5000},s2:6200,s3:7900,undo:5,hint:5}),
ST({n:32,ch:5,cols:10,rows:10,pool:"expansion",goal:{type:"multi",n:3},s2:6400,s3:8200,undo:5,hint:5}),
ST({n:33,ch:5,cols:10,rows:10,pool:"expansion",goal:{type:"collect",n:14},s2:6600,s3:8500,undo:5,hint:5,
 map:["..*....*..","..........","*..*..*..*","..........","..*....*..","..*....*..","..........","*..*..*..*","..........","..*....*.."]}),
ST({n:34,ch:5,cols:10,rows:10,pool:"expansion",goal:{type:"color",n:8,color:4},s2:6800,s3:8800,undo:4,hint:5,
 map:["S.........","..S.......","....S.....","......S...","........S.",".S........","...S......",".....S....","......S...","........S."]}),
ST({n:35,ch:5,cols:10,rows:10,pool:"expansion",goal:{type:"moves",n:5800,m:36},moves:36,s2:7000,s3:9100,undo:5,hint:5}),
ST({n:36,ch:5,cols:10,rows:10,pool:"expansion",goal:{type:"special"},s2:7800,s3:9800,undo:6,hint:6,
 map:["..........",".X.L....X.","..........","...BB.SS..","..I....I..","..S....S..","...PP.....","...$..$...",".X.*..*.X.",".........."]})
];
const CHAPTERS=[{key:"chapter1",theme:0},{key:"chapter2",theme:1},{key:"chapter3",theme:2},{key:"chapter4",theme:3},{key:"chapter5",theme:5},{key:"chapter6",theme:6}];
const MAP_LEGEND={
 "#":{hole:true},
 "X":{t:T_WALL},
 "L":{t:T_LOCK,hp:2},"K":{t:T_LOCK,hp:3},
 "I":{t:T_ICE,hp:1},"J":{t:T_ICE,hp:2},
 "B":{t:T_BOMB},"$":{t:T_BONUS},"P":{t:T_PAINT},"*":{t:T_STAR},"S":{t:T_SPECTRUM},
 "1":{t:T_NONE,color:0},"2":{t:T_NONE,color:1},"3":{t:T_NONE,color:2},"4":{t:T_NONE,color:3},"5":{t:T_NONE,color:4}
};
/* ============================ STATE ============================ */
const canvas=$("game");
/* 그래픽 고도화(2026-08-30): 블룸 후처리 레이어(public/game/prism-post.js, 네온 파일럿 기법 재사용).
   있으면 세계(배경·보드·타일·파티클)는 POST 의 오프스크린 scene 캔버스에 그리고 #game 은 글자 전용
   «투명» 캔버스가 된다(점수 팝·등급 배너·정보판은 안 번진다). 없으면(WebGL 불가·?bloom=off) 예전처럼
   #game 하나에 그린다. ctx 는 draw() 가 프레임마다 두 컨텍스트 사이를 오가므로 let 이다. */
const POST=(typeof window!=="undefined"&&window.PrismPost&&window.PrismPost.init(canvas))?window.PrismPost:null;
const ctxMain=canvas.getContext("2d",{alpha:!!POST});
let ctx=ctxMain;
/* 시각 전용 난수 — 조각 생성이 쓰는 시드 난수(rnd) 와 «분리». 새 이펙트는 시드 스트림을 먹지 않는다. */
let vs=0x9e3779b9;function vr(){vs^=vs<<13;vs>>>=0;vs^=vs>>>17;vs^=vs<<5;vs>>>=0;return vs/4294967296}
/* 블룸이 켜져 있으면 캔버스 shadowBlur 는 0(모바일 최고가 연산) — 블룸이 대신 번진다. 폴백에서만 원래 값. */
function glow(px){return POST&&POST.on?0:px}
const view={w:innerWidth,h:innerHeight,dpr:1,bx:0,by:0,bw:0,bh:0,cell:24,land:false,trayRects:[],trayCell:20,hudH:0,short:false,infoW:0,infoRect:null};
const G={cols:8,rows:8,mask:null,g:null};
let screen="title",mode="stage",stageIdx=0,stage=null,theme=THEMES[0];
let pieces=[null,null,null],selected=0,cursor={r:0,c:0},drag=null,preview=null,hintCells=null,hintT=0;
let score=0,combo=0,comboGrace=0,bestCombo=0,bestSingleClear=0,linesTotal=0,movesUsed=0,shards=0,colorLines=0,specialsTotal=0;
let running=false,paused=false,ended=false,attempt=0,presetTotal=0;
let undoStack=[],undoLeft=3,hintLeft=3;
/* ★리워드 광고 되돌리기/힌트 충전 훅(2026-08-22, 프론트 레인, Partner 승인 260822).
   game.js 는 IIFE 라 undoLeft/hintLeft 가 외부에 전혀 안 보인다(0 전역 확인됨).
   writeSave() 미러훅(위, 주석 참고)과 동일한 성격의 추가적인 window.* 훅 2개만 추가한다
   — 이 외 게임 로직 무변경.
   논스(nonce) 방지: 콘솔에서 직접 __prismGrantUndo()를 불러도 아무 일도 안 일어나게
   한다 — 정당한 호출은 먼저 __prismRewardNonce()로 1회용 논스를 발급받아 그것을 넘겨야만
   통과한다(사용 즉시 폐기). 이건 서버 없는 클라이언트단 앱이라 완벽 방어는 원리적으로
   불가능하다 — 치트(랭킹 없는 혼자 플레이하는 카운터 조작)에 비례해 이 수준이 Partner
   적정 범위로 승인된 설계다.
   ⛔이 방어를 더 강화하는 작업은 지시 없이 임의로 하지 말 것(과잉설계 방지, Partner 판단). */
let __rewardNonce=null;
function __prismRewardNonce(){__rewardNonce=Math.random().toString(36).slice(2)+Date.now().toString(36);return __rewardNonce}
function __prismConsumeNonce(tok){const ok=tok&&__rewardNonce&&tok===__rewardNonce;__rewardNonce=null;return!!ok}
function __rewardGrantUndo(tok,n){if(!__prismConsumeNonce(tok))return false;undoLeft+=(n||1);updateHUD();return true}
function __rewardGrantHint(tok,n){if(!__prismConsumeNonce(tok))return false;hintLeft+=(n||1);updateHUD();return true}
try{if(typeof window!=='undefined'){
  window.__prismRewardNonce=__prismRewardNonce;
  window.__prismGrantUndo=__rewardGrantUndo;
  window.__prismGrantHint=__rewardGrantHint;
}}catch(e){}
let clearFx=[],particles=[],pops=[],rings=[],shake=0,shakeT=0,bannerT=0,bannerGrade=0,bannerN=0,bgT=0,comboHeld=0,coachIdle=0;
let sound=true,audio=null,masterGain=null;
let save={v:2,stars:{},best:0,lang:"",sound:1,played:0};
let lastResult=null;
/* ---- deterministic rng ---- */
let rngState=123456789;
function seedRng(s){rngState=(s>>>0)||1}
function rnd(){rngState|=0;rngState=Math.imul(rngState^rngState>>>15,1|rngState);rngState^=rngState+Math.imul(rngState^rngState>>>7,61|rngState);return((rngState^rngState>>>14)>>>0)/4294967296}
function ri(n){return Math.floor(rnd()*n)%n}
/* ---- persistence (file:// safe) ---- */
function loadSave(){try{const raw=localStorage.getItem("prismGridSave2");if(raw){const o=JSON.parse(raw);if(o&&typeof o==="object"){save=Object.assign(save,o);save.stars=save.stars||{}}}}catch(_){}}
function writeSave(){try{const _v=JSON.stringify(save);localStorage.setItem("prismGridSave2",_v);
  try{if(typeof window!=='undefined'&&window.__nativeStorageMirror)window.__nativeStorageMirror("prismGridSave2",_v)}catch(e){}}catch(_){}}
function starsOf(n){return save.stars[n]|0}
function totalStars(){let s=0;for(let i=1;i<=STAGES.length;i++)s+=starsOf(i);return s}
function clearedCount(){let s=0;for(let i=1;i<=STAGES.length;i++)if(starsOf(i)>0)s++;return s}
function isUnlocked(n){return n===1||starsOf(n-1)>0}
function highestUnlocked(){let h=1;for(let i=1;i<=STAGES.length;i++)if(isUnlocked(i))h=i;return h}
/* ============================ AUDIO ============================ */
function ac(){if(!audio){try{audio=new(window.AudioContext||window.webkitAudioContext)();masterGain=audio.createGain();masterGain.gain.value=.9;masterGain.connect(audio.destination)}catch(_){audio=null}}return audio}
function tone(freq,dur,type,vol,delay){
 if(!sound)return;const a=ac();if(!a)return;
 try{if(a.state==="suspended")a.resume();
  const t0=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();
  o.type=type||"sine";o.frequency.setValueAtTime(freq,t0);
  g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vol||.03,t0+.008);
  g.gain.exponentialRampToValueAtTime(.0001,t0+(dur||.08));
  o.connect(g);g.connect(masterGain);o.start(t0);o.stop(t0+(dur||.08)+.02)}catch(_){}
}
function sweep(f0,f1,dur,type,vol){
 if(!sound)return;const a=ac();if(!a)return;
 try{if(a.state==="suspended")a.resume();
  const t0=a.currentTime,o=a.createOscillator(),g=a.createGain();
  o.type=type||"sawtooth";o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t0+dur);
  g.gain.setValueAtTime(vol||.03,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  o.connect(g);g.connect(masterGain);o.start(t0);o.stop(t0+dur+.02)}catch(_){}
}
function noiseBurst(dur,vol){
 if(!sound)return;const a=ac();if(!a)return;
 try{const n=Math.floor(a.sampleRate*dur),buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.2);
  const s=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter();
  f.type="lowpass";f.frequency.value=1400;g.gain.value=vol||.06;
  s.buffer=buf;s.connect(f);f.connect(g);g.connect(masterGain);s.start()}catch(_){}
}
/* ZzFX — Zuper Zmall Zound Zynth (Micro Edition). MIT License, Copyright 2019 Frank Force
   https://github.com/KilledByAPixel/ZzFX — 파라미터 배열 하나로 효과음을 «생성»한다(음원 파일 0).
   원본 zzfx() 는 자체 AudioContext 를 만들지만 여기서는 게임의 ac()(sound 플래그·suspend 연동)로 재생하고,
   생성 샘플은 키별로 캐시해 재생 시 할당 0. 기존 tone() 기반 효과음은 유지, 5종(place/clear/star/win/lose)만 교체. */
const ZZR=44100;
function zzfxG(volume,randomness,frequency,attack,sustain,release,shape,shapeCurve,slide,deltaSlide,pitchJump,pitchJumpTime,repeatTime,noise,modulation,bitCrush,delay,sustainVolume,decay,tremolo){
  volume=volume===undefined?1:volume;randomness=randomness||0;frequency=frequency===undefined?220:frequency;attack=attack||0;sustain=sustain||0;release=release===undefined?.1:release;
  shape=shape||0;shapeCurve=shapeCurve===undefined?1:shapeCurve;slide=slide||0;deltaSlide=deltaSlide||0;pitchJump=pitchJump||0;pitchJumpTime=pitchJumpTime||0;repeatTime=repeatTime||0;
  noise=noise||0;modulation=modulation||0;bitCrush=bitCrush||0;delay=delay||0;sustainVolume=sustainVolume===undefined?1:sustainVolume;decay=decay||0;tremolo=tremolo||0;
  const PI2=Math.PI*2,sign=v=>v>0?1:-1;
  let startSlide=slide*=500*PI2/ZZR/ZZR,startFrequency=frequency*=(1+randomness*2*Math.random()-randomness)*PI2/ZZR;
  let t=0,tm=0,i=0,j=1,r=0,c=0,s=0,f,length;
  attack=attack*ZZR+9;decay*=ZZR;sustain*=ZZR;release*=ZZR;delay*=ZZR;
  deltaSlide*=500*PI2/(ZZR*ZZR*ZZR);modulation*=PI2/ZZR;pitchJump*=PI2/ZZR;pitchJumpTime*=ZZR;repeatTime=repeatTime*ZZR|0;
  length=attack+decay+sustain+release+delay|0;
  const b=new Float32Array(length);
  for(;i<length;b[i++]=s){
    if(!(++c%(bitCrush*100|0))){
      s=shape?shape>1?shape>2?shape>3?Math.sin((t%PI2)*(t%PI2)*(t%PI2)):Math.max(Math.min(Math.tan(t),1),-1):1-(2*t/PI2%2+2)%2:1-4*Math.abs(Math.round(t/PI2)-t/PI2):Math.sin(t);
      s=(repeatTime?1-tremolo+tremolo*Math.sin(PI2*i/repeatTime):1)*sign(s)*Math.pow(Math.abs(s),shapeCurve)*volume*(
        i<attack?i/attack:i<attack+decay?1-((i-attack)/decay)*(1-sustainVolume):i<attack+decay+sustain?sustainVolume:i<length-delay?(length-i-delay)/release*sustainVolume:0);
      s=delay?s/2+(delay>i?0:(i<length-delay?1:(length-i)/delay)*b[i-delay|0]/2):s;
    }
    f=(frequency+=slide+=deltaSlide)*Math.cos(modulation*tm++);
    t+=f-f*noise*(1-(Math.sin(i)+1)*1e9%2);
    if(j&&++j>pitchJumpTime){frequency+=pitchJump;startFrequency+=pitchJump;j=0}
    if(repeatTime&&!(++r%repeatTime)){frequency=startFrequency;slide=startSlide;j=j||1}
  }
  return b;
}
const ZZ_MASTER=.2,_zzCache={};
/* [volume,randomness,freq,attack,sustain,release,shape,curve,slide,dSlide,pJump,pJumpT,repeat,noise,mod,crush,delay,susVol,decay,tremolo] */
const ZZ={
  place:(n)=>[.5,.01,300+Math.min(n,9)*26,.002,.02,.07,0,1.7,0,0,0,0,0,0,0,0,0,1,0,0],
  clear:(c)=>[.6,0,660*Math.pow(1.07,Math.min(c,10)),.004,.07,.24,0,1.3,0,0,330,.045,0,0,0,0,.02,1,0,0],
  star:()=>[.5,0,1046,0,.05,.2,0,1.4,70,0,0,0,0,0,0,0,0,1,0,0],
  win1:()=>[.5,0,523,.005,.09,.18,0,1.3,0,0,0,0,0,0,0,0,0,1,0,0],
  win2:()=>[.5,0,659,.005,.09,.18,0,1.3,0,0,0,0,0,0,0,0,0,1,0,0],
  win3:()=>[.5,0,784,.005,.09,.18,0,1.3,0,0,0,0,0,0,0,0,0,1,0,0],
  win4:()=>[.6,0,1047,.005,.18,.36,0,1.3,0,0,0,0,0,0,0,0,.04,1,0,0],
  lose:()=>[.8,0,240,.01,.16,.5,1,1.5,-30,-.1,0,0,0,.05,0,0,.03,1,.05,0]
};
function zz(key,arg,when){
  if(!sound)return;const a=ac();if(!a)return;
  try{
    if(a.state==="suspended")a.resume();
    const ck=key+(arg===undefined?"":"|"+arg);
    let buf=_zzCache[ck];
    if(!buf){const d=zzfxG.apply(null,ZZ[key](arg));buf=a.createBuffer(1,d.length,ZZR);buf.getChannelData(0).set(d);_zzCache[ck]=buf}
    const s=a.createBufferSource(),g=a.createGain();s.buffer=buf;g.gain.value=ZZ_MASTER;
    s.connect(g);g.connect(masterGain);s.start(a.currentTime+(when||0));
  }catch(_){}
}
const SFX={
 tap(){tone(520,.05,"triangle",.022)},
 place(n){zz("place",Math.min(n,9))},
 deny(){tone(150,.09,"square",.02)},
 clear(c){zz("clear",Math.min(c,10));if(c>=3)zz("clear",Math.min(c+2,10),.07)},
 bomb(){noiseBurst(.34,.075);sweep(300,60,.32,"sawtooth",.035)},
 ice(){tone(1500,.08,"sine",.022);tone(2100,.1,"sine",.014,.05);noiseBurst(.14,.028)},
 lock(){tone(190,.12,"square",.022);tone(120,.16,"triangle",.02,.05)},
 star(){zz("star")},
 bonus(){tone(660,.08,"triangle",.026);tone(990,.1,"triangle",.02,.05)},
 undo(){tone(420,.07,"sine",.026);tone(300,.09,"sine",.02,.05)},
 hint(){tone(760,.07,"sine",.024);tone(1010,.08,"sine",.018,.05)},
 win(){zz("win1",undefined,0);zz("win2",undefined,.1);zz("win3",undefined,.2);zz("win4",undefined,.3)},
 lose(){zz("lose")},
 star3(i){tone(700+i*220,.22,"triangle",.032,i*.16)},
 ui(){tone(600,.045,"sine",.02)}
};
/* -------- ambient BGM: fully synthesised, no external audio assets --------
   8-bar progression at 16 steps/bar -> ~59 s before it repeats, and the key /
   timbre re-derive from the active theme so every chapter sounds different.   */
const BGM_STEP=.46, BGM_BARS=8, BGM_LOOP=BGM_BARS*16;
const BGM_PROG=[[0,3,7],[5,8,12],[3,7,10],[8,12,15],[0,3,10],[7,10,14],[5,8,12],[3,7,12]];
/* one root per theme (index matches THEMES) so chapters change key */
const BGM_ROOT=[130.81,155.56,123.47,146.83,138.59,116.54,164.81,110.00];
const BGM_ARP=[0,3,6,8,11,14];
let bgmGain=null,bgmFilter=null,bgmDelay=null,bgmTimer=0,bgmStep=0,bgmTime=0,bgmOn=false,userGestured=false;
function bgmSetup(){
 const a=ac();if(!a)return null;
 if(bgmGain)return a;
 try{
  bgmGain=a.createGain();bgmGain.gain.value=0;
  bgmFilter=a.createBiquadFilter();bgmFilter.type="lowpass";
  bgmFilter.frequency.value=1500;bgmFilter.Q.value=.6;
  bgmFilter.connect(bgmGain);bgmGain.connect(masterGain);
  const d=a.createDelay(1.5),fb=a.createGain(),dlp=a.createBiquadFilter();
  d.delayTime.value=.69;fb.gain.value=.33;
  dlp.type="lowpass";dlp.frequency.value=1200;
  d.connect(dlp);dlp.connect(fb);fb.connect(d);dlp.connect(bgmFilter);
  bgmDelay=d;
 }catch(_){bgmGain=null;return null}
 return a;
}
function bgmVoice(freq,t0,dur,vol,wave,detune,send){
 const a=audio;if(!a||!bgmGain)return;
 try{
  const o=a.createOscillator(),g=a.createGain();
  o.type=wave;o.frequency.setValueAtTime(freq,t0);
  if(detune)o.detune.setValueAtTime(detune,t0);
  g.gain.setValueAtTime(0,t0);
  g.gain.linearRampToValueAtTime(vol,t0+dur*.34);
  g.gain.linearRampToValueAtTime(vol*.62,t0+dur*.6);
  g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  o.connect(g);g.connect(bgmFilter);
  if(send&&bgmDelay){const s=a.createGain();s.gain.value=send;g.connect(s);s.connect(bgmDelay)}
  o.start(t0);o.stop(t0+dur+.05);
 }catch(_){}
}
function bgmTick(t0,step){
 const ti=Math.max(0,THEMES.indexOf(theme)),root=BGM_ROOT[ti%BGM_ROOT.length];
 const warm=(theme.motif&1)===1;
 const padWave=warm?"triangle":"sine",arpWave=warm?"sine":"triangle";
 const bar=Math.floor(step/16)%BGM_BARS,beat=step%16;
 const chord=BGM_PROG[bar];
 if(beat===0){
  /* sustained pad: root + chord tones, two slightly detuned layers */
  const dur=BGM_STEP*15.4;
  bgmVoice(root/2,t0,dur,.018,padWave,0,0);
  for(let i=0;i<chord.length;i++){
   const f=root*Math.pow(2,chord[i]/12);
   bgmVoice(f,t0,dur,.012,padWave,-5,.12);
   bgmVoice(f,t0,dur,.009,padWave,7,.12);
  }
  if(bgmFilter){try{bgmFilter.frequency.setTargetAtTime(1150+(bar%2?520:0)+(warm?260:0),t0,2.4)}catch(_){}}
 }
 if(BGM_ARP.indexOf(beat)>=0){
  const idx=(BGM_ARP.indexOf(beat)+bar)%chord.length;
  const oct=(beat>=8?2:1)+((bar+beat)%5===0?1:0);
  const f=root*Math.pow(2,chord[idx]/12)*Math.pow(2,oct);
  bgmVoice(f,t0,BGM_STEP*2.1,.0105,arpWave,0,.46);
 }
 /* soft high shimmer twice a bar, quieter, keeps the loop from feeling static */
 if(beat===4||beat===12){
  const f=root*Math.pow(2,chord[(bar+beat)%chord.length]/12)*8;
  bgmVoice(f,t0+.06,BGM_STEP*1.6,.0045,"sine",0,.55);
 }
}
function bgmSchedule(){
 const a=audio;if(!a||!bgmOn||!sound){return}
 if(a.state==="suspended")return;
 const horizon=a.currentTime+1.1;
 if(bgmTime<a.currentTime)bgmTime=a.currentTime+.06;
 let guard=0;
 while(bgmTime<horizon&&guard++<24){
  bgmTick(bgmTime,bgmStep);
  bgmTime+=BGM_STEP;bgmStep=(bgmStep+1)%BGM_LOOP;
 }
}
function bgmStart(){
 if(!sound||!userGestured||bgmOn)return;
 const a=bgmSetup();if(!a||!bgmGain)return;
 try{if(a.state==="suspended")a.resume()}catch(_){}
 bgmOn=true;
 bgmTime=a.currentTime+.12;
 try{bgmGain.gain.cancelScheduledValues(a.currentTime);
  bgmGain.gain.setValueAtTime(bgmGain.gain.value,a.currentTime);
  bgmGain.gain.setTargetAtTime(.42,a.currentTime,1.6)}catch(_){}
 bgmSchedule();
 if(!bgmTimer)bgmTimer=setInterval(bgmSchedule,230);
}
function bgmStop(){
 bgmOn=false;
 if(bgmTimer){clearInterval(bgmTimer);bgmTimer=0}
 if(bgmGain&&audio){try{bgmGain.gain.cancelScheduledValues(audio.currentTime);
  bgmGain.gain.setValueAtTime(bgmGain.gain.value,audio.currentTime);
  bgmGain.gain.setTargetAtTime(0,audio.currentTime,.22)}catch(_){}}
}
function bgmSuspend(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=0}}
function bgmResume(){
 if(!bgmOn||!sound||bgmTimer||!audio)return;
 bgmTime=audio.currentTime+.12;
 bgmSchedule();
 bgmTimer=setInterval(bgmSchedule,230);
}
function noteGesture(){if(userGestured)return;userGestured=true;bgmStart()}
addEventListener("pointerdown",noteGesture,{passive:true});
addEventListener("touchstart",noteGesture,{passive:true});
addEventListener("keydown",noteGesture);
function setSound(on){sound=!!on;save.sound=sound?1:0;writeSave();
 $("soundBtn").classList.toggle("muted",!sound);
 if(!sound&&audio){try{masterGain.gain.setTargetAtTime(0,audio.currentTime,.01)}catch(_){}}
 else if(sound&&audio){try{masterGain.gain.setTargetAtTime(.9,audio.currentTime,.01)}catch(_){}}
 if(!sound)bgmStop();else bgmStart();}
function suspendAudio(){bgmSuspend();if(audio){try{audio.suspend()}catch(_){}}}
function resumeAudio(){if(audio&&sound){try{audio.resume()}catch(_){}bgmResume()}}
/* ============================ GRID ============================ */
function newCell(t,color,hp,preset){return{t:t|0,c:color|0,hp:hp||0,a:0,p:preset?1:0}}
function buildGrid(def){
 G.cols=def.cols;G.rows=def.rows;
 G.mask=Array.from({length:G.rows},()=>Array(G.cols).fill(true));
 G.g=Array.from({length:G.rows},()=>Array(G.cols).fill(null));
 specialsTotal=0;presetTotal=0;
 if(def.map)for(let r=0;r<G.rows;r++){const line=def.map[r]||"";
  for(let c=0;c<G.cols;c++){
   const spec=MAP_LEGEND[line[c]];if(!spec)continue;
   if(spec.hole){G.mask[r][c]=false;continue}
   const col=spec.color!==undefined?spec.color:(r*3+c*5+spec.t)%COLORS.length;
   const clearable=spec.t!==T_WALL;
   G.g[r][c]=newCell(spec.t,col,spec.hp||0,clearable);
   if(clearable)presetTotal++;
   if(spec.t!==T_NONE&&SPECIAL_META[spec.t]&&SPECIAL_META[spec.t].destructible)specialsTotal++;
  }}
}
function inb(r,c){return r>=0&&r<G.rows&&c>=0&&c<G.cols}
function playable(r,c){return inb(r,c)&&G.mask[r][c]}
function occupied(r,c){return inb(r,c)&&!!G.g[r][c]}
function isFilled(r,c){const cl=inb(r,c)?G.g[r][c]:null;return !!cl&&cl.t!==T_ICE}
function freeCell(r,c){return playable(r,c)&&!G.g[r][c]}
function countFilled(){let n=0;for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++){const cl=G.g[r][c];if(cl&&cl.t!==T_WALL)n++}return n}
function countPreset(){let n=0;for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++){const cl=G.g[r][c];if(cl&&cl.p)n++}return n}
function countSpecials(){let n=0;for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++){const cl=G.g[r][c];
 if(cl&&SPECIAL_META[cl.t]&&SPECIAL_META[cl.t].destructible)n++}return n}
/* ---- pieces ---- */
function pcells(p){return SHAPES[p.si].vars[p.rot]}
function bounds(cells){let w=0,h=0;for(const[x,y]of cells){if(x+1>w)w=x+1;if(y+1>h)h=y+1}return{w,h}}
function fits(p,r,c){if(!p)return false;for(const[x,y]of pcells(p)){const rr=r+y,cc=c+x;if(!playable(rr,cc)||G.g[rr][cc])return false}return true}
function anyFit(p){if(!p)return false;for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++)if(fits(p,r,c))return true;return false}
function hasMove(){return pieces.some(p=>p&&anyFit(p))}
function pickShape(poolName,pressure){
 const w=POOLS[poolName]||POOLS.core,bag=[];
 for(let i=0;i<SHAPES.length;i++){let weight=w[SHAPES[i].tier];
  if(pressure>.62)weight=SHAPES[i].tier<=1?weight+3:Math.max(0,weight-2);
  for(let k=0;k<weight;k++)bag.push(i)}
 if(!bag.length)bag.push(0);
 return bag[ri(bag.length)];
}
function makePiece(poolName,pressure){
 const si=pickShape(poolName,pressure),s=SHAPES[si];
 return{si,rot:ri(s.vars.length),color:ri(COLORS.length),id:(rnd()*1e9)|0,born:performance.now()};
}
function refill(){
 const total=G.rows*G.cols,pressure=countFilled()/total,pool=currentPool();
 for(let attemptN=0;attemptN<60;attemptN++){
  const cand=[makePiece(pool,pressure),makePiece(pool,pressure),makePiece(pool,pressure)];
  if(cand[0].color===cand[1].color&&cand[1].color===cand[2].color)cand[1].color=(cand[1].color+1+ri(COLORS.length-1))%COLORS.length;
  const old=pieces;pieces=cand;
  if(hasMove()){selected=firstSlot();return}
  pieces=old;
 }
 pieces=[makePiece("basic",1),makePiece("basic",1),makePiece("basic",1)];selected=firstSlot();
}
function currentPool(){
 if(mode==="endless"){const m=movesUsed;return m<12?"basic":m<30?"core":m<55?"wide":"heavy"}
 return stage.pool||"core";
}
function firstSlot(){for(let i=0;i<3;i++)if(pieces[i])return i;return 0}
function ensureSelected(){if(!pieces[selected])selected=firstSlot()}
/* ---- undo ---- */
function snapshot(){
 return{g:G.g.map(row=>row.map(cl=>cl?{t:cl.t,c:cl.c,hp:cl.hp,a:0,p:cl.p}:null)),
  pieces:pieces.map(p=>p?{si:p.si,rot:p.rot,color:p.color,id:p.id,born:p.born}:null),
  score,combo,comboGrace,bestCombo,bestSingleClear,linesTotal,movesUsed,shards,colorLines,selected,rngState};
}
function restore(s){
 G.g=s.g.map(row=>row.map(cl=>cl?{t:cl.t,c:cl.c,hp:cl.hp,a:0,p:cl.p}:null));
 pieces=s.pieces.map(p=>p?{si:p.si,rot:p.rot,color:p.color,id:p.id,born:performance.now()}:null);
 score=s.score;combo=s.combo;comboGrace=s.comboGrace;bestCombo=s.bestCombo;bestSingleClear=s.bestSingleClear||0;linesTotal=s.linesTotal;
 movesUsed=s.movesUsed;shards=s.shards;colorLines=s.colorLines;selected=s.selected;rngState=s.rngState;
 clearFx.length=0;particles.length=0;pops.length=0;rings.length=0;ensureSelected();
}
/* ============================ PLACEMENT ============================ */
function place(slot,r,c){
 const p=pieces[slot];
 if(!running||paused||ended||!fits(p,r,c))return false;
 undoStack.push(snapshot());if(undoStack.length>12)undoStack.shift();
 const cells=pcells(p);
 for(const[x,y]of cells){const cl=newCell(T_NONE,p.color,0);cl.a=1;G.g[r+y][c+x]=cl}
 score+=cells.length*11;
 pieces[slot]=null;movesUsed++;hintCells=null;coachIdle=-99;
 if(!save.played){save.played=1;writeSave()}
 SFX.place(cells.length);
 spawnPlaceFx(r,c,cells,p.color);
 resolveAll();
 if(pieces.every(x=>!x))refill();else ensureSelected();
 if(mode==="endless")endlessHazard();
 updateHUD();
 checkEnd();
 return true;
}
function spawnPlaceFx(r,c,cells,color){
 for(const[x,y]of cells){const pt=cellCenter(r+y,c+x);
  for(let i=0;i<3;i++){const a=rnd()*6.283,s=20+rnd()*50;
   particles.push({x:pt.x,y:pt.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.3+rnd()*.2,max:.5,r:1.6,col:COLORS[color].lit})}}
}
function fullLines(){
 const rows=[],cols=[];
 for(let r=0;r<G.rows;r++){let any=false,ok=true;
  for(let c=0;c<G.cols;c++){if(!G.mask[r][c])continue;any=true;if(!isFilled(r,c)){ok=false;break}}
  if(any&&ok&&rowHasClearable(r))rows.push(r)}
 for(let c=0;c<G.cols;c++){let any=false,ok=true;
  for(let r=0;r<G.rows;r++){if(!G.mask[r][c])continue;any=true;if(!isFilled(r,c)){ok=false;break}}
  if(any&&ok&&colHasClearable(c))cols.push(c)}
 return{rows,cols};
}
function rowHasClearable(r){for(let c=0;c<G.cols;c++){const cl=G.g[r][c];if(cl&&cl.t!==T_WALL)return true}return false}
function colHasClearable(c){for(let r=0;r<G.rows;r++){const cl=G.g[r][c];if(cl&&cl.t!==T_WALL)return true}return false}
function resolveAll(){
 let pass=0,lines=0,removedTotal=0,gained=0,anyBomb=false;
 const startCombo=combo;
 while(pass<8){
  const{rows,cols}=fullLines();
  if(!rows.length&&!cols.length)break;
  pass++;
  if(pass===1){combo++;comboGrace=1;bestCombo=Math.max(bestCombo,combo)}
  const res=applyClear(rows,cols,pass);
  lines+=rows.length+cols.length;removedTotal+=res.removed;gained+=res.gain;anyBomb=anyBomb||res.bomb;
 }
 if(pass===0){
  if(combo>0){if(comboGrace>0){comboGrace--;comboHeld=1.6;if(combo>=3)toast(t("comboSaved"))}else combo=0}
  return;
 }
 linesTotal+=lines;
 bestSingleClear=Math.max(bestSingleClear,lines);
 const grade=Math.max(1,Math.min(6,combo+(lines>=2?1:0)+(pass>=2?1:0)+(anyBomb?1:0)));
 bannerGrade=grade;bannerN=combo;bannerT=1;
 SFX.clear(combo+pass);
 addShake(3+grade*1.9);
}
function applyClear(rows,cols,pass){
 const key=(r,c)=>r*100+c,set=new Map();
 const lineCells=[];
 for(const r of rows){const arr=[];for(let c=0;c<G.cols;c++)if(G.mask[r][c]){set.set(key(r,c),[r,c]);arr.push([r,c])}lineCells.push({dir:0,i:r,arr})}
 for(const c of cols){const arr=[];for(let r=0;r<G.rows;r++)if(G.mask[r][c]){set.set(key(r,c),[r,c]);arr.push([r,c])}lineCells.push({dir:1,i:c,arr})}
 /* colour-goal accounting: a line counts if it holds at least one block of the target colour */
 if(stage&&stage.goal.type==="color"){
  for(const L of lineCells){let hit=false;
   for(const[r,c]of L.arr){const cl=G.g[r][c];if(cl&&cl.t!==T_WALL&&(cl.c===stage.goal.color||cl.t===T_SPECTRUM)){hit=true;break}}
   if(hit)colorLines++}
 }
 /* bomb chain expansion */
 let bomb=false,guard=0;
 let frontier=[...set.values()];
 while(guard++<6){
  const next=[];
  for(const[r,c]of frontier){const cl=G.g[r][c];if(!cl||cl.t!==T_BOMB)continue;bomb=true;
   for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
    if(!dr&&!dc)continue;const rr=r+dr,cc=c+dc;
    if(!occupied(rr,cc))continue;const k=key(rr,cc);
    if(set.has(k))continue;set.set(k,[rr,cc]);next.push([rr,cc])}}
  if(!next.length)break;frontier=next;
 }
 if(bomb)SFX.bomb();
 /* bonus multiplier + shard + paint gathering */
 let bonusMult=1,paintJobs=[],spectrumJobs=[],gotStar=0,brokeLock=false,brokeIce=false;
 for(const[r,c]of set.values()){const cl=G.g[r][c];if(!cl)continue;
  if(cl.t===T_BONUS){bonusMult=Math.min(8,bonusMult*2)}
  else if(cl.t===T_STAR){gotStar++}
  else if(cl.t===T_PAINT){paintJobs.push({r,c,color:cl.c})}
  else if(cl.t===T_SPECTRUM){spectrumJobs.push({r,c})}}
 /* removal */
 let removed=0;const removedPts=[];
 for(const[r,c]of set.values()){
  const cl=G.g[r][c];if(!cl)continue;
  if(cl.t===T_WALL)continue;
  if(cl.t===T_LOCK&&cl.hp>1){cl.hp--;brokeLock=true;spawnBurst(r,c,"#e6e0ff",4);continue}
  if(cl.t===T_LOCK)brokeLock=true;
  if(cl.t===T_ICE)brokeIce=true;
  const col=COLORS[cl.c]?COLORS[cl.c].hex:"#ffffff";
  const meta=SPECIAL_META[cl.t];
  G.g[r][c]=null;removed++;removedPts.push([r,c]);
  clearFx.push({r,c,col:meta&&meta.tint?meta.tint:col,life:.5,max:.5,t:cl.t});
  spawnBurst(r,c,col,cl.t===T_BOMB?12:6);
 }
 if(gotStar){shards+=gotStar;SFX.star()}
 if(bonusMult>1)SFX.bonus();
 if(brokeLock)SFX.lock();
 /* paint pass — recolour surviving plain blocks in the dye prism row + column */
 for(const job of paintJobs){
  for(let c=0;c<G.cols;c++){const cl=G.g[job.r][c];if(cl&&cl.t===T_NONE){cl.c=job.color;cl.a=Math.max(cl.a,.7)}}
  for(let r=0;r<G.rows;r++){const cl=G.g[r][job.c];if(cl&&cl.t===T_NONE){cl.c=job.color;cl.a=Math.max(cl.a,.7)}}
 }
 /* spectrum pass(신규, 2026-08-22) — 스펙트럼 프리즘이 사라질 때 인접(상하좌우)
    빈 색 칸 하나를 무작위 색으로 물들인다(paint 는 줄 전체, 이건 이웃 1칸만
    — 규모가 다른 별개 메커닉). 제거된 칸(null) 자신은 대상에서 자연히 제외됨. */
 for(const job of spectrumJobs){
  const cands=[[job.r-1,job.c],[job.r+1,job.c],[job.r,job.c-1],[job.r,job.c+1]]
   .filter(([r,c])=>occupied(r,c)&&G.g[r][c]&&G.g[r][c].t===T_NONE);
  if(cands.length){const[r,c]=cands[ri(cands.length)];const cl=G.g[r][c];
   cl.c=ri(COLORS.length);cl.a=Math.max(cl.a,.7);spawnBurst(r,c,COLORS[cl.c].hex,4)}
 }
 /* ice thaw — any frost cell orthogonally next to a cleared cell loses a layer */
 const thaw=new Set();
 for(const[r,c]of removedPts){
  const nb=[[r-1,c],[r+1,c],[r,c-1],[r,c+1]];
  for(const[rr,cc]of nb){const cl=occupied(rr,cc)?G.g[rr][cc]:null;if(cl&&cl.t===T_ICE)thaw.add(rr*100+cc)}
 }
 if(thaw.size){let melted=false;
  for(const k of thaw){const r=Math.floor(k/100),c=k%100,cl=G.g[r][c];if(!cl)continue;
   cl.hp--;if(cl.hp<=0){G.g[r][c]=null;melted=true;clearFx.push({r,c,col:"#a9e4ff",life:.5,max:.5,t:T_ICE});spawnBurst(r,c,"#cdf1ff",7)}
   else spawnBurst(r,c,"#cdf1ff",3)}
  if(melted||brokeIce)SFX.ice();
 }
 const lines=rows.length+cols.length;
 const mult=1+(combo-1)*.4+(lines-1)*.55+(pass-1)*.5;
 const gain=Math.round((removed*14+lines*90)*mult*bonusMult);
 score+=gain;
 /* floating score popup at the centroid of the cleared cells */
 if(removedPts.length){let sx=0,sy=0;for(const[r,c]of removedPts){const p=cellCenter(r,c);sx+=p.x;sy+=p.y}
  let ppx=sx/removedPts.length,ppy=sy/removedPts.length;
  for(const q of pops)if(Math.abs(q.x-ppx)<70&&Math.abs(q.y-ppy)<40)ppy=q.y+34;
  pops.push({x:ppx,y:ppy,txt:"+"+gain,life:1,max:1,col:bonusMult>1?"#ffd166":"#ffffff",big:bonusMult>1||lines>1});
  rings.push({x:sx/removedPts.length,y:sy/removedPts.length,life:.55,max:.55,col:theme.accent});}
 return{removed,gain,bomb};
}
function spawnBurst(r,c,col,n){
 if(particles.length>210)n=Math.min(n,2);
 if(particles.length>320)return;
 const p=cellCenter(r,c);
 for(let i=0;i<n;i++){const a=rnd()*6.283,s=50+rnd()*160;
  particles.push({x:p.x,y:p.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,life:.4+rnd()*.45,max:.85,r:1.5+rnd()*2.4,col})}
}
function addShake(v){shake=Math.min(20,Math.max(shake,v));shakeT=.34}
/* ---- endless hazards keep the run escalating ---- */
function endlessHazard(){
 if(movesUsed<14||movesUsed%9!==0)return;
 const free=[];for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++)if(freeCell(r,c))free.push([r,c]);
 if(free.length<18)return;
 const[r,c]=free[ri(free.length)];
 const kind=movesUsed%18===0?T_ICE:T_LOCK;
 G.g[r][c]=newCell(kind,ri(COLORS.length),kind===T_ICE?1:2);
 G.g[r][c].a=1;spawnBurst(r,c,kind===T_ICE?"#cdf1ff":"#e6e0ff",6);
}
/* ============================ GOALS ============================ */
function goalState(){
 if(!stage)return{cur:0,need:1,done:false,text:"",svg:"score",pct:0};
 if(mode==="endless"){
  const target=save.best>0?save.best+1:2000;
  return{cur:score,need:target,done:false,svg:"score",pct:Math.min(1,score/target),
   text:tf("goalScore",{n:target})};
 }
 const g=stage.goal;let cur=0,need=1,text="";
 switch(g.type){
  case "score": cur=score;need=g.n;text=tf("goalScore",{n:g.n});break;
  case "lines": cur=linesTotal;need=g.n;text=tf("goalLines",{n:g.n});break;
  case "color": cur=colorLines;need=g.n;text=tf("goalColor",{n:g.n,c:t(COLORS[g.color].key)});break;
  case "moves": cur=score;need=g.n;text=tf("goalMoves",{n:g.n,m:g.m});break;
  case "special":{const left=countSpecials();cur=specialsTotal-left;need=specialsTotal;text=t("goalSpecial");break}
  case "combo": cur=bestCombo;need=g.n;text=tf("goalCombo",{n:g.n});break;
  case "clearBoard":{cur=presetTotal-countPreset();need=presetTotal;text=t("goalClearBoard");break}
  case "collect": cur=shards;need=g.n;text=tf("goalCollect",{n:g.n});break;
 case "multi": cur=bestSingleClear;need=g.n;text=tf("goalMulti",{n:g.n});break;
 }
 return{cur:Math.min(cur,need),need,done:cur>=need,text,svg:GOAL_SVG[g.type]||"score",pct:need?Math.min(1,cur/need):0};
}
function goalDone(){return mode==="stage"&&goalState().done}
function computeStars(){
 if(mode!=="stage")return 0;
 let s=1;if(score>=stage.s2)s=2;if(score>=stage.s3)s=3;return s;
}
function checkEnd(){
 if(ended)return;
 if(mode==="stage"&&goalDone()){setTimeout(()=>{if(!ended)finish(true)},520);return}
 if(mode==="stage"&&stage.moves&&movesUsed>=stage.moves){setTimeout(()=>{if(!ended)finish(false,"moves")},420);return}
 if(!hasMove())setTimeout(()=>{if(!ended&&!hasMove())finish(false,"space")},480);
}
function finish(win,reason){
 if(ended)return;
 ended=true;running=false;drag=null;preview=null;hintCells=null;
 const stars=win?computeStars():0;
 let newBest=false;
 if(mode==="endless"){if(score>save.best){save.best=score;newBest=true}writeSave()}
 else if(win){
  if(stars>starsOf(stage.n)){save.stars[stage.n]=stars}
  writeSave();
 }
 lastResult={win,reason:reason||"",stars,newBest,score,lines:linesTotal,combo:bestCombo,moves:movesUsed,
  stageN:mode==="stage"?stage.n:0,goalText:mode==="stage"?goalState().text:""};
 try{if(typeof window!=='undefined'&&window.__prismTelemetryRunEnd)window.__prismTelemetryRunEnd(mode==="stage"?stage.n:"endless",win,reason||"")}catch(e){}
 if(win)SFX.win();else SFX.lose();
 addShake(win?6:9);
 setTimeout(()=>showResult(),480);
}
/* ============================ LAYOUT ============================ */
const FONT='"Outfit",system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans KR","Malgun Gothic","Noto Sans JP",Arial,sans-serif';
function px(n){return Math.round(n)+"px"}
/* 트랙K(2026-08-05, 3차 — Secretary 2차검토 실측 지적) — index.html 의
   --sat/--sab 는 `max(14px,var(--sa-top,env(...)))` 로 정의돼 있고 @property
   등록이 없다. 이런 커스텀 프로퍼티는 getComputedStyle().getPropertyValue() 가
   "평가된 px" 가 아니라 "토큰 문자열 그대로"(예: "max(14px,59px)") 를 돌려준다
   — parseFloat 는 그 문자열이 숫자로 시작하지 않아 NaN 이 되고, `||fallback`
   때문에 항상 폴백값만 쓰이는 게 조용히 은폐된다(실측: --sa-top:59px 주입해도
   getPropertyValue("--sat")="max(14px,59px)", parseFloat→NaN→0).
   실제 px 를 얻으려면 숨은 프로브 엘리먼트에 그 변수를 length 로 먹여
   레이아웃 엔진이 계산한 값을 읽어야 한다(그 결과는 항상 실수 px). */
let _cssLenProbe=null;
function cssLenPx(varName,fallback){
 if(!document.body)return fallback;
 if(!_cssLenProbe){
  _cssLenProbe=document.createElement("div");
  _cssLenProbe.style.cssText="position:absolute;visibility:hidden;pointer-events:none;left:-9999px;top:-9999px;width:0;height:0";
  document.body.appendChild(_cssLenProbe);
 }
 _cssLenProbe.style.height="var("+varName+")";
 const v=parseFloat(getComputedStyle(_cssLenProbe).height);
 return Number.isFinite(v)?v:fallback;
}
function resize(){
 view.w=innerWidth;view.h=innerHeight;
 view.dpr=Math.min(devicePixelRatio||1,POST?POST.dprCap():2);
 canvas.width=Math.round(view.w*view.dpr);canvas.height=Math.round(view.h*view.dpr);
 canvas.style.width=view.w+"px";canvas.style.height=view.h+"px";
 ctx.setTransform(view.dpr,0,0,view.dpr,0,0);
 layout();
}
function layout(){
 const w=view.w,h=view.h;
 view.land=w/h>1.28;
 view.short=h<700;
 const hudEl=$("hud"),subEl=$("hudSub"),toolsEl=$("tools");
 const hudH=(screen==="game")?hudEl.offsetHeight||60:0;
 subEl.style.top=px(hudH-2);
 const subH=(screen==="game")?(subEl.offsetHeight||22)+6:0;
 /* 트랙K(2026-08-05, 4차) Partner 판정으로 원복 — 옛 NaN-폴백 동작(상수 12)을
    그대로 유지한다. cssLenPx("--sab",12) 로 바꾸면 실제 px(예: 34)를 읽어와
    "정확"해지지만, 이 값이 toolsH→availH 로 들어가 «게임 보드 크기»가 바뀐다.
    보드 기하 변경은 스모 B 사고 계열과 인과가 섞이고, 헤드리스로는 검증
    불가능하다(safe-area=0 인 테스트 환경에선 max(12,0)=12 라 옛 폴백과 값이
    같아져 버그 자체가 안 잡힌다 — 32케이스가 통과한 게 그 증거다). 원 코드가
    NaN 폴백 버그인 것은 확인됐다 — 폐기가 아니라 다음 라운드로 이관.
    다음 라운드 1순위: cssLenPx("--sab",12) 로 교체 + 실기기(또는 실측
    가능한 도구)로 보드 크기 변화 확인 후 반영. 그 전까지는 상수 12 고정. */
 const sab=12;
 const compact=view.land&&h<560;
 document.body.classList.toggle("land-compact",compact);
 /* 트랙K(2026-08-05) President 지시 C: 하단 툴바(♪ soundBtn 포함)가 화면 맨
    아래에 붙어있던 걸 살짝 띄운다. 보드 사이즈 계산(availH)도 같은 만큼
    같이 올려야 겹치지 않는다 -- toolsLift 하나로 두 곳 동시 반영. */
 const toolsLift=18;
 if(!compact)toolsEl.style.bottom=px(sab+4+toolsLift);
 const toolsH=(screen==="game"&&!compact)?(toolsEl.offsetHeight||56)+sab+10+toolsLift:0;
 const toolsW=(screen==="game"&&compact)?(toolsEl.offsetWidth||70)+18:0;
 view.hudH=hudH+subH;
 const topPad=view.hudH+(view.short?6:12);
 const availH=Math.max(120,h-topPad-toolsH-(compact?26:view.short?8:14));
 const n=Math.max(G.cols,G.rows);
 if(view.land){
  const trayW=Math.min(240,Math.max(132,w*.17));
  const board=Math.max(170,Math.min(availH,w*.52,660));
  const usable=w-toolsW;
  const infoW=Math.min(250,Math.max(0,usable-board-trayW-120));
  view.infoW=(infoW>=168&&board>=330)?infoW:0;
  const groupW=board+trayW+26+(view.infoW?view.infoW+26:0);
  const gx=toolsW+(usable-groupW)/2;
  const bx0=gx+(view.infoW?view.infoW+26:0);
  view.cell=board/n;view.bw=G.cols*view.cell;view.bh=G.rows*view.cell;
  view.bx=bx0+(board-view.bw)/2;view.by=topPad+(availH-view.bh)/2;
  view.infoRect=view.infoW?{x:gx,y:view.by,w:view.infoW,h:view.bh}:null;
  view.trayRects=[];
  const th=Math.min(196,(view.bh-16)/3),ty=view.by+(view.bh-(th*3+16))/2;
  for(let i=0;i<3;i++)view.trayRects.push({x:bx0+board+26,y:ty+i*(th+8),w:trayW,h:th});
 }else{
  view.infoW=0;view.infoRect=null;
  const margin=Math.max(9,w*.032);
  const gapBT=view.short?9:14;
  let board=Math.min(w-margin*2,availH*.66,600);
  let trayH=Math.max(66,Math.min(148,availH-board-gapBT));
  if(trayH<66){trayH=66;board=Math.max(140,availH-trayH-gapBT)}
  const groupH=board+gapBT+trayH;
  const top=topPad+Math.max(0,(availH-groupH)/2);
  view.cell=board/n;view.bw=G.cols*view.cell;view.bh=G.rows*view.cell;
  view.bx=(w-view.bw)/2;view.by=top+(board-view.bh)/2;
  const trayTop=Math.min(h-toolsH-trayH-2,top+board+gapBT);
  const gap=Math.max(6,w*.02),bw=(w-margin*2-gap*2)/3;
  view.trayRects=[];
  for(let i=0;i<3;i++)view.trayRects.push({x:margin+i*(bw+gap),y:trayTop,w:bw,h:trayH});
 }
 view.trayCell=view.cell;
}
function cellCenter(r,c){return{x:view.bx+(c+.5)*view.cell,y:view.by+(r+.5)*view.cell}}
addEventListener("resize",()=>{resize();renderStageList();syncLangPos()});
addEventListener("orientationchange",()=>setTimeout(()=>{resize();renderStageList();syncLangPos()},120));
/* ============================ DRAW HELPERS ============================ */
function rr(x,y,w,h,r){const rad=Math.max(0,Math.min(r,w/2,h/2));ctx.beginPath();
 if(ctx.roundRect)ctx.roundRect(x,y,w,h,rad);
 else{ctx.moveTo(x+rad,y);ctx.arcTo(x+w,y,x+w,y+h,rad);ctx.arcTo(x+w,y+h,x,y+h,rad);ctx.arcTo(x,y+h,x,y,rad);ctx.arcTo(x,y,x+w,y,rad);ctx.closePath()}}
function hexa(hex,a){const v=parseInt(hex.slice(1),16);return"rgba("+(v>>16&255)+","+(v>>8&255)+","+(v&255)+","+a+")"}
const gemCache=new Map();
/* 유리 타일 스프라이트(크기·색·테마·dpr 별 1회 래스터, 이후 drawImage 만).
   층: ① 몸통 — 위-왼쪽 lit → 본색 → 아래-오른쪽 deep (블룸 문턱 .70 아래: 면은 안 번진다)
       ② 내부 광 — 중심 아래 라디얼(같은 색상족, 가산 아님)
       ③ 베벨 — 위/왼 1px 밝은 모서리, 아래/오른 어두운 모서리
       ④ 경계 글로우 — 본색 1.2px 림(문턱 위 → 블룸이 «가장자리»만 태운다)
       ⑤ 컷 facet — 색마다 다른 하이라이트 모양(색약 보조 단서) */
function gemSprite(colorIdx,size){
 const S=Math.max(6,Math.round(size/2)*2),key=colorIdx+"|"+S+"|"+theme.deep+"|"+view.dpr;
 let sp=gemCache.get(key);
 if(sp)return sp;
 if(gemCache.size>90)gemCache.clear();
 const col=COLORS[colorIdx]||COLORS[0],d=view.dpr;
 const pad=Math.max(3,Math.round(S*.26)),W=S+pad*2;
 const cv=document.createElement("canvas");
 cv.width=Math.round(W*d);cv.height=Math.round(W*d);
 const c2=cv.getContext("2d");c2.setTransform(d,0,0,d,0,0);
 const inn=S-Math.max(1.5,S*.07)*2,gx=pad+(S-inn)/2,gy=gx,dw=inn,rad=dw*.24;
 const path=()=>{c2.beginPath();if(c2.roundRect)c2.roundRect(gx,gy,dw,dw,rad);
  else{c2.moveTo(gx+rad,gy);c2.arcTo(gx+dw,gy,gx+dw,gy+dw,rad);c2.arcTo(gx+dw,gy+dw,gx,gy+dw,rad);c2.arcTo(gx,gy+dw,gx,gy,rad);c2.arcTo(gx,gy,gx+dw,gy,rad);c2.closePath()}};
 /* ① 몸통 + 부드러운 드롭섀도(스프라이트 안에서 1회) */
 const g=c2.createLinearGradient(gx,gy,gx+dw,gy+dw);
 g.addColorStop(0,col.lit);g.addColorStop(.22,col.hex);g.addColorStop(.72,hexa(col.hex,.92));g.addColorStop(1,theme.deep);
 c2.shadowColor="rgba(0,0,0,.42)";c2.shadowBlur=S*.16;c2.shadowOffsetY=S*.06;
 c2.fillStyle=g;path();c2.fill();c2.shadowBlur=0;c2.shadowOffsetY=0;
 /* ② 내부 광 */
 c2.save();path();c2.clip();
 const ig=c2.createRadialGradient(gx+dw*.5,gy+dw*.78,dw*.05,gx+dw*.5,gy+dw*.62,dw*.7);
 ig.addColorStop(0,hexa(col.lit,.42));ig.addColorStop(.55,hexa(col.lit,.08));ig.addColorStop(1,"rgba(0,0,0,0)");
 c2.fillStyle=ig;c2.fillRect(gx,gy,dw,dw);
 /* ③ 베벨 */
 c2.strokeStyle="rgba(255,255,255,.55)";c2.lineWidth=Math.max(1,S*.05);
 c2.beginPath();c2.moveTo(gx+rad*.6,gy+dw-rad*.4);c2.lineTo(gx+rad*.6,gy+rad*.6);c2.lineTo(gx+dw-rad*.4,gy+rad*.6);c2.stroke();
 c2.strokeStyle="rgba(0,0,0,.34)";
 c2.beginPath();c2.moveTo(gx+rad*.6,gy+dw-rad*.6);c2.lineTo(gx+dw-rad*.6,gy+dw-rad*.6);c2.lineTo(gx+dw-rad*.6,gy+rad*.6);c2.stroke();
 /* ⑤ 컷 facet(색약 보조 단서) */
 c2.fillStyle="rgba(255,255,255,.26)";c2.strokeStyle="rgba(255,255,255,.26)";
 if(col.facet==="bar"){c2.beginPath();c2.moveTo(gx+dw*.18,gy+dw*.22);c2.lineTo(gx+dw*.62,gy+dw*.16);c2.lineTo(gx+dw*.4,gy+dw*.3);c2.closePath();c2.fill()}
 else if(col.facet==="dot"){c2.beginPath();c2.arc(gx+dw*.32,gy+dw*.3,dw*.11,0,6.283);c2.fill()}
 else if(col.facet==="band"){c2.fillRect(gx+dw*.16,gy+dw*.2,dw*.6,dw*.11)}
 else if(col.facet==="tri"){c2.beginPath();c2.moveTo(gx+dw*.2,gy+dw*.4);c2.lineTo(gx+dw*.44,gy+dw*.14);c2.lineTo(gx+dw*.62,gy+dw*.3);c2.closePath();c2.fill()}
 else{c2.lineWidth=Math.max(1,dw*.06);c2.beginPath();c2.moveTo(gx+dw*.16,gy+dw*.34);c2.lineTo(gx+dw*.4,gy+dw*.14);c2.moveTo(gx+dw*.32,gy+dw*.46);c2.lineTo(gx+dw*.62,gy+dw*.18);c2.stroke()}
 c2.restore();
 /* ④ 경계 글로우 림 */
 c2.strokeStyle=hexa(col.lit,.85);c2.lineWidth=Math.max(1,S*.028);path();c2.stroke();
 sp={cv,W,S};gemCache.set(key,sp);return sp;
}
function drawGem(x,y,s,colorIdx,alpha,scale,sy){
 const sp=gemSprite(colorIdx,s),sc=(scale===undefined?1:scale)*(s/sp.S),scy=(sy===undefined?sc:sy*(s/sp.S));
 const cx=x+s/2,cy=y+s/2,w=sp.W*sc,h=sp.W*scy;
 const a=alpha===undefined?1:alpha;
 if(a!==1){ctx.save();ctx.globalAlpha=a;ctx.drawImage(sp.cv,cx-w/2,cy-h/2,w,h);ctx.restore()}
 else ctx.drawImage(sp.cv,cx-w/2,cy-h/2,w,h);
}
function drawSpecialMark(x,y,s,cell){
 const cx=x+s/2,cy=y+s/2;ctx.save();ctx.textAlign="center";ctx.textBaseline="middle";
 switch(cell.t){
  case T_WALL:{
   ctx.globalAlpha=1;const g=ctx.createLinearGradient(x,y,x+s,y+s);
   g.addColorStop(0,"#3e3b55");g.addColorStop(1,"#1c1a30");
   ctx.fillStyle=g;rr(x+s*.06,y+s*.06,s*.88,s*.88,s*.16);ctx.fill();
   ctx.strokeStyle="rgba(255,255,255,.12)";ctx.lineWidth=Math.max(1,s*.03);ctx.stroke();
   ctx.save();rr(x+s*.06,y+s*.06,s*.88,s*.88,s*.16);ctx.clip();
   ctx.strokeStyle="rgba(255,255,255,.08)";ctx.lineWidth=Math.max(1,s*.05);
   for(let i=-2;i<4;i++){ctx.beginPath();ctx.moveTo(x+i*s*.34,y);ctx.lineTo(x+i*s*.34+s,y+s);ctx.stroke()}
   ctx.restore();break}
  case T_ICE:{
   ctx.globalAlpha=.95;const g=ctx.createLinearGradient(x,y,x+s,y+s);
   g.addColorStop(0,"rgba(200,236,255,.8)");g.addColorStop(1,"rgba(88,156,204,.62)");
   ctx.fillStyle=g;rr(x+s*.08,y+s*.08,s*.84,s*.84,s*.2);ctx.fill();
   ctx.strokeStyle="rgba(255,255,255,.7)";ctx.lineWidth=Math.max(1,s*.03);ctx.stroke();
   ctx.strokeStyle="rgba(255,255,255,.55)";ctx.lineWidth=Math.max(1,s*.045);
   ctx.beginPath();ctx.moveTo(cx-s*.2,cy);ctx.lineTo(cx+s*.2,cy);
   ctx.moveTo(cx,cy-s*.2);ctx.lineTo(cx,cy+s*.2);
   ctx.moveTo(cx-s*.14,cy-s*.14);ctx.lineTo(cx+s*.14,cy+s*.14);
   ctx.moveTo(cx+s*.14,cy-s*.14);ctx.lineTo(cx-s*.14,cy+s*.14);ctx.stroke();
   if(cell.hp>1){ctx.fillStyle="#0b1524";ctx.font="700 "+Math.round(s*.3)+"px "+FONT;ctx.fillText(String(cell.hp),cx,cy+s*.01)}
   break}
  case T_LOCK:{
   ctx.globalAlpha=.82;ctx.fillStyle="rgba(12,10,28,.62)";rr(x+s*.1,y+s*.1,s*.8,s*.8,s*.2);ctx.fill();
   ctx.globalAlpha=1;ctx.strokeStyle="rgba(232,228,255,.8)";ctx.lineWidth=Math.max(1.2,s*.055);
   const rw=s*.3,rh=s*.24;
   ctx.strokeRect(cx-rw/2,cy-rh*.1,rw,rh);
   ctx.beginPath();ctx.arc(cx,cy-rh*.1,rw*.32,Math.PI,0);ctx.stroke();
   ctx.fillStyle="#d8d2f2";ctx.font="700 "+Math.round(s*.26)+"px "+FONT;
   ctx.fillText(String(cell.hp),cx+s*.26,cy-s*.24);break}
  case T_BOMB:{
   const pulse=.5+.5*Math.sin(bgT*5);
   ctx.globalAlpha=.9;ctx.fillStyle="rgba(14,8,20,.66)";rr(x+s*.12,y+s*.12,s*.76,s*.76,s*.34);ctx.fill();
   ctx.globalAlpha=1;ctx.strokeStyle="rgba(255,150,110,"+(.55+pulse*.45)+")";ctx.lineWidth=Math.max(1.4,s*.06);
   ctx.beginPath();ctx.arc(cx,cy,s*.24,0,6.283);ctx.stroke();
   drawVectorGlyph(ctx,"burst8",cx,cy+s*.02,s*.17,"#ffd6bd");break}
  case T_BONUS:{
   ctx.globalAlpha=1;ctx.strokeStyle="rgba(255,209,102,.95)";ctx.lineWidth=Math.max(1.4,s*.06);
   rr(x+s*.13,y+s*.13,s*.74,s*.74,s*.2);ctx.stroke();
   ctx.fillStyle="#f4e6bf";ctx.font="700 "+Math.round(s*.3)+"px "+FONT;ctx.fillText("\u00d72",cx,cy+s*.02);break}
  case T_PAINT:{
   ctx.globalAlpha=1;ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=Math.max(1.2,s*.045);
   ctx.beginPath();ctx.arc(cx,cy,s*.24,0,6.283);ctx.stroke();
   ctx.beginPath();ctx.arc(cx,cy,s*.12,0,6.283);ctx.stroke();
   ctx.beginPath();ctx.moveTo(cx-s*.3,cy);ctx.lineTo(cx+s*.3,cy);ctx.stroke();break}
  case T_STAR:{
   const tw=.6+.4*Math.sin(bgT*4+cell.c);
   ctx.globalAlpha=1;ctx.fillStyle="rgba(255,255,255,"+(.7+tw*.3)+")";
   ctx.shadowColor="#ffffff";ctx.shadowBlur=glow(s*.3);
   ctx.beginPath();
   for(let i=0;i<8;i++){const a=i*Math.PI/4,rr0=i%2?s*.1:s*.27;
    const px0=cx+Math.cos(a-Math.PI/2)*rr0,py0=cy+Math.sin(a-Math.PI/2)*rr0;
    i?ctx.lineTo(px0,py0):ctx.moveTo(px0,py0)}
   ctx.closePath();ctx.fill();ctx.shadowBlur=0;break}
 }
 ctx.restore();
}
function drawTile(x,y,s,cell,alpha){
 if(cell.t===T_WALL||cell.t===T_ICE){drawSpecialMark(x,y,s,cell);return}
 /* 배치 스쿼시: 착지 순간 옆으로 눌렸다가(+16%/−10%) 되돌아온다. cell.a 는 update() 가 1→0 으로 줄인다. */
 const a=cell.a>0?cell.a:0,sq=Math.sin(Math.min(1,a)*Math.PI);
 drawGem(x,y,s,cell.c,alpha,1+sq*.16,1-sq*.10);
 if(cell.t!==T_NONE)drawSpecialMark(x,y,s,cell);
}
/* ---- ambient background (also used behind the menus) ---- */
/* 배경 3층: ① 정적 캐시(라디얼 그라데이션·큰 프리즘 파편 실루엣·도트 그리드·비네트, 테마×크기당 1회)
   ② 굴절 광원 3개 — 1/4 해상도 «스프라이트 3장»을 1회 래스터, 매 프레임은 drawImage 3회(그라데이션 생성 0)
   ③ 떠다니는 폴리오미노 11개 — 모양×색×크기별 스프라이트 캐시, 매 프레임 회전 drawImage.
   프레임당 fill/stroke 호출이 라이브 ≈60회 → drawImage ≈15회. */
const AMB=[];
for(let i=0;i<11;i++)AMB.push({si:i%SHAPES.length,x:Math.random(),y:Math.random(),
 sp:.006+Math.random()*.016,rot:Math.random()*6.28,rs:(Math.random()-.5)*.3,sc:.5+Math.random()*.9,col:i%COLORS.length});
let bgCv=null,bgKey="",beamCv=null,beamCtx=null;
const BEAMS=[null,null,null];let beamKey="";
const ambCache=new Map();
function ambSprite(si,col,u){
 const U=Math.max(4,Math.round(u)),key=si+"|"+col+"|"+U+"|"+view.dpr;
 let sp=ambCache.get(key);if(sp)return sp;
 if(ambCache.size>60)ambCache.clear();
 const cells=SHAPES[si].vars[0],bd=bounds(cells),d=view.dpr,W=Math.max(bd.w,bd.h)*U+4;
 const cv=document.createElement("canvas");cv.width=Math.round(W*d);cv.height=Math.round(W*d);
 const c2=cv.getContext("2d");c2.setTransform(d,0,0,d,0,0);
 c2.fillStyle=hexa(COLORS[col].hex,.5);
 for(const[cx0,cy0]of cells){const x=W/2+(cx0-bd.w/2)*U,y=W/2+(cy0-bd.h/2)*U;
  c2.beginPath();if(c2.roundRect)c2.roundRect(x,y,U*.86,U*.86,U*.22);else c2.rect(x,y,U*.86,U*.86);c2.fill()}
 sp={cv,W};ambCache.set(key,sp);return sp;
}
function ensureBgCache(){
 const w=Math.round(view.w),h=Math.round(view.h);
 const key=theme.id+"|"+w+"x"+h+"|"+view.dpr;
 if(key===bgKey&&bgCv)return;
 bgKey=key;
 const d=view.dpr;
 bgCv=document.createElement("canvas");bgCv.width=Math.round(w*d);bgCv.height=Math.round(h*d);
 const c2=bgCv.getContext("2d");c2.setTransform(d,0,0,d,0,0);
 const g=c2.createRadialGradient(w*.5,h*.26,20,w*.5,h*.46,Math.max(w,h)*.88);
 g.addColorStop(0,theme.bg0);g.addColorStop(.48,theme.bg1);g.addColorStop(1,theme.bg2);
 c2.fillStyle=g;c2.fillRect(0,0,w,h);
 /* 큰 프리즘 파편 실루엣(원경) — 아주 낮은 알파, 테마 grid/glow 색. 깊이의 첫 층. */
 const shards=[[.12,.08,.62,.95,.30],[.55,.02,.98,.55,.26],[.02,.55,.42,.98,.22],[.62,.62,1.02,1.04,.24]];
 for(let i=0;i<shards.length;i++){const s=shards[i];
  const lg=c2.createLinearGradient(s[0]*w,s[1]*h,s[2]*w,s[3]*h);
  lg.addColorStop(0,hexa(i%2?theme.glow:theme.grid,.075));lg.addColorStop(1,hexa(theme.bg2,0));
  c2.fillStyle=lg;c2.beginPath();
  c2.moveTo(s[0]*w,s[1]*h);c2.lineTo(s[2]*w,s[1]*h+(s[3]-s[1])*h*s[4]);c2.lineTo(s[0]*w+(s[2]-s[0])*w*.55,s[3]*h);c2.closePath();c2.fill()}
 const step=Math.max(38,Math.min(w,h)/12);
 c2.fillStyle=hexa(theme.grid,.07);
 for(let x=step*.5;x<w;x+=step)for(let y=step*.5;y<h;y+=step){
  c2.beginPath();c2.arc(x,y,1.2,0,6.283);c2.fill()}
 const vg=c2.createRadialGradient(w*.5,h*.5,Math.min(w,h)*.3,w*.5,h*.5,Math.max(w,h)*.8);
 vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.55)");
 c2.fillStyle=vg;c2.fillRect(0,0,w,h);
 const bw=Math.max(60,Math.round(w/4)),bh=Math.max(60,Math.round(h/4));
 if(!beamCv){beamCv=document.createElement("canvas")}
 beamCv.width=bw;beamCv.height=bh;
 beamCtx=beamCv.getContext("2d");
 /* 광원 스프라이트 3장(테마별 1회) */
 const bk=theme.id+"|"+bw+"x"+bh;
 if(beamKey!==bk){beamKey=bk;
  for(let i=0;i<3;i++){const R=Math.round(Math.max(bw,bh)*.42);
   const cv=BEAMS[i]||document.createElement("canvas");cv.width=R*2;cv.height=R*2;
   const o=cv.getContext("2d"),lg=o.createRadialGradient(R,R,0,R,R,R);
   const c=[theme.accent,theme.glow,theme.grid][i];
   lg.addColorStop(0,hexa(c,.22));lg.addColorStop(.6,hexa(c,.06));lg.addColorStop(1,hexa(c,0));
   o.clearRect(0,0,R*2,R*2);o.fillStyle=lg;o.fillRect(0,0,R*2,R*2);BEAMS[i]=cv}}
}
function drawBackground(){
 const w=view.w,h=view.h,tt=bgT;
 ensureBgCache();
 ctx.drawImage(bgCv,0,0,w,h);
 /* 굴절 광원 — 1/4 해상도에서 스프라이트 3장을 움직여 가산, 확대해 덮는다 */
 const bw=beamCv.width,bh=beamCv.height,c2=beamCtx;
 c2.clearRect(0,0,bw,bh);
 c2.globalCompositeOperation="lighter";
 for(let i=0;i<3;i++){
  const a=tt*.06+i*2.1,cx=bw*.5+Math.cos(a)*bw*.28,cy=bh*.34+Math.sin(a*.8)*bh*.12;
  const sc=.82+.18*Math.sin(tt*.4+i),cv=BEAMS[i],R=cv.width/2*sc;
  c2.drawImage(cv,cx-R,cy-R,R*2,R*2);
 }
 c2.globalCompositeOperation="source-over";
 ctx.save();ctx.globalAlpha=.6;ctx.drawImage(beamCv,0,0,w,h);ctx.restore();
 /* 떠다니는 폴리오미노 실루엣(스프라이트) */
 const unit=Math.max(9,Math.min(w,h)*.024);
 ctx.save();ctx.globalAlpha=.13;
 for(const b of AMB){
  b.y-=b.sp*.0035*vfxStep;if(b.y<-.2){b.y=1.2;b.x=Math.random()}
  const sp=ambSprite(b.si,b.col,unit*b.sc);
  ctx.setTransform(view.dpr,0,0,view.dpr,0,0);
  ctx.translate(b.x*w,b.y*h);ctx.rotate(b.rot+tt*b.rs*.12);
  ctx.drawImage(sp.cv,-sp.W/2,-sp.W/2,sp.W,sp.W);
 }
 ctx.restore();
}
/* ── 신규 시각 효과 풀(런타임 할당 0) ── */
const SWN=24,SW={dir:new Uint8Array(SWN),idx:new Int16Array(SWN),t:new Float32Array(SWN),col:new Array(SWN).fill("")};let swN=0;
const SPN=240,SP={x:new Float32Array(SPN),y:new Float32Array(SPN),vx:new Float32Array(SPN),vy:new Float32Array(SPN),life:new Float32Array(SPN),max:new Float32Array(SPN),sz:new Float32Array(SPN),kind:new Uint8Array(SPN),rot:new Float32Array(SPN),col:new Array(SPN).fill("")};let spN=0;
const PRN=12,PR={x:new Float32Array(PRN),y:new Float32Array(PRN),life:new Float32Array(PRN),col:new Array(PRN).fill("")};let prN=0;
let vfxStep=1,vLast=0,vAcc=0,frameNo=0,lastScore=0,punchT=0,punchFlip=0,resultBurst=0;
const seenFx=new WeakSet(),seenCell=new WeakSet();
function spawnSweep(dir,idx,col){if(swN<SWN){const k=swN++;SW.dir[k]=dir;SW.idx[k]=idx;SW.t[k]=0;SW.col[k]=col}}
function spawnSpark(x,y,vx,vy,col,kind){if(spN<SPN){const k=spN++;SP.x[k]=x;SP.y[k]=y;SP.vx[k]=vx;SP.vy[k]=vy;SP.kind[k]=kind;
 SP.max[k]=kind?(.35+vr()*.4):(.18+vr()*.22);SP.life[k]=SP.max[k];SP.sz[k]=kind?(2+vr()*3):(1.2+vr());SP.rot[k]=vr()*6.283;SP.col[k]=col}}
function spawnPlaceRing(x,y,col){if(prN<PRN){const k=prN++;PR.x[k]=x;PR.y[k]=y;PR.life[k]=1;PR.col[k]=col}}
/* 로직이 만든 사건을 «관찰»해서 새 이펙트를 붙인다(applyClear/place 는 무접촉).
   clearFx 새 항목 → 같은 줄에 4개 이상이면 그 줄에 광 스윕 + 파편·스파크. cell.a 새로 1 → 배치 리플. */
function observeEvents(){
 if(screen!=="game")return;
 const rows=new Map(),cols=new Map();let any=false;
 for(const f of clearFx){if(seenFx.has(f))continue;seenFx.add(f);any=true;
  rows.set(f.r,(rows.get(f.r)||0)+1);cols.set(f.c,(cols.get(f.c)||0)+1);
  const p=cellCenter(f.r,f.c),col=f.col;
  for(let i=0;i<2;i++){const a=vr()*6.283,s=90+vr()*190;spawnSpark(p.x,p.y,Math.cos(a)*s,Math.sin(a)*s-40,col,0)}
  spawnSpark(p.x,p.y,(vr()-.5)*120,-60-vr()*120,col,1);
 }
 if(any){
  const needR=Math.max(4,Math.floor(G.cols*.7)),needC=Math.max(4,Math.floor(G.rows*.7));
  for(const[r,n]of rows)if(n>=needR)spawnSweep(0,r,theme.accent);
  for(const[c,n]of cols)if(n>=needC)spawnSweep(1,c,theme.accent);
 }
 if(G.g){let sx=0,sy=0,n=0,col=null;
  for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++){const cl=G.g[r][c];
   if(cl&&cl.a>=.6&&!seenCell.has(cl)){seenCell.add(cl);if(cl.t===T_NONE&&!cl.p){const p=cellCenter(r,c);sx+=p.x;sy+=p.y;n++;col=COLORS[cl.c].lit}}}
  if(n)spawnPlaceRing(sx/n,sy/n,col||"#ffffff");
 }
 if(score>lastScore&&running){punchT=1;punchFlip^=1;const el=$("scoreVal");if(el){el.classList.remove("punch","punch2");el.classList.add(punchFlip?"punch":"punch2")}}
 lastScore=score;
}
function stepVfx(dt){
 for(let i=swN-1;i>=0;i--){SW.t[i]+=dt/.34;if(SW.t[i]>=1){const l=--swN;if(i!==l){SW.dir[i]=SW.dir[l];SW.idx[i]=SW.idx[l];SW.t[i]=SW.t[l];SW.col[i]=SW.col[l]}}}
 for(let i=spN-1;i>=0;i--){SP.life[i]-=dt;
  if(SP.life[i]<=0){const l=--spN;if(i!==l){SP.x[i]=SP.x[l];SP.y[i]=SP.y[l];SP.vx[i]=SP.vx[l];SP.vy[i]=SP.vy[l];SP.life[i]=SP.life[l];SP.max[i]=SP.max[l];SP.sz[i]=SP.sz[l];SP.kind[i]=SP.kind[l];SP.rot[i]=SP.rot[l];SP.col[i]=SP.col[l]}continue}
  SP.x[i]+=SP.vx[i]*dt;SP.y[i]+=SP.vy[i]*dt;SP.vx[i]*=.975;SP.vy[i]=SP.vy[i]*.975+(SP.kind[i]?420:160)*dt;SP.rot[i]+=dt*6}
 for(let i=prN-1;i>=0;i--){PR.life[i]-=dt*2.6;if(PR.life[i]<=0){const l=--prN;if(i!==l){PR.x[i]=PR.x[l];PR.y[i]=PR.y[l];PR.life[i]=PR.life[l];PR.col[i]=PR.col[l]}}}
 if(punchT>0)punchT=Math.max(0,punchT-dt*4);
 if(resultBurst>0)resultBurst=Math.max(0,resultBurst-dt);
}
function fxActive(){
 if(screen!=="game")return false;
 if(drag||preview||particles.length||clearFx.length||rings.length||pops.length||swN||spN||prN||shakeT>0||bannerT>0||hintT>0||punchT>0)return true;
 const now=performance.now();
 for(let i=0;i<3;i++){const p=pieces[i];if(p&&now-p.born<260)return true}
 if(G.g)for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++){const cl=G.g[r][c];if(cl&&cl.a>0)return true}
 return false;
}
/* ---- board ---- */
function completingLines(){
 const rows=new Set(),cols=new Set();
 if(!preview||!pieces[preview.slot])return{rows,cols};
 const p=pieces[preview.slot];if(!fits(p,preview.r,preview.c))return{rows,cols};
 const marks=new Set();
 for(const[x,y]of pcells(p))marks.add((preview.r+y)*100+(preview.c+x));
 for(let r=0;r<G.rows;r++){let any=false,ok=true;
  for(let c=0;c<G.cols;c++){if(!G.mask[r][c])continue;any=true;
   if(!isFilled(r,c)&&!marks.has(r*100+c)){ok=false;break}}
  if(any&&ok)rows.add(r)}
 for(let c=0;c<G.cols;c++){let any=false,ok=true;
  for(let r=0;r<G.rows;r++){if(!G.mask[r][c])continue;any=true;
   if(!isFilled(r,c)&&!marks.has(r*100+c)){ok=false;break}}
  if(any&&ok)cols.add(c)}
 return{rows,cols};
}
let plateCv=null,plateKey="";
/* 보드 판 + 빈 칸 격자 + 구멍을 테마×기하×dpr 당 1회 래스터. 매 프레임은 drawImage 1회. */
function boardPlate(){
 const pad=Math.max(7,view.cell*.2),key=theme.id+"|"+G.cols+"x"+G.rows+"|"+view.cell.toFixed(2)+"|"+view.bx.toFixed(1)+","+view.by.toFixed(1)+"|"+view.dpr+"|"+bgKey;
 if(key===plateKey&&plateCv)return{cv:plateCv,pad};
 plateKey=key;
 const d=view.dpr,W=view.bw+pad*2+24,H=view.bh+pad*2+24,ox=view.bx-pad-12,oy=view.by-pad-12;
 plateCv=plateCv||document.createElement("canvas");plateCv.width=Math.round(W*d);plateCv.height=Math.round(H*d);
 const o=plateCv.getContext("2d");o.setTransform(d,0,0,d,-ox*d,-oy*d);o.clearRect(ox,oy,W,H);
 const R=(x,y,w,h,r)=>{const rad=Math.max(0,Math.min(r,w/2,h/2));o.beginPath();if(o.roundRect)o.roundRect(x,y,w,h,rad);else o.rect(x,y,w,h)};
 /* 판: 그림자 → 몸통(위 밝고 아래 어두운 유리판) → 헤어라인 림(위쪽만 밝게) */
 o.shadowColor="rgba(0,0,0,.5)";o.shadowBlur=18;o.shadowOffsetY=8;
 const pg=o.createLinearGradient(0,view.by-pad,0,view.by+view.bh+pad);
 pg.addColorStop(0,hexa(theme.panel,.92));pg.addColorStop(1,hexa(theme.bg2,.94));
 o.fillStyle=pg;R(view.bx-pad,view.by-pad,view.bw+pad*2,view.bh+pad*2,pad*1.7);o.fill();
 o.shadowBlur=0;o.shadowOffsetY=0;
 const rim=o.createLinearGradient(0,view.by-pad,0,view.by+view.bh+pad);
 rim.addColorStop(0,hexa(theme.accent,.42));rim.addColorStop(.5,hexa(theme.accent,.12));rim.addColorStop(1,hexa(theme.accent,.2));
 o.strokeStyle=rim;o.lineWidth=1.4;R(view.bx-pad,view.by-pad,view.bw+pad*2,view.bh+pad*2,pad*1.7);o.stroke();
 for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++){
  const x=view.bx+c*view.cell,y=view.by+r*view.cell,s=view.cell;
  if(!G.mask[r][c]){
   if(bgCv){o.save();R(x+1,y+1,s-2,s-2,s*.18);o.clip();o.drawImage(bgCv,x*d,y*d,s*d,s*d,x,y,s,s);o.restore();
    o.strokeStyle="rgba(0,0,0,.5)";o.lineWidth=1.4;R(x+1,y+1,s-2,s-2,s*.18);o.stroke()}
   else{o.fillStyle="rgba(0,0,0,.5)";R(x+1,y+1,s-2,s-2,s*.18);o.fill()}
   continue}
  o.fillStyle=(r+c)%2?"rgba(255,255,255,.03)":hexa(theme.grid,.045);
  R(x+s*.07,y+s*.07,s*.86,s*.86,s*.2);o.fill();
  o.strokeStyle=hexa(theme.grid,.09);o.lineWidth=1;o.stroke();
 }
 return{cv:plateCv,pad};
}
function drawBoard(){
 const {cv,pad}=boardPlate(),d=view.dpr;
 ctx.drawImage(cv,view.bx-pad-12,view.by-pad-12,cv.width/d,cv.height/d);
 const comp=completingLines();
 /* 완성 예정 줄 — 빈 칸에 accent 채움, 찬 칸엔 얇은 덮개 */
 for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++){
  if(!G.mask[r][c])continue;
  const hl=comp.rows.has(r)||comp.cols.has(c);
  const x=view.bx+c*view.cell,y=view.by+r*view.cell,s=view.cell;
  const cell=G.g[r][c];
  if(!cell){
   if(hl){ctx.fillStyle=hexa(theme.accent,.18);rr(x+s*.07,y+s*.07,s*.86,s*.86,s*.2);ctx.fill();
    ctx.strokeStyle=hexa(theme.accent,.5);ctx.lineWidth=1.4;ctx.stroke()}
  }else{
   drawTile(x,y,s,cell,1);
   if(hl){ctx.save();ctx.globalAlpha=.28;ctx.fillStyle=theme.accent;rr(x+1,y+1,s-2,s-2,s*.22);ctx.fill();ctx.restore()}
  }
 }
 /* hint pulse */
 if(hintCells&&hintT>0){
  const a=.4+.45*Math.sin(bgT*7);
  ctx.save();ctx.strokeStyle=hexa("#ffd166",a);ctx.lineWidth=Math.max(2,view.cell*.09);
  ctx.shadowColor="#ffd166";ctx.shadowBlur=glow(14);
  for(const[r,c]of hintCells){rr(view.bx+c*view.cell+2,view.by+r*view.cell+2,view.cell-4,view.cell-4,view.cell*.2);ctx.stroke()}
  ctx.restore();
 }
 /* ghost preview */
 if(preview&&pieces[preview.slot]){
  const p=pieces[preview.slot],ok=fits(p,preview.r,preview.c);
  for(const[x,y]of pcells(p)){
   const r=preview.r+y,c=preview.c+x;
   if(!inb(r,c))continue;
   const px0=view.bx+c*view.cell,py0=view.by+r*view.cell,s=view.cell;
   if(ok){
    ctx.save();ctx.globalAlpha=.55;drawGem(px0,py0,s,p.color,.62,.94);ctx.restore();
    ctx.strokeStyle=hexa(theme.accent,.85);ctx.lineWidth=Math.max(1.6,s*.055);
    rr(px0+2,py0+2,s-4,s-4,s*.2);ctx.stroke();
   }else{
    ctx.fillStyle="rgba(255,90,120,.26)";rr(px0+2,py0+2,s-4,s-4,s*.2);ctx.fill();
    ctx.strokeStyle="rgba(255,110,140,.7)";ctx.lineWidth=1.6;ctx.stroke();
   }
  }
 }
 /* keyboard cursor */
 if(running&&!drag&&pieces[selected]&&kbActive){
  ctx.save();ctx.strokeStyle=hexa("#ffd166",.8);ctx.lineWidth=2;ctx.setLineDash([5,4]);
  for(const[x,y]of pcells(pieces[selected])){const r=cursor.r+y,c=cursor.c+x;
   if(!inb(r,c))continue;
   rr(view.bx+c*view.cell+3,view.by+r*view.cell+3,view.cell-6,view.cell-6,view.cell*.18);ctx.stroke()}
  ctx.restore();
 }
}
function drawTray(){
 view.trayRects.forEach((rect,i)=>{
  const p=pieces[i],active=i===selected&&!!p;
  ctx.save();
  rr(rect.x,rect.y,rect.w,rect.h,Math.min(18,rect.h*.22));
  ctx.fillStyle=active?hexa(theme.accent,.10):"rgba(255,255,255,.04)";ctx.fill();
  ctx.strokeStyle=active?hexa(theme.accent,.7):"rgba(210,220,255,.11)";ctx.lineWidth=active?1.8:1.2;ctx.stroke();
  ctx.restore();
  if(!p){
   ctx.save();ctx.globalAlpha=.16;ctx.strokeStyle="#ffffff";ctx.lineWidth=1.5;ctx.setLineDash([4,5]);
   const u=Math.min(rect.w,rect.h)*.3;
   rr(rect.x+rect.w/2-u/2,rect.y+rect.h/2-u/2,u,u,u*.26);ctx.stroke();ctx.restore();return}
  const cells=pcells(p),b=bounds(cells);
  const unit=Math.min((rect.w-16)/Math.max(b.w,1),(rect.h-16)/Math.max(b.h,1),view.cell*.8);
  const ox=rect.x+(rect.w-b.w*unit)/2,oy=rect.y+(rect.h-b.h*unit)/2;
  const grow=Math.min(1,(performance.now()-p.born)/260);
  const a=drag&&drag.slot===i?.2:1;
  ctx.save();
  if(grow<1){const k=1.6,g1=grow-1,sc=.55+.45*(1+(k+1)*g1*g1*g1+k*g1*g1);
   ctx.translate(ox+b.w*unit/2,oy+b.h*unit/2);ctx.scale(sc,sc);ctx.translate(-(ox+b.w*unit/2),-(oy+b.h*unit/2))}
  for(const[x,y]of cells)drawGem(ox+x*unit,oy+y*unit,unit,p.color,a,1);
  ctx.restore();
 });
}
function drawDrag(){
 if(!drag||!pieces[drag.slot])return;
 const p=pieces[drag.slot],cells=pcells(p),b=bounds(cells),s=view.cell;
 const ox=drag.ax-b.w*s/2,oy=drag.ay-b.h*s/2;
 ctx.save();ctx.globalAlpha=.95;
 for(const[x,y]of cells)drawGem(ox+x*s,oy+y*s,s,p.color,.95,1);
 ctx.restore();
}
function drawFxWorld(){
 /* 광 스윕(줄 완성) — 가산, 중앙에서 양끝으로 퍼지며 사라진다. 흰 코어는 블룸이 태운다. */
 if(swN){ctx.save();ctx.globalCompositeOperation="lighter";
  for(let i=0;i<swN;i++){const t=SW.t[i],e=1-Math.pow(1-t,3),al=Math.min(1,(1-t)*1.4);
   if(SW.dir[i]===0){const y=view.by+SW.idx[i]*view.cell,cx=view.bx+view.bw/2,hw=view.bw/2*Math.min(1,e*1.15);
    const g=ctx.createLinearGradient(cx-hw,0,cx+hw,0);g.addColorStop(0,hexa(SW.col[i],0));g.addColorStop(.3,hexa(SW.col[i],al*.7));g.addColorStop(.5,"rgba(255,255,255,"+al+")");g.addColorStop(.7,hexa(SW.col[i],al*.7));g.addColorStop(1,hexa(SW.col[i],0));
    ctx.fillStyle=g;ctx.fillRect(cx-hw,y+view.cell*.08,hw*2,view.cell*.84)}
   else{const x=view.bx+SW.idx[i]*view.cell,cy=view.by+view.bh/2,hh=view.bh/2*Math.min(1,e*1.15);
    const g=ctx.createLinearGradient(0,cy-hh,0,cy+hh);g.addColorStop(0,hexa(SW.col[i],0));g.addColorStop(.3,hexa(SW.col[i],al*.7));g.addColorStop(.5,"rgba(255,255,255,"+al+")");g.addColorStop(.7,hexa(SW.col[i],al*.7));g.addColorStop(1,hexa(SW.col[i],0));
    ctx.fillStyle=g;ctx.fillRect(x+view.cell*.08,cy-hh,view.cell*.84,hh*2)}}
  ctx.restore()}
 for(const f of clearFx){
  const q=f.life/f.max,p=cellCenter(f.r,f.c);
  ctx.save();ctx.globalAlpha=q*.8;
  ctx.strokeStyle=f.col;ctx.lineWidth=Math.max(1.5,view.cell*.1*q);
  ctx.beginPath();ctx.arc(p.x,p.y,view.cell*(.28+(1-q)*.62),0,6.283);ctx.stroke();
  ctx.globalAlpha=q*.5;ctx.fillStyle=f.col;
  rr(p.x-view.cell*.4*q,p.y-view.cell*.4*q,view.cell*.8*q,view.cell*.8*q,view.cell*.2);ctx.fill();
  ctx.restore();
 }
 for(const g of rings){
  const q=1-g.life/g.max;
  ctx.save();ctx.globalAlpha=(1-q)*.65;ctx.strokeStyle=g.col;ctx.lineWidth=3*(1-q)+1;
  ctx.beginPath();ctx.arc(g.x,g.y,10+q*view.cell*3.4,0,6.283);ctx.stroke();ctx.restore();
 }
 for(let i=0;i<prN;i++){const q=1-PR.life[i];
  ctx.save();ctx.globalAlpha=PR.life[i]*.38;ctx.strokeStyle=PR.col[i];ctx.lineWidth=2*PR.life[i]+.5;
  ctx.beginPath();ctx.arc(PR.x[i],PR.y[i],view.cell*(.4+q*.9),0,6.283);ctx.stroke();ctx.restore()}
 /* 로직 파티클(spawnBurst) — arc 대신 fillRect(래스터 비용 1/3) */
 ctx.save();
 for(const p of particles){
  const q=Math.max(0,p.life/p.max),r=p.r*(.4+q);
  ctx.globalAlpha=q;ctx.fillStyle=p.col;ctx.fillRect(p.x-r,p.y-r,r*2,r*2);
 }
 /* 스파크(스트릭) + 유리 파편(회전 사각) */
 for(let i=0;i<spN;i++){const q=SP.life[i]/SP.max[i];
  if(SP.kind[i]===0){const vx=SP.vx[i],vy=SP.vy[i],L=Math.min(22,Math.hypot(vx,vy)*.05);
   ctx.globalAlpha=q;ctx.strokeStyle=SP.col[i];ctx.lineWidth=SP.sz[i];ctx.beginPath();
   ctx.moveTo(SP.x[i],SP.y[i]);ctx.lineTo(SP.x[i]-vx/Math.max(1,Math.hypot(vx,vy))*L,SP.y[i]-vy/Math.max(1,Math.hypot(vx,vy))*L);ctx.stroke()}
  else{ctx.globalAlpha=q*.9;ctx.fillStyle=SP.col[i];const s=SP.sz[i];
   ctx.setTransform(view.dpr,0,0,view.dpr,0,0);ctx.translate(SP.x[i],SP.y[i]);ctx.rotate(SP.rot[i]);ctx.fillRect(-s/2,-s*.3,s,s*.6);
   ctx.setTransform(view.dpr,0,0,view.dpr,0,0)}
 }
 ctx.restore();
}
function drawFxText(){
 for(const p of pops){
  const q=p.life/p.max,rise=(1-q)*46;
  ctx.save();ctx.globalAlpha=Math.min(1,q*1.6);ctx.textAlign="center";ctx.textBaseline="middle";
  const pop=Math.sin(Math.min(1,(1-q)*4)*Math.PI)*.22;
  const fs=(p.big?27:19)*(1+pop);
  ctx.font="700 "+Math.round(fs)+"px "+FONT;
  ctx.lineWidth=4;ctx.strokeStyle="rgba(6,4,18,.85)";
  ctx.strokeText(p.txt,p.x,p.y-rise);ctx.fillStyle=p.col;ctx.fillText(p.txt,p.x,p.y-rise);
  ctx.restore();
 }
}
function drawBanner(){
 if(bannerT<=0)return;
 const q=bannerT,ease=1-Math.pow(1-Math.min(1,(1-q)*3.2),3);
 const y=view.by+view.bh*.3;
 const label=t("grade"+bannerGrade);
 const span=Math.max(6,Math.min(G.cols,G.rows));
 const gridScale=Math.max(.62,Math.min(1,span/11));
 let fs=Math.min(42*gridScale,view.cell*1.05,view.bh*.13);
 ctx.save();
 const maxW=view.bw*.62;
 ctx.font="700 "+Math.round(fs)+"px "+FONT;
 const w0=ctx.measureText(label).width;
 if(w0>maxW&&w0>0)fs=Math.max(11,fs*maxW/w0);
 ctx.textAlign="center";ctx.textBaseline="middle";
 ctx.globalAlpha=Math.min(1,q*2.2)*.96;
 const k=1.7,g1=ease-1,sc=.72+.28*(1+(k+1)*g1*g1*g1+k*g1*g1)+(1-q)*.06;
 ctx.translate(view.bx+view.bw/2,y);ctx.scale(sc,sc);
 ctx.font="700 "+Math.round(fs)+"px "+FONT;
 ctx.lineWidth=Math.max(3,fs*.22);ctx.strokeStyle="rgba(6,4,18,.9)";ctx.strokeText(label,0,0);
 ctx.lineWidth=Math.max(1.5,fs*.08);ctx.strokeStyle=theme.accent;ctx.strokeText(label,0,0);
 ctx.fillStyle="#ffffff";ctx.fillText(label,0,0);
 if(bannerN>1){ctx.font="700 "+Math.round(fs*.5)+"px "+FONT;
  ctx.lineWidth=Math.max(2,fs*.12);ctx.strokeStyle="rgba(6,4,18,.85)";ctx.strokeText("\u00d7"+bannerN,0,fs*.78);
  ctx.fillStyle="#ffd166";ctx.fillText("\u00d7"+bannerN,0,fs*.78)}
 ctx.restore();
}
function wrapText(txt,maxW,font){
 ctx.font=font;const words=String(txt).split(" "),lines=[];let cur="";
 for(const wd of words){const test=cur?cur+" "+wd:wd;
  if(ctx.measureText(test).width>maxW&&cur){lines.push(cur);cur=wd}else cur=test}
 if(cur)lines.push(cur);
 /* CJK has no spaces — fall back to character wrapping */
 const out=[];
 for(const L of lines){
  if(ctx.measureText(L).width<=maxW){out.push(L);continue}
  let acc="";
  for(const ch of L){if(ctx.measureText(acc+ch).width>maxW&&acc){out.push(acc);acc=ch}else acc+=ch}
  if(acc)out.push(acc);
 }
 return out;
}
function drawInfoPanel(){
 const R=view.infoRect;if(!R)return;
 ctx.save();
 rr(R.x,R.y,R.w,R.h,22);
 ctx.fillStyle=hexa(theme.panel,.6);ctx.fill();
 ctx.strokeStyle=hexa(theme.accent,.16);ctx.lineWidth=1.4;ctx.stroke();
 const px0=R.x+20,maxW=R.w-40;let y=R.y+26;
 ctx.textAlign="left";ctx.textBaseline="top";
 ctx.fillStyle=hexa(theme.accent,.95);ctx.font="900 11px "+FONT;
 ctx.fillText(mode==="endless"?t("kicker"):t(CHAPTERS[stage.ch].key).toUpperCase(),px0,y);
 y+=20;
 ctx.fillStyle="#f5f3ff";ctx.font="900 30px "+FONT;
 ctx.fillText(mode==="endless"?"∞":t("stageWord")+" "+stage.n,px0,y);
 y+=42;
 ctx.strokeStyle="rgba(255,255,255,.09)";ctx.lineWidth=1;
 ctx.beginPath();ctx.moveTo(px0,y);ctx.lineTo(px0+maxW,y);ctx.stroke();
 y+=18;
 const gs=goalState();
 ctx.fillStyle="#8e88ad";ctx.font="800 10px "+FONT;ctx.fillText(t("goal").toUpperCase(),px0,y);y+=16;
 ctx.fillStyle="#e7e3ff";
 const gf="800 14px "+FONT;
 for(const L of wrapText(gs.text,maxW,gf)){ctx.font=gf;ctx.fillText(L,px0,y);y+=20}
 y+=8;
 if(mode==="stage"){
  ctx.fillStyle="rgba(255,255,255,.09)";rr(px0,y,maxW,7,4);ctx.fill();
  const gr=ctx.createLinearGradient(px0,0,px0+maxW,0);
  gr.addColorStop(0,theme.accent);gr.addColorStop(1,theme.glow);
  ctx.fillStyle=gr;rr(px0,y,Math.max(4,maxW*gs.pct),7,4);ctx.fill();
  y+=14;
  ctx.fillStyle="#8e88ad";ctx.font="800 11px "+FONT;
  ctx.fillText(gs.cur+" / "+gs.need,px0,y);y+=26;
 }else y+=6;
 const rows=mode==="endless"
  ?[[t("best"),String(save.best)],[t("lines"),String(linesTotal)],[t("combo"),"x"+bestCombo],[t("moves"),String(movesUsed)]]
  :[[t("statLines"),String(linesTotal)],[t("statCombo"),"x"+bestCombo],[t("statMoves"),String(movesUsed)]];
 for(const[k,v]of rows){
  if(y>R.y+R.h-70)break;
  ctx.fillStyle="#8e88ad";ctx.font="700 12px "+FONT;ctx.textAlign="left";ctx.fillText(k,px0,y);
  ctx.fillStyle="#f5f3ff";ctx.font="900 14px "+FONT;ctx.textAlign="right";ctx.fillText(v,px0+maxW,y-1);
  ctx.textAlign="left";y+=24;
 }
 const seen=[],seenT={};
 for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++){const cl=G.g[r][c];
  if(cl&&cl.t!==T_NONE&&!seenT[cl.t]){seenT[cl.t]=1;seen.push(cl.t)}}
 if(seen.length&&y<R.y+R.h-(mode==="stage"?150:96)){
  ctx.strokeStyle="rgba(255,255,255,.09)";ctx.beginPath();ctx.moveTo(px0,y-4);ctx.lineTo(px0+maxW,y-4);ctx.stroke();
  y+=10;
  ctx.fillStyle="#8e88ad";ctx.font="800 10px "+FONT;ctx.fillText(t("legendTitle").toUpperCase(),px0,y);y+=16;
  const limit=mode==="stage"?R.y+R.h-72:R.y+R.h-18;
  for(const ty of seen){
   if(y>limit)break;
   const m=SPECIAL_META[ty];if(!m)continue;
   if(m.vshape){drawVectorGlyph(ctx,m.vshape,px0+6,y-4,6,m.tint)}
   else{ctx.fillStyle=m.tint;rr(px0+1,y-9,10,10,3);ctx.fill()}
   ctx.fillStyle="#c8c2e2";ctx.font="700 11.5px "+FONT;ctx.fillText(t(m.name),px0+20,y+1);
   y+=19;
  }
 }
 if(mode==="stage"&&y<R.y+R.h-52){
  y=R.y+R.h-52;
  ctx.strokeStyle="rgba(255,255,255,.09)";ctx.beginPath();ctx.moveTo(px0,y-12);ctx.lineTo(px0+maxW,y-12);ctx.stroke();
  ctx.fillStyle=score>=stage.s2?"#ffd166":"#6f6a8c";ctx.font="800 11px "+FONT;
  ctx.fillText(tf("starHint2",{n:stage.s2}),px0,y);
  ctx.fillStyle=score>=stage.s3?"#ffd166":"#6f6a8c";
  ctx.fillText(tf("starHint3",{n:stage.s3}),px0,y+17);
 }
 ctx.restore();
}
function draw(){
 const nowMs=performance.now();
 const vdt=vLast?Math.min(.1,(nowMs-vLast)/1000):1/60;vLast=nowMs;vAcc+=vdt;frameNo++;
 observeEvents();
 const active=fxActive();
 /* 60fps 감시 — 플레이 중 «움직임이 있는» 프레임 간격만 표본으로 넣는다(유휴 20Hz 는 의도된 저속). */
 if(POST&&screen==="game"&&running&&!paused&&active)POST.sample(vdt*1000);
 /* 유휴(변화 없음): 3프레임에 1번만 렌더(20Hz) — 배경 광원·폴리오미노만 천천히 흐른다. 배터리·발열. */
 if(!active&&(frameNo%3))return;
 vfxStep=Math.max(1,Math.round(vAcc*60));
 stepVfx(vAcc);vAcc=0;
 /* -15: 4번째 인자 = 런 중(lock). 런 중에는 DPR 상한이 고정되고 품질 변경 통지(resize·캐시)는 런이 끝난 뒤 온다. */
 const sc=POST?POST.begin(view.w,view.h,view.dpr,screen==="game"&&running):null;
 ctx=sc||ctxMain;
 ctx.setTransform(view.dpr,0,0,view.dpr,0,0);
 if(sc){ctxMain.setTransform(view.dpr,0,0,view.dpr,0,0);ctxMain.clearRect(0,0,view.w,view.h)}
 drawBackground();
 ctx.setTransform(view.dpr,0,0,view.dpr,0,0);
 if(screen!=="game"){if(sc)POST.end();ctx=ctxMain;return}
 const sh=shake*(shakeT>0?shakeT/.34:0);
 let ox=0,oy=0;
 if(sh>.2){ox=(Math.random()-.5)*sh;oy=(Math.random()-.5)*sh;
  ctx.setTransform(view.dpr,0,0,view.dpr,ox*view.dpr,oy*view.dpr)}
 drawBoard();
 drawTray();
 drawDrag();
 drawFxWorld();
 if(sc){POST.end();ctx=ctxMain;ctx.setTransform(view.dpr,0,0,view.dpr,ox*view.dpr,oy*view.dpr)}
 if(view.infoRect)drawInfoPanel();
 drawFxText();
 drawBanner();
 ctx.setTransform(view.dpr,0,0,view.dpr,0,0);
 ctx=ctxMain;
}
function update(dt){
 bgT+=dt;
 if(shakeT>0){shakeT-=dt;if(shakeT<=0)shake=0}
 if(bannerT>0)bannerT=Math.max(0,bannerT-dt*.85);
 if(comboHeld>0){comboHeld-=dt;if(comboHeld<=0)updateHUD()}
 if(hintT>0){hintT-=dt;if(hintT<=0)hintCells=null}
 if(running&&!paused&&!ended&&mode==="stage"&&stage.n===1&&!save.played&&movesUsed===0&&!drag){
  coachIdle+=dt;
  if(coachIdle>2.4&&!hintCells){const c=findHint();
   if(c){selected=c.slot;pieces[c.slot].rot=c.rot;hintCells=c.cells.map(([x,y])=>[c.r+y,c.c+x]);hintT=6;
    toast(t("how1"));SFX.hint()}}
 }else coachIdle=0;
 for(let i=clearFx.length-1;i>=0;i--){clearFx[i].life-=dt;if(clearFx[i].life<=0)clearFx.splice(i,1)}
 for(let i=rings.length-1;i>=0;i--){rings[i].life-=dt;if(rings[i].life<=0)rings.splice(i,1)}
 for(let i=pops.length-1;i>=0;i--){pops[i].life-=dt*1.1;if(pops[i].life<=0)pops.splice(i,1)}
 for(let i=particles.length-1;i>=0;i--){const p=particles[i];
  p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt;p.vx*=.985;
  if(p.life<=0)particles.splice(i,1)}
 if(G.g)for(let r=0;r<G.rows;r++)for(let c=0;c<G.cols;c++){const cl=G.g[r][c];if(cl&&cl.a>0)cl.a=Math.max(0,cl.a-dt*3.4)}
}
/* ============================ UI ============================ */
let kbActive=false,returnScreen="stages";
const TOUCH=(matchMedia&&matchMedia("(pointer:coarse)").matches)||("ontouchstart"in window);
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");
 clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),1250)}
function show(el,on){el.classList.toggle("hidden",!on);syncLangBar()}
function syncLangBar(){
 const dialogOpen=["howModal","pauseOverlay","resultOverlay"].some(id=>{const e=$(id);return e&&!e.classList.contains("hidden")});
 $("lang-switcher").classList.toggle("hidden",screen==="game"||dialogOpen);
}
/* 트랙K(2026-08-05, 2차, ★2026-08-23 3차로 대체됨) — #lang-switcher 를 CSS
   고정폭이 아니라 화면별 상단 UI 바로 아래에 얹으려던 시도. 2차는
   position:fixed + 스크롤 시작 지점에만 padding-top 을 «흉내»내는 방식이라
   ★버그[실측, venture-qa 후임 2026-08-23]: 스테이지 리스트를 스크롤하면
   카드가 이 고정 칩 뒤로 지나가며 겹치고(headless 스윕 0~1133px 20px 간격,
   카드 2/5/8/11/14/17/20/23 반복 재현), elementFromPoint 히트테스트로 «탭
   자체가 칩에 가로채짐»까지 확인(카드 중심점이 lang-switcher 로 판정되는
   scrollTop 구간 존재) — 시각 결함이 아니라 기능 결함이었다.
   ★3차: JS 스크롤 리스너를 새로 달지 않는다(게임 루프와 메인스레드 공유,
   jank 위험). 대신 «레이아웃»으로 없앤다 — #lang-switcher 를 position:fixed
   에서 in-flow 로 되돌리고(index.html 참고), 여기서는 DOM 위치만 화면별로
   옮긴다. 브라우저 레이아웃 엔진이 이후 겹침을 «구조적으로» 못 만든다
   (스크롤 컨테이너 밖에 있으므로 스크롤과 무관).
   1차(2026-08-05 이전, padding-top 통째 예약)가 반려된 이유(제목/‹ 버튼
   153px 밀림)는 이번에도 유효한 제약이라 그대로 지킨다 — «스테이지» 화면은
   topbar 를 0px 이동, «그 아래»(.scroll 시작점)만 칩의 실제 높이(~44px)만큼
   내려간다(1차가 반려된 그 153px 통짜 예약보다 훨씬 작다).
   ★★«타이틀» 화면은 다르게 처리한다[실측, 같은 세션] — 처음엔 스테이지와
   동일하게 #titleScreen 의 «직계 자식»(즉 .scroll «밖», 늘 화면에 고정)으로
   얹었다가 360×600 에서 플레이방법 버튼이 뷰포트 밖으로 밀리는 회귀를
   실측으로 잡았다(칩+방침링크 두 줄 ≈130px 고정 헤더가 히어로 전체를
   그만큼 아래로 밀어낸 탓 — 1차가 반려된 것과 «같은 종류»의 회귀).
   ⇒ 타이틀 화면은 피고지고 선례(privacyRow 를 .scroll 안, 히어로 «앞»에)를
   따라 되돌렸다 — 칩+방침링크가 «스크롤 컨텐츠의 일부»가 되어 화면이
   좁으면 살짝 스크롤해서 보이고, 넓으면 히어로와 함께 세로 중앙정렬된다
   (#titleScreen .scroll>*:first-child{margin-top:auto} 트릭 그대로 적용됨 —
   .wrap 전체가 한 블록으로 계속 중앙정렬). 4종 뷰포트(390×652/360×600/
   390×748/412×915) 재실측 — CTA 전부 복귀 확인(아래 회귀검증 기록 참고). */
function syncLangPos(){
 const sw=$("lang-switcher");if(!sw)return;
 if(screen==="title"){
  // ★2026-08-23 재수정: privacyRow 는 #titleScreen 의 «직계 자식»이 아니라
  // .scroll .wrap 안(히어로 위)이다(CTA 뷰포트 이탈 회귀 수정 — 아래 참고).
  // ts.insertBefore(sw,priv) 는 priv 가 ts 의 직계 자식이 아니면 던진다
  // (DOMException: not a child of this node) — priv.parentNode 를 써야
  // 실제 부모가 어디든(중첩 깊이 무관) 항상 안전하다.
  const priv=$("privacyRow");
  if(priv&&priv.parentNode)priv.parentNode.insertBefore(sw,priv);
 }else if(screen==="stages"){
  const tb=document.querySelector("#stageScreen .topbar");
  if(tb)tb.insertAdjacentElement("afterend",sw);
 }
 // 그 외 화면(게임/다이얼로그)에서는 syncLangBar()가 이미 hidden 처리한다
 // (display:none) — DOM 위치를 옮길 필요가 없다, 옮겨도 안 보인다.
}
function showScreen(name){
 screen=name;
 show($("titleScreen"),name==="title");
 show($("stageScreen"),name==="stages");
 show($("hud"),name==="game");
 show($("hudSub"),name==="game");
 show($("tools"),name==="game");

 syncLangBar();
 if(name==="title"){theme=THEMES[5];renderTitle()}
 if(name==="stages"){theme=THEMES[0];renderStageList()}
 resize();
 syncLangPos();
}
/* ---- language ---- */
/* 트랙K 긴급수정(2026-08-03): 타이틀 화면 버튼별 실패 격리(safeSet). 피고지고와
   동일 사고 패턴(버튼 텍스트 100% JS의존, 하나 실패시 이후 전부 공백) 방지.
   [가설 수정 — 실기기 확인 필요] */
function safeSet(id,fn){
  try{const v=fn();const el=$(id);if(el)el.textContent=v}
  catch(e){console.error("[applyLang] failed to set #"+id,e)}
}
function applyLang(){
 document.documentElement.lang=curLang;
 try{document.title=t("title")}catch(e){console.error("[applyLang] document.title",e)}
 try{canvas.setAttribute("aria-label",t("ariaGame"))}catch(e){console.error("[applyLang] canvas aria-label",e)}
 safeSet("kicker",()=>t("kicker"));
 safeSet("gameTitle",()=>t("name"));
 safeSet("intro",()=>t("intro"));
 safeSet("goStages",()=>t("btnStages"));
 safeSet("goEndlessLbl",()=>t("btnEndless"));
 safeSet("goHow",()=>t("btnHow"));
 $("stKa").textContent=t("progressLabel");
 $("stKb").textContent=t("starsLabel");
 $("stKc").textContent=t("bestWord");
 $("stagesTitleText").textContent=t("stagesTitle");
 $("stagesSub").textContent=t("stagesSub");
 $("endTitle").textContent=t("endlessTitle");
 $("endSub").textContent=t("endlessSub");
 $("howTitle").textContent=t("howTitle");
 $("legendTitle").textContent=t("legendTitle");
 $("howClose").textContent=t("btnClose");
 $("pauseTitle").textContent=t("paused");
 $("pauseSub").textContent=t("resumeHint");
 $("pResume").textContent=t("btnResume");
 $("pRetry").textContent=t("btnRetry");
 $("pQuit").textContent=t("btnQuit");
 $("rRetry").textContent=t("btnRetry");
 $("rList").textContent=t("btnStages2");
 $("scoreLbl").textContent=t("score");
 $("undoLbl").textContent=t("dockUndo");
 $("rotLbl").textContent=t("dockRotate");
 $("hintLbl").textContent=t("dockHint");
 $("soundLbl").textContent=t("dockSound");
 $("backBtn").setAttribute("aria-label",t("ariaBack"));
 $("stagesBack").setAttribute("aria-label",t("ariaBack"));
 $("pauseBtn").setAttribute("aria-label",paused?t("ariaResume"):t("ariaPause"));
 $("undoBtn").setAttribute("aria-label",t("ariaUndo"));
 $("hintBtn").setAttribute("aria-label",t("ariaHint"));
 $("rotateBtn").setAttribute("aria-label",t("ariaRotate"));
 $("soundBtn").setAttribute("aria-label",t("ariaSound"));
 document.querySelectorAll(".lang-btn").forEach(b=>b.classList.toggle("active",b.dataset.lang===curLang));
 syncLangPos();
 buildHow();
 renderTitle();
 if(screen==="stages")renderStageList();
 if(screen==="game")updateHUD();
 if(lastResult&&!$("resultOverlay").classList.contains("hidden"))showResult(true);
}
function setLang(code){curLang=I18N[code]?code:"en";save.lang=curLang;writeSave();applyLang();SFX.ui()}
function initLang(){
 let saved=save.lang||"";
 const det=(navigator.language||'ko').slice(0,2).toLowerCase();
 curLang=I18N[saved]?saved:(I18N[det]?det:"en");
 const sw=$("lang-switcher");sw.innerHTML="";
 for(const code of LANG_ORDER){
  const b=document.createElement("button");b.type="button";b.className="lang-btn";b.dataset.lang=code;
  b.textContent=LANG_LABEL[code]||code.toUpperCase();b.setAttribute("aria-label",I18N[code].name);
  b.addEventListener("click",()=>setLang(code));sw.appendChild(b)}
 syncLangPos();
 if(typeof ResizeObserver==="function"){try{new ResizeObserver(()=>syncLangPos()).observe(sw)}catch(e){}}
}
/* ---- title ---- */
function renderTitle(){
 $("stVa").textContent=clearedCount()+"/"+STAGES.length;
 $("stVb").textContent=totalStars()+"/"+(STAGES.length*3);
 $("stVc").textContent=save.best?String(save.best):"0";
 const chips=[TOUCH?t("tipTouch"):t("tipKeys"),t("tipStages"),t("tipSpecial")];
 const el=$("titleChips");el.innerHTML="";
 for(const c of chips){const s=document.createElement("span");s.textContent=c;el.appendChild(s)}
}
function buildHow(){
 const ul=$("howList");ul.innerHTML="";
 for(let i=1;i<=6;i++){const li=document.createElement("li");
  const b=document.createElement("b");b.textContent=String(i);
  const sp=document.createElement("span");sp.textContent=t("how"+i);
  li.appendChild(b);li.appendChild(sp);ul.appendChild(li)}
 const lg=$("legendList");lg.innerHTML="";
 for(let i=1;i<SPECIAL_META.length;i++){
  const m=SPECIAL_META[i];
  const row=document.createElement("div");row.className="li";
  const sw=document.createElement("div");sw.className="sw";
  sw.style.background="linear-gradient(150deg,"+m.tint+","+hexa(m.tint,.35)+")";
  sw.style.color="#14102b";
  /* ★★ .sw 자신에는 «타일 tint 배경» 만 남기고, 아이콘은 그 «안» 에 따로 넣는다.
     예전엔 .sw 에 .vg--* 를 직접 붙였는데, 바로 위에서 설정하는 인라인
     background(타일 tint)가 .vg--snow / .vg--burst6 / .vg--burst8 의 «세로획»
     배경 레이어를 통째 덮어서, 남은 ::before/::after 두 사선만 보이는
     ✕ · 점+사선 · 마름모 가 돼 있었다(= President 두 번째 사진의 정체).
     아이콘을 분리하면 그 충돌이 원천적으로 사라진다. */
  sw.innerHTML=svgIcon(m.svg);
  const tx=document.createElement("div");tx.className="tx";
  const b=document.createElement("b");b.textContent=t(m.name);
  const s=document.createElement("small");s.textContent=t(m.desc);
  tx.appendChild(b);tx.appendChild(s);row.appendChild(sw);row.appendChild(tx);lg.appendChild(row)}
}
/* ---- stage select ---- */
function renderStageList(){
 if(screen!=="stages")return;
 $("starTotal").textContent=totalStars()+"/"+(STAGES.length*3);
 $("endBest").textContent=t("bestWord")+" "+(save.best||0);
 const host=$("chapterList");host.innerHTML="";
 const cur=highestUnlocked();
 CHAPTERS.forEach((chDef,ci)=>{
  const list=STAGES.filter(s=>s.ch===ci);
  const got=list.reduce((a,s)=>a+starsOf(s.n),0),max=list.length*3;
  const sec=document.createElement("div");sec.className="chapter";
  sec.setAttribute("role","group");sec.setAttribute("aria-label",t(chDef.key));
  /* ★갤러리 강조 배너 — 2026-08-24 «재작업»(President 재지적 ①).
     1차(08-23)의 「색 띠 + 제목 한 줄 + 3px 바」는 실렌더에서 배너로 «안 읽혔다».
     이번엔 ㄱ)갤러리마다 다른 «엠블럼 그림» ㄴ)차오르는 진척(수위+게이지)
     ㄷ)잠김/해금 높이 격차 확대(≈52px / ≈97px) 로 다시 만든다.
     상세 근거·금지사항은 index.html 의 「갤러리 강조 배너」 CSS 주석 참고.
     색은 «그 갤러리가 실제로 쓰는 THEMES 항목»에서 뽑는다(하드코딩 금지 —
     하드코딩하면 스테이지에 들어갔을 때의 실제 테마와 어긋난다).
     알파 변형은 hexa() 로 만들어 넘긴다(CSS color-mix() 미사용 — 구형 웹뷰 대비). */
  const th=THEMES[chDef.theme]||THEMES[0];
  const allLocked=list.every(s2=>!isUnlocked(s2.n));
  const isNow=!allLocked&&list.some(s2=>s2.n===cur);
  const pct=max?Math.round(got/max*100):0;
  const ban=document.createElement("div");
  ban.className="gallery-banner"+(allLocked?" locked":"")+(isNow?" now":"")+(!allLocked&&max&&got>=max?" done":"");
  ban.setAttribute("data-ch",String(ci));
  /* ★잠김 베이스는 bg0 가 아니라 «bg2(테마 최암부)»다.
     bg0 는 테마마다 채도가 크게 달라(불씨 #5c2a1d vs 여명 #2b2059) 알파만으로는
     잠김이 해금보다 도드라지는 회귀가 실렌더에서 났다. 최암부로 고정하면
     「잠김 < 해금」이 테마와 무관하게 «구조적»으로 보장된다. */
  const A=allLocked
   ?{base:hexa(th.bg2,.66),line:hexa(th.grid,.11),g2:hexa(th.grid,.11),g3:hexa(th.accent,.07),fill:hexa(th.accent,0)}
   :{base:hexa(th.bg0,.95),line:hexa(th.grid,.42),g2:hexa(th.grid,.42),g3:hexa(th.accent,.32),fill:hexa(th.accent,.34)};
  ban.style.setProperty("--c1-base",A.base);
  ban.style.setProperty("--c2-line",A.line);
  ban.style.setProperty("--c2-glow",A.g2);
  ban.style.setProperty("--c3-glow",A.g3);
  ban.style.setProperty("--c2",th.grid);
  ban.style.setProperty("--c3",th.accent);
  ban.style.setProperty("--c3-fill",A.fill);
  /* 엠블럼: 액자(.gb-em) 안에 상징 도형(.gb-shard) + 진척 수위(.gb-fill).
     잠김이면 수위 대신 자물쇠를 얹는다. 장식이라 aria-hidden. */
  const em=document.createElement("div");em.className="gb-em";em.setAttribute("aria-hidden","true");
  const sh=document.createElement("i");sh.className="gb-shard";em.appendChild(sh);
  if(allLocked){const lk=document.createElement("i");lk.className="gb-lock";lk.innerHTML=svgIcon("lock");em.appendChild(lk)}
  else{const fl=document.createElement("i");fl.className="gb-fill";fl.style.height=pct+"%";em.appendChild(fl)}
  ban.appendChild(em);
  const bm=document.createElement("div");bm.className="gb-main";
  const bn=document.createElement("b");bn.className="gb-name";bn.textContent=t(chDef.key);
  bm.appendChild(bn);
  const bs=document.createElement("div");bs.className="gb-sub";
  const s1=document.createElement("span");
  s1.textContent=allLocked?t("locked"):(t("stageWord")+" "+list[0].n+"\u2013"+list[list.length-1].n);
  bs.appendChild(s1);
  /* 「진행 중」은 6개 중 «딱 하나»에만 붙는다 — 지금 어디서 놀아야 하는지 표시.
     ⛔섹션마다 붙는 eyebrow 가 아니다(대문자·자간확장 없음, 존재 자체가 1개). */
  if(isNow){const cp=document.createElement("span");cp.className="gb-now";cp.textContent=t("nowPlaying");bs.appendChild(cp)}
  bm.appendChild(bs);
  if(allLocked){
   ban.appendChild(bm);
   const tl=document.createElement("div");tl.className="gb-tail";tl.textContent="\u2605 "+got+"/"+max;
   ban.appendChild(tl);
  }else{
   const met=document.createElement("div");met.className="gb-meter";
   const bstar=document.createElement("span");bstar.className="gb-star";bstar.textContent="\u2605 "+got+"/"+max;
   met.appendChild(bstar);
   const bb=document.createElement("span");bb.className="gb-bar";
   const bf=document.createElement("i");bf.style.width=pct+"%";bb.appendChild(bf);met.appendChild(bb);
   bm.appendChild(met);
   ban.appendChild(bm);
  }
  sec.appendChild(ban);
  const grid=document.createElement("div");grid.className="stagegrid";
  for(const st of list){
   const unlocked=isUnlocked(st.n),stars=starsOf(st.n);
   const card=document.createElement("button");
   card.className="stage-card"+(unlocked?"":" locked")+(stars>0?" done":"")+(st.n===cur&&stars===0?" cur":"");
   card.type="button";
   card.setAttribute("aria-label",t("stageWord")+" "+st.n+(unlocked?"":", "+t("locked")));
   const num=document.createElement("div");num.className="num";num.textContent=String(st.n);
   if(!unlocked){const lk=document.createElement("i");lk.className="lockmark";card.appendChild(lk)}
   const gi=document.createElement("div");gi.className="gicon";
   gi.innerHTML=svgIcon(GOAL_SVG[st.goal.type]||"score");
   const sd=document.createElement("div");sd.className="stars";
   for(let i=0;i<3;i++){const s=document.createElement(i<stars?"b":"span");s.textContent="★";sd.appendChild(s)}
   card.appendChild(num);card.appendChild(gi);card.appendChild(sd);
   card.addEventListener("click",()=>{
    if(!unlocked){toast(t("lockedHint"));SFX.deny();return}
    SFX.ui();startStage(STAGES.indexOf(st));
   });
   grid.appendChild(card);
  }
  sec.appendChild(grid);host.appendChild(sec);
 });
}
/* ---- HUD ---- */
function updateHUD(){
 if(screen!=="game")return;
 const gs=goalState();
 setIcon($("goalIcon"),gs.svg);
 $("goalText").textContent=gs.text;
 $("goalNum").textContent=gs.cur+"/"+gs.need;
 $("goalFill").style.width=Math.round(gs.pct*100)+"%";
 $("scoreVal").textContent=score;
 const chips=[];
 if(mode==="stage"&&stage.moves){
  const left=Math.max(0,stage.moves-movesUsed);
  chips.push({k:t("moves"),v:left,cls:left<=5?"warn":""});
 }
 if(combo>0)chips.push({k:t("combo"),v:"×"+combo,cls:comboHeld>0?"held":(combo>=3?"hot":"")});
 if(mode==="stage"&&stage.goal.type==="collect")chips.push({k:t("cellStar"),v:shards+"/"+stage.goal.n,cls:""});
 if(mode==="stage"&&stage.goal.type==="special")chips.push({k:t("legendTitle"),v:countSpecials(),cls:""});
 if(mode==="stage"&&stage.goal.type==="clearBoard")chips.push({k:t("lines"),v:linesTotal,cls:""});
 if(mode==="stage"&&(stage.goal.type==="lines"||stage.goal.type==="color"))chips.push({k:t("lines"),v:linesTotal,cls:""});
 if(mode==="endless"){chips.push({k:t("best"),v:save.best,cls:""});chips.push({k:t("lines"),v:linesTotal,cls:""})}
 if(mode==="stage"&&!stage.moves&&combo===0)chips.push({k:t("stageWord"),v:stage.n+"/"+STAGES.length,cls:""});
 const host=$("hudSub");host.innerHTML="";
 for(const c of chips){const s=document.createElement("span");s.className="mchip"+(c.cls?" "+c.cls:"");
  s.textContent=c.k+" ";const b=document.createElement("b");b.textContent=String(c.v);s.appendChild(b);host.appendChild(s)}
 $("undoCnt").textContent=String(undoLeft);
 $("hintCnt").textContent=String(hintLeft);
 $("undoBtn").disabled=undoLeft<=0||!undoStack.length;
 $("hintBtn").disabled=hintLeft<=0;
 const nowH=view.hudH;layout();if(Math.abs(nowH-view.hudH)>2)layout();
}
/* ---- start / flow ---- */
function resetRun(){
 score=0;combo=0;comboGrace=0;bestCombo=0;bestSingleClear=0;linesTotal=0;movesUsed=0;shards=0;colorLines=0;
 undoStack=[];clearFx=[];particles=[];pops=[];rings=[];shake=0;shakeT=0;bannerT=0;
 drag=null;preview=null;hintCells=null;hintT=0;paused=false;ended=false;lastResult=null;coachIdle=0;comboHeld=0;
 show($("resultOverlay"),false);show($("pauseOverlay"),false);
 $("pauseBtn").classList.remove("paused");$("pauseBtn").setAttribute("aria-label",t("ariaPause"));
}
function startStage(idx){
 mode="stage";stageIdx=idx;stage=STAGES[idx];attempt++;
 /* ★계측(2026-08-22, Chief 승인 사양). game.js 는 IIFE 라 상태전이 시점을 외부에서
    신뢰성 있게 관측 모해 이 hook 하나만 추가한다(writeSave() 미러훅과 동일 성격).
    ⛔매 프레임 호출 아님 — 스테이지 진입 1회만. */
 try{if(typeof window!=='undefined'&&window.__prismTelemetryStageEnter)window.__prismTelemetryStageEnter(idx)}catch(e){}
 /* ★프로모션(2026-09-01) — 「밀물의 아트리움 플레이하기」 판정용 hook.
    ⛔telemetry hook 과 «이름을 나누는» 이유: 같은 이름을 쓰면 나중에 부팅되는
      쪽이 앞쪽을 덮어써서 한쪽이 조용히 죽는다.
    ★telemetry 는 «배열 인덱스»(idx)만 주는데 프로모션은 «갤러리(ch)»가 필요하다.
      스테이지 수가 24→36 으로 늘어난 이력이 있어 번호로 판정하면 흔들린다.
    ⛔매 프레임 아님 — 스테이지 진입 1회. */
 try{if(typeof window!=='undefined'&&window.__prismPromoStageEnter)window.__prismPromoStageEnter(stage.n,stage.ch)}catch(e){}
 theme=THEMES[CHAPTERS[stage.ch].theme];
 seedRng(stage.n*7919+attempt*104729+1);
 resetRun();
 undoLeft=stage.undo||3;hintLeft=stage.hint||3;
 buildGrid(stage);
 cursor={r:Math.floor(G.rows/2),c:Math.floor(G.cols/2)};
 refill();
 running=true;returnScreen="stages";
 showScreen("game");updateHUD();
 SFX.ui();tone(660,.1,"triangle",.03,.06);
}
function startEndless(){
 mode="endless";stage={n:0,ch:0,cols:9,rows:9,pool:"core",goal:{type:"endless"},moves:0,s2:0,s3:0,undo:5,hint:3};
 try{if(typeof window!=='undefined'&&window.__prismTelemetryStageEnter)window.__prismTelemetryStageEnter("endless")}catch(e){}
 theme=THEMES[4];
 seedRng((Date.now()&0x7fffffff)||7);
 resetRun();
 undoLeft=5;hintLeft=3;
 buildGrid(stage);
 cursor={r:4,c:4};
 refill();
 running=true;
 showScreen("game");updateHUD();
 SFX.ui();
}
function retry(){if(mode==="endless")startEndless();else startStage(stageIdx)}
function leaveGame(){
 try{if(!ended&&mode==="stage"&&typeof window!=='undefined'&&window.__prismTelemetryStageQuit)window.__prismTelemetryStageQuit(stage.n)}catch(e){}
 running=false;paused=false;show($("pauseOverlay"),false);show($("resultOverlay"),false);
 showScreen(mode==="endless"?"title":returnScreen);SFX.ui()}
/* endless theme drifts with score so a long run keeps changing */
function endlessTheme(){const z=Math.min(3,Math.floor(score/4000));theme=THEMES[4+z]}
/* ---- result ---- */
function showResult(silent){
 const R=lastResult;if(!R)return;
 const win=R.win;
 $("resultKicker").textContent=win?t("kickerWin"):t("kickerLose");
 $("resultTitle").textContent=mode==="endless"?(win?t("clearTitle"):t("endlessOver")):
  (win?t("clearTitle"):(R.reason==="moves"?t("failMoves"):t("failTitle")));
 const rows=[[t("statScore"),R.score],[t("statCombo"),"×"+R.combo],[t("statLines"),R.lines],[t("statMoves"),R.moves]];
 $("resultGoal").textContent=R.goalText||"";
 show($("resultGoalWrap"),!!R.goalText);
 const host=$("resultStats");host.innerHTML="";
 for(const[k,v]of rows){const d=document.createElement("div");d.className="row";
  const s=document.createElement("span");s.textContent=k;const b=document.createElement("b");b.textContent=String(v);
  d.appendChild(s);d.appendChild(b);host.appendChild(d)}
 show($("stars3"),mode==="stage");
 for(let i=0;i<3;i++){const el=$("star"+i);el.classList.remove("on","pop")}
 $("starHint").textContent=mode==="stage"?(tf("starHint2",{n:stage.s2})+" · "+tf("starHint3",{n:stage.s3})):"";
 show($("newBestWrap"),!!R.newBest);
 $("newBestTag").textContent=t("newBest");
 /* primary button */
 const nextIdx=stageIdx+1;
 const btn=$("rNext");
 if(mode==="endless"){btn.textContent=t("btnAgain");btn.onclick=()=>{SFX.ui();startEndless()}}
 else if(win&&nextIdx<STAGES.length){btn.textContent=t("btnNext");btn.onclick=()=>{SFX.ui();startStage(nextIdx)}}
 else if(win){btn.textContent=t("btnStages2");btn.onclick=()=>{SFX.ui();leaveGame()}}
 else {btn.textContent=t("btnRetry");btn.onclick=()=>{SFX.ui();retry()}}
 $("rRetry").style.display=(btn.textContent===t("btnRetry"))?"none":"";
 show($("resultOverlay"),true);
 if(!silent&&mode==="stage"&&win){
  for(let i=0;i<R.stars;i++)setTimeout(()=>{const el=$("star"+i);el.classList.add("on","pop");SFX.star3(i)},260+i*230);
  if(R.stageN<STAGES.length&&isUnlocked(R.stageN+1))setTimeout(()=>toast(tf("unlocked",{n:R.stageN+1})),260+R.stars*230+220);
  if(clearedCount()===STAGES.length)setTimeout(()=>toast(t("allStars")),1600);
 }else if(mode==="stage"&&win){for(let i=0;i<R.stars;i++)$("star"+i).classList.add("on")}
}
/* ---- tools ---- */
function doUndo(){
 if(!running||paused||ended)return;
 if(undoLeft<=0||!undoStack.length){toast(t("undoNone"));SFX.deny();return}
 restore(undoStack.pop());undoLeft--;toast(t("undoOk"));SFX.undo();updateHUD();
}
function rotateSelected(){
 if(!running||paused||ended)return;
 const p=pieces[selected];if(!p)return;
 const vars=SHAPES[p.si].vars;
 if(vars.length<2){toast(t("rotateNo"));SFX.deny();return}
 p.rot=(p.rot+1)%vars.length;SFX.tap();
 if(preview)preview=candidate(drag?drag.ax:0,drag?drag.ay:0,selected)||preview;
}
function fitsCells(cells,r,c){for(const[x,y]of cells){const rr0=r+y,cc0=c+x;if(!playable(rr0,cc0)||G.g[rr0][cc0])return false}return true}
function evalPlacement(cells,r,c){
 const marks=new Set();for(const[x,y]of cells)marks.add((r+y)*100+(c+x));
 let lines=0;
 for(let rr0=0;rr0<G.rows;rr0++){let any=false,ok=true;
  for(let cc0=0;cc0<G.cols;cc0++){if(!G.mask[rr0][cc0])continue;any=true;
   if(!isFilled(rr0,cc0)&&!marks.has(rr0*100+cc0)){ok=false;break}}
  if(any&&ok)lines++}
 for(let cc0=0;cc0<G.cols;cc0++){let any=false,ok=true;
  for(let rr0=0;rr0<G.rows;rr0++){if(!G.mask[rr0][cc0])continue;any=true;
   if(!isFilled(rr0,cc0)&&!marks.has(rr0*100+cc0)){ok=false;break}}
  if(any&&ok)lines++}
 let touch=0;
 for(const[x,y]of cells){const rr0=r+y,cc0=c+x;
  const nb=[[rr0-1,cc0],[rr0+1,cc0],[rr0,cc0-1],[rr0,cc0+1]];
  for(const[a,b]of nb){if(!inb(a,b)||!G.mask[a][b]){touch+=1.2;continue}
   if(G.g[a][b]&&!marks.has(a*100+b))touch+=1}}
 return lines*1000+touch*6;
}
function findHint(){
 let best=null,bs=-1;
 for(let i=0;i<3;i++){const p=pieces[i];if(!p)continue;
  const vars=SHAPES[p.si].vars;
  for(let rot=0;rot<vars.length;rot++){const cells=vars[rot],b=bounds(cells);
   for(let r=0;r<=G.rows-b.h;r++)for(let c=0;c<=G.cols-b.w;c++){
    if(!fitsCells(cells,r,c))continue;
    const v=evalPlacement(cells,r,c);
    if(v>bs){bs=v;best={slot:i,rot,r,c,cells}}}}}
 return best;
}
function doHint(){
 if(!running||paused||ended)return;
 if(hintLeft<=0){toast(t("hintNone"));SFX.deny();return}
 const h=findHint();
 if(!h){toast(t("hintNoMove"));SFX.deny();return}
 hintLeft--;selected=h.slot;pieces[h.slot].rot=h.rot;
 hintCells=h.cells.map(([x,y])=>[h.r+y,h.c+x]);hintT=4.5;
 SFX.hint();updateHUD();
}
function togglePause(force){
 if(!running||ended||screen!=="game")return;
 paused=force===undefined?!paused:!!force;
 drag=null;preview=null;
 show($("pauseOverlay"),paused);
 $("pauseBtn").classList.toggle("paused",paused);
 $("pauseBtn").setAttribute("aria-label",paused?t("ariaResume"):t("ariaPause"));
 if(paused)suspendAudio();else{resumeAudio();lastT=performance.now()}
}
/* ============================ INPUT ============================ */
function point(e){const r=canvas.getBoundingClientRect();
 return{x:(e.clientX-r.left)*view.w/r.width,y:(e.clientY-r.top)*view.h/r.height}}
function candidate(ax,ay,slot){
 const p=pieces[slot];if(!p)return null;
 const cells=pcells(p),b=bounds(cells),s=view.cell;
 const tlx=ax-b.w*s/2,tly=ay-b.h*s/2;
 let c=Math.round((tlx-view.bx)/s),r=Math.round((tly-view.by)/s);
 const near=ax>view.bx-s*2.4&&ax<view.bx+view.bw+s*2.4&&ay>view.by-s*2.4&&ay<view.by+view.bh+s*2.4;
 if(!near)return null;
 c=Math.max(0,Math.min(G.cols-b.w,c));r=Math.max(0,Math.min(G.rows-b.h,r));
 return{slot,r,c};
}
function trayHit(x,y){for(let i=0;i<3;i++){const r=view.trayRects[i];
 if(r&&x>=r.x-4&&x<=r.x+r.w+4&&y>=r.y-6&&y<=r.y+r.h+6)return i}return -1}
function dropSearch(slot,r,c){
 const p=pieces[slot];if(fits(p,r,c))return{r,c};
 const order=[[0,1],[1,0],[0,-1],[-1,0],[1,1],[-1,-1],[1,-1],[-1,1]];
 for(const[dr,dc]of order)if(fits(p,r+dr,c+dc))return{r:r+dr,c:c+dc};
 return null;
}
canvas.addEventListener("pointerdown",e=>{
 if(screen!=="game")return;
 e.preventDefault();kbActive=false;
 if(paused){togglePause(false);return}
 if(!running||ended)return;
 ac();
 const p=point(e);
 const slot=trayHit(p.x,p.y);
 if(slot>=0&&pieces[slot]){
  const was=selected===slot;
  selected=slot;
  const lift=TOUCH?view.cell*1.25:view.cell*.35;
  drag={slot,px:p.x,py:p.y,ax:p.x,ay:p.y-lift,lift,sx:p.x,sy:p.y,moved:false,was};
  preview=candidate(drag.ax,drag.ay,slot);
  try{canvas.setPointerCapture(e.pointerId)}catch(_){}
  SFX.tap();
  return;
 }
 /* tap the board with a selected piece */
 if(pieces[selected]&&p.x>view.bx-view.cell&&p.x<view.bx+view.bw+view.cell&&p.y>view.by-view.cell&&p.y<view.by+view.bh+view.cell){
  const cand=candidate(p.x,p.y,selected);
  if(cand){const d=dropSearch(selected,cand.r,cand.c);
   if(d){place(selected,d.r,d.c);preview=null;return}}
  SFX.deny();
 }
});
canvas.addEventListener("pointermove",e=>{
 if(screen!=="game")return;
 if(!drag)return;
 e.preventDefault();
 const p=point(e);
 if(Math.abs(p.x-drag.sx)>5||Math.abs(p.y-drag.sy)>5)drag.moved=true;
 drag.px=p.x;drag.py=p.y;drag.ax=p.x;drag.ay=p.y-drag.lift;
 preview=candidate(drag.ax,drag.ay,drag.slot);
});
function endDrag(e){
 if(!drag)return;
 if(e&&e.preventDefault)e.preventDefault();
 const d=drag;drag=null;
 if(!d.moved){
  preview=null;
  if(d.was)rotateSelected();
  return;
 }
 if(preview){
  const hit=dropSearch(d.slot,preview.r,preview.c);
  if(hit){place(d.slot,hit.r,hit.c);preview=null;return}
 }
 preview=null;SFX.deny();
}
canvas.addEventListener("pointerup",endDrag);
canvas.addEventListener("pointercancel",()=>{drag=null;preview=null});
canvas.addEventListener("contextmenu",e=>e.preventDefault());
function cycle(dir){
 for(let n=1;n<=3;n++){const i=(selected+dir*n+9)%3;if(pieces[i]){selected=i;SFX.tap();return}}
}
addEventListener("keydown",e=>{
 if(e.code==="Escape"){
  if(!$("howModal").classList.contains("hidden")){show($("howModal"),false);e.preventDefault();return}
  if(screen==="game"&&running&&!ended){togglePause();e.preventDefault();return}
  if(screen==="stages"){showScreen("title");e.preventDefault();return}
  return;
 }
 if(screen!=="game")return;
 if(e.code==="KeyP"){togglePause();e.preventDefault();return}
 if(e.code==="KeyR"&&ended){retry();e.preventDefault();return}
 if(!running||paused||ended)return;
 kbActive=true;
 if(e.code==="KeyZ"||e.code==="KeyU"){doUndo();e.preventDefault();return}
 if(e.code==="KeyH"){doHint();e.preventDefault();return}
 if(e.code==="KeyR"){rotateSelected();e.preventDefault();return}
 if(e.code==="KeyQ"||e.code==="Digit1"){cycle(-1);e.preventDefault();return}
 if(e.code==="KeyE"||e.code==="Digit3"||e.code==="Digit2"||e.code==="Tab"){cycle(1);e.preventDefault();return}
 if(e.code==="ArrowLeft"||e.code==="KeyA")cursor.c=Math.max(0,cursor.c-1);
 else if(e.code==="ArrowRight"||e.code==="KeyD")cursor.c=Math.min(G.cols-1,cursor.c+1);
 else if(e.code==="ArrowUp"||e.code==="KeyW")cursor.r=Math.max(0,cursor.r-1);
 else if(e.code==="ArrowDown"||e.code==="KeyS")cursor.r=Math.min(G.rows-1,cursor.r+1);
 else if(e.code==="Enter"||e.code==="Space"){
  const p=pieces[selected];
  if(p){const d=dropSearch(selected,cursor.r,cursor.c);if(d)place(selected,d.r,d.c);else SFX.deny()}
  e.preventDefault();return}
 else return;
 e.preventDefault();
});
/* ---- buttons ---- */
$("goStages").addEventListener("click",()=>{SFX.ui();showScreen("stages")});
$("goEndless").addEventListener("click",()=>{ac();startEndless()});
$("goHow").addEventListener("click",()=>{SFX.ui();buildHow();show($("howModal"),true)});
$("howClose").addEventListener("click",()=>{SFX.ui();show($("howModal"),false)});
$("howModal").addEventListener("click",e=>{if(e.target===$("howModal"))show($("howModal"),false)});
$("stagesBack").addEventListener("click",()=>{SFX.ui();showScreen("title")});
$("backBtn").addEventListener("click",()=>{if(running&&!ended)togglePause(true);else leaveGame()});
$("pauseBtn").addEventListener("click",()=>togglePause());
$("pResume").addEventListener("click",()=>togglePause(false));
$("pRetry").addEventListener("click",()=>{togglePause(false);retry()});
$("pQuit").addEventListener("click",()=>{paused=false;show($("pauseOverlay"),false);leaveGame()});
$("rRetry").addEventListener("click",()=>{SFX.ui();retry()});
$("rList").addEventListener("click",()=>{SFX.ui();leaveGame()});
$("undoBtn").addEventListener("click",doUndo);
$("hintBtn").addEventListener("click",doHint);
$("rotateBtn").addEventListener("click",rotateSelected);
$("soundBtn").addEventListener("click",()=>{setSound(!sound);if(sound){ac();SFX.ui()}});
$("endlessCard").addEventListener("click",()=>{ac();startEndless()});
addEventListener("blur",()=>{if(screen==="game"&&running&&!ended)togglePause(true);suspendAudio()});
document.addEventListener("visibilitychange",()=>{
 if(document.hidden){if(screen==="game"&&running&&!ended)togglePause(true);suspendAudio()}
 else if(!paused)resumeAudio();
});
/* ============================ BOOT ============================ */
/* 트랙K 긴급수정(2026-08-03): 부트 시퀀스 개별 try/catch 격리. initLang/applyLang이
   던지면 원래는 그 아래 resize/showScreen/requestAnimationFrame까지 통째로 실행 안
   돼 게임 렌더 루프 자체가 시작 안 되는 구조였다(피고지고 사고에서 발견, 4종 공통
   구조). [가설 수정 — 실기기 확인 필요] */
try{loadSave()}catch(e){console.error("[boot] loadSave failed",e)}
try{sound=save.sound!==0}catch(e){console.error("[boot] sound flag init failed",e)}
try{initLang()}catch(e){console.error("[boot] initLang failed",e)}
try{applyLang()}catch(e){console.error("[boot] applyLang failed",e)}
try{setSound(sound)}catch(e){console.error("[boot] setSound failed",e)}
try{buildGrid({cols:9,rows:9})}catch(e){console.error("[boot] buildGrid failed",e)}
theme=THEMES[5];
resize();
showScreen("title");
/* 블룸 품질이 바뀌면(2↔1·off) DPR 상한이 바뀐다 → 캔버스·캐시 재생성. 로직 무관.
   -15: PrismPost 가 런 중에는 이 통지를 «미뤄» 두고 런이 끝난 프레임 끝에서 보낸다(런 중 캔버스 재할당 0). */
if(POST)POST.onQuality=function(){try{resize();gemCache.clear();plateKey="";bgKey=""}catch(_){}};
/* 디스플레이 서체(Outfit, 숫자·영문)를 캔버스가 첫 프레임부터 쓰도록 미리 적재. 실패해도 시스템 서체로 그린다. */
try{if(document.fonts&&document.fonts.load){document.fonts.load('700 20px "Outfit"').then(()=>{gemCache.clear()}).catch(()=>{})}}catch(_){}
/* 결과 화면 연출 — showResult()(무접촉)가 오버레이를 열면 MutationObserver 가 알아채고
   GSAP(Standard "No Charge" 라이선스, 상업 무료)로 카드 팝·통계 행 스태거·숫자 카운트업을 건다.
   GSAP 이 없으면(로드 실패) 아무 것도 하지 않는다 — 정적 결과 화면 그대로. */
(function(){
 const ov=$("resultOverlay");if(!ov||typeof MutationObserver!=="function")return;
 let wasHidden=true;
 function animate(){
  const g=window.gsap;if(!g)return;
  const card=ov.querySelector(".card"),rows=ov.querySelectorAll("#resultStats .row"),title=$("resultTitle");
  const reduce=matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  if(reduce)return;
  g.killTweensOf([card,rows,title]);
  g.fromTo(card,{scale:.92,opacity:0},{scale:1,opacity:1,duration:.42,ease:"back.out(1.5)",clearProps:"transform,opacity"});
  g.fromTo(title,{y:10,opacity:0},{y:0,opacity:1,duration:.4,delay:.08,ease:"power3.out",clearProps:"transform,opacity"});
  rows.forEach((row,i)=>{
   g.fromTo(row,{y:12,opacity:0},{y:0,opacity:1,duration:.38,delay:.16+i*.07,ease:"power3.out",clearProps:"transform,opacity"});
   const b=row.querySelector("b");if(!b)return;
   const raw=b.textContent||"",m=/^(\D*)(\d[\d,]*)(.*)$/.exec(raw);if(!m)return;
   const target=parseInt(m[2].replace(/,/g,""),10);if(!Number.isFinite(target)||target<=0)return;
   const o={v:0};b.textContent=m[1]+"0"+m[3];
   g.to(o,{v:target,duration:Math.min(.9,.35+target/8000),delay:.2+i*.07,ease:"power2.out",
    onUpdate(){b.textContent=m[1]+Math.round(o.v)+m[3]},onComplete(){b.textContent=raw}});
  });
 }
 new MutationObserver(()=>{const hid=ov.classList.contains("hidden");if(wasHidden&&!hid)animate();wasHidden=hid}).observe(ov,{attributes:true,attributeFilter:["class"]});
})();
let lastT=performance.now(),acc=0;
const STEP=1/60;
function loop(now){
 requestAnimationFrame(loop);
 const dt=Math.min(.1,(now-lastT)/1000);lastT=now;
 if(!paused){acc+=dt;let guard=0;while(acc>=STEP&&guard++<6){update(STEP);acc-=STEP}}
 else{bgT+=dt}
 if(mode==="endless"&&screen==="game")endlessTheme();
 draw();
}
requestAnimationFrame(loop);

})();
