// Content 4 — "Greičio ribos per 20 sekundžių" · Killian · KET 129, 130, 131.1, 132, 176.1 · sign 329
window.FPS=30; window.NAME='ketlyga_greicio_ribos_balsas.mp4'; window.PREVIEW_T=1.0; window.T=35;
const VO=.2, S329=loadImg(SIGN_URL(329)); window.ready=()=>S329.complete&&S329.naturalWidth>0;
const CUES=voCues([[0,2.9,'Greičio ribos Lietuvoje lengviesiems automobiliams.'],[3.26,3.96,'Išsaugok.'],[4.5,6.4,'Gyvenvietėje – 50.'],
  [6.72,10.22,'Stovėjimo aikštelėje ir gyvenamojoje zonoje – 20.'],[10.9,14.2,'Už gyvenvietės asfaltuotu keliu – 90,'],[14.42,16.4,'kitais keliais – 70.'],
  [16.88,20.3,'Greitkelyje nuo balandžio iki spalio – 120,'],[20.54,23.0,'nuo lapkričio iki kovo – 110.'],[23.12,27.2,'Automagistralėje – 130 ir 110.'],
  [27.8,30.82,'O jei ženklai rodo kitaip – vadovaukis ženklais.']],VO,T);
const at=s=>s+VO;
// [emoji, label, row appears, value text, value pops, second value, second pops]
const ROWS=[['🏘️','Gyvenvietėje',4.5,'50',5.52],['🅿️','Stovėjimo aikštelėje',6.72,'20',9.88],['🏡','Gyvenamojoje zonoje',8.24,'20',9.88],
  ['🛣️','Už gyvenvietės: asfaltas',10.9,'90',13.0],['🌲','Už gyvenvietės: kiti keliai',14.42,'70',15.34],
  ['🚗','Greitkelis',16.88,'120',19.24,'110',22.26],['🚀','Automagistralė',23.12,'130',25.0,'110',26.48]];

function draw(t){ globalT=t; funBg(t, t<at(27.7)?'52,208,107':'239,68,68');
  // hook (0 – 4.4)
  if(t<at(4.45)){ const ko=fo(t,at(4.45)); bounceText('GREIČIO RIBOS',W/2,520,130,'#FFFFFF',-.35,t,{outT:at(4.15)}); bounceText('Lietuvoje',W/2,660,80,S.green,.15,t,{outT:at(4.15)});
    x.save(); x.globalAlpha=ko; const v=.5+.45*Math.sin(t*3.2); gauge(W/2,960,180,v); ssChip(W/2,1210,'Išsaugok 📌',p(t,at(3.3),at(3.6)),YEL,'#3A2A00',44); x.restore(); }
  // rows in sync with the voice (4.4 – 27.8)
  if(t>at(4.4)&&t<at(27.85)){ const ko=fo(t,at(27.85)); x.save(); x.globalAlpha=ko; ssChip(W/2,300,'Lengviesiems automobiliams',p(t,at(4.45),at(4.75)),S.card2,S.text,34);
    ROWS.forEach(([em,lb,t0,v1,t1,v2,t2],i)=>{ const k=p(t,at(t0),at(t0+.4)); if(k<=0) return; const cy=430+i*128, e=eOut5(k);
      x.save(); x.globalAlpha*=clamp(k*2); x.translate((1-e)*-700,0); ssCard(70,cy-56,940,112,30,S.card,S.line,2);
      x.save(); x.font=EMF(54); x.textAlign='center'; x.textBaseline='middle'; x.fillText(em,130,cy+4); x.restore(); text(lb,185,cy+2,F(700,lb.length>22?35:38),S.text,'left');
      const val=(p(t,at(t1),at(t1+.01))>0?v1:'')+(v2&&p(t,at(t2),at(t2+.01))>0?' / '+v2:''); if(val){ const pop=1+.2*(1-eOut(p(t,at(Math.max(t1,v2&&t>=at(t2)?t2:t1)),at(Math.max(t1,v2&&t>=at(t2)?t2:t1)+.35))));
        x.save(); x.translate(990,cy); x.scale(pop,pop); text(val,-58,2,F(900,val.length>3?42:58),i<3?S.green:YEL,'right'); text('km/h',0,6,F(700,24),S.mute,'right'); x.restore(); }
      x.restore(); });
    fadeLine('Greitkelis, automagistralė: balandžio–spalio / lapkričio–kovo mėn.',W/2,1345,F(600,28),S.mute,p(t,at(17.5),at(17.9)),10); x.restore(); }
  // signs override (27.8 – 31.0)
  if(t>at(27.75)&&t<at(31.05)){ const ko=fo(t,at(31.05)); x.save(); x.globalAlpha=ko; signCard(S329,W/2,620,400,p(t,at(27.85),at(28.25)),Math.sin(t*2)*.03);
    bounceText('ŽENKLAI SVARBIAU',W/2,950,96,YEL,at(29.3),t,{wiggle:.03,outT:at(30.75),stagger:.025}); fadeLine('KET 132 p.',W/2,1080,F(600,32),S.mute,p(t,at(29.6),at(30.0)),10); x.restore(); }
  if(t>at(31.0)) ctaEnd(t,at(31.05),'Pasitikrink žinias',false,false);
  ssCaptions(t,CUES); ssFinish(t); }

window.renderAudio=async function(){ const K=synthKit(T); musicArcade(K,T,.34,0); await voTrack(K,'vo/c4_greicio_ribos.mp3',VO);
  K.riser(.25,1.4,.08); K.pop(at(3.35),700,.08);
  ROWS.forEach((r,i)=>{ K.whoosh(at(r[2])+.1,.25,.07); K.pop(at(r[4]),620+i*50,.09); if(r[6]) K.pop(at(r[6]),700+i*50,.09); });
  K.whoosh(at(27.9),.35,.1); K.thunk(at(29.35),.25); K.pop(at(32.1),700,.08); horn(K,at(33.0),.45);
  return await K.ctx.startRendering(); };
