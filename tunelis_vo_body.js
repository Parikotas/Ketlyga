// "Ženklas dienos: Tunelis" (Nr. 546) · Killian voice-over · re-timed to the voice words
window.FPS=30; window.NAME='ketlyga_zenklas_dienos_tunelis_balsas.mp4'; window.PREVIEW_T=1.0; window.T=19.5;
const VO=.2, at=s=>s+VO, S546=loadImg(SIGN_URL(546)); window.ready=()=>S546.complete&&S546.naturalWidth>0;
const CUES=voCues([[0,2.0,'Dienos ženklas – tunelis.'],[2.56,7.64,'Tunelyje draudžiama važiuoti atbulam, apsisukti, sustoti ir stovėti.'],
  [8.02,10.9,'O jei eismas sustojo – privalai išjungti variklį.'],[11.66,13.3,'Išsaugok, kad nepamirštum.'],[13.74,17.2,'Daugiau ženklų – ketlyga.lt']],VO,T);
const RULES=[['Važiuoti atbulam',false,3.54],['Apsisukti',false,4.96],['Sustoti ar stovėti',false,5.94],['Sustojus eismui – išjunk variklį',true,9.66]];
const R0=at(2.5), SAVE=at(11.6), CTA=at(13.7);

function draw(t){ globalT=t; funBg(t, t<R0?'245,184,61':t<SAVE?'77,163,255':'52,208,107');
  if(t<R0+.05){ const ko=fo(t,R0+.05); bounceText('ŽENKLAS DIENOS',W/2,360,96,YEL,-.35,t,{outT:R0-.3,stagger:.025});
    x.save(); x.globalAlpha=ko; signCard(S546,W/2,760,520,p(t,-.1,.3),Math.sin(t*1.6)*.03); x.restore();
    bounceText('Tunelis',W/2,1130,120,'#FFFFFF',at(1.4),t,{outT:R0-.3}); fadeLine('Nr. 546',W/2,1240,F(700,36),S.mute,p(t,at(1.7),at(2.0))*ko,12); }
  if(t>R0-.05&&t<SAVE+.05){ const ko=fo(t,SAVE+.05); x.save(); x.globalAlpha=ko; signCard(S546,200,330,200,p(t,R0,R0+.35));
    bounceText('Tunelyje',W/2+90,300,80,'#FFFFFF',R0+.05,t,{outT:SAVE-.25}); fadeLine('draudžiama:',W/2+90,385,F(700,44),S.red,p(t,at(3.0),at(3.3))*ko,12);
    RULES.forEach(([lb,ok,t0],i)=>{ const k=p(t,at(t0-.1),at(t0+.3)); if(k<=0) return; const cy=560+i*170+(i===3?50:0), e=eOut5(k);
      x.save(); x.globalAlpha*=clamp(k*2); x.translate((1-e)*-700,0); ssCard(90,cy-70,900,140,36,ok?'#12281C':S.card,ok?S.green:'#5A2A33',3);
      ok?ssCheck(170,cy,38,S.green,1):ssCross(170,cy,38,1); text(lb,235,cy+2,F(800,lb.length>22?40:48),S.text,'left'); x.restore(); });
    fadeLine('Privaloma:',W/2,1030,F(700,40),S.green,p(t,at(9.3),at(9.6))*ko,10); x.restore(); }
  if(t>SAVE-.05&&t<CTA+.05){ bounceText('IŠSAUGOK',W/2,620,150,YEL,SAVE,t,{wiggle:.04,outT:CTA-.3}); x.save(); x.globalAlpha=fo(t,CTA+.05); sticker('📌',W/2,900,220,p(t,SAVE+.3,SAVE+.65),t); x.restore(); }
  if(t>CTA) ctaEnd(t,CTA+.05,'Visi ženklai – nemokamai',false,false);
  ssCaptions(t,CUES); ssFinish(t); }

window.renderAudio=async function(){ const K=synthKit(T); musicBouncy(K,T,.42,0); await voTrack(K,'vo/v_tunelis.mp3',VO);
  K.whoosh(.25,.3,.12); K.pop(at(1.45),700,.08); K.whoosh(R0+.1,.35,.1);
  RULES.forEach(r=>{ r[1]?K.chime(at(r[2]),.1,1046.5):K.thunk(at(r[2]),.25); }); boing(K,SAVE+.1,.45); K.pop(CTA+1.0,700,.08); horn(K,CTA+1.9,.45);
  return await K.ctx.startRendering(); };
