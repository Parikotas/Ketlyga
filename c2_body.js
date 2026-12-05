// Content 2 — "Sustoti ar stovėti draudžiama?" · Killian · signs 332 / 333
window.FPS=30; window.NAME='ketlyga_sustoti_ar_stoveti.mp4'; window.PREVIEW_T=1.0; window.T=32.5;
const VO=.2, S332=loadImg(SIGN_URL(332)), S333=loadImg(SIGN_URL(333)); window.ready=()=>[S332,S333].every(i=>i.complete&&i.naturalWidth>0);
const CUES=voCues([[0,3.02,'Du labai panašūs ženklai, kuriuos lengva supainioti.'],[3.84,7.6,'Mėlynas apskritimas su raudonu kryžiumi – „Sustoti draudžiama“.'],
  [8.16,10.64,'Čia negalima nei sustoti, nei stovėti.'],[11.38,15.44,'Mėlynas apskritimas su vienu raudonu brūkšniu – „Stovėti draudžiama“.'],
  [16.0,19.92,'Sustoti trumpam galima, o palikti automobilį stovėti – ne.'],[20.38,23.88,'Abu ženklai galioja toje kelio pusėje, kurioje pastatyti.'],
  [23.88,25.66,'Dabar jau nesupainiosi.'],[26.06,29.22,'Daugiau ženklų – ketlyga.lt']],VO,T);
const at=s=>s+VO;
function verdict(cx,cy,label,ok,k){ ssChip(cx,cy,label,k,ok?'#12281C':S.redBg,ok?S.green:S.red,42,(a,b,r)=>ok?ssCheck(a,b,r):ssCross(a,b,r)); }

function draw(t){ globalT=t; funBg(t, t<at(3.8)?'245,184,61':t<at(11.3)?'239,68,68':t<at(20.3)?'77,163,255':'52,208,107');
  // A — the two lookalikes (0 – 3.8)
  if(t<at(3.85)){ const ko=fo(t,at(3.85)); x.save(); x.globalAlpha=ko; signCard(S332,W/2-230,700,380,p(t,-.3,.15),-.05); signCard(S333,W/2+230,700,380,p(t,.0,.4),.05);
    const kv=p(t,.5,.8); if(kv>0){ x.save(); x.translate(W/2,700); const e=eBack(kv); x.scale(e,e); circle(0,0,70,YEL); text('VS',0,4,F(900,56),'#3A2A00'); x.restore(); }
    bounceText('LENGVA SUPAINIOTI',W/2,1070,90,'#FFFFFF',at(1.6),t,{outT:at(3.55),stagger:.025}); x.restore(); }
  // B — 332 Sustoti draudžiama (3.84 – 11.3)
  if(t>at(3.8)&&t<at(11.35)){ const ko=fo(t,at(11.35)); x.save(); x.globalAlpha=ko; signCard(S332,W/2,560,420,p(t,at(3.85),at(4.25)));
    bounceText('SUSTOTI DRAUDŽIAMA',W/2,850,86,S.red,at(6.4),t,{outT:at(11.05),stagger:.025});
    verdict(W/2-210,1050,'Sustoti',false,p(t,at(9.0),at(9.3))); verdict(W/2+210,1050,'Stovėti',false,p(t,at(10.0),at(10.3))); x.restore(); }
  // C — 333 Stovėti draudžiama (11.38 – 20.3)
  if(t>at(11.3)&&t<at(20.35)){ const ko=fo(t,at(20.35)); x.save(); x.globalAlpha=ko; signCard(S333,W/2,560,420,p(t,at(11.4),at(11.8)));
    bounceText('STOVĖTI DRAUDŽIAMA',W/2,850,86,S.blue==='#2F6FE4'?'#6EA8FF':S.blue,at(14.3),t,{outT:at(20.05),stagger:.025});
    verdict(W/2,1030,'Sustoti trumpam – galima',true,p(t,at(16.4),at(16.7))); verdict(W/2,1170,'Palikti stovėti – ne',false,p(t,at(18.6),at(18.9))); x.restore(); }
  // D — which side of the road (20.38 – 23.9)
  if(t>at(20.3)&&t<at(23.95)){ const ko=fo(t,at(23.95)), k=p(t,at(20.4),at(20.8)); x.save(); x.globalAlpha=ko*clamp(k*2);
    x.fillStyle='#2A3142'; x.fillRect(300,300,480,1000); x.strokeStyle='#E8ECF2'; x.lineWidth=8; x.setLineDash([50,40]); x.beginPath(); x.moveTo(540,300); x.lineTo(540,1300); x.stroke(); x.setLineDash([]);
    const kz=p(t,at(21.9),at(22.4)); x.fillStyle=`rgba(239,68,68,${.32*kz})`; x.fillRect(540,300,240,1000);
    x.fillStyle='#8A96AB'; x.fillRect(790,880,10,180); signCard(S333,795,820,150,p(t,at(20.6),at(21.0)));
    topCar(660,lerp(1250,1120,eOut(p(t,at(20.5),at(21.5)))),120,210,S.green,0); ssChip(W/2,240,'Galioja ženklo pusėje',p(t,at(22.1),at(22.4)),S.card2,S.text,40); x.restore(); }
  // E — both, sorted (23.88 – 26.0)
  if(t>at(23.85)&&t<at(26.05)){ const ko=fo(t,at(26.05)); x.save(); x.globalAlpha=ko;
    [[S332,'Nei sustoti, nei stovėti',-1],[S333,'Tik nestovėti',1]].forEach(([img,lb,s],i)=>{ const k=p(t,at(23.9+i*.2),at(24.3+i*.2)); signCard(img,W/2+s*230,640,340,k);
      x.save(); x.globalAlpha*=clamp(k*2); text(lb,W/2+s*230,880,F(800,34),S.text); x.restore(); });
    sticker('✅',W/2,1080,190,p(t,at(24.8),at(25.15)),t); x.restore(); }
  if(t>at(26.0)) ctaEnd(t,at(26.06),'Daugiau ženklų',false,false);
  ssCaptions(t,CUES); ssFinish(t); }

window.renderAudio=async function(){ const K=synthKit(T); musicBouncy(K,T,.38); await voTrack(K,'vo/c2_sustoti_stoveti.mp3',VO);
  K.pop(at(.05),560,.08); K.pop(at(.3),640,.08); boing(K,at(.55),.5); K.whoosh(at(3.9),.35,.1); K.thunk(at(9.05),.22); K.thunk(at(10.05),.22);
  K.whoosh(at(11.45),.35,.1); K.chime(at(16.45),.08,880); K.thunk(at(18.65),.22); K.whoosh(at(20.45),.35,.1); K.pop(at(22.15),700,.08);
  K.chime(at(24.85),.09,1046.5); K.pop(at(27.1),700,.08); horn(K,at(28.0),.45);
  return await K.ctx.startRendering(); };
