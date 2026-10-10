/* Prism Grid — post-process layer (bloom). 2026-08-30 그래픽 고도화(네온 스레드 파일럿 기법 재사용) / 2차(-15): 네온 3차 규격 이식.
   게임 로직은 이 파일을 «모른다». 게임은 세계(배경·보드·타일·파티클)를 2D 캔버스(scene)에 그리고,
   이 레이어가 그 비트맵을 WebGL 텍스처로 받아 bright-pass → 1/2 → 1/4·1/8 블러 2겹을 가산해
   화면용 WebGL 캔버스에 뿌린다. 글자(점수 팝·등급 배너·정보판)는 원래 #game 캔버스(투명)에
   블룸 «뒤에» 그린다 — 글자는 번지지 않는다.
   WebGL 이 없거나 컨텍스트를 잃으면 init() 이 false 를 돌려주고 게임은 예전 경로(단일 캔버스)로 그린다. 폴백 결정은 «불가역».

   2차(-15) 수정 요지 — 네온 스레드 실기기 「관문 깜빡임」과 같은 구조를 «예방»:
   1. bright-pass 가 «2×2 블록 평균 뒤»에 문턱을 걸어, 타일 림·스펙큘러(1~4텍셀)가 블록 경계에 걸리는 위상에 따라
      블록 휘도가 문턱을 넘나들며 k 가 0↔1 로 튀는 구조였다(네온 실측: 이동 중 8프레임 max/min 54×).
      이제 텍셀을 «각각» soft-knee 문턱에 통과시킨 뒤 평균한다(품질 2: 2×2 → 1/2 해상도, 품질 1: 4×4 → 1/4 직행).
      블룸 에너지가 «덮는 면적에 비례» → 위상 무관. 문턱 .70/knee .20 은 그대로(유리 «면» L .45–.62 는 텍셀 단위로도 문턱 아래).
   2. 프래그먼트 정밀도 highp(지원 시). iOS(Apple GPU) 는 mediump=fp16 이라 1/1600 텍셀 좌표가 양자화돼 얇은 선 샘플이
      위치마다 흔들린다. 전해상도 샘플 좌표는 varying 대신 gl_FragCoord(항상 highp) 로 만들고 scene 텍스처는 NEAREST(1:1 정확 복사).
   3. 동적 품질(히스테리시스): 30프레임 창 ≥5/30 >19ms → 강등(2→1), 직전 전환 뒤 최소 체류 8s, 런 시작 1s 는 버림.
      0/30 이 15s 연속 → 회복(1→2, 세션당 ≤2회). 최후 보험(1→0 완전 off)은 22ms 초과 25%/90프레임 + 체류 8s 뒤
      k 400ms 크로스페이드 후 1회·불가역. DPR 상한 변경(2↔1.5)은 «런 중 절대 안 바뀐다» — 런이 끝난 뒤 적용(onQuality). */
