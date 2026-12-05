// =====================================================================
//  Saugus startas ad kit â€” palette, brand pieces, UI mockups, captions, music, voice-over.
//  Loaded after engine.js (uses x, W, H, rr, text, tw, shadow, noShadow, easing helpers, synthKit).
// =====================================================================
const S={bg:'#0B1120',card:'#121A2B',card2:'#18233A',line:'#2A3549',text:'#E8ECF2',mute:'#8A96AB',
  green:'#34D06B',gdark:'#052E14',red:'#EF4444',redBg:'#3A1218',amber:'#F5B83D',blue:'#2F6FE4'};
const F=(w,s)=>`${w} ${s}px Inter, "Segoe UI", sans-serif`;

// ---------- background ----------
const SS_VIG=(()=>{ const v=document.createElement('canvas'); v.width=W; v.height=H; const g=v.getContext('2d');
  const r=g.createRadialGradient(W/2,H*.42,H*.18,W/2,H*.5,H*.8); r.addColorStop(0,'rgba(0,0,0,0)'); r.addColorStop(1,'rgba(2,5,12,.7)');
  g.fillStyle=r; g.fillRect(0,0,W,H); return v; })();
function ssBg(t,glowCol='52,208,107',glow=1){
  x.setTransform(1,0,0,1,0,0); x.globalAlpha=1; x.fillStyle=S.bg; x.fillRect(0,0,W,H);
  const g=x.createRadialGradient(W*.5,H*.36,0,W*.5,H*.36,W*.95); g.addColorStop(0,`rgba(${glowCol},${.13*glow})`); g.addColorStop(1,`rgba(${glowCol},0)`);
  x.fillStyle=g; x.fillRect(0,0,W,H);
  // slow-drifting dot grid
  x.save(); x.fillStyle='rgba(232,236,242,.05)'; const off=(t*14)%60;
  for(let yy=-60+off;yy<H;yy+=60) for(let xx=30;xx<W;xx+=60){ x.fillRect(xx-1.5,yy-1.5,3,3); }
  x.restore(); }
function ssFinish(t){ x.setTransform(1,0,0,1,0,0); x.globalAlpha=1; x.drawImage(SS_VIG,0,0); finish(t,.035,null); }

// ---------- brand ----------
function ssLogo(cx,cy,s,k=1){ if(k<=0) return; x.save(); x.translate(cx,cy); x.scale(k*s/40,k*s/40); x.translate(-20,-20);
  rr(0,0,40,40,10); x.fillStyle=S.green; x.fill();
  x.beginPath(); x.moveTo(14,34); x.lineTo(18.5,10); x.lineTo(21.5,10); x.lineTo(26,34); x.closePath(); x.fillStyle=S.gdark; x.fill();
  x.beginPath(); x.moveTo(15.5,21.5); x.lineTo(19,25); x.lineTo(25.5,17); x.strokeStyle=S.green; x.lineWidth=2.6; x.lineCap='round'; x.lineJoin='round'; x.stroke();
  x.restore(); }
const BRAND='Saugus startas', SITE='ketlyga.lt';
function ssLockup(cx,cy,k,size=1){ if(k<=0) return; const e=eOut(k); const ls=118*size, f=F(800,80*size), gap=30*size;
  const w=ls+gap+tw(BRAND,f), left=cx-w/2; x.save(); x.globalAlpha*=clamp(k*1.6);
  ssLogo(left+ls/2,cy+(1-e)*30,ls,lerp(.5,1,eBack(k))); text(BRAND,left+ls+gap,cy+(1-e)*30+4,f,S.text,'left'); x.restore(); }
function ssButton(cx,cy,label,k,t,fs=48){ if(k<=0) return; const f=F(700,fs); const w=tw(label,f)+120, h=fs*2.3;
  const e=eBack(k), pulse=k>=1?1+.022*Math.sin(t*5.5):1; x.save(); x.translate(cx,cy); x.scale(e*pulse,e*pulse);
  shadow(50,16,.45,'52,208,107'); rr(-w/2,-h/2,w,h,26); x.fillStyle=S.green; x.fill(); noShadow(); text(label,0,3,f,S.gdark); x.restore(); }
function ssUrl(cy,k){ if(k<=0) return; fadeLine(SITE,W/2,cy,F(800,52),S.green,k,20); }

