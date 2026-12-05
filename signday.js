// "Ženklas dienos" episode built on an ElevenLabs voice-over: hook (sign + title) → meaning rows on the spoken words → save → CTA
// cfg: {name, T, sign, title, voice, cues, R0, SAVE, CTA, titleAt, rows:[[label, 'no'|'ok'|'info', t]]}   (times in voice-file seconds; VO offset .2)
function makeSignDay(cfg){
  const VO=.2, at=s=>s+VO, IMG=loadImg(SIGN_URL(cfg.sign)); window.ready=()=>IMG.complete&&IMG.naturalWidth>0;
  window.FPS=30; window.NAME=cfg.name; window.T=cfg.T; window.PREVIEW_T=1.0;
  const CUES=voCues(cfg.cues,VO,cfg.T), R0=at(cfg.R0), SAVE=at(cfg.SAVE), CTA=at(cfg.CTA);
  window.draw=function(t){ globalT=t; funBg(t, t<R0?'245,184,61':t<SAVE?'77,163,255':'52,208,107');
    if(t<R0+.05){ const ko=fo(t,R0+.05); bounceText('ŽENKLAS DIENOS',W/2,360,96,YEL,-.35,t,{outT:R0-.3,stagger:.025});
      x.save(); x.globalAlpha=ko; signCard(IMG,W/2,760,520,p(t,-.1,.3),Math.sin(t*1.6)*.03); x.restore();
      bounceText(cfg.title,W/2,1130,cfg.title.length>18?84:110,'#FFFFFF',at(cfg.titleAt),t,{outT:R0-.3,stagger:.025});
      fadeLine('Nr. '+cfg.sign,W/2,1240,F(700,36),S.mute,p(t,at(cfg.titleAt+.3),at(cfg.titleAt+.6))*ko,12); }
    if(t>R0-.05&&t<SAVE+.05){ const ko=fo(t,SAVE+.05); x.save(); x.globalAlpha=ko; signCard(IMG,190,330,200,p(t,R0,R0+.35));
      bounceText(cfg.title,W/2+100,330,cfg.title.length>18?52:64,'#FFFFFF',R0+.05,t,{outT:SAVE-.25,stagger:.02,maxW:640});
      cfg.rows.forEach(([lb,kind,t0],i)=>{ const k=p(t,at(t0-.1),at(t0+.3)); if(k<=0) return; const cy=580+i*175, e=eOut5(k);
        const fill=kind==='ok'?'#12281C':kind==='no'?S.card:'#13213A', stroke=kind==='ok'?S.green:kind==='no'?'#5A2A33':S.blue;
        x.save(); x.globalAlpha*=clamp(k*2); x.translate((1-e)*-700,0); ssCard(90,cy-72,900,144,36,fill,stroke,3);
        if(kind==='ok') ssCheck(170,cy,38,S.green,1); else if(kind==='no') ssCross(170,cy,38,1); else { circle(170,cy,38,S.blue); text('i',170,cy+3,F(900,48),'#fff'); }
        text(lb,235,cy+2,F(800,lb.length>26?36:lb.length>20?42:48),S.text,'left'); x.restore(); });
      x.restore(); }
    if(t>SAVE-.05&&t<CTA+.05){ bounceText('IŠSAUGOK',W/2,620,150,YEL,SAVE,t,{wiggle:.04,outT:CTA-.3}); x.save(); x.globalAlpha=fo(t,CTA+.05); sticker('📌',W/2,900,220,p(t,SAVE+.3,SAVE+.65),t); x.restore(); }
    if(t>CTA) ctaEnd(t,CTA+.05,'Visi ženklai – nemokamai',false,false);
    ssCaptions(t,CUES); ssFinish(t); };
  window.renderAudio=async function(){ const K=synthKit(cfg.T); (cfg.music||musicBouncy)(K,cfg.T,.42,0); await voTrack(K,cfg.voice,VO);
    K.whoosh(.25,.3,.12); K.pop(at(cfg.titleAt+.05),700,.08); K.whoosh(R0+.1,.35,.1);
    cfg.rows.forEach(r=>{ r[1]==='ok'?K.chime(at(r[2]),.1,1046.5):r[1]==='no'?K.thunk(at(r[2]),.25):K.pop(at(r[2]),760,.1); });
    boing(K,SAVE+.1,.45); K.pop(CTA+1.0,700,.08); horn(K,CTA+1.9,.45);
    return await K.ctx.startRendering(); };
}
