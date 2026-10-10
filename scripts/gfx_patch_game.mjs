#!/usr/bin/env node
/**
 * 프리즘 그리드 그래픽 고도화(2026-08-30) — 게임 본체 «렌더링·사운드만» 바꾸는 패치를 정본 사본에 재현 가능하게 적용한다.
 *   node scripts/gfx_patch_game.mjs
 * 입력: scripts/_pristine_game_20260824.js (정본 build/prism-grid/public/game/prism-grid-game.js 그대로, md5 249ba4e9…)
 * 출력: public/game/prism-grid-game.js
 * 규율: 앵커는 «정확히 1회» 존재해야 한다(아니면 throw). 퍼즐 규칙·점수·조작·저장·리워드 훅·계측 훅은
 *       한 글자도 건드리지 않는다 — 증명은 scripts/check_logic_bytes.mjs 가 한다.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const SRC = resolve(ROOT, 'scripts/_pristine_game_20260824.js');
const OUT = resolve(ROOT, 'public/game/prism-grid-game.js');
let js = readFileSync(SRC, 'utf8');
const crlf = js.includes('\r\n');
js = js.replace(/\r\n/g, '\n');
const log = [];
function count(s, sub) { return s.split(sub).length - 1; }
function patch(name, oldS, newS) {
  const n = count(js, oldS);
  if (n !== 1) throw new Error(`patch «${name}» anchor found ${n} times (need 1)`);
  js = js.replace(oldS, () => newS);
  log.push(name);
}
function replaceBlock(name, startAnchor, endAnchor, newText) {
  const i = js.indexOf(startAnchor);
  if (i < 0 || js.indexOf(startAnchor, i + 1) >= 0) throw new Error(`block «${name}» start anchor not unique`);
  const j = js.indexOf(endAnchor, i + startAnchor.length);
  if (j < 0) throw new Error(`block «${name}» end anchor missing`);
  js = js.slice(0, i) + newText + js.slice(j);
  log.push(name);
}

/* ───────────────────────── E1. 캔버스/컨텍스트 — 블룸 레이어 배선 + 시각 난수 ───────────────────────── */
patch('E1 ctx',
`const canvas=$("game"),ctx=canvas.getContext("2d",{alpha:false});`,
`const canvas=$("game");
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
function glow(px){return POST&&POST.on?0:px}`);

/* ───────────────────────── E2. 블록 5색 — 구분 가능성 우선(색약 대비: 파랑 축·명도 분리) ───────────────────────── */
replaceBlock('E2 COLORS', 'const COLORS=[\n', 'const THEMES=[',
`/* 그래픽 고도화(2026-08-30) DESIGN.md §2 — key(목표 텍스트 참조)는 그대로, 값만 재조정.
   적록색약(protan/deutan)은 파랑 축·명도로 구분한다: 로즈(B143) vs 바이올렛(B255), 민트(B154, L.66) vs
   골드(B79, L.70). 그 위에 색마다 «다른 컷 하이라이트»(facet)를 얹어 색이 안 보여도 모양으로 갈린다. */
const COLORS=[
 {hex:"#5fe0ff",lit:"#d6f8ff",key:"colorCyan",  facet:"bar"},
 {hex:"#ff6b8f",lit:"#ffd3dd",key:"colorRose",  facet:"dot"},
 {hex:"#ffcd4f",lit:"#fff1c2",key:"colorGold",  facet:"band"},
 {hex:"#a48bff",lit:"#e0d7ff",key:"colorViolet",facet:"tri"},
 {hex:"#4de89a",lit:"#c6ffe0",key:"colorMint",  facet:"lines"}
];
`);

/* ───────────────────────── E3. 테마 8종 — 배경 3톤 어둡게, 강조색은 블록 5색 계열로 통일 ───────────────────────── */
replaceBlock('E3 THEMES', 'const THEMES=[\n', '/* special tile types */',
`/* 테마는 id·순서·motif 를 유지한다(BGM_ROOT 인덱스·CHAPTERS.theme·갤러리 배너가 참조). 값만 재조정:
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
`);

/* ───────────────────────── E4. SFX — ZzFX(MIT) 보강: 놓기·줄지움·파편·클리어·실패 ───────────────────────── */
replaceBlock('E4 SFX', 'const SFX={', '/* -------- ambient BGM',
`/* ZzFX — Zuper Zmall Zound Zynth (Micro Edition). MIT License, Copyright 2019 Frank Force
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
`);

/* ───────────────────────── E5. 캔버스 서체 — 디스플레이(Outfit, 숫자·영문) + 시스템 한글 폴백 ───────────────────────── */
patch('E5 FONT',
`const FONT='system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans KR","Malgun Gothic","Noto Sans JP",Arial,sans-serif';`,
`const FONT='"Outfit",system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans KR","Malgun Gothic","Noto Sans JP",Arial,sans-serif';`);

/* ───────────────────────── E6. resize — DPR 상한을 블룸 품질 단계가 정한다(2 / 1.5) ───────────────────────── */
patch('E6 dpr cap',
` view.dpr=Math.min(devicePixelRatio||1,2);`,
` view.dpr=Math.min(devicePixelRatio||1,POST?POST.dprCap():2);`);

/* ───────────────────────── E7. 타일 — 유리/프리즘 질감(하이라이트·내부 광·경계 글로우·컷 facet) ───────────────────────── */
replaceBlock('E7 gems', 'const gemCache=new Map();', '/* ---- ambient background',
`const gemCache=new Map();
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
   ctx.fillStyle="#f4e6bf";ctx.font="700 "+Math.round(s*.3)+"px "+FONT;ctx.fillText("\\u00d72",cx,cy+s*.02);break}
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
`);