// ---------- UI pieces ----------
function ssCard(X,Y,w,h,r=30,fill=S.card,stroke=S.line,lw=2){ rr(X,Y,w,h,r); x.fillStyle=fill; x.fill(); if(stroke){ x.lineWidth=lw; x.strokeStyle=stroke; x.stroke(); } }
function ssChip(cx,cy,label,k,fill=S.card2,col=S.text,fs=34,icon){ if(k<=0) return; const f=F(600,fs); const iw=icon?fs*1.3:0; const w=tw(label,f)+60+iw, h=fs*2;
  const e=eBack(k); x.save(); x.globalAlpha*=clamp(k*2); x.translate(cx,cy); x.scale(e,e); ssCard(-w/2,-h/2,w,h,h/2,fill,S.line);
  if(icon) icon(-w/2+30+fs*.5,0,fs*.55); text(label,(iw)/2,2,f,col); x.restore(); }
function ssCheck(cx,cy,r,col=S.green,k=1){ if(k<=0) return; x.save(); x.globalAlpha*=clamp(k*2); circle(cx,cy,r,col); x.strokeStyle=S.gdark; x.lineWidth=r*.22; x.lineCap='round'; x.lineJoin='round';
  x.beginPath(); x.moveTo(cx-r*.42,cy+r*.02); x.lineTo(cx-r*.1,cy+r*.34); x.lineTo(cx+r*.45,cy-r*.32); x.stroke(); x.restore(); }
function ssCross(cx,cy,r,k=1){ if(k<=0) return; x.save(); x.globalAlpha*=clamp(k*2); circle(cx,cy,r,S.red); x.strokeStyle='#fff'; x.lineWidth=r*.2; x.lineCap='round';
  const d=r*.36; x.beginPath(); x.moveTo(cx-d,cy-d); x.lineTo(cx+d,cy+d); x.moveTo(cx+d,cy-d); x.lineTo(cx-d,cy+d); x.stroke(); x.restore(); }
function ssBar(X,Y,w,h,k,col=S.green){ rr(X,Y,w,h,h/2); x.fillStyle=S.line; x.fill(); if(k>0){ rr(X,Y,Math.max(h,w*clamp(k)),h,h/2); x.fillStyle=col; x.fill(); } }
// phone mockup; content(iw,ih) draws in local screen coords
function ssPhone(cx,cy,w,h,k,content,tilt=0){ if(k<=0) return; const e=eOut(k); x.save(); x.globalAlpha*=clamp(k*1.6); x.translate(cx,cy+(1-e)*140); x.rotate(tilt);
  shadow(90,40,.65,'0,0,0'); rr(-w/2,-h/2,w,h,74); x.fillStyle='#05080F'; x.fill(); noShadow(); x.lineWidth=4; x.strokeStyle='#33405A'; x.stroke();
  const iw=w-34, ih=h-34; x.save(); rr(-iw/2,-ih/2,iw,ih,58); x.clip(); x.fillStyle=S.bg; x.fillRect(-iw/2,-ih/2,iw,ih); x.translate(-iw/2,-ih/2); content(iw,ih); x.restore();
  rr(-62,-h/2+30,124,32,16); x.fillStyle='#05080F'; x.fill(); x.restore(); }
function ssAppBar(iw){ ssLogo(70,110,54); text('Saugus startas',112,112,F(800,32),S.text,'left'); x.fillStyle=S.line; x.fillRect(0,160,iw,2); }
// road signs
function signWarn(cx,cy,s,sym){ x.save(); x.translate(cx,cy); x.beginPath(); x.moveTo(0,-s*.62); x.lineTo(s*.62,s*.46); x.lineTo(-s*.62,s*.46); x.closePath(); x.fillStyle='#fff'; x.fill();
  x.lineJoin='round'; x.lineWidth=s*.11; x.strokeStyle=S.red; x.stroke(); if(sym) sym(s); x.restore(); }
function signRound(cx,cy,s,sym,blue=false){ x.save(); x.translate(cx,cy); circle(0,0,s*.5,blue?S.blue:'#fff'); if(!blue) ring(0,0,s*.44,s*.12,S.red); if(sym) sym(s); x.restore(); }
function signStop(cx,cy,s){ x.save(); x.translate(cx,cy); x.beginPath(); for(let i=0;i<8;i++){ const a=Math.PI/8+i*Math.PI/4; x.lineTo(Math.cos(a)*s*.5,Math.sin(a)*s*.5); } x.closePath(); x.fillStyle=S.red; x.fill();
  x.lineWidth=s*.03; x.strokeStyle='#fff'; x.stroke(); text('STOP',0,s*.02,F(800,s*.26),'#fff'); x.restore(); }