(function(){
"use strict";
var PREC="#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n";
var VS="attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
/* soft-knee 문턱 — 텍셀 하나. 원본은 위가 0행(캔버스 업로드), FBO 는 아래가 0행이라 y 를 뒤집는다(UNPACK_FLIP_Y 안 씀).
   블록이 가장자리를 넘치면 CLAMP_TO_EDGE 가 가장자리 텍셀을 되풀이한다(무시 가능). */
var BR="uniform sampler2D s;uniform vec2 res;uniform float thr;uniform float knee;"+
"vec3 br(vec2 t){vec3 c=texture2D(s,t).rgb;float l=dot(c,vec3(.2126,.7152,.0722));float k=clamp((l-thr)/knee,0.,1.);k=k*k*(3.-2.*k);return c*k;}";
/* 품질 2: 출력 텍셀 하나 = 원본 2×2 블록(1/2 해상도). 텍셀 4개 각각 문턱 → 평균. */
var FS_BRIGHT2=PREC+BR+"void main(){vec2 b=floor(gl_FragCoord.xy)*2.;float y0=res.y-b.y-2.;vec3 a=vec3(0.);"+
"for(int j=0;j<2;j++){for(int i=0;i<2;i++){a+=br((vec2(b.x+float(i),y0+float(j))+.5)/res);}}gl_FragColor=vec4(a*.25,1.);}";
/* 품질 1: 출력 텍셀 하나 = 원본 4×4 블록(1/4 직행). 텍셀 16개 각각 문턱 → 평균(품질 2 경로와 에너지 등가). */
var FS_BRIGHT4=PREC+BR+"void main(){vec2 b=floor(gl_FragCoord.xy)*4.;float y0=res.y-b.y-4.;vec3 a=vec3(0.);"+
"for(int j=0;j<4;j++){for(int i=0;i<4;i++){a+=br((vec2(b.x+float(i),y0+float(j))+.5)/res);}}gl_FragColor=vec4(a*.0625,1.);}";
/* 2x2 bilinear downsample (1/2 -> 1/4, 1/4 -> 1/8): 입력은 이미 문턱을 지난 값이라 평균만 한다(위상 의존 없음) */
var FS_DOWN=PREC+"varying vec2 v;uniform sampler2D s;uniform vec2 px;"+
"void main(){vec3 c=(texture2D(s,v+px*vec2(-.5,-.5)).rgb+texture2D(s,v+px*vec2(.5,-.5)).rgb+texture2D(s,v+px*vec2(-.5,.5)).rgb+texture2D(s,v+px*vec2(.5,.5)).rgb)*.25;gl_FragColor=vec4(c,1.);}";
/* separable gaussian, 5 linear taps (= 9 texel) */
var FS_BLUR=PREC+"varying vec2 v;uniform sampler2D s;uniform vec2 d;"+
"void main(){vec3 c=texture2D(s,v).rgb*.2270270270;"+
"c+=(texture2D(s,v+d*1.3846153846).rgb+texture2D(s,v-d*1.3846153846).rgb)*.3162162162;"+
"c+=(texture2D(s,v+d*3.2307692308).rgb+texture2D(s,v-d*3.2307692308).rgb)*.0702702703;gl_FragColor=vec4(c,1.);}";
/* 합성: scene 은 gl_FragCoord 로 1:1 정확 샘플(NEAREST), 블러 2겹은 «실효» 가중 k1/k2(크로스페이드 중간값 포함)로 가산 */
var FS_COMP=PREC+"uniform sampler2D s;uniform sampler2D b1;uniform sampler2D b2;uniform vec2 res;uniform float k1;uniform float k2;"+
"void main(){vec2 u=gl_FragCoord.xy/res;vec3 c=texture2D(s,vec2(u.x,1.-u.y)).rgb+texture2D(b1,u).rgb*k1+texture2D(b2,u).rgb*k2;gl_FragColor=vec4(min(c,1.),1.);}";

var P={supported:false,on:false,auto:true,autoOff:false,quality:2,threshold:.70,knee:.20,tight:.55,wide:.42,
  scene:null,sctx:null,glc:null,gl:null,W:0,H:0,lost:false,frames:0,uploadMode:"",onQuality:null,downgrades:0,
  /* 2차: k1/k2 = 지금 프레임의 «실효» 블룸 가중(크로스페이드 중간값 포함). locked = 런 중(DPR 상한 고정). capLocked = 런 시작 시 결정된 DPR 상한.
     qlog = [프레임, 단계, 사유] (≤64). pending = 런이 끝나면 게임에 알릴 품질 변경(resize·캐시 재생성)이 있다. */
  k1:.55,k2:.42,fading:false,locked:false,capLocked:2,qlog:[],qChanges:0,pending:false};
var prog={},fbo={},quad=null,sceneTex=null,gl=null;
var FADE_MS=400;

function compile(type,src){
  var sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){throw new Error("shader: "+gl.getShaderInfoLog(sh))}
  return sh;
}
function link(fs){
  var p=gl.createProgram();gl.attachShader(p,compile(gl.VERTEX_SHADER,VS));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,fs));
  gl.bindAttribLocation(p,0,"a");gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)){throw new Error("link: "+gl.getProgramInfoLog(p))}
  var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);
  for(var i=0;i<n;i++){var inf=gl.getActiveUniform(p,i);u[inf.name]=gl.getUniformLocation(p,inf.name)}
  return{p:p,u:u};
}
function makeTex(w,h,nearest){
  var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  var f=nearest?gl.NEAREST:gl.LINEAR;
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  return t;
}
function makeFbo(w,h){
  var t=makeTex(w,h,false),f=gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  var ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  if(!ok)throw new Error("fbo incomplete");
  return{f:f,t:t,w:w,h:h};
}
function delFbo(o){if(!o)return;gl.deleteFramebuffer(o.f);gl.deleteTexture(o.t)}
function alloc(W,H){
  var wh=Math.max(1,Math.ceil(W/2)),hh=Math.max(1,Math.ceil(H/2));
  var w1=Math.max(1,Math.ceil(W/4)),h1=Math.max(1,Math.ceil(H/4)),w2=Math.max(1,Math.ceil(W/8)),h2=Math.max(1,Math.ceil(H/8));
  delFbo(fbo.h);delFbo(fbo.a1);delFbo(fbo.b1);delFbo(fbo.a2);delFbo(fbo.b2);
  fbo.h=P.quality>=2?makeFbo(wh,hh):null;
  fbo.a1=makeFbo(w1,h1);fbo.b1=makeFbo(w1,h1);fbo.a2=makeFbo(w2,h2);fbo.b2=makeFbo(w2,h2);
  if(sceneTex)gl.deleteTexture(sceneTex);
  sceneTex=makeTex(0,0,true);
  P.uploadMode="";
  P.W=W;P.H=H;
}
function pass(pr,target,bind){
  gl.useProgram(pr.p);
  gl.bindFramebuffer(gl.FRAMEBUFFER,target?target.f:null);
  gl.viewport(0,0,target?target.w:P.W,target?target.h:P.H);
  bind(pr.u);
  gl.drawArrays(gl.TRIANGLES,0,3);
}
function tex(unit,t){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t)}
function setupGL(){
  prog={};fbo={};sceneTex=null;
  prog.bright2=link(FS_BRIGHT2);prog.bright4=link(FS_BRIGHT4);prog.down=link(FS_DOWN);prog.blur=link(FS_BLUR);prog.comp=link(FS_COMP);
  quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  P.W=0;
}
function nowMs(){return(typeof performance!=="undefined"&&performance.now)?performance.now():Date.now()}
function qlog(q,why){if(P.qlog.length<64)P.qlog.push([P.frames,q,why])}
/* 게임에 «품질이 바뀌었다(DPR 상한·캐시)» 를 알린다. 런 중이면 미뤄 두고 런이 끝난 프레임 끝에서 알린다(캔버스 재할당은 런 밖에서만). */
function notify(){
  if(typeof P.onQuality!=="function"){P.pending=false;return}
  if(P.locked){P.pending=true;return}
  P.pending=false;try{P.onQuality(P.quality)}catch(_){}
}
/* 폴백은 한 번 결정·불가역: 컨텍스트를 잃으면 이 세션은 끝까지 단일 캔버스 경로. 복구 이벤트는 무시한다(프레임 단위 왕복 금지). */
function drop(why){
  P.lost=true;P.on=false;
  if(P.glc)P.glc.style.visibility="hidden";
  qlog(-1,why);
  try{console.info("[prism-post] bloom dropped for this session ("+why+")")}catch(_){}
  notify();
}

