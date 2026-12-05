// =====================================================================
//  Dionisus ad engine — shared drawing kit, synth kit, preview + frame-exact MP4 export
//  A page sets: window.T, window.FPS, window.NAME, window.draw(t), window.renderAudio()
// =====================================================================
const C=document.getElementById('c'), x=C.getContext('2d');
const W=1080,H=1920;
const COL={wine:'#6B1E2E',wine2:'#7E2638',deep:'#3E0F1A',ink:'#1E070C',cream:'#F5EDE0',cream2:'#EADFCC',gold:'#C9A45C',gold2:'#E3CC94',grape:'#7A2436'};
const SERIF='"Playfair Display", Georgia, serif', SANS='Inter, "Segoe UI", sans-serif', EMOJI='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji"';
let globalT=0, showSafe=false;

// ---------- math ----------
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const p=(t,a,b)=>clamp((t-a)/(b-a));
const lerp=(a,b,k)=>a+(b-a)*k;
const eOut=k=>1-Math.pow(1-k,3);
const eOut5=k=>1-Math.pow(1-k,5);
const eIn=k=>k*k*k;
const eInOut=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const eSine=k=>-(Math.cos(Math.PI*k)-1)/2;
const eBack=k=>{ if(k<=0) return 0; if(k>=1) return 1; const c1=1.7,c3=c1+1; return 1+c3*Math.pow(k-1,3)+c1*Math.pow(k-1,2); };
function rng(seed){ let s=seed>>>0; return ()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0, ((s^s>>>14)>>>0)/4294967296)); }
function mixHex(a,b,k){ const pa=[1,3,5].map(i=>parseInt(a.substr(i,2),16)), pb=[1,3,5].map(i=>parseInt(b.substr(i,2),16)); return '#'+pa.map((v,i)=>Math.round(lerp(v,pb[i],k)).toString(16).padStart(2,'0')).join(''); }

// ---------- drawing ----------
function rr(X,Y,w,h,r){ r=Math.max(0,Math.min(r,w/2,h/2)); x.beginPath(); x.moveTo(X+r,Y); x.arcTo(X+w,Y,X+w,Y+h,r); x.arcTo(X+w,Y+h,X,Y+h,r); x.arcTo(X,Y+h,X,Y,r); x.arcTo(X,Y,X+w,Y,r); x.closePath(); }
function circle(cx,cy,r,fill){ if(r<=0) return; x.beginPath(); x.arc(cx,cy,r,0,Math.PI*2); x.fillStyle=fill; x.fill(); }
function ring(cx,cy,r,lw,col,a=1){ if(r<=0||a<=0) return; x.save(); x.globalAlpha*=a; x.lineWidth=lw; x.strokeStyle=col; x.beginPath(); x.arc(cx,cy,r,0,Math.PI*2); x.stroke(); x.restore(); }
function shadow(blur,oy,a=.3,col='20,4,8'){ x.shadowColor=`rgba(${col},${a})`; x.shadowBlur=blur; x.shadowOffsetY=oy; x.shadowOffsetX=0; }
function noShadow(){ x.shadowColor='transparent'; x.shadowBlur=0; x.shadowOffsetY=0; }
function text(s,X,Y,font,fill,align='center',base='middle'){ x.font=font; x.fillStyle=fill; x.textAlign=align; x.textBaseline=base; x.fillText(s,X,Y); }
function tw(s,font){ x.font=font; return x.measureText(s).width; }
function sparkle(cx,cy,s,a,col=COL.gold2,rot=0){ if(a<=0||s<=0) return; x.save(); x.globalAlpha*=a; x.translate(cx,cy); x.rotate(rot); x.fillStyle=col; x.beginPath();
  for(let i=0;i<4;i++){ const an=i*Math.PI/2; x.lineTo(Math.cos(an)*s,Math.sin(an)*s); x.lineTo(Math.cos(an+Math.PI/4)*s*.22,Math.sin(an+Math.PI/4)*s*.22); } x.closePath(); x.fill(); x.restore(); }
