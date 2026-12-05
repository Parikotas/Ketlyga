// =====================================================================
//  Saugus startas â€” "fun" kit: bouncy headlines, emoji stickers, confetti, cartoon car, playful music.
//  Loaded after engine.js and ss.js.
// =====================================================================
const FUN=['#34D06B','#FFD23F','#FF5DA2','#4DA3FF','#FF8A3D','#9B7BFF'];
const YEL='#FFD23F';
const EMF=s=>`${s}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;

function funBg(t,glow='52,208,107'){ ssBg(t,glow,1); const r=rng(5);
  for(let i=0;i<16;i++){ const bx=r()*W, by=r()*H, s=24+r()*44, sp=.3+r()*.6, col=FUN[i%6];
    let Y=(by-t*70*sp)%(H+120); if(Y<-60) Y+=H+120;
    x.save(); x.globalAlpha=.15; x.translate(bx+Math.sin(t*sp*2+i)*30,Y); x.rotate(t*sp+i); x.fillStyle=col;
    if(i%3===0) circle(0,0,s*.5,col); else if(i%3===1){ rr(-s/2,-s/2,s,s,s*.25); x.fill(); } else { x.beginPath(); x.moveTo(0,-s*.6); x.lineTo(s*.55,s*.4); x.lineTo(-s*.55,s*.4); x.closePath(); x.fill(); }
    x.restore(); } }
const shake=(t,t0,d,amp)=>t>t0&&t<t0+d?Math.sin(t*90)*amp*(1-(t-t0)/d):0;
function flash(t,t0,d=.25,col='255,255,255'){ const k=p(t,t0,t0+d); if(k<=0||k>=1) return; x.save(); x.globalAlpha=(1-k)*.55; x.fillStyle=`rgb(${col})`; x.fillRect(0,0,W,H); x.restore(); }

// jelly headline: letters drop in one by one, squash & stretch, hard drop shadow; auto-fits to 940 px
function bounceText(str,cx,cy,size,col,t0,t,{w=900,stagger=.035,wiggle=0,outT=null,maxW=940}={}){
  const chars=[...str]; let f=F(w,size); let ws=chars.map(c=>tw(c,f)); let total=ws.reduce((a,b)=>a+b,0);
  if(total>maxW){ size*=maxW/total; f=F(w,size); ws=chars.map(c=>tw(c,f)); total=ws.reduce((a,b)=>a+b,0); }
  const kout=outT?p(t,outT,outT+.25):0; if(kout>=1) return; let xx=cx-total/2;
  chars.forEach((c,i)=>{ const k=p(t,t0+i*stagger,t0+i*stagger+.38);
    if(k>0&&c!==' '){ const e=eBack(k); x.save(); x.translate(xx+ws[i]/2,cy-(1-eOut(k))*130-eIn(kout)*70);
      if(wiggle) x.rotate(Math.sin(t*9+i*.9)*wiggle);
      x.scale(lerp(.35,1,e)*(1-kout*.5),lerp(1.6,1,e)*(1-kout*.5)); x.globalAlpha*=clamp(k*3)*(1-kout);
      text(c,0,size*.07,f,'rgba(0,0,0,.45)'); text(c,0,0,f,col); x.restore(); }
    xx+=ws[i]; }); }
function emoji(ch,cx,cy,s,k=1,rot=0){ if(k<=0) return; x.save(); x.translate(cx,cy); x.rotate(rot); const e=eBack(clamp(k)); x.scale(e,e); x.globalAlpha*=clamp(k*3);
  x.font=EMF(s); x.textAlign='center'; x.textBaseline='middle'; x.fillText(ch,0,s*.05); x.restore(); }
function sticker(ch,cx,cy,s,k,t,col='#FFFFFF'){ if(k<=0) return; const e=eBack(clamp(k)); x.save(); x.translate(cx,cy); x.rotate(Math.sin(t*3+cx*.01)*.09+(1-clamp(k))*.6); x.scale(e,e);
  circle(0,s*.06,s*.6,'rgba(0,0,0,.35)'); circle(0,0,s*.6,col); x.font=EMF(s*.74); x.textAlign='center'; x.textBaseline='middle'; x.fillText(ch,0,s*.05); x.restore(); }
function confetti(t,t0,cx,cy,n=70,seed=1){ const dt=t-t0; if(dt<0||dt>3) return; const r=rng(seed);
  for(let i=0;i<n;i++){ const a=-Math.PI/2+(r()-.5)*2.6, sp=700+r()*1100, vx=Math.cos(a)*sp, vy=Math.sin(a)*sp, rot=r()*6, rs=4+r()*9;
    const px=cx+vx*dt*.75, py=cy+vy*dt+1500*dt*dt, al=clamp(1-(dt-2.1)/.9); if(py>H+40) continue;
    x.save(); x.globalAlpha*=al; x.translate(px,py); x.rotate(rot+dt*rs); x.fillStyle=FUN[i%6]; x.fillRect(-11,-7,22,Math.abs(Math.cos(dt*9+i))*14+3); x.restore(); } }
function car(cx,cy,s,col,t){ x.save(); x.translate(cx,cy-Math.abs(Math.sin(t*16))*5);
  x.save(); x.globalAlpha*=.35; x.fillStyle='#000'; x.beginPath(); x.ellipse(0,s*.27,s*.52,s*.06,0,0,Math.PI*2); x.fill(); x.restore();
  rr(-s*.5,-s*.16,s,s*.3,s*.12); x.fillStyle=col; x.fill(); rr(-s*.3,-s*.42,s*.52,s*.3,s*.12); x.fill();
  rr(-s*.23,-s*.36,s*.19,s*.18,s*.05); x.fillStyle='#CFEFFF'; x.fill(); rr(s*.0,-s*.36,s*.17,s*.18,s*.05); x.fill();
  for(const wx of [-s*.29,s*.29]){ circle(wx,s*.14,s*.135,'#151a24'); x.save(); x.translate(wx,s*.14); x.rotate(t*18); x.fillStyle='#C9CED8'; x.fillRect(-s*.07,-s*.015,s*.14,s*.03); x.restore(); }
  circle(s*.47,-s*.04,s*.045,'#FFE58A'); circle(-s*.48,-s*.02,s*.035,'#FF5D5D'); x.restore(); }
function ssBadge(cx,cy,s,col,label,k=1){ if(k<=0) return; x.save(); x.translate(cx,cy); const e=eBack(clamp(k)); x.scale(e,e);
  x.beginPath(); x.moveTo(0,-s*.55); x.lineTo(s*.48,-s*.36); x.lineTo(s*.44,s*.12); x.quadraticCurveTo(s*.3,s*.46,0,s*.6); x.quadraticCurveTo(-s*.3,s*.46,-s*.44,s*.12); x.lineTo(-s*.48,-s*.36); x.closePath();
  const g=x.createLinearGradient(0,-s*.55,0,s*.6); g.addColorStop(0,mixHex(col,'#ffffff',.38)); g.addColorStop(1,mixHex(col,'#000000',.35)); x.fillStyle=g; x.fill();
  x.lineWidth=s*.05; x.strokeStyle=mixHex(col,'#ffffff',.6); x.stroke(); if(label) text(label,0,s*.03,F(900,s*.3),'#0B1120'); x.restore(); }

// ---------- fun sounds & music ----------
// bright four-on-the-floor house groove (C G Am F) from `start`
function musicHouse(K,T,v=1,start=0){ const B=60/120, prog=[[60,64,67,72],[55,59,62,67],[57,60,64,69],[53,57,60,65]];
  for(let s=start,i=0;s<T-.3;s+=4*B,i++){ const ch=prog[i%4]; K.pad(s,ch.map(mid),4*B*.95,.022*v,2000);
    for(let b=0;b<4;b++){ const tb=s+b*B; if(tb>T-.3) break; K.kick(tb,.42*v); K.bass(tb+B/2,mid(ch[0]-24),B*.42,.15*v,'sawtooth',900);
      K.hat(tb+B/2,.05*v,true); K.hat(tb+B/4,.02*v); if(b%2) K.snare(tb,.18*v,2200); }
    for(let j=0;j<8;j++){ const tb=s+j*B/2; if(tb>T-.3) break; K.pluck(tb,mid(ch[[0,2,1,3][j%4]]+12),.045*v); } } }
function sadTrombone(K,t,v=1){ [[0,58,.42],[.45,57,.42],[.9,56,.42],[1.35,55,1.05]].forEach(([dt,m,d],i)=>{ const c=K.ctx, o=c.createOscillator(); o.type='sawtooth'; o.frequency.value=mid(m-12);
    if(i===3){ const l=c.createOscillator(); l.frequency.value=6; const lg=c.createGain(); lg.gain.value=4; l.connect(lg); lg.connect(o.frequency); l.start(t+dt); l.stop(t+dt+d); }
    const lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.setValueAtTime(400,t+dt); lp.frequency.linearRampToValueAtTime(1500,t+dt+.12); lp.frequency.linearRampToValueAtTime(600,t+dt+d);
    const g=c.createGain(); g.gain.setValueAtTime(.0001,t+dt); g.gain.linearRampToValueAtTime(.13*v,t+dt+.05); g.gain.setValueAtTime(.13*v,t+dt+d-.1); g.gain.linearRampToValueAtTime(.0001,t+dt+d);
    o.connect(lp); lp.connect(g); g.connect(K.sfx); o.start(t+dt); o.stop(t+dt+d+.02); }); }
function boing(K,t,v=1){ const c=K.ctx, o=c.createOscillator(); o.type='triangle'; o.frequency.setValueAtTime(180,t); o.frequency.exponentialRampToValueAtTime(520,t+.08); o.frequency.exponentialRampToValueAtTime(260,t+.3);
  const l=c.createOscillator(); l.frequency.value=22; const lg=c.createGain(); lg.gain.value=30; l.connect(lg); lg.connect(o.frequency);
  const g=c.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(.2*v,t+.01); g.gain.exponentialRampToValueAtTime(.0001,t+.35); o.connect(g); g.connect(K.sfx); o.start(t); l.start(t); o.stop(t+.4); l.stop(t+.4); }
function horn(K,t,v=1){ [440,554].forEach(f=>{ const o=K.ctx.createOscillator(); o.type='square'; o.frequency.value=f; const lp=K.ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=1800; const g=K.ctx.createGain();
  g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(.05*v,t+.02); g.gain.setValueAtTime(.05*v,t+.12); g.gain.linearRampToValueAtTime(.0001,t+.16);
  g.gain.setValueAtTime(.0001,t+.22); g.gain.linearRampToValueAtTime(.05*v,t+.24); g.gain.setValueAtTime(.05*v,t+.42); g.gain.linearRampToValueAtTime(.0001,t+.48);
  o.connect(lp); lp.connect(g); g.connect(K.sfx); o.start(t); o.stop(t+.5); }); }
// Track 3 â€” bouncy marimba pop (C F G C/E), claps, shaker
function musicBouncy(K,T,v=1,start=0){ const B=60/116;
  const mar=(t,f,vol)=>{ [[1,1,.45],[4,.25,.12],[10,.06,.06]].forEach(([m,a,d])=>{ const o=K.ctx.createOscillator(); o.frequency.value=f*m; const g=K.ctx.createGain();
    g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(vol*a,t+.004); g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g); g.connect(K.mlp); g.connect(K.verb); o.start(t); o.stop(t+d+.05); }); };
  const prog=[[60,64,67],[65,69,72],[67,71,74],[64,67,72]], pat=[0,2,1,2,0,2,1,2];
  for(let s=start,i=0;s<T-.3;s+=4*B,i++){ const ch=prog[i%4];
    for(let j=0;j<8;j++){ const tb=s+j*B/2; if(tb>T-.3) break; mar(tb,mid(ch[pat[j]]+12),.075*v); if(j%2===1&&i%2) mar(tb+B/4,mid(ch[2]+24),.035*v); }
    [[0,0,.9],[1.5,0,.4],[2,1,.9],[3.5,2,.4]].forEach(([b,ci,d])=>{ const tb=s+b*B; if(tb<T-.3) K.bass(tb,mid(ch[ci]-24),B*d,.13*v,'triangle',500); });
    for(let b=0;b<4;b++){ const tb=s+b*B; if(tb>T-.3) break; K.kick(tb,.34*v); if(b%2){ K.snare(tb,.2*v,1600); K.snare(tb+.012,.11*v,2600); } K.shaker(tb+B/2,.05*v); } } }
