/* 프리즘 그리드 — 출석표 UI (2026-08-30). «읽기 전용».
   규칙·기록은 래퍼 src/attendance.ts(무접촉)가 소유한다: KST 날짜 기준 하루 1회 체크인, 연속(streak) 갱신,
   저장 키 prism:attendanceV1 = {lastDate:'YYYY-MM-DD', streak:number}. src/toss/storage.ts 는 네이티브 저장과
   «동시에» localStorage 에도 항상 같은 값을 쓰므로(localSet 선행) 여기서는 localStorage 만 읽는다.
   이 파일은 어떤 키도 «쓰지 않는다». 기록이 없으면(옛 세이브·첫 방문) 빈 상태로 그린다 → 옛 세이브 호환.
   보상 금액·자원 지급은 이 게임에 없다(attendance.ts 헤더) — 표에도 만들어 내지 않는다. 표시만 한다. */
(function(){
"use strict";
var KEY="prism:attendanceV1",CYCLE=7;
var T={
  ko:{title:function(n){return"출석 "+n+"일째"},empty:"출석 기록",sub:function(d){return d+"/"+CYCLE+"일"},
      foot:function(n,d){return d>=CYCLE?"<b>"+CYCLE+"일 달성!</b> 내일부터 새 주기가 시작돼요":"내일 오면 <b>"+(n+1)+"일째</b>예요"},
      footEmpty:"매일 접속하면 연속 기록이 쌓여요",footStale:function(n){return"오늘 접속하면 <b>"+(n+1)+"일째</b>예요"},
      mini:function(n,d){return"출석 <b>"+n+"일째</b> · "+d+"/"+CYCLE},miniEmpty:"오늘 첫 출석",aria:"출석표"},
  en:{title:function(n){return"Day "+n+" streak"},empty:"Attendance",sub:function(d){return d+"/"+CYCLE},
      foot:function(n,d){return d>=CYCLE?"<b>"+CYCLE+"-day cycle complete!</b> A new cycle starts tomorrow":"Come back tomorrow for <b>day "+(n+1)+"</b>"},
      footEmpty:"Check in every day to build a streak",footStale:function(n){return"Check in today for <b>day "+(n+1)+"</b>"},
      mini:function(n,d){return"Streak <b>day "+n+"</b> · "+d+"/"+CYCLE},miniEmpty:"First check-in today",aria:"Attendance"}
};
function lang(){return(document.documentElement.lang||"ko").slice(0,2)==="en"?"en":"ko"}
function kstKey(now){var k=new Date(now+9*60*60*1000);return k.getUTCFullYear()+"-"+String(k.getUTCMonth()+1).padStart(2,"0")+"-"+String(k.getUTCDate()).padStart(2,"0")}
function read(){
  try{var raw=localStorage.getItem(KEY);if(!raw)return null;var o=JSON.parse(raw);
    if(!o||typeof o!=="object")return null;var s=o.streak|0,d=typeof o.lastDate==="string"?o.lastDate:"";
    if(s<=0||!/^\d{4}-\d{2}-\d{2}$/.test(d))return null;return{streak:s,lastDate:d}}catch(_){return null}
}
function icon(k){return'<svg class="pgi" aria-hidden="true"><use href="#pg-'+k+'"></use></svg>'}
var strip=null,mini=null,lastSig="";
function build(){
  var hero=document.querySelector("#titleScreen .hero"),statrow=hero&&hero.querySelector(".statrow");
  if(statrow&&!strip){
    strip=document.createElement("section");strip.className="attend";strip.id="attendStrip";
    strip.innerHTML='<div class="attend-head"><b id="attendTitle"></b><span id="attendSub"></span></div><div class="attend-days" id="attendDays"></div><p class="attend-foot" id="attendFoot"></p>';
    statrow.insertAdjacentElement("beforebegin",strip); /* -16: 출석 카드가 통계 «위» */
  }
  var wrap=document.querySelector("#stageScreen .wrap"),card=wrap&&wrap.querySelector("#endlessCard");
  if(card&&!mini){mini=document.createElement("div");mini.className="attend-mini";mini.id="attendMini";card.insertAdjacentElement("beforebegin",mini)}
}
function render(){
  build();if(!strip)return;
  var L=T[lang()],rec=read(),today=kstKey(Date.now());
  var n=rec?rec.streak:0,isToday=!!rec&&rec.lastDate===today;
  var d=n>0?((n-1)%CYCLE)+1:0;              /* 사이클 안 위치(1..7) */
  var sig=lang()+"|"+n+"|"+d+"|"+isToday;
  if(sig===lastSig)return;lastSig=sig;
  strip.setAttribute("aria-label",L.aria);
  document.getElementById("attendTitle").textContent=n>0?L.title(n):L.empty;
  document.getElementById("attendSub").textContent=L.sub(d);
  var days=document.getElementById("attendDays"),h="";
  for(var i=1;i<=CYCLE;i++){
    var done=i<=d&&n>0,tod=isToday&&i===d,cls="ad"+(done?" done":"")+(tod?" today":"")+(i===CYCLE?" last":"");
    h+='<div class="'+cls+'"'+(tod?' aria-current="date"':'')+'><i>'+icon(i===CYCLE?"spark":"check")+'</i><span>'+i+'</span></div>';
  }
  days.innerHTML=h;
  document.getElementById("attendFoot").innerHTML=!rec?L.footEmpty:(isToday?L.foot(n,d):L.footStale(n));
  if(mini)mini.innerHTML=icon("check")+"<span>"+(rec?L.mini(n,d):L.miniEmpty)+"</span>";
}
function boot(){
  render();
  /* 체크인은 래퍼가 비동기로 한다(네이티브 시계·저장). 배지가 뜨는 순간과 부팅 후 6초 동안 재확인한다. */
  var badge=document.getElementById("attendanceBadge");
  if(badge&&typeof MutationObserver==="function")new MutationObserver(render).observe(badge,{attributes:true,attributeFilter:["class"]});
  if(typeof MutationObserver==="function")new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  var k=0,tm=setInterval(function(){render();if(++k>=12)clearInterval(tm)},500);
  document.addEventListener("visibilitychange",function(){if(!document.hidden)render()});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