function signPriority(cx,cy,s){ x.save(); x.translate(cx,cy); x.rotate(Math.PI/4); x.fillStyle='#fff'; x.fillRect(-s*.36,-s*.36,s*.72,s*.72); x.fillStyle=S.amber; x.fillRect(-s*.24,-s*.24,s*.48,s*.48); x.restore(); }
function signYield(cx,cy,s){ x.save(); x.translate(cx,cy); x.beginPath(); x.moveTo(0,s*.55); x.lineTo(s*.6,-s*.45); x.lineTo(-s*.6,-s*.45); x.closePath(); x.fillStyle='#fff'; x.fill(); x.lineJoin='round'; x.lineWidth=s*.11; x.strokeStyle=S.red; x.stroke(); x.restore(); }
const SYM={
  excl:s=>{ x.fillStyle='#111'; rr(-s*.045,-s*.25,s*.09,s*.36,s*.04); x.fill(); circle(0,s*.24,s*.055,'#111'); },
  arrowUp:s=>{ x.fillStyle='#fff'; x.beginPath(); x.moveTo(0,-s*.3); x.lineTo(s*.2,-s*.06); x.lineTo(s*.07,-s*.06); x.lineTo(s*.07,s*.3); x.lineTo(-s*.07,s*.3); x.lineTo(-s*.07,-s*.06); x.lineTo(-s*.2,-s*.06); x.closePath(); x.fill(); },
  bar:s=>{ x.fillStyle=S.red; x.save(); x.rotate(Math.PI/4); x.fillRect(-s*.42,-s*.05,s*.84,s*.1); x.restore(); },
  num:n=>s=>text(n,0,s*.03,F(800,s*.36),'#111'),
  walker:s=>{ x.fillStyle='#111'; circle(-s*.02,-s*.2,s*.06,'#111'); x.lineWidth=s*.06; x.strokeStyle='#111'; x.lineCap='round'; x.beginPath(); x.moveTo(-s*.02,-s*.12); x.lineTo(-s*.04,s*.08); x.lineTo(-s*.14,s*.26); x.moveTo(-s*.04,s*.08); x.lineTo(s*.1,s*.26); x.moveTo(-s*.03,-s*.06); x.lineTo(s*.12,s*.02); x.stroke(); },
};

// ---------- captions (word-by-word, current word in green) ----------
// cue: {s, e, cap}; optional cue.dur (spoken duration) to spread words over the real voice length
function ssCaptions(t,cues,Y=1420){
  for(const c of cues){ const end=c.s+(c.dur||c.e-c.s); if(t<c.s-.05||t>c.e+.2) continue;
    const a=clamp((c.e+.2-t)/.2)*clamp((t-c.s+.05)/.1); const words=c.cap.split(' ');
    const lens=words.map(w=>w.length+2), tot=lens.reduce((p,q)=>p+q,0); let acc=0; const times=lens.map(l=>{ const v=c.s+(end-c.s)*acc/tot; acc+=l; return v; });
    const f=F(800,60), sp=tw(' ',f), maxW=920; const lines=[[]]; let lw=0;
    words.forEach((w,i)=>{ const ww=tw(w,f); if(lw+ww>maxW&&lines[lines.length-1].length){ lines.push([]); lw=0; } lines[lines.length-1].push(i); lw+=ww+sp; });
    const lh=80, y0=Y-(lines.length-1)*lh/2; x.save(); x.globalAlpha*=a;
    lines.forEach((ln,li)=>{ const total=ln.reduce((p,i)=>p+tw(words[i],f),0)+sp*(ln.length-1); let cx=W/2-total/2;
      ln.forEach(i=>{ const ww=tw(words[i],f), k=clamp((t-times[i])/.12); const cur=t>=times[i]&&(i===words.length-1?t<end+.15:t<times[i+1]);
        if(k>0){ x.save(); x.globalAlpha*=k; shadow(20,4,.85,'0,0,0'); text(words[i],cx+ww/2,y0+li*lh+(1-eOut(k))*16,f,cur?S.green:'#FFFFFF'); noShadow(); x.restore(); }
        cx+=ww+sp; }); }); x.restore(); } }

// ---------- audio: music bed + voice-over ----------
const mid=m=>440*Math.pow(2,(m-69)/12);
function ssMusic(K,T,bpm=100,v=1,prog){ const B=60/bpm; prog=prog||[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,65]];
  for(let s=0,i=0;s<T-.3;s+=4*B,i++){ const ch=prog[i%prog.length];
    K.keys(s,ch.map(mid),4*B*.92,.03*v); K.bass(s,mid(ch[0]-12),B*1.5,.11*v,'triangle',420); K.bass(s+2*B,mid(ch[0]-12),B*1.1,.08*v,'triangle',420);
    for(let b=0;b<4;b++){ const tb=s+b*B; if(tb>T-.4) break; K.kick(tb,.28*v); K.hat(tb+B/2,.03*v); K.shaker(tb+B/4,.02*v); if(b%2) K.rim(tb,.07*v); } } }
