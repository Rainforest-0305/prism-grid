#!/usr/bin/env node
/**
 * 퍼즐 규칙·점수·조작·저장·리워드/계측 훅 «로직 함수·테이블»이 정본(2026-08-24 빌드)과 바이트 단위로 같은지 증명한다.
 *   node scripts/check_logic_bytes.mjs [pristine.js] [patched.js]
 * 방식: 두 파일에서 같은 이름의 최상위 function / const / let 선언 본문을 잘라 비교.
 *       ALLOWED 에 «없는» 이름은 전부 보호 대상(반드시 동일). ALLOWED 는 렌더/사운드/UI 연출만.
 *       선언에 안 잡히는 최상위 구간(입력 리스너·버튼 배선·부팅 try 블록·루프 시작)은 VERBATIM 으로 통째 대조.
 *       양성대조: place() 에 공백 1개를 넣은 사본 → FAIL 이어야 한다.
 */
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const A = process.argv[2] || resolve(ROOT, 'scripts/_pristine_game_20260824.js');
const B = process.argv[3] || resolve(ROOT, 'public/game/prism-grid-game.js');

/* 달라져도 되는 이름(렌더·사운드·UI 연출) — 이 밖의 모든 최상위 선언은 보호 대상 */
const ALLOWED = new Set([
  'canvas', 'POST', 'ctxMain', 'ctx', 'vs', 'vr', 'glow',          // E1 컨텍스트 배선·시각 난수
  'COLORS', 'THEMES',                                               // E2/E3 팔레트(키·id 순서는 패치 스크립트가 별도 검증)
  'ZZR', 'zzfxG', 'ZZ_MASTER', 'ZZ', 'zz', 'SFX',                  // E4 효과음
  'FONT', 'resize',                                                 // E5 서체 / E6 dpr 상한(기하 무변경)
  'gemCache', 'gemSprite', 'drawGem', 'drawSpecialMark', 'drawTile',// E7 타일
  'AMB', 'bgCv', 'BEAMS', 'ambCache', 'ambSprite', 'ensureBgCache', 'drawBackground', // E8 배경
  'SWN', 'SPN', 'PRN', 'vfxStep', 'seenFx', 'spawnSweep', 'spawnSpark', 'spawnPlaceRing', 'observeEvents', 'stepVfx', 'fxActive',
  'plateCv', 'boardPlate', 'drawBoard', 'drawTray', 'drawFx', 'drawFxWorld', 'drawFxText', 'drawBanner', 'drawInfoPanel', 'draw',
]);
/* 선언 추출기가 못 보는 최상위 구간 — 정본 원문이 패치본에 «그대로» 있어야 한다 */
const VERBATIM_RANGES = [
  ['canvas.addEventListener("pointerdown",e=>{', 'function cycle(dir){'],
  ['addEventListener("keydown",e=>{\n if(e.code==="Escape"){', '/* ============================ BOOT'],
  ['try{loadSave()}catch(e)', 'let lastT=performance.now(),acc=0;'],
  ['let lastT=performance.now(),acc=0;', '})();'],
  ['try{if(typeof window!==\'undefined\'){\n  window.__prismRewardNonce', 'let clearFx=[]'],
  ['addEventListener("resize",()=>{resize();renderStageList();syncLangPos()});', '/* ============================ DRAW HELPERS'],
  ['addEventListener("pointerdown",noteGesture,{passive:true});', 'function setSound(on){'],
];