/* ───────────────────────── E8. 배경 깊이 — 정적 타일 캐시 + 광원 스프라이트 + 실루엣 스프라이트 ───────────────────────── */
replaceBlock('E8 background', 'const AMB=[];', '/* ---- board ---- */',
`/* 배경 3층: ① 정적 캐시(라디얼 그라데이션·큰 프리즘 파편 실루엣·도트 그리드·비네트, 테마×크기당 1회)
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
`);

/* ───────────────────────── E9. 보드 — 판 캐시(1회 래스터) + 완성줄 하이라이트 + 타일 ───────────────────────── */
replaceBlock('E9 drawBoard', 'function drawBoard(){', 'function drawTray(){',
`let plateCv=null,plateKey="";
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
`);

/* ───────────────────────── E10. 트레이 — 선택 슬롯 림 글로우, 등장 팝(back-out) ───────────────────────── */
replaceBlock('E10 drawTray', 'function drawTray(){', 'function drawDrag(){',
`function drawTray(){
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
`);

/* ───────────────────────── E11. 이펙트 — 세계층(파티클·링·스윕·파편) / 글자층(점수 팝) 분리 ───────────────────────── */
replaceBlock('E11 drawFx', 'function drawFx(){', 'function drawBanner(){',
`function drawFxWorld(){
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
`);

/* ───────────────────────── E12. 등급 배너 — 그라데이션 텍스트 → 단색 잉크 + 색 스트로크(가독) ───────────────────────── */
replaceBlock('E12 drawBanner', 'function drawBanner(){', 'function wrapText(',
`function drawBanner(){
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
  ctx.lineWidth=Math.max(2,fs*.12);ctx.strokeStyle="rgba(6,4,18,.85)";ctx.strokeText("\\u00d7"+bannerN,0,fs*.78);
  ctx.fillStyle="#ffd166";ctx.fillText("\\u00d7"+bannerN,0,fs*.78)}
 ctx.restore();
}
`);

/* ───────────────────────── E13. draw — 세계층(scene→블룸) / 글자층(#game) + 유휴 시 20Hz(더티 플래그) ───────────────────────── */
replaceBlock('E13 draw', 'function draw(){', 'function update(dt){',
`function draw(){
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
`);

/* ───────────────────────── E14. 부팅 꼬리 — 품질 변경 시 resize, 서체 프리로드, 결과 화면 연출(GSAP) ───────────────────────── */
patch('E14 tail',
`let lastT=performance.now(),acc=0;
const STEP=1/60;`,
`/* 블룸 품질이 바뀌면(2↔1·off) DPR 상한이 바뀐다 → 캔버스·캐시 재생성. 로직 무관.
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
   const raw=b.textContent||"",m=/^(\\D*)(\\d[\\d,]*)(.*)$/.exec(raw);if(!m)return;
   const target=parseInt(m[2].replace(/,/g,""),10);if(!Number.isFinite(target)||target<=0)return;
   const o={v:0};b.textContent=m[1]+"0"+m[3];
   g.to(o,{v:target,duration:Math.min(.9,.35+target/8000),delay:.2+i*.07,ease:"power2.out",
    onUpdate(){b.textContent=m[1]+Math.round(o.v)+m[3]},onComplete(){b.textContent=raw}});
  });
 }
 new MutationObserver(()=>{const hid=ov.classList.contains("hidden");if(wasHidden&&!hid)animate();wasHidden=hid}).observe(ov,{attributes:true,attributeFilter:["class"]});
})();
let lastT=performance.now(),acc=0;
const STEP=1/60;`);


/* ───────────────────────── E15. 가로 정보판 범례 — 원본 결함(m.icon 미정의 → "undefined" 출력) 수정: 색 스와치 ───────────────────────── */
patch('E15 info legend',
`   if(m.vshape){drawVectorGlyph(ctx,m.vshape,px0+6,y-4,6,m.tint)}
   else{ctx.fillStyle=m.tint;ctx.font="900 13px "+FONT;ctx.fillText(m.icon,px0,y)}`,
`   if(m.vshape){drawVectorGlyph(ctx,m.vshape,px0+6,y-4,6,m.tint)}
   else{ctx.fillStyle=m.tint;rr(px0+1,y-9,10,10,3);ctx.fill()}`);

/* ───────────────────────── 검증: 보호 대상 문자열이 그대로 있는가 ───────────────────────── */
for (const must of [
  'function place(slot,r,c){', 'function applyClear(rows,cols,pass){', 'function resolveAll(){', 'function computeStars(){',
  'function loadSave(){', 'function writeSave(){', 'window.__prismRewardNonce=__prismRewardNonce;', 'window.__prismTelemetryStageEnter',
  'function spawnBurst(r,c,col,n){', 'function spawnPlaceFx(r,c,cells,color){', 'function update(dt){', 'function loop(now){',
  'function layout(){', 'function updateHUD(){', 'function showResult(silent){', 'function renderStageList(){',
]) { if (!js.includes(must)) throw new Error('protected anchor vanished: ' + must); }
/* COLORS 키 순서 불변(목표 텍스트·맵 색 인덱스가 참조) */
const keys = [...js.matchAll(/key:"(color\w+)"/g)].map((m) => m[1]).join(',');
if (keys !== 'colorCyan,colorRose,colorGold,colorViolet,colorMint') throw new Error('COLORS keys changed: ' + keys);
const ids = [...js.matchAll(/\{id:"(\w+)",/g)].map((m) => m[1]).join(',');
if (ids !== 'dawn,ember,tidal,nova,aurora,dusk,solar,abyss') throw new Error('THEMES ids changed: ' + ids);

writeFileSync(OUT, crlf ? js.replace(/\n/g, '\r\n') : js);
console.log(`patched ${log.length} blocks → ${OUT}\n  ` + log.join('\n  '));
