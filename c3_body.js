// Content 3 — "Pradedantiesiems – kiti greičiai" · Killian · KET 131.2
window.FPS=30; window.NAME='ketlyga_pradedantiesiems_greitis.mp4'; window.PREVIEW_T=1.0; window.T=28.5;
const VO=.2; window.ready=()=>true;
const CUES=voCues([[0,1.4,'Ką tik gavai teises?'],[1.54,3.92,'Tada greičio ribos tau – kitokios.'],[4.5,8.08,'Automagistralėje – ne daugiau kaip 100 km/h.'],
  [8.36,9.76,'Greitkelyje – 90.'],[10.82,13.26,'Keliuose su asfaltu ar betonu – 80.'],[14.24,16.28,'Kituose keliuose – 70.'],
  [17.06,20.08,'Tos pačios ribos galioja ir besimokantiems vairuoti.'],[20.46,23.1,'Pasidalink su tuo, kuris ką tik išlaikė.'],[23.28,24.86,'ketlyga.lt']],VO,T);
const at=s=>s+VO;
const STEPS=[['Automagistralė',100,6.32],['Greitkelis',90,9.1],['Asfaltas, betonas',80,12.92],['Kiti keliai',70,15.6]];

function draw(t){ globalT=t; funBg(t, t<at(4.4)?'245,184,61':t<at(20.4)?'52,208,107':'77,163,255');
  // A — just got the licence (0 – 4.4)
  if(t<at(4.45)){ const ko=fo(t,at(4.45)); bounceText('KĄ TIK GAVAI',W/2,520,110,'#FFFFFF',-.35,t,{outT:at(4.15)}); bounceText('TEISES?',W/2,660,150,YEL,0,t,{wiggle:.05,outT:at(4.15)});
    x.save(); x.globalAlpha=ko; sticker('🪪',W/2-180,960,200,p(t,.3,.65),t); sticker('🎉',W/2+180,960,200,p(t,.5,.85),t);
    ssChip(W/2,1200,'Tau – kitos greičio ribos',p(t,at(2.3),at(2.6)),S.red,'#FFFFFF',42); x.restore(); confetti(t,.5,W/2,960,60,6); }
  // B — gauge jumps to each limit, cards stack (4.4 – 17.0)
  if(t>at(4.4)&&t<at(17.05)){ const ko=fo(t,at(17.05)); x.save(); x.globalAlpha=ko;
    let cur=0, from=0, k=0; STEPS.forEach((s,i)=>{ if(t>=at(s[2]-.25)){ from=cur; cur=s[1]; k=eOut(p(t,at(s[2]-.25),at(s[2]+.3))); } });
    const val=lerp(from,cur,k); const kg=p(t,at(4.5),at(4.9)); x.save(); x.globalAlpha*=clamp(kg*2); gauge(W/2,560,200,val/130);
    text(String(Math.round(val)),W/2,640,F(900,90),'#FFFFFF'); text('km/h',W/2,710,F(700,32),S.mute); x.restore();
    STEPS.forEach(([lb,v,ts],i)=>{ const kk=p(t,at(ts-.1),at(ts+.3)); if(kk<=0) return; const cx=W/2+((i%2)?240:-240), cy=960+Math.floor(i/2)*230;
      x.save(); x.globalAlpha*=clamp(kk*2); x.translate(cx,cy); const e=eBack(kk); x.scale(e,e); ssCard(-215,-95,430,190,32,S.card,S.line,2);
      text(String(v),0,-18,F(900,80),YEL); text(lb,0,58,F(700,30),S.text); x.restore(); });
    x.restore(); }
  // C — also for learners (17.06 – 20.4)
  if(t>at(17.0)&&t<at(20.45)){ const ko=fo(t,at(20.45)); bounceText('TOS PAČIOS RIBOS',W/2,560,96,'#FFFFFF',at(17.1),t,{outT:at(20.15),stagger:.025});
    bounceText('ir besimokantiems vairuoti',W/2,700,64,YEL,at(18.6),t,{outT:at(20.15),stagger:.02});
    x.save(); x.globalAlpha=ko; sticker('📚',W/2,960,200,p(t,at(18.8),at(19.15)),t); fadeLine('KET 131.2 p.',W/2,1170,F(600,32),S.mute,p(t,at(19.0),at(19.4)),10); x.restore(); }
  // D — share it (20.46 – 23.2)
  if(t>at(20.4)&&t<at(23.25)){ const ko=fo(t,at(23.25)); bounceText('PASIDALINK',W/2,560,140,S.green,at(20.5),t,{wiggle:.04,outT:at(22.95)});
    x.save(); x.globalAlpha=ko; const kp=p(t,at(21.0),at(22.6)); if(kp>0&&kp<1) emoji('✈️',lerp(150,950,kp),lerp(1050,780,kp)-Math.sin(kp*Math.PI)*120,150,1,-.4);
    ssChip(W/2,900,'su tuo, kuris ką tik išlaikė',p(t,at(21.6),at(21.9)),S.card2,S.text,42); x.restore(); }
  if(t>at(23.2)) ctaEnd(t,at(23.28),'Pasitikrink žinias',false,false);
  ssCaptions(t,CUES); ssFinish(t); }

window.renderAudio=async function(){ const K=synthKit(T); musicHouse(K,T,.36,0); await voTrack(K,'vo/c3_pradedantiesiems.mp3',VO);
  K.whoosh(at(.25),.3,.12); K.pop(at(.35),640,.08); K.chime(at(.55),.08,1046.5); K.pop(at(2.35),700,.08); K.whoosh(at(4.55),.35,.1);
  STEPS.forEach((s,i)=>{ K.riser(at(s[2]-.25),at(s[2]),.06); K.pop(at(s[2]),620+i*70,.1); });
  K.whoosh(at(17.15),.35,.1); K.pop(at(18.85),700,.08); boing(K,at(20.55),.45); K.whoosh(at(21.5),.6,.12); K.pop(at(24.3),700,.08); horn(K,at(25.2),.45);
  return await K.ctx.startRendering(); };