// simple tone (square / triangle / sine) for chiptune parts
function ssTone(K,t,f,dur,vol,type='square',dest){ const o=K.ctx.createOscillator(); o.type=type; o.frequency.value=f; const g=K.ctx.createGain();
  g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(vol,t+.004); g.gain.setValueAtTime(vol,t+dur*.75); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g); g.connect(dest||K.mlp); o.start(t); o.stop(t+dur+.02); }
function ssCoin(K,t,v=1){ ssTone(K,t,mid(83),.07,.07*v,'square',K.sfx); ssTone(K,t+.07,mid(88),.22,.07*v,'square',K.sfx); }

// Track 1 â€” "Perlaikymas": tense minor pulse with ticking clock, riser, then bright house groove from `drop`
function musicTenseToBright(K,T,v=1,drop=6.4){ const B=60/120;
  K.pad(0,[mid(45),mid(52),mid(57)],drop-.2,.03*v,450);
  for(let s=0;s<drop-.3;s+=2*B){ K.kick(s,.3*v); K.kick(s+.2,.18*v); }                       // heartbeat
  for(let s=0;s<drop-.1;s+=B/2) K.tick(s,Math.round(s/(B/2))%2===0,.1*v);                   // clock
  [[.7,[57,60,63]],[3.4,[56,59,62]],[5.0,[56,59,63]]].forEach(([t,ch])=>K.keys(t,ch.map(mid),1.1,.045*v));
  K.riser(drop-1.3,drop,.16*v);
  const prog=[[60,64,67,72],[55,59,62,67],[57,60,64,69],[53,57,60,65]];                      // C G Am F
  for(let s=drop,i=0;s<T-.3;s+=4*B,i++){ const ch=prog[i%4]; K.pad(s,ch.map(mid),4*B*.95,.022*v,2000);
    for(let b=0;b<4;b++){ const tb=s+b*B; if(tb>T-.3) break; K.kick(tb,.42*v); K.bass(tb+B/2,mid(ch[0]-24),B*.42,.15*v,'sawtooth',900);
      K.hat(tb+B/2,.05*v,true); K.hat(tb+B/4,.02*v); if(b%2) K.snare(tb,.18*v,2200); }
    for(let j=0;j<8;j++){ const tb=s+j*B/2; if(tb>T-.3) break; K.pluck(tb,mid(ch[[0,2,1,3][j%4]]+12),.045*v); } } }

// Track 2 â€” "Rangai": sleepy music-box intro, then 8-bit arcade groove from `start`
function musicArcade(K,T,v=1,start=2.95){ const B=60/128;
  [[.1,76],[.75,72],[1.4,69],[2.05,64]].forEach(([t,m])=>K.piano(t,mid(m),.055*v,1.6));
  const prog=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];                                   // Am F C G
  const lead=[[0,2],[1,1],[1.5,0],[2.5,2],[3,1]];
  for(let s=start,i=0;s<T-.3;s+=4*B,i++){ const ch=prog[i%4];
    for(let j=0;j<16;j++){ const tb=s+j*B/4; if(tb>T-.3) break; ssTone(K,tb,mid(ch[j%3]+12+(j>=8?12:0)),B/4*.85,.022*v,'square'); }
    for(let b=0;b<4;b++){ const tb=s+b*B; if(tb>T-.3) break; ssTone(K,tb,mid(ch[0]-12),B*.45,.07*v,'triangle'); ssTone(K,tb+B/2,mid(ch[0]),B*.25,.05*v,'triangle');
      K.kick(tb,.4*v); K.hat(tb+B/2,.045*v); if(b%2) K.snare(tb,.26*v,3200); }
    if(i%2===1) lead.forEach(([bt,ci])=>{ const tb=s+bt*B; if(tb<T-.3) ssTone(K,tb,mid(ch[ci]+24),B*.45,.028*v,'square'); }); } }

