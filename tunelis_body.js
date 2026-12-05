// "Ženklas dienos: Tunelis" (Nr. 546) · no voice · meaning from the site's sign gallery
window.FPS=30; window.NAME='ketlyga_zenklas_dienos_tunelis.mp4'; window.PREVIEW_T=6.0; window.T=17;
const S546=loadImg(SIGN_URL(546)); window.ready=()=>S546.complete&&S546.naturalWidth>0;
const RULES=[['Važiuoti atbulam',false,4.2],['Apsisukti',false,5.0],['Sustoti ar stovėti',false,5.8],['Sustojus eismui – išjunk variklį',true,7.2]];
function draw(t){ globalT=t; funBg(t, t<3.6?'245,184,61':t<11.6?'77,163,255':'52,208,107');
  // hook: sign of the day (0 – 3.6)
  if(t<3.65){ const ko=fo(t,3.65); bounceText('ŽENKLAS DIENOS',W/2,360,96,YEL,-.35,t,{outT:3.35,stagger:.025});
    x.save(); x.globalAlpha=ko; signCard(S546,W/2,760,520,p(t,.2,.6),Math.sin(t*1.6)*.03); x.restore();
    bounceText('Tunelis',W/2,1130,120,'#FFFFFF',1.1,t,{outT:3.35}); fadeLine('Nr. 546',W/2,1240,F(700,36),S.mute,p(t,1.6,2.0)*fo(t,3.65),12); }
  // rules (3.6 – 11.6)
  if(t>3.6&&t<11.65){ const ko=fo(t,11.65); x.save(); x.globalAlpha=ko; signCard(S546,200,330,200,p(t,3.65,4.0));
    bounceText('Tunelyje',W/2+90,300,80,'#FFFFFF',3.7,t,{outT:11.35}); fadeLine('draudžiama:',W/2+90,385,F(700,44),S.red,p(t,3.9,4.2)*ko,12);
    RULES.forEach(([lb,ok,t0],i)=>{ const k=p(t,t0,t0+.4); if(k<=0) return; const cy=560+i*170+(i===3?50:0), e=eOut5(k);
      x.save(); x.globalAlpha*=clamp(k*2); x.translate((1-e)*-700,0); ssCard(90,cy-70,900,140,36,ok?'#12281C':S.card,ok?S.green:'#5A2A33',3);
      ok?ssCheck(170,cy,38,S.green,1):ssCross(170,cy,38,1); text(lb,235,cy+2,F(800,lb.length>22?40:48),S.text,'left'); x.restore(); });
    if(t>7.0) fadeLine('Privaloma:',W/2,1030,F(700,40),S.green,p(t,7.0,7.3)*ko,10); x.restore(); }
  // save (11.6 – 13.2) → CTA
  if(t>11.55&&t<13.25){ bounceText('IŠSAUGOK',W/2,620,150,YEL,11.6,t,{wiggle:.04,outT:12.95}); x.save(); x.globalAlpha=fo(t,13.25); sticker('📌',W/2,900,220,p(t,11.9,12.25),t); x.restore(); }
  if(t>13.2) ctaEnd(t,13.25,'Visi ženklai – nemokamai',false,false);
  ssFinish(t); }
window.renderAudio=async function(){ const K=synthKit(T); musicBouncy(K,T,.7,0); K.whoosh(.25,.3,.15); boing(K,.3,.6); K.pop(1.15,700,.1);
  K.whoosh(3.7,.35,.15); RULES.forEach((r,i)=>{ K.whoosh(r[2]+.05,.25,.1); r[1]?K.chime(r[2]+.2,.12,1046.5):K.thunk(r[2]+.2,.35); });
  boing(K,11.7,.6); K.pop(14.2,700,.12); horn(K,15.1,.6);
  return await K.ctx.startRendering(); };
