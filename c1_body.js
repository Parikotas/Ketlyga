// Content 1 — "Gyvenamoji zona – 3 taisyklės" · narrator voice · KET 175, 176.1, 176.2 · sign 552
window.FPS=30; window.NAME='ketlyga_gyvenamoji_zona.mp4'; window.PREVIEW_T=1.0; window.T=34;
const VO=.2, SIGN=loadImg(SIGN_URL(552)); window.ready=()=>SIGN.complete&&SIGN.naturalWidth>0;
const CUES=voCues([[0,2.9,'Matai šitą mėlyną ženklą su namu ir vaiku?'],[3.3,7.1,'Tai gyvenamoji zona – ir čia galioja kitos taisyklės.'],
  [7.46,13.5,'Pirma: pėstieji gali eiti visa važiuojamąja dalimi, ir jie turi pirmumą prieš automobilius.'],[13.94,18.46,'Antra: važiuoti galima ne greičiau kaip 20 km/h.'],
  [18.9,25.16,'Trečia: stovint negalima laikyti įjungto variklio ilgiau, nei reikia paruošti automobilį važiuoti.'],[25.62,27.6,'Išsaugok, kad nepamirštum.'],[27.74,30.64,'Daugiau taisyklių – ketlyga.lt']],VO,T);
const at=s=>s+VO;

function draw(t){ globalT=t; funBg(t, t<at(7.4)?'77,163,255':t<at(25.6)?'52,208,107':'245,184,61');
  // sign: big → small header (0 – 25.6)
  if(t<at(25.6)){ const ko=fo(t,at(25.6)), m=eInOut(p(t,at(3.3),at(3.9))); x.save(); x.globalAlpha=ko;
    signCard(SIGN,W/2,lerp(680,330,m),lerp(520,190,m),p(t,-.3,.15),Math.sin(t*1.5)*.03*(1-m)); x.restore();
    if(t<at(3.3)){ x.save(); x.globalAlpha=1-p(t,at(3.0),at(3.3)); sticker('👀',840,420,170,p(t,.5,.85),t); x.restore(); }
    bounceText('GYVENAMOJI ZONA',W/2,520,104,'#FFFFFF',at(3.5),t,{outT:at(25.3),stagger:.025});
    if(t<at(7.4)) ssChip(W/2,700,'Čia galioja kitos taisyklės',p(t,at(5.8),at(6.1))*fo(t,at(7.4)),YEL,'#3A2A00',40); }
  // rule 1 (7.46 – 13.9)
  if(t>at(7.4)&&t<at(13.95)){ const ko=fo(t,at(13.95)); x.save(); x.globalAlpha=ko;
    ruleCard(1,['Pėstieji gali eiti','visa važiuojamąja dalimi'],p(t,at(7.5),at(7.9)),t,'🚶');
    ssChip(W/2,1130,'Pėstieji turi pirmumą',p(t,at(11.8),at(12.1)),'#12281C',S.green,44,(cx,cy,r)=>ssCheck(cx,cy,r)); x.restore(); }
  // rule 2 (13.94 – 18.9)
  if(t>at(13.9)&&t<at(18.95)){ const ko=fo(t,at(18.95)), k=p(t,at(14.0),at(14.4)); x.save(); x.globalAlpha=ko*clamp(k*2); x.translate(0,(1-eOut5(k))*120);
    ssCard(90,760,900,520,40,S.card,S.line,2); circle(170,840,50,S.green); text('2',170,844,F(900,56),S.gdark); text('Greitis – ne daugiau kaip',250,840,F(800,46),S.text,'left');
    const v=eOut(p(t,at(16.3),at(16.9)))*20/130; gauge(W/2,1050,150,v); const kn=p(t,at(16.5),at(16.8));
    x.save(); x.translate(W/2,1110); const e=eBack(kn); x.scale(e,e); x.globalAlpha*=clamp(kn*2); text('20 km/h',0,0,F(900,70),YEL); x.restore(); x.restore(); }
  // rule 3 (18.9 – 25.6)
  if(t>at(18.85)&&t<at(25.65)){ const ko=fo(t,at(25.65)); x.save(); x.globalAlpha=ko;
    ruleCard(3,['Stovint – neleisk','varikliui veikti be reikalo'],p(t,at(18.95),at(19.35)),t,null);
    const kc=p(t,at(19.6),at(20.0)); if(kc>0){ x.save(); x.translate(W/2-120,1095); const e=eBack(kc); x.scale(e,e); emoji('🚗',0,0,170,1);
      for(let i=0;i<4;i++){ const ph=((t*1.2+i/4)%1); x.save(); x.globalAlpha*=(1-ph)*.6; circle(110+ph*120,40-ph*60,14+ph*26,'#8A96AB'); x.restore(); }
      x.restore(); ssCross(W/2+190,1085,lerp(10,60,eBack(p(t,at(21.4),at(21.7)))),p(t,at(21.4),at(21.6))); }
    ssChip(W/2,1235,'Išimtis – paruošti važiuoti (pvz. nuvalyti sniegą)',p(t,at(23.3),at(23.6)),S.card2,S.text,30); x.restore(); }
  // save it (25.6 – 27.7)
  if(t>at(25.55)&&t<at(27.75)){ const ko=fo(t,at(27.75)); bounceText('IŠSAUGOK',W/2,620,150,YEL,at(25.62),t,{wiggle:.04,outT:at(27.45)});
    x.save(); x.globalAlpha=ko; sticker('📌',W/2,900,220,p(t,at(25.9),at(26.25)),t); x.restore(); }
  if(t>at(27.7)) ctaEnd(t,at(27.75),'Daugiau taisyklių',false,false);
  ssCaptions(t,CUES); ssFinish(t); }

window.renderAudio=async function(){ const K=synthKit(T); musicLofi(K,T,.4); await voTrack(K,'vo/c1_gyvenamoji_zona.mp3',VO);
  K.pop(at(.05),560,.08); K.whoosh(at(3.4),.35,.1); K.pop(at(5.9),700,.08); K.whoosh(at(7.5),.35,.1); K.pop(at(11.85),760,.09);
  K.whoosh(at(14.0),.35,.1); K.chime(at(16.55),.08,880); K.whoosh(at(19.0),.35,.1); K.thunk(at(21.45),.25); K.pop(at(23.35),700,.08);
  boing(K,at(25.7),.5); K.pop(at(28.7),700,.08); horn(K,at(29.6),.45);
  return await K.ctx.startRendering(); };