P.init=function(gameCanvas){
  try{
    if(typeof window==="undefined"||!window.WebGLRenderingContext)return false;
    if(/[?&]bloom=off\b/.test(location.search))return false;
    var q=/[?&]bloom=(\d)/.exec(location.search);if(q)P.quality=Math.max(1,Math.min(2,+q[1]));
    var glc=document.createElement("canvas");
    glc.id="prismGL";glc.setAttribute("aria-hidden","true");
    glc.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:0";
    var attrs={alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:"high-performance",failIfMajorPerformanceCaveat:false};
    gl=glc.getContext("webgl",attrs)||glc.getContext("experimental-webgl",attrs);
    if(!gl)return false;
    P.gl=gl;P.glc=glc;
    setupGL();
    P.scene=document.createElement("canvas");
    P.sctx=P.scene.getContext("2d",{alpha:false});
    if(!P.sctx)return false;
    gameCanvas.parentNode.insertBefore(glc,gameCanvas);
    glc.addEventListener("webglcontextlost",function(e){e.preventDefault();drop("context lost")},false);
    P.supported=true;P.on=true;
    P.k1=P.tight;P.k2=P.wide;kFrom=[P.k1,P.k2];kTo=[P.k1,P.k2];
    P.capLocked=capFor();
    return true;
  }catch(e){try{console.warn("[prism-post] disabled:",e&&e.message)}catch(_){}P.supported=false;P.on=false;return false}
};
/* scene 캔버스 DPR 상한: 품질 2 → 2, 품질 1 → 1.5, 꺼짐 → 2(게임 기본). 런 중에는 런 시작 시 값을 그대로 돌려준다(고정). */
function capFor(){return(P.supported&&P.on&&!P.lost&&P.quality===1)?1.5:2}
P.dprCap=function(){return P.locked?P.capLocked:capFor()};
/* 프레임 시작: 세계를 그릴 2D 컨텍스트(블룸 켜짐) 또는 null(꺼짐 → 게임이 #game 에 직접).
   lock=true(플레이 중) 이면 DPR 상한을 고정하고 품질 변경 통지를 미룬다 — 캔버스 재할당(프레임 홀·깜빡임)은 런 밖에서만. */
