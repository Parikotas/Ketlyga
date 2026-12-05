// =====================================================================
//  Helpers for ads built around a finished voice-over file (ElevenLabs etc.)
// =====================================================================
// list: [[start, end, caption], ...] measured on the voice file; VO = where the file starts in the ad
// optional 4th element = caption end (source time); otherwise it hands off cleanly before the next line
function voCues(list,VO,T){ return list.map(([a,b,cap,end],i)=>({s:a+VO,dur:b-a,cap,e:end!=null?end+VO:(i+1<list.length?list[i+1][0]+VO-.25:T-.3)})); }
async function voTrack(K,url,at,gain=1.1){ try{ const r=await fetch(url); const buf=await K.ctx.decodeAudioData(await r.arrayBuffer());
    const s=K.ctx.createBufferSource(); s.buffer=buf; const g=K.ctx.createGain(); g.gain.value=gain; s.connect(g); g.connect(K.ctx.destination); s.start(at); return buf.duration;
  }catch(e){ console.error('voice',e); return 0; } }
function pointUp(cx,cy,r){ x.save(); x.font=EMF(r*2); x.textAlign='center'; x.textBaseline='middle'; x.fillText('👆',cx,cy); x.restore(); }
// end card: logo, ketlyga.lt, button, optional "Nuoroda bio" chip and Regitra disclaimer, confetti, car
function ctaEnd(t,t0,label='Išbandyk nemokamai',bio=true,disc=false){
  ssLockup(W/2,540,p(t,t0,t0+.5)); bounceText('ketlyga.lt',W/2,700,120,S.green,t0+.3,t,{wiggle:.02});
  ssButton(W/2,900,label,p(t,t0+.9,t0+1.3),t);
  if(bio){ const kb=p(t,t0+1.3,t0+1.7); if(kb>0) ssChip(W/2,1060+Math.sin(t*6)*10,'Nuoroda bio',kb,S.card2,S.text,40,pointUp); }
  if(disc) fadeLine('Nesusijusi su AB „Regitra“',W/2,bio?1150:1050,F(500,26),'#5B667C',p(t,t0+1.5,t0+2),10);
  confetti(t,t0+.95,W/2,900,70,21); const kc=p(t,t0+1.6,t0+5.2); if(kc>0&&kc<1) car(lerp(-220,W+220,kc),1260,220,S.green,t); }
// scene visibility helper: fade-out factor for a scene ending at `end`
const fo=(t,end,d=.3)=>1-p(t,end-d,end);
// small app-like feature row with emoji sticker
function featureRow(cy,em,label,k,t,ko=1,checkK=0){ if(k<=0) return; const e=eOut5(k); x.save(); x.globalAlpha=clamp(k*2)*ko; x.translate((1-e)*-700,0);
  ssCard(100,cy-74,880,148,36,S.card,S.line,2); sticker(em,195,cy,110,1,t,S.card2); text(label,280,cy+2,F(800,label.length>22?38:44),S.text,'left'); x.restore();
  if(checkK>0){ x.save(); x.globalAlpha=ko; ssCheck(905,cy,lerp(10,40,eBack(checkK)),S.green,checkK); x.restore(); } }

// ---------- content-video helpers ----------
function gauge(cx,cy,r,v){ x.save(); x.translate(cx,cy); x.lineCap='round';
  x.strokeStyle=S.line; x.lineWidth=r*.16; x.beginPath(); x.arc(0,0,r,Math.PI*.8,Math.PI*2.2); x.stroke();
  const g=x.createLinearGradient(-r,0,r,0); g.addColorStop(0,S.green); g.addColorStop(.6,YEL); g.addColorStop(1,S.red);
  x.strokeStyle=g; x.beginPath(); x.arc(0,0,r,Math.PI*.8,Math.PI*.8+Math.PI*1.4*clamp(v)); x.stroke();
  const a=Math.PI*.8+Math.PI*1.4*clamp(v); x.strokeStyle='#FFFFFF'; x.lineWidth=r*.06; x.beginPath(); x.moveTo(0,0); x.lineTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8); x.stroke();
  circle(0,0,r*.1,'#FFFFFF'); x.restore(); }
// real sign image on a white rounded card
function signCard(img,cx,cy,size,k=1,rot=0){ if(k<=0) return; x.save(); x.translate(cx,cy); x.rotate(rot); const e=eBack(clamp(k)); x.scale(e,e); x.globalAlpha*=clamp(k*2);
  x.save(); x.globalAlpha*=.35; rr(-size/2,-size/2+14,size,size,size*.12); x.fillStyle='#000'; x.fill(); x.restore();
  rr(-size/2,-size/2,size,size,size*.12); x.fillStyle='#FFFFFF'; x.fill(); drawContain(img,0,0,size*.84); x.restore(); }
// top-down car pointing up (rot = 0) or down (rot = PI)
function topCar(cx,cy,w,h,col,rot=0){ x.save(); x.translate(cx,cy); x.rotate(rot);
  x.save(); x.globalAlpha*=.35; rr(-w/2+6,-h/2+10,w,h,w*.3); x.fillStyle='#000'; x.fill(); x.restore();
  rr(-w/2,-h/2,w,h,w*.3); x.fillStyle=col; x.fill(); rr(-w*.36,-h*.28,w*.72,h*.2,w*.12); x.fillStyle='#CFEFFF'; x.fill();
  rr(-w*.36,h*.12,w*.72,h*.16,w*.1); x.fill(); circle(-w*.3,-h*.46,w*.08,'#FFE58A'); circle(w*.3,-h*.46,w*.08,'#FFE58A'); x.restore(); }
// numbered rule badge + text block
function ruleCard(n,lines,k,t,em){ if(k<=0) return; const e=eOut5(k); x.save(); x.globalAlpha*=clamp(k*2); x.translate(0,(1-e)*120);
  ssCard(90,760,900,lines.length*70+120,40,S.card,S.line,2); circle(170,840,50,S.green); text(String(n),170,844,F(900,56),S.gdark);
  lines.forEach((l,i)=>text(l,250,830+i*70,F(800,48),S.text,'left')); if(em) sticker(em,880,700,170,k,t); x.restore(); }
