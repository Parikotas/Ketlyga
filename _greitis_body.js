// Saugus startas — "Greičio ribos Lietuvoje" cheat-sheet content video · no voice · facts: KET 129, 130, 131.1, 131.2, 132, 176.1
window.FPS=30; window.NAME='ketlyga_greicio_ribos.mp4'; window.PREVIEW_T=9.5; window.T=22;
const ROWS=[['🏘️','Gyvenvietėje','50'],['🅿️','Stovėjimo aikštelėje','20'],['🏡','Gyvenamojoje zonoje','20'],
  ['🛣️','Už gyvenvietės: asfaltas','90'],['🌲','Už gyvenvietės: kiti keliai','70'],['🚗','Greitkelis','120 / 110'],['🚀','Automagistralė','130 / 110']];
const NEW=[['Automagistralė','100'],['Greitkelis','90'],['Asfaltas, betonas','80'],['Kiti keliai','70']];
const R0=2.7, RS=.95, NB=11.6, CTA=17.6;

function gauge(cx,cy,r,v,t){ x.save(); x.translate(cx,cy); x.lineCap='round';
  x.strokeStyle=S.line; x.lineWidth=r*.16; x.beginPath(); x.arc(0,0,r,Math.PI*.8,Math.PI*2.2); x.stroke();
  const g=x.createLinearGradient(-r,0,r,0); g.addColorStop(0,S.green); g.addColorStop(.6,YEL); g.addColorStop(1,S.red);
  x.strokeStyle=g; x.beginPath(); x.arc(0,0,r,Math.PI*.8,Math.PI*.8+Math.PI*1.4*v); x.stroke();
  const a=Math.PI*.8+Math.PI*1.4*v; x.strokeStyle='#FFFFFF'; x.lineWidth=r*.06; x.beginPath(); x.moveTo(0,0); x.lineTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8); x.stroke();
  circle(0,0,r*.1,'#FFFFFF'); x.restore(); }

function draw(t){ globalT=t; funBg(t, t<NB?'52,208,107':t<CTA?'245,184,61':'52,208,107');
  // hook (0 – 2.7)
  if(t<2.75){ const ko=fo(t,2.75); bounceText('GREIČIO RIBOS',W/2,520,130,'#FFFFFF',-.35,t,{outT:2.45});
    bounceText('Lietuvoje',W/2,660,80,S.green,.2,t,{outT:2.45}); x.save(); x.globalAlpha=ko; const v=.5+.45*Math.sin(t*3.2);
    gauge(W/2,1000,190,v,t); text(String(Math.round(v*130)),W/2,1070,F(900,64),'#FFFFFF'); ssChip(W/2,1270,'Išsaugok 📌',p(t,.9,1.2),YEL,'#3A2A00',40); x.restore(); }

  // cheat sheet (2.7 – 11.6)
  if(t>2.65&&t<NB+.05){ const ko=fo(t,NB+.05); x.save(); x.globalAlpha=ko;
    ssChip(W/2,300,'Lengviesiems automobiliams',p(t,2.7,3.0),S.card2,S.text,34);
    ROWS.forEach(([em,lb,v],i)=>{ const k=p(t,R0+i*RS,R0+i*RS+.4); if(k<=0) return; const cy=430+i*128, e=eOut5(k);
      x.save(); x.globalAlpha*=clamp(k*2); x.translate((1-e)*-700,0); ssCard(70,cy-56,940,112,30,S.card,S.line,2);
      x.save(); x.font=EMF(54); x.textAlign='center'; x.textBaseline='middle'; x.fillText(em,130,cy+4); x.restore();
      text(lb,185,cy+2,F(700,lb.length>24?35:38),S.text,'left');
      x.save(); const pop=1+.15*(1-eOut(p(t,R0+i*RS+.2,R0+i*RS+.5))); x.translate(990,cy); x.scale(pop,pop); text(v,-58,2,F(900,v.length>3?42:58),i<3?S.green:YEL,'right'); text('km/h',0,6,F(700,24),S.mute,'right'); x.restore(); x.restore(); });
    fadeLine('Greitkelis, automagistralė: balandžio–spalio / lapkričio–kovo mėn.',W/2,1345,F(600,28),S.mute,p(t,9.6,10.0),10);
    x.restore(); }

  // beginners (11.6 – 17.6)
  if(t>NB-.05&&t<CTA+.05){ const lt=t-NB, ko=fo(t,CTA+.05); bounceText('PRADEDANTIESIEMS',W/2,360,96,YEL,NB,t,{outT:CTA-.3,stagger:.025});
    bounceText('– kitos ribos!',W/2,480,70,'#FFFFFF',NB+.35,t,{outT:CTA-.3});
    x.save(); x.globalAlpha=ko; NEW.forEach(([lb,v],i)=>{ const k=p(lt,.9+i*.45,1.3+i*.45); if(k<=0) return; const cx=W/2+((i%2)?240:-240), cy=720+Math.floor(i/2)*300;
      x.save(); x.globalAlpha*=clamp(k*2); x.translate(cx,cy); const e=eBack(k); x.scale(e,e); ssCard(-215,-125,430,250,36,S.card,S.line,2);
      text(v,0,-20,F(900,96),YEL); text('km/h',0,46,F(700,30),S.mute); text(lb,0,92,F(700,30),S.text); x.restore(); });
    fadeLine('Pradedantieji vairuotojai, mokiniai ir laikantys praktinį egzaminą',W/2,1330,F(600,26),S.mute,p(lt,3.0,3.4),10);
    fadeLine('(A1, A2, A, B kat.) · KET 131.2 p.',W/2,1370,F(600,26),S.mute,p(lt,3.0,3.4),10);
    sticker('🆕',870,250,130,p(lt,.4,.75),t); x.restore(); }

  // CTA (17.6 – 22)
  if(t>CTA-.05){ ctaEnd(t,CTA,'Pasitikrink žinias',false,false);
    fadeLine('Ženklai keičia ribas – vadovaukis jais (KET 132 p.)',W/2,1060,F(600,28),S.mute,p(t,CTA+1.6,CTA+2.1),10); }
  ssFinish(t); }

window.renderAudio=async function(){ const K=synthKit(T); musicHouse(K,T,.75,0);
  K.riser(.2,1.4,.12); K.whoosh(.25,.3,.15); K.pop(.95,700,.12);
  ROWS.forEach((r,i)=>{ K.whoosh(R0+i*RS,.25,.1); K.pop(R0+i*RS+.25,600+i*60,.1); });
  K.whoosh(NB,.4,.18); boing(K,NB+.2,.6); NEW.forEach((n,i)=>K.pop(NB+.9+i*.45+.1,720+i*80,.11));
  K.whoosh(CTA,.4,.18); K.pop(CTA+1.0,700,.12); horn(K,CTA+2.0,.6);
  return await K.ctx.startRendering(); };