function extract(src) {
  src = src.replace(/\r\n/g, '\n');
  const out = new Map();
  const re = /^(?:function\s+([A-Za-z_$][\w$]*)\s*\(|const\s+([A-Za-z_$][\w$]*)\s*=|let\s+([A-Za-z_$][\w$]*)\s*=)/gm;
  let m; const starts = [];
  while ((m = re.exec(src))) starts.push({ name: m[1] || m[2] || m[3], idx: m.index, kind: m[1] ? 'fn' : 'decl' });
  for (let k = 0; k < starts.length; k++) {
    const s = starts[k]; let end;
    if (s.kind === 'fn') {
      let depth = 0, i = src.indexOf('{', s.idx), started = false;
      for (; i < src.length; i++) { const ch = src[i]; if (ch === '{') { depth++; started = true; } else if (ch === '}') { depth--; if (started && depth === 0) { end = i + 1; break; } } }
      const next = starts[k + 1] ? starts[k + 1].idx : src.length;
      if (end === undefined || end > next) end = next;
    } else {
      end = starts[k + 1] ? starts[k + 1].idx : src.length;
      const seg = src.slice(s.idx, end); const last = seg.lastIndexOf(';');
      end = s.idx + (last >= 0 ? last + 1 : seg.length);
    }
    const text = src.slice(s.idx, end);
    out.set(s.name, out.has(s.name) ? out.get(s.name) + '\n/*dup*/\n' + text : text);
  }
  return out;
}
const sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
function run(aSrc, bSrc, quiet) {
  const a = extract(aSrc), b = extract(bSrc);
  let fail = 0; const same = [], changed = [], allowedChanged = [], newNames = [];
  for (const [name, text] of a) {
    if (ALLOWED.has(name)) { if (b.get(name) !== text) allowedChanged.push(name); continue; }
    if (!b.has(name)) { fail++; changed.push(`${name}: MISSING`); continue; }
    if (b.get(name) === text) same.push(name); else { fail++; changed.push(`${name}: ${sha(text)} → ${sha(b.get(name))}`); }
  }
  for (const name of b.keys()) if (!a.has(name)) { if (!ALLOWED.has(name)) { fail++; changed.push(`${name}: NEW but not allowed`); } else newNames.push(name); }
  const vb = bSrc.replace(/\r\n/g, '\n'), va = aSrc.replace(/\r\n/g, '\n');
  const verb = [];
  for (const [s, e] of VERBATIM_RANGES) {
    const i = va.indexOf(s); const j = va.indexOf(e, i + 1);
    if (i < 0 || j < 0) { fail++; verb.push(`range not found in pristine: ${s.slice(0, 30)}`); continue; }
    const seg = va.slice(i, j);
    if (!vb.includes(seg)) { fail++; verb.push(`VERBATIM BROKEN: ${s.slice(0, 40)}…`); } else verb.push(`ok ${seg.length}B ${s.slice(0, 30)}…`);
  }
  if (!quiet) {
    console.log(`protected identical: ${same.length}/${same.length + changed.length}`);
    console.log(`allowed changed (${allowedChanged.length}): ${allowedChanged.join(', ')}`);
    console.log(`new (allowed): ${newNames.join(', ')}`);
    if (changed.length) console.log('PROTECTED CHANGED:\n  ' + changed.join('\n  '));
    console.log('verbatim ranges:\n  ' + verb.join('\n  '));
  }
  return fail;
}
const aSrc = readFileSync(A, 'utf8'), bSrc = readFileSync(B, 'utf8');
let fail = run(aSrc, bSrc, false);
/* 양성대조 1: 보호 함수(place)에 공백 1개 */
{
  const c = bSrc.replace('function place(slot,r,c){\n const p=pieces[slot];', 'function place(slot,r,c){\n const p =pieces[slot];');
  const det = c !== bSrc && run(aSrc, c, true) > 0;
  console.log('positive control 1 (place + 1 space):', det ? 'DETECTED' : 'NOT DETECTED'); if (!det) fail++;
}
/* 양성대조 2: 선언 밖 구간(버튼 배선) 변조 */
{
  const c = bSrc.replace('$("undoBtn").addEventListener("click",doUndo);', '$("undoBtn").addEventListener("click",doHint);');
  const det = c !== bSrc && run(aSrc, c, true) > 0;
  console.log('positive control 2 (button wiring swap):', det ? 'DETECTED' : 'NOT DETECTED'); if (!det) fail++;
}
console.log(fail ? `RESULT: FAIL (${fail})` : 'RESULT: PASS');
process.exit(fail ? 1 : 0);