function capsule(cx,cy,len,lw,col,a=1){ if(a<=0||len<1) return; x.save(); x.globalAlpha*=a; x.strokeStyle=col; x.lineWidth=lw; x.lineCap='round'; x.beginPath(); x.moveTo(cx-len/2,cy); x.lineTo(cx+len/2,cy); x.stroke(); x.restore(); }
function grapes(cx,cy,r,col=COL.grape,hi=COL.gold2){ for(const [i,j] of [[-2,0],[0,0],[2,0],[-1,1.7],[1,1.7],[0,3.4]]){ circle(cx+i*r*.95,cy+j*r*.95,r,col); circle(cx+i*r*.95-r*.3,cy+j*r*.95-r*.3,r*.28,hi); } }
function mono(cx,cy,s,dCol,vineCol,grapeCol){
  x.save(); x.translate(cx,cy); x.strokeStyle=vineCol; x.lineWidth=s*.045; x.lineCap='round';
  x.beginPath(); x.moveTo(-s*.62,s*.55); x.bezierCurveTo(-s*.95,s*.05,-s*.55,-s*.75,s*.05,-s*.72); x.bezierCurveTo(s*.45,-s*.7,s*.55,-s*.5,s*.42,-s*.42); x.stroke();
  x.beginPath(); x.arc(-s*.7,-s*.28,s*.08,0,Math.PI*1.6); x.stroke();
  x.save(); x.translate(-s*.28,-s*.78); x.rotate(-.5); x.beginPath(); x.ellipse(0,0,s*.16,s*.08,0,0,Math.PI*2); x.fillStyle=vineCol; x.fill(); x.restore();
  text('D',s*.02,s*.06,`700 ${s*1.35}px ${SERIF}`,dCol); grapes(s*.48,-s*.36,s*.075,grapeCol,COL.gold2); x.restore(); }
function appIcon(cx,cy,s,k=1){ if(k<=0) return; x.save(); x.translate(cx,cy); x.scale(k,k); shadow(40,18,.35); rr(-s/2,-s/2,s,s,s*.24); const g=x.createLinearGradient(0,-s/2,0,s/2); g.addColorStop(0,COL.wine2); g.addColorStop(1,COL.deep); x.fillStyle=g; x.fill(); noShadow();
  x.lineWidth=3; x.strokeStyle='rgba(227,204,148,.45)'; x.stroke(); mono(0,0,s*.4,COL.gold2,COL.gold,COL.cream2); x.restore(); }
function maskedLine(s,X,Y,font,col,k,align='center'){ if(k<=0) return; x.save(); const w=tw(s,font); const left=align==='center'?X-w/2:(align==='right'?X-w:X);
  x.beginPath(); x.rect(left-30,Y-170,(w+60)*eOut(k),340); x.clip(); text(s,X+(1-eOut(k))*-50,Y,font,col,align); x.restore(); }
function fadeLine(s,X,Y,font,col,k,dy=30,align='center'){ if(k<=0) return; x.save(); x.globalAlpha*=eOut(k); text(s,X,Y+(1-eOut(k))*dy,font,col,align); x.restore(); }
function kineticLine(words,X,Y,font,col,times,hi){
  const sp=tw(' ',font); const ws=words.map(w=>tw(w,font)); const total=ws.reduce((a,b)=>a+b,0)+sp*(words.length-1); let cx=X-total/2;
  for(let i=0;i<words.length;i++){ const k=eBack(p(globalT,times[i],times[i]+.18)); const a=p(globalT,times[i],times[i]+.08);
    if(k>0){ const mx=cx+ws[i]/2; x.save(); x.globalAlpha*=a; x.translate(mx,Y+(1-k)*30); x.scale(lerp(.6,1,k),lerp(.6,1,k));
      if(hi&&hi.i===i){ const hk=eOut(p(globalT,hi.t,hi.t+.2)); if(hk>0){ x.save(); x.rotate(-.025); rr(-ws[i]/2-22,-62,(ws[i]+44)*hk,128,22); x.fillStyle=hi.bg; x.fill(); x.restore(); } }
      text(words[i],0,4,font,(hi&&hi.i===i&&globalT>=hi.t)?hi.fg:col); x.restore(); }
    cx+=ws[i]+sp; } }

// grain + vignette
const grain=[]; { const r=rng(7); for(let n=0;n<4;n++){ const g=document.createElement('canvas'); g.width=540; g.height=960; const gx=g.getContext('2d'); const id=gx.createImageData(540,960);
  for(let i=0;i<id.data.length;i+=4){ const v=r()*255; id.data[i]=id.data[i+1]=id.data[i+2]=v; id.data[i+3]=255; } gx.putImageData(id,0,0); grain.push(g); } }