P.begin=function(w,h,dpr,lock){
  lock=!!lock;
  if(lock&&!P.locked){P.capLocked=capFor();qw=0;qbad=0;warm=2}
  P.locked=lock;
  if(!P.supported||!P.on||P.lost)return null;
  var W=Math.max(1,Math.round(w*dpr)),H=Math.max(1,Math.round(h*dpr));
  if(P.scene.width!==W||P.scene.height!==H){P.scene.width=W;P.scene.height=H}
  if(P.glc.width!==W||P.glc.height!==H){P.glc.width=W;P.glc.height=H}
  if(P.W!==W||P.H!==H)alloc(W,H);
  P.sctx.setTransform(dpr,0,0,dpr,0,0);
  return P.sctx;
};
/* 가중 크로스페이드: 전환은 즉시 점프가 아니라 k1/k2 400ms 스무스스텝. 완전 off 는 페이드가 끝난 «뒤» 1회. */
var kFrom=[.55,.42],kTo=[.55,.42],fadeT0=0,offPending=false;
function retarget(k){kFrom=[P.k1,P.k2];kTo=k;fadeT0=nowMs();P.fading=true}
function stepFade(){
  if(!P.fading)return;
  var a=(nowMs()-fadeT0)/FADE_MS;if(a>=1){a=1;P.fading=false}
  a=a*a*(3-2*a);
  P.k1=kFrom[0]+(kTo[0]-kFrom[0])*a;P.k2=kFrom[1]+(kTo[1]-kFrom[1])*a;
  if(!P.fading&&offPending){offPending=false;P.autoOff=true;P.setQuality(0,"auto-off")}
}
/* 프레임 끝: 업로드 → bright(텍셀별 문턱; 1/2 또는 1/4) → 블러 2겹 → 합성. 런 밖이면 미뤄 둔 품질 통지를 여기서 보낸다. */
P.end=function(){
  if(!P.locked&&P.pending)notify();
  if(!P.supported||!P.on||P.lost)return;
  stepFade();
  var W=P.W,H=P.H,k1=P.k1,k2=P.k2;
  tex(0,sceneTex);
  if(P.uploadMode!=="sub"){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,P.scene);P.uploadMode="sub"}
  else gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,P.scene);
  var h=fbo.h,a1=fbo.a1,b1=fbo.b1,a2=fbo.a2,b2=fbo.b2;
  if(h){
    pass(prog.bright2,h,function(u){tex(0,sceneTex);gl.uniform1i(u.s,0);gl.uniform2f(u.res,W,H);gl.uniform1f(u.thr,P.threshold);gl.uniform1f(u.knee,P.knee)});
    pass(prog.down,a1,function(u){tex(0,h.t);gl.uniform1i(u.s,0);gl.uniform2f(u.px,1/h.w,1/h.h)});
  }else{
    pass(prog.bright4,a1,function(u){tex(0,sceneTex);gl.uniform1i(u.s,0);gl.uniform2f(u.res,W,H);gl.uniform1f(u.thr,P.threshold);gl.uniform1f(u.knee,P.knee)});
  }
  pass(prog.blur,b1,function(u){tex(0,a1.t);gl.uniform1i(u.s,0);gl.uniform2f(u.d,1/a1.w,0)});
  pass(prog.blur,a1,function(u){tex(0,b1.t);gl.uniform1i(u.s,0);gl.uniform2f(u.d,0,1/a1.h)});
  pass(prog.down,a2,function(u){tex(0,a1.t);gl.uniform1i(u.s,0);gl.uniform2f(u.px,1/a1.w,1/a1.h)});
  pass(prog.blur,b2,function(u){tex(0,a2.t);gl.uniform1i(u.s,0);gl.uniform2f(u.d,1/a2.w,0)});
  pass(prog.blur,a2,function(u){tex(0,b2.t);gl.uniform1i(u.s,0);gl.uniform2f(u.d,0,1/a2.h)});
  pass(prog.comp,null,function(u){tex(0,sceneTex);tex(1,a1.t);tex(2,a2.t);gl.uniform1i(u.s,0);gl.uniform1i(u.b1,1);gl.uniform1i(u.b2,2);gl.uniform2f(u.res,W,H);gl.uniform1f(u.k1,k1);gl.uniform1f(u.k2,k2)});
  P.frames++;
};
/* 품질 단계 설정. 2→1/1→2 는 bright 경로(에너지 등가)만 즉시 바뀌고 DPR 상한은 런 뒤에. 0 은 off(자동이면 불가역). */
P.setQuality=function(q,why){
  if(!P.supported)return;
  q=Math.max(0,Math.min(2,q|0));
  if(P.autoOff&&q>0)return;
  var was=P.quality;if(was===q)return;
  P.quality=q;P.on=q>0&&!P.lost;P.qChanges++;dwell=0;qgood=0;
  if(P.glc)P.glc.style.visibility=P.on?"visible":"hidden";
  P.W=0;/* 다음 begin 에서 재할당(1/2 경로 유무) */
  qlog(q,why||"manual");
  try{console.info("[prism-post] quality "+was+" -> "+q+" ("+(why||"manual")+")")}catch(_){}
  notify();
};
P.setEnabled=function(v){P.setQuality(v?2:0,"manual")};
/* 60fps 감시(히스테리시스). 게임이 플레이 중 «움직이는» 프레임 간격(ms)을 넣어준다.
   30프레임 창마다 19ms 초과 수를 본다: ≥5/30 → 강등(2→1). 단, 직전 전환 뒤 «최소 체류 16창(8s)»(세션 첫 전환은 즉시).
   런 시작 직후 2창(1s)은 버린다(캐시 재생성·JIT 스파이크). 0/30 이 30창 연속(15s) → 회복(1→2) — 체류 충족 + 세션당 ≤2회.
   최후 보험: 품질 1 에서도 22ms 초과가 90프레임 중 25% 를 넘으면(체류 8s 뒤) k 400ms 페이드 뒤 완전 off(세션 내 1회, 불가역).
   판정은 렌더에만 영향 — 게임 로직·판정과 무관. */
