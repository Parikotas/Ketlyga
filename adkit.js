// Scene-based voice-over ad: each scene starts at a voice-file time and runs until the next one; CTA at the end.
// cfg: {name, T, voice, VO, music:(K,T)=>{}, cues, CTA, ctaLabel, scenes:[{t, type, ...}]}
// scene types: word {lines:[[str,col,size,t]], em}, stamp {text,col,em}, stat {num,label,em},
//              list {rows:[[em,label,t]]}, badges {items:[[label,col,t]]}, quiz {q:[..lines], opts:[..], ok, reveal, expl, explT}
// ketlyga.lt tag in the top-left corner for the whole ad (they hand over to the big CTA at the end)
function brandCorners(t,CTA){ const k=p(t,.2,.7)*(1-p(t,CTA-.3,CTA)); if(k<=0) return; const e=eOut(k), pulse=1+Math.sin(t*3)*.03, f=F(800,48);
  x.save(); x.globalAlpha=k; x.translate((1-e)*-260,0);
  const w1=tw(SITE,f)+130; x.save(); x.translate(50+w1/2,175); x.scale(pulse,pulse); ssCard(-w1/2,-48,w1,96,48,'rgba(11,17,32,.82)',S.green,3);
  ssLogo(-w1/2+54,0,56); text(SITE,-w1/2+96,2,f,S.text,'left'); x.restore(); x.restore();
}
function makeVoAd(cfg){
  const VO=cfg.VO??.2, at=s=>s+VO; window.FPS=30; window.NAME=cfg.name; window.T=cfg.T; window.PREVIEW_T=1.0; window.ready=()=>true;
  const CUES=voCues(cfg.cues,VO,cfg.T), CTA=at(cfg.CTA), SC=cfg.scenes.map((s,i,a)=>({...s,a:at(s.t),b:i+1<a.length?at(a[i+1].t):CTA}));
  const GLOW={word:'245,184,61',stamp:'52,208,107',stat:'77,163,255',list:'77,163,255',badges:'245,184,61',quiz:'155,123,255'};
  function scene(s,t){ const ko=fo(t,s.b+.05), k=p(t,s.a,s.a+.35); x.save(); x.globalAlpha=ko;
    if(s.type==='word'){ s.lines.forEach(([str,col,size,t0],i)=>bounceText(str,W/2,560+i*(size*1.15),size,col||'#FFFFFF',at(t0),t,{outT:s.b-.3,stagger:.025,wiggle:i===s.lines.length-1?.03:0}));
      if(s.em) sticker(s.em,W/2,1050,240,p(t,s.a+.2,s.a+.55),t); }
    if(s.type==='stamp'){ x.save(); x.translate(W/2,700); x.rotate(-.1); const s2=lerp(2.6,1,eOut(p(t,s.a,s.a+.25))); x.scale(s2,s2); x.globalAlpha*=clamp(k*3);
      const f=F(900,96), w=tw(s.text,f)+100; x.lineWidth=14; x.strokeStyle=s.col; rr(-w/2,-85,w,170,26); x.stroke(); text(s.text,0,6,f,s.col); x.restore();
      if(s.em) sticker(s.em,W/2,1060,230,p(t,s.a+.3,s.a+.65),t); }
    if(s.type==='stat'){ const n=parseInt(s.num), c=Math.round(n*eOut(p(t,s.a,s.a+.6))); x.save(); x.translate(W/2,700); const e=eBack(k); x.scale(e,e);
      text(String(c),0,0,F(900,330),YEL); x.restore(); bounceText(s.label,W/2,960,110,'#FFFFFF',s.a+.15,t,{outT:s.b-.3});
      if(s.em) sticker(s.em,860,470,170,p(t,s.a+.3,s.a+.6),t); }
    if(s.type==='list'){ if(s.title) bounceText(s.title,W/2,410,80,YEL,s.a,t,{outT:s.b-.3,stagger:.02});
      if(s.em) sticker(s.em,W/2,560+s.rows.length*180+110,200,p(t,s.a+.4,s.a+.75),t);
      s.rows.forEach(([em,lb,t0],i)=>featureRow(560+i*180,em,lb,p(t,at(t0)-.1,at(t0)+.3),t,1,p(t,at(t0)+.25,at(t0)+.55))); }
    if(s.type==='badges'){ const n=s.items.length; s.items.forEach(([lb,col,t0],i)=>{ const kk=p(t,at(t0),at(t0)+.35); const cx=W/2+(i-(n-1)/2)*300, cy=760-i*40;
      ssBadge(cx,cy,230,col,'★',kk); if(kk>0) fadeLine(lb,cx,cy+200,F(900,52),col,kk,20); }); }
    if(s.type==='quiz'){ const e=eOut5(k); x.save(); x.globalAlpha*=clamp(k*2); x.translate(0,(1-e)*120);
      ssCard(70,440,940,300,40,S.card,S.line,2); text('KLAUSIMAS',540,500,F(800,30),S.mute); s.q.forEach((l,i)=>text(l,540,575+i*66,F(800,52),S.text));
      const rv=s.reveal!=null?p(t,at(s.reveal),at(s.reveal)+.3):0;
      s.opts.forEach((o,i)=>{ const ki=p(t,s.a+.25+i*.15,s.a+.6+i*.15); if(ki<=0) return; const cy=830+i*150, good=i===s.ok;
        x.save(); x.globalAlpha*=clamp(ki*2)*(rv>0&&!good?lerp(1,.4,rv):1); x.translate((1-eOut5(ki))*-600,0);
        ssCard(90,cy-60,900,120,30,rv>0&&good?'#12281C':S.card2,rv>0&&good?S.green:S.line,rv>0&&good?4:2);
        text('ABC'[i],150,cy+2,F(900,46),S.mute); text(o,210,cy+2,F(700,o.length>26?36:42),S.text,'left'); if(good&&rv>0) ssCheck(930,cy,34,S.green,rv); x.restore(); });
      x.restore();
      if(s.expl){ const ke=p(t,at(s.explT),at(s.explT)+.3); ssChip(W/2,1290,s.expl,ke,'#13213A',S.text,34,(cx,cy,r)=>{ circle(cx,cy,r,S.blue); text('i',cx,cy+2,F(900,r*1.3),'#fff'); }); } }
    x.restore(); }
  window.draw=function(t){ globalT=t; const cur=SC.find(s=>t>=s.a&&t<s.b); funBg(t, t>=CTA?'52,208,107':(cur&&(cur.glow||GLOW[cur.type]))||'52,208,107');
    x.save(); x.translate(cfg.shakeAt!=null?shake(t,at(cfg.shakeAt),.35,16):0,0);
    SC.forEach(s=>{ if(t>s.a-.05&&t<s.b+.06) scene(s,t); });
    if(t>CTA-.05) ctaEnd(t,CTA,cfg.ctaLabel||'Išbandyk nemokamai',true,false);
    x.restore(); brandCorners(t,CTA); SC.forEach(s=>{ if(s.type==='stamp') flash(t,s.a,.25,s.col===S.red?'239,68,68':'52,208,107'); });
    ssCaptions(t,CUES); ssFinish(t); };
  window.renderAudio=async function(){ const K=synthKit(cfg.T); cfg.music(K,cfg.T); await voTrack(K,cfg.voice,VO);
    SC.forEach((s,i)=>{ if(i) K.whoosh(Math.max(.25,s.a-.15),.3,.1);
      if(s.type==='stamp') K.impact(s.a,.3); if(s.type==='stat') boing(K,s.a+.05,.4);
      if(s.type==='list') s.rows.forEach(r=>K.pop(at(r[2]),640+80*(r[2]%3),.09));
      if(s.type==='badges') s.items.forEach((r,j)=>K.chime(at(r[2]),.1,[784,988,1175][j%3]));
      if(s.type==='quiz'&&s.reveal!=null) K.chime(at(s.reveal),.12,1046.5);
      if(s.type==='word') K.pop(s.a+.25,700,.08); });
    K.pop(CTA+1.0,700,.08); horn(K,CTA+1.9,.45);
    return await K.ctx.startRendering(); };
}