function makeVignette(strength){ const v=document.createElement('canvas'); v.width=W; v.height=H; const vx=v.getContext('2d'); const g=vx.createRadialGradient(W/2,H*.48,H*.22,W/2,H*.5,H*.78); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,`rgba(8,2,4,${strength})`); vx.fillStyle=g; vx.fillRect(0,0,W,H); return v; }
function finish(t,grainA=.05,vig){ x.setTransform(1,0,0,1,0,0); x.globalAlpha=grainA; x.drawImage(grain[Math.floor(t*30)%4],0,0,W,H); x.globalAlpha=1; if(vig) x.drawImage(vig,0,0);
  if(showSafe){ x.fillStyle='rgba(0,180,255,.18)'; x.fillRect(0,0,W,220); x.fillRect(0,H-380,W,380); x.fillRect(W-150,H-900,150,520); } }

// ---------- synth kit ----------
function synthKit(T){
  const sr=48000, ctx=new OfflineAudioContext(2,Math.round(sr*T),sr);
  const comp=ctx.createDynamicsCompressor(); comp.threshold.value=-16; comp.ratio.value=4; comp.attack.value=.003; comp.release.value=.18;
  const master=ctx.createGain(); master.gain.value=.54;
  const lim=ctx.createDynamicsCompressor(); lim.threshold.value=-3; lim.knee.value=0; lim.ratio.value=20; lim.attack.value=.001; lim.release.value=.06;
  comp.connect(master); master.connect(lim); lim.connect(ctx.destination);
  const mlp=ctx.createBiquadFilter(); mlp.type='lowpass'; mlp.Q.value=.7; mlp.frequency.value=18000; mlp.connect(comp);
  const sfx=ctx.createGain(); sfx.gain.value=.9; sfx.connect(comp);
  const mkVerb=(sec,decay)=>{ const ir=ctx.createBuffer(2,sr*sec,sr); for(let c=0;c<2;c++){ const d=ir.getChannelData(c); for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,decay); } const v=ctx.createConvolver(); v.buffer=ir; return v; };
  const verb=mkVerb(2.2,3); const vg=ctx.createGain(); vg.gain.value=.22; verb.connect(vg); vg.connect(comp);
  const hall=mkVerb(4.5,2.2); const hg=ctx.createGain(); hg.gain.value=.3; hall.connect(hg); hg.connect(comp);
  const dl=ctx.createDelay(1.5); dl.delayTime.value=.375; const fb=ctx.createGain(); fb.gain.value=.32; const dlp=ctx.createBiquadFilter(); dlp.type='lowpass'; dlp.frequency.value=3000;
  dl.connect(dlp); dlp.connect(fb); fb.connect(dl); const dg=ctx.createGain(); dg.gain.value=.45; dlp.connect(dg); dg.connect(mlp);
  const noise=ctx.createBuffer(1,sr*2,sr); { const d=noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
  const N=(t,dur,dest)=>{ const s=ctx.createBufferSource(); s.buffer=noise; s.connect(dest); s.start(Math.max(0,t),Math.random()*.5,dur+.05); return s; };
  const env=(g,t,a,peak,dec)=>{ g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(peak,t+a); g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec); };
  const pan=(v,dest)=>{ const pn=ctx.createStereoPanner(); pn.pan.value=v; pn.connect(dest); return pn; };
  const K={ctx,sr,comp,mlp,sfx,verb,hall,dl,N,env,pan};
  K.kick=(t,v=1,dest=mlp)=>{ const o=ctx.createOscillator(); const g=ctx.createGain(); o.frequency.setValueAtTime(160,t); o.frequency.exponentialRampToValueAtTime(42,t+.13); env(g,t,.002,v,.42); o.connect(g); g.connect(dest); o.start(t); o.stop(t+.5);
    const hp=ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=2500; const cg=ctx.createGain(); env(cg,t,.001,.2*v,.015); hp.connect(cg); cg.connect(dest); N(t,.03,hp); };
  K.snare=(t,v=.55,tone=1900)=>{ const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=tone; bp.Q.value=.7; const g=ctx.createGain(); env(g,t,.001,v,.2); bp.connect(g); g.connect(mlp); g.connect(verb); N(t,.25,bp);
    const o=ctx.createOscillator(); o.type='triangle'; o.frequency.setValueAtTime(220,t); o.frequency.exponentialRampToValueAtTime(140,t+.08); const og=ctx.createGain(); env(og,t,.001,v*.5,.1); o.connect(og); og.connect(mlp); o.start(t); o.stop(t+.2); };
  K.rim=(t,v=.3)=>{ const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=3200; bp.Q.value=6; const g=ctx.createGain(); env(g,t,.001,v,.05); bp.connect(g); g.connect(mlp); g.connect(verb); N(t,.06,bp);
    const o=ctx.createOscillator(); o.type='square'; o.frequency.value=820; const og=ctx.createGain(); env(og,t,.001,v*.18,.03); o.connect(og); og.connect(mlp); o.start(t); o.stop(t+.06); };
  K.hat=(t,v=.1,open=false,pn=.25)=>{ const hp=ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=7500; const g=ctx.createGain(); env(g,t,.001,v,open?.18:.035); hp.connect(g); g.connect(pan(pn,mlp)); N(t,open?.25:.06,hp); };
  K.shaker=(t,v=.07)=>{ const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=6000; bp.Q.value=1.2; const g=ctx.createGain(); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(v,t+.03); g.gain.exponentialRampToValueAtTime(0.0001,t+.11); bp.connect(g); g.connect(pan(-.3,mlp)); N(t,.12,bp); };
  K.bass=(t,f,dur=.22,v=.3,wave='sawtooth',cut=1000)=>{ const o=ctx.createOscillator(); o.type=wave; o.frequency.value=f; const s=ctx.createOscillator(); s.frequency.value=f/2; const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.Q.value=4; lp.frequency.setValueAtTime(cut,t); lp.frequency.exponentialRampToValueAtTime(240,t+dur);
    const g=ctx.createGain(); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(v,t+.01); g.gain.setValueAtTime(v,t+dur*.7); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); const sg=ctx.createGain(); sg.gain.value=.6;
    o.connect(lp); lp.connect(g); s.connect(sg); sg.connect(g); g.connect(mlp); o.start(t); s.start(t); o.stop(t+dur+.05); s.stop(t+dur+.05); };
  K.pad=(t,fs,dur,v=.045,cut=1300)=>{ for(const f of fs){ for(const det of [-7,7]){ const o=ctx.createOscillator(); o.type='sawtooth'; o.frequency.value=f; o.detune.value=det; const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=cut; const g=ctx.createGain();
      g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(v,t+.3); g.gain.setValueAtTime(v,t+Math.max(.31,dur-.2)); g.gain.linearRampToValueAtTime(0.0001,t+dur+.2); o.connect(lp); lp.connect(g); g.connect(pan(det<0?-.35:.35,mlp)); g.connect(verb); o.start(t); o.stop(t+dur+.25); } } };
  K.pluck=(t,f,v=.09)=>{ const o=ctx.createOscillator(); o.type='triangle'; o.frequency.value=f; const o2=ctx.createOscillator(); o2.frequency.value=f*2; const g=ctx.createGain(); env(g,t,.003,v,.28); const g2=ctx.createGain(); g2.gain.value=.3;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(pan(-.2,mlp)); g.connect(dl); o.start(t); o2.start(t); o.stop(t+.35); o2.stop(t+.35); };
  // electric-piano (Rhodes-ish): sine + bell partial + tremolo
  K.keys=(t,fs,dur,v=.07)=>{ for(const f of fs){ const o=ctx.createOscillator(); o.frequency.value=f; const b=ctx.createOscillator(); b.frequency.value=f*3.01; const bg=ctx.createGain(); env(bg,t,.002,v*.35,.35);
      const g=ctx.createGain(); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(v,t+.01); g.gain.exponentialRampToValueAtTime(v*.35,t+dur*.6); g.gain.exponentialRampToValueAtTime(0.0001,t+dur+.3);
      const trem=ctx.createGain(); trem.gain.value=1; const lfo=ctx.createOscillator(); lfo.frequency.value=4.5; const lg=ctx.createGain(); lg.gain.value=.18; lfo.connect(lg); lg.connect(trem.gain);
      o.connect(g); b.connect(bg); bg.connect(g); g.connect(trem); trem.connect(pan((f%7)/7-.5,mlp)); trem.connect(verb); o.start(t); b.start(t); lfo.start(t); o.stop(t+dur+.4); b.stop(t+dur+.4); lfo.stop(t+dur+.4); } };
  // acoustic-ish piano: partials with fast decay, slight inharmonicity, hall send
  K.piano=(t,f,v=.12,dec=2.4,hallSend=true)=>{ [[1,1],[2.003,.45],[3.01,.18],[4.02,.08]].forEach(([m,a])=>{ const o=ctx.createOscillator(); o.type=m===1?'triangle':'sine'; o.frequency.value=f*m; const g=ctx.createGain();
      g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(v*a,t+.004); g.gain.exponentialRampToValueAtTime(0.0001,t+dec/(m*.7+.3)); o.connect(g); g.connect(pan((Math.log2(f/220))*.25,mlp)); if(hallSend) g.connect(hall); o.start(t); o.stop(t+dec+.1); });
    const hp=ctx.createBiquadFilter(); hp.type='bandpass'; hp.frequency.value=f*4; hp.Q.value=2; const hg2=ctx.createGain(); env(hg2,t,.001,v*.15,.02); hp.connect(hg2); hg2.connect(mlp); N(t,.03,hp); };
  K.tick=(t,hi,v=.9)=>{ const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=hi?4200:2900; bp.Q.value=9; const g=ctx.createGain(); env(g,t,.001,v,.025); bp.connect(g); g.connect(pan(hi?.3:-.3,sfx)); N(t,.04,bp); };
  K.pop=(t,f=650,v=.22)=>{ const o=ctx.createOscillator(); o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*1.7,t+.05); const g=ctx.createGain(); env(g,t,.002,v,.09); o.connect(g); g.connect(sfx); o.start(t); o.stop(t+.15); };
  K.whoosh=(tc,dur=.36,v=.35)=>{ const t=tc-dur*.6; const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.Q.value=1.4; bp.frequency.setValueAtTime(400,t); bp.frequency.exponentialRampToValueAtTime(5000,tc); bp.frequency.exponentialRampToValueAtTime(700,t+dur);
    const g=ctx.createGain(); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v,tc); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); const pn=ctx.createStereoPanner(); pn.pan.setValueAtTime(-.7,t); pn.pan.linearRampToValueAtTime(.7,t+dur); bp.connect(g); g.connect(pn); pn.connect(sfx); N(t,dur,bp); };
  K.riser=(t0,t1,v=.3)=>{ const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.Q.value=2; bp.frequency.setValueAtTime(300,t0); bp.frequency.exponentialRampToValueAtTime(7000,t1); const g=ctx.createGain(); g.gain.setValueAtTime(0.0001,t0); g.gain.exponentialRampToValueAtTime(v,t1); g.gain.setValueAtTime(0.0001,t1+.01); bp.connect(g); g.connect(sfx); N(t0,t1-t0,bp); };
  K.impact=(t,v=1)=>{ K.kick(t,1.2*v,comp); const hp=ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=3500; const g=ctx.createGain(); env(g,t,.002,.28*v,1.5); hp.connect(g); g.connect(comp); g.connect(verb); N(t,1.7,hp);
    const o=ctx.createOscillator(); o.frequency.setValueAtTime(70,t); o.frequency.exponentialRampToValueAtTime(38,t+.9); const og=ctx.createGain(); env(og,t,.003,.5*v,1.0); o.connect(og); og.connect(comp); o.start(t); o.stop(t+1.1); };
  K.chime=(t,v=.16,root=587.33)=>{ [[1,1],[1.5,.7],[2,.5],[3,.28],[4,.15]].forEach(([m,a],i)=>{ const o=ctx.createOscillator(); o.frequency.value=root*m*(1+(i%2?.0015:-.001)); const g=ctx.createGain(); env(g,t+i*.012,.004,v*a,2.4); o.connect(g); g.connect(sfx); g.connect(verb); o.start(t); o.stop(t+2.6); }); };
  K.typing=(t0,t1,v=.18)=>{ for(let tt=t0;tt<t1;tt+=.055+Math.random()*.04){ const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=3000+Math.random()*1500; bp.Q.value=4; const g=ctx.createGain(); env(g,tt,.001,v,.02); bp.connect(g); g.connect(sfx); N(tt,.03,bp); } };
  K.thunk=(t,v=.6)=>{ K.kick(t,.6*v,sfx); const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=700; const g=ctx.createGain(); env(g,t,.001,.35*v,.1); bp.connect(g); g.connect(sfx); N(t,.12,bp); };
  K.click=(t,v=.3)=>{ const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=5200; bp.Q.value=3; const g=ctx.createGain(); env(g,t,.0005,v,.012); bp.connect(g); g.connect(sfx); N(t,.02,bp); };
  K.footstep=(t,v=.45,pnv=0)=>{ const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=900; const g=ctx.createGain(); env(g,t,.002,v,.09); lp.connect(g); const pn=pan(pnv,sfx); g.connect(pn); g.connect(hall); N(t,.1,lp);
    const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=2600; bp.Q.value=3; const g2=ctx.createGain(); env(g2,t+.015,.001,v*.5,.03); bp.connect(g2); g2.connect(pn); g2.connect(hall); N(t+.015,.04,bp); };
  K.spotlight=(t,v=.7)=>{ // heavy relay "clunk" + hum
    const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=600; const g=ctx.createGain(); env(g,t,.001,v,.14); lp.connect(g); g.connect(sfx); g.connect(hall); N(t,.16,lp);
    const o=ctx.createOscillator(); o.frequency.setValueAtTime(110,t); o.frequency.exponentialRampToValueAtTime(55,t+.12); const og=ctx.createGain(); env(og,t,.001,v*.6,.18); o.connect(og); og.connect(sfx); o.start(t); o.stop(t+.25);
    const h=ctx.createOscillator(); h.type='sawtooth'; h.frequency.value=100; const hl=ctx.createBiquadFilter(); hl.type='lowpass'; hl.frequency.value=400; const hg3=ctx.createGain(); hg3.gain.setValueAtTime(0.0001,t); hg3.gain.linearRampToValueAtTime(.012,t+.05); hg3.gain.exponentialRampToValueAtTime(0.0001,t+1.6); h.connect(hl); hl.connect(hg3); hg3.connect(sfx); h.start(t); h.stop(t+1.7); };
  K.rewind=(t0,t1,v=.18)=>{ const o=ctx.createOscillator(); o.type='sawtooth'; o.frequency.setValueAtTime(300,t0); o.frequency.exponentialRampToValueAtTime(2400,t1); const lfo=ctx.createOscillator(); lfo.frequency.setValueAtTime(8,t0); lfo.frequency.linearRampToValueAtTime(28,t1); const lg=ctx.createGain(); lg.gain.value=250; lfo.connect(lg); lg.connect(o.frequency);
    const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=3500; const g=ctx.createGain(); g.gain.setValueAtTime(0.0001,t0); g.gain.linearRampToValueAtTime(v,t0+.1); g.gain.setValueAtTime(v,t1-.05); g.gain.linearRampToValueAtTime(0.0001,t1); o.connect(lp); lp.connect(g); g.connect(sfx); o.start(t0); lfo.start(t0); o.stop(t1+.02); lfo.stop(t1+.02);
    const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=2500; const ng=ctx.createGain(); ng.gain.setValueAtTime(0.0001,t0); ng.gain.linearRampToValueAtTime(v*.6,t0+.1); ng.gain.linearRampToValueAtTime(0.0001,t1); bp.connect(ng); ng.connect(sfx); N(t0,t1-t0,bp); };
  K.crackle=(t0,t1,v=.05)=>{ const r=rng(3); for(let tt=t0;tt<t1;tt+=.02+r()*.12){ const hp=ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=2000+r()*4000; const g=ctx.createGain(); env(g,tt,.0005,v*(.3+r()),.008); hp.connect(g); g.connect(mlp); N(tt,.012,hp); } };
  K.room=(t0,t1,v=.02,cut=500)=>{ const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=cut; const g=ctx.createGain(); g.gain.setValueAtTime(0.0001,t0); g.gain.linearRampToValueAtTime(v,t0+.4); g.gain.setValueAtTime(v,t1-.4); g.gain.linearRampToValueAtTime(0.0001,t1); lp.connect(g); g.connect(sfx);
    for(let s=t0;s<t1;s+=1.9){ const src=ctx.createBufferSource(); src.buffer=noise; src.connect(lp); src.start(s,0,Math.min(2,t1-s)); } };
  return K;
}