var win=new Float32Array(90),wi=0,wn=0;
var qw=0,qbad=0,qgood=0,dwell=999,promos=0,warm=0;
var DWELL_MIN=16,GOOD_MIN=30,PROMO_MAX=2;
P.sample=function(ms){
  if(!P.auto||!P.on||P.lost||offPending)return;
  qw++;if(ms>19)qbad++;
  if(qw>=30){
    dwell++;
    if(warm>0){warm--;qw=0;qbad=0;return}
    if(qbad>=5){if(P.quality>1&&dwell>=DWELL_MIN){P.downgrades++;P.setQuality(P.quality-1,"bad "+qbad+"/30")}qgood=0}
    else if(qbad===0){if(++qgood>=GOOD_MIN&&P.quality<2&&dwell>=DWELL_MIN&&promos<PROMO_MAX){promos++;P.setQuality(P.quality+1,"good "+GOOD_MIN+"x30 #"+promos)}}
    else qgood=0;
    qw=0;qbad=0;
  }
  if(P.quality>1)return;
  win[wi]=ms;wi=(wi+1)%90;if(wn<90)wn++;
  if(wn<90)return;
  var bad=0;for(var i=0;i<90;i++)if(win[i]>22)bad++;
  if(bad>22&&dwell>=DWELL_MIN){offPending=true;P.downgrades++;retarget([0,0]);wn=0;wi=0;dwell=0;qlog(0,"off-fade "+bad+"/90");
    try{console.info("[prism-post] bloom auto-off ("+bad+"/90 frames > 22ms) — fading")}catch(_){}}
};
P.resetWindow=function(){wn=0;wi=0;qw=0;qbad=0;qgood=0};
window.PrismPost=P;
})();