// Track 3 â€” "Viskas vienoje vietoje": calm lo-fi â€” rolled piano chords, sine bass, swung beat, vinyl crackle
function musicLofi(K,T,v=1){ const B=60/86, sw=B*.08;
  const prog=[[62,65,69,72],[55,59,62,65],[60,64,67,71],[57,60,64,67]];                      // Dm7 G7 Cmaj7 Am7
  for(let s=0,i=0;s<T-.3;s+=4*B,i++){ const ch=prog[i%4];
    ch.forEach((m,k)=>K.piano(s+k*.035,mid(m),.045*v,3.2,true)); K.piano(s+2*B+sw,mid(ch[3]+12),.03*v,2);
    K.bass(s,mid(ch[0]-24),B*1.8,.15*v,'sine',300); K.bass(s+2.5*B,mid(ch[0]-24+7),B*1.1,.1*v,'sine',300);
    [0,2.5].forEach(b=>{ const tb=s+b*B; if(tb<T-.3) K.kick(tb,.34*v); });
    for(let b=0;b<4;b++){ const tb=s+b*B; if(tb>T-.3) break; if(b%2) K.snare(tb,.14*v,1400); K.hat(tb,.022*v); K.hat(tb+B/2+sw,.016*v); } }
  K.crackle(0,T,.03*v); }

// ---------- voice timing: scenes are designed on the original timeline; vo/timing.js gives new cue starts ----------
// warp(new t) -> original t (for drawing), unwarp(original t) -> new t (for sound effects), cues re-timed to the voice
function ssTimeline(id,cues){ const oldT=window.T, tm=(window.VO_TIMING||{})[id];
  if(!tm) return {T:oldT,warp:t=>t,unwarp:t=>t,cues:cues.map(c=>({...c}))};
  const A=[0,...cues.map(c=>c.s),oldT], N=[0,...tm.starts,tm.T];
  const map=(t,from,to)=>{ if(t<=from[0]) return to[0]; for(let i=1;i<from.length;i++) if(t<=from[i]) return to[i-1]+(t-from[i-1])*(to[i]-to[i-1])/((from[i]-from[i-1])||1); return to[to.length-1]+(t-from[from.length-1]); };
  const nc=cues.map((c,i)=>{ const s=tm.starts[i], d=tm.durs[i], nxt=i+1<cues.length?tm.starts[i+1]:tm.T; return {...c,s,dur:d,e:Math.min(nxt-.08,s+d+.6)}; });
  return {T:tm.T,warp:t=>map(t,N,A),unwarp:t=>map(t,A,N),cues:nc}; }
// synth-kit proxy whose sound-effect calls take original-timeline times
function ssWarpK(K,TL){ const two=new Set(['riser','typing','crackle','room','rewind']);
  return new Proxy(K,{get(o,p){ const v=o[p]; if(typeof v!=='function') return v; return (...a)=>{ a[0]=TL.unwarp(a[0]); if(two.has(p)) a[1]=TL.unwarp(a[1]); return v(...a); }; }}); }

// voice: per-cue mp3 files vo/<id>_<n>.mp3 placed at cue start; returns true if any were found
window.NO_VOICE=new URLSearchParams(location.search).has('novoice');   // ?novoice â†’ music + captions only
async function ssVoice(K,id,cues,gain=1.25){ if(window.NO_VOICE) return false; let any=false; const out=K.ctx.createGain(); out.gain.value=gain; out.connect(K.ctx.destination);
  for(let i=0;i<cues.length;i++){ try{ const r=await fetch(`vo/${id}_${i+1}.mp3`); if(!r.ok) continue; const buf=await K.ctx.decodeAudioData(await r.arrayBuffer());
    const s=K.ctx.createBufferSource(); s.buffer=buf; s.connect(out); s.start(cues[i].s); cues[i].dur=buf.duration; any=true; }catch(e){} }
  return any; }
// preview helper: render frames at given times into one sheet and save it via the local server
window.saveSheet=async function(times,name,cols=4){ const tw_=270, th_=480; const c=document.createElement('canvas'); const rows=Math.ceil(times.length/cols);
  c.width=cols*tw_; c.height=rows*(th_+34); const g=c.getContext('2d'); g.fillStyle='#000'; g.fillRect(0,0,c.width,c.height);
  times.forEach((tt,i)=>{ draw(tt); g.drawImage(C,(i%cols)*tw_,Math.floor(i/cols)*(th_+34),tw_,th_); g.fillStyle='#fff'; g.font='600 20px Inter'; g.fillText(tt.toFixed(1)+'s',(i%cols)*tw_+8,Math.floor(i/cols)*(th_+34)+th_+24); });
  const b=await new Promise(r=>c.toBlob(r,'image/png')); await fetch('/save?name='+name,{method:'POST',body:b}); return 'saved '+name; };