// ---------- UI, preview with sound, frame-exact export ----------
function engineInit(){
  const scrub=document.getElementById('scrub'), tl=document.getElementById('tl'), status=document.getElementById('status');
  scrub.max=T; let playing=false, audioBuf=null;
  const show=t=>{ draw(t); scrub.value=t; tl.textContent=t.toFixed(2)+'s'; };
  window.drawAt=show;
  document.getElementById('safe').onchange=e=>{ showSafe=e.target.checked; show(+scrub.value); };
  scrub.oninput=()=>{ playing=false; show(+scrub.value); };
  document.getElementById('play').onclick=async()=>{ if(!audioBuf){ status.textContent='rendering audio…'; audioBuf=await renderAudio(); status.textContent=''; }
    const ac=new AudioContext(); const src=ac.createBufferSource(); src.buffer=audioBuf; src.connect(ac.destination); playing=true; const t0=ac.currentTime+.05; src.start(t0);
    (function step(){ if(!playing){ src.stop(); return; } const t=ac.currentTime-t0; if(t>=T){ playing=false; show(T-1e-3); return; } show(Math.max(0,t)); requestAnimationFrame(step); })(); };
  window.exportMP4=async function(name=NAME){
    playing=false; window.expStatus='audio'; status.textContent='rendering audio…'; const ab=audioBuf||await renderAudio(); audioBuf=ab; const sr=ab.sampleRate;
    let aCodec='aac', aCfg={codec:'mp4a.40.2',sampleRate:sr,numberOfChannels:2,bitrate:192000};
    if(!(await AudioEncoder.isConfigSupported(aCfg)).supported){ aCodec='opus'; aCfg={codec:'opus',sampleRate:sr,numberOfChannels:2,bitrate:192000}; }
    const muxer=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:FPS},audio:{codec:aCodec,numberOfChannels:2,sampleRate:sr},fastStart:'in-memory'});
    const venc=new VideoEncoder({output:(c,m)=>muxer.addVideoChunk(c,m),error:e=>{window.expStatus='venc error '+e;}});
    venc.configure({codec:'avc1.640028',width:W,height:H,bitrate:14e6,framerate:FPS,avc:{format:'avc'}});
    const aenc=new AudioEncoder({output:(c,m)=>muxer.addAudioChunk(c,m),error:e=>{window.expStatus='aenc error '+e;}}); aenc.configure(aCfg);
    const L=ab.getChannelData(0), R=ab.getChannelData(1), len=ab.length;
    for(let i=0;i<len;i+=1024){ const n=Math.min(1024,len-i); const d=new Float32Array(n*2); d.set(L.subarray(i,i+n),0); d.set(R.subarray(i,i+n),n);
      const ad=new AudioData({format:'f32-planar',sampleRate:sr,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/sr*1e6),data:d}); aenc.encode(ad); ad.close(); }
    await aenc.flush();
    const NF=Math.round(T*FPS);
    for(let i=0;i<NF;i++){ draw(i/FPS); const px=x.getImageData(0,0,W,H).data;
      const f=new VideoFrame(px,{format:'RGBA',codedWidth:W,codedHeight:H,timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});
      venc.encode(f,{keyFrame:i%30===0}); f.close(); window.expStatus='video '+i+'/'+NF; if(i%10===0) status.textContent='encoding '+i+'/'+NF;
      while(venc.encodeQueueSize>6) await new Promise(r=>setTimeout(r,4)); }
    await venc.flush(); muxer.finalize(); const buf=muxer.target.buffer;
    await fetch('/save?name='+name,{method:'POST',body:new Blob([buf],{type:'video/mp4'})});
    status.textContent='saved '+name; window.expStatus='done '+aCodec+' '+buf.byteLength; return window.expStatus; };
  document.getElementById('exp').onclick=()=>window.exportMP4();
  (async()=>{ for(const f of [`700 100px "Playfair Display"`,`italic 600 100px "Playfair Display"`,`italic 500 100px "Playfair Display"`,`600 100px "Playfair Display"`,`800 40px Inter`,`700 40px Inter`,`600 40px Inter`,`500 40px Inter`,`400 40px Inter`]) await document.fonts.load(f,'Dąčęėįšųūž0123456789:');
    await document.fonts.ready; window.fontsReady=true; show(window.PREVIEW_T||1); })();
}
