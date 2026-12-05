// Giveaway: register on ketlyga.lt → comment your username → one random winner gets 3 days of Premium · no voice · 18 s
// window.GV (set by the voiced page) overrides the timing and adds voice + captions
const GV=window.GV||null;
window.FPS=30; window.NAME=GV?GV.name:'ketlyga_konkursas_3_dienos_premium.mp4'; window.PREVIEW_T=1.0; window.T=GV?GV.T:18;
window.ready=()=>true;
const S1=GV?GV.S1:2.8, S2=GV?GV.S2:6.2, S3=GV?GV.S3:9.4, PR=GV?GV.PR:12.4, CTA=GV?GV.CTA:15.0, H1=GV?GV.H1:.7, H2=GV?GV.H2:1.0, K1=(S2-S1)/3.4;
const CUES=GV?voCues(GV.cues,GV.vo,window.T):[];
const PERKS=['Egzamino imitacijos be ribų','Visi situacijų klausimai','Visi klausimų tipai'];

function stepBadge(n,label,k){ if(k<=0) return; x.save(); x.globalAlpha*=clamp(k*2); x.translate(0,(1-eOut(k))*-40);
  circle(170,330,52,YEL); text(String(n),170,334,F(900,58),'#3A2A00'); text(label,245,332,F(800,label.length>24?44:52),'#FFFFFF','left'); x.restore(); }

function draw(t){ globalT=t; funBg(t, t<S1?'245,184,61':t<PR?'77,163,255':'52,208,107');
  // hook (0 – 2.8)
  if(t<S1+.05){ const ko=fo(t,S1+.05); bounceText('KONKURSAS',W/2,470,150,YEL,-.35,t,{wiggle:.04,outT:S1-.3});
    x.save(); x.globalAlpha=ko; sticker('🎁',W/2,780,300,p(t,-.25,.15),t); x.restore();
    bounceText('Laimėk 3 dienas',W/2,1060,90,'#FFFFFF',H1,t,{outT:S1-.3}); bounceText('PREMIUM nemokamai',W/2,1170,84,S.green,H2,t,{outT:S1-.3,stagger:.025});
    confetti(t,.35,W/2,780,80,3); }
  // step 1 — register (2.8 – 6.2)
  if(t>S1-.05&&t<S2+.05){ const ko=fo(t,S2+.05), lt=(t-S1)/K1; x.save(); x.globalAlpha=ko; stepBadge(1,'Užsiregistruok',p(lt,0,.35));
    ssPhone(W/2,860,520,880,p(lt,.2,.6),(iw,ih)=>{ ssAppBar(iw); text('Susikurk paskyrą',iw/2,250,F(800,40),S.text);
      ['Vartotojo vardas','El. paštas','Slaptažodis'].forEach((f,i)=>{ const y=320+i*120; ssCard(36,y,iw-72,92,22,S.card2,S.line,2); text(f,62,y+30,F(600,22),S.mute,'left');
        const typed=i===0?'tavo_vardas'.slice(0,Math.floor(clamp((lt-.9)/.9)*11)):(lt>1.9+i*.3?'••••••••':''); text(typed,62,y+64,F(700,30),S.text,'left'); });
      const kb=p(lt,2.5,2.7); rr(36,700,iw-72,96,24); x.fillStyle=kb>0?mixHex(S.green,'#ffffff',.25*(1-kb)):S.green; x.fill(); text('Registruotis',iw/2,750,F(800,34),S.gdark); });
    const kt=p(lt,2.3,2.6); if(kt>0&&lt<3.2){ x.save(); x.globalAlpha*=clamp(kt*2); emoji('👆',W/2+40,1200+(1-eOut(kt))*80,140,1); x.restore(); }
    if(!GV) ssChip(W/2,1390,'ketlyga.lt',p(lt,.5,.8),S.card2,S.green,40); x.restore(); }
  // step 2 — comment your username (6.2 – 9.4)
  if(t>S2-.05&&t<S3+.05){ const ko=fo(t,S3+.05), lt=t-S2; x.save(); x.globalAlpha=ko; stepBadge(2,'Komentare – tavo vardas',p(lt,0,.35));
    const kc=p(lt,.3,.7); x.save(); x.globalAlpha*=clamp(kc*2); x.translate(0,(1-eOut5(kc))*100);
    ssCard(90,560,900,420,40,S.card,S.line,2); text('Komentarai',140,620,F(800,36),S.text,'left'); x.fillStyle=S.line; x.fillRect(140,660,800,2);
    circle(175,750,42,'#33405A'); text('👤',175,752,EMF(44),'#fff'); rr(240,712,220,24,12); x.fillStyle='#33405A'; x.fill();
    const name='tavo_vardas'.slice(0,Math.floor(clamp((lt-.9)/1.0)*11)); text(name+(Math.floor(t*3)%2&&name.length<11?'|':''),240,775,F(800,46),S.green,'left');
    ssCard(140,860,800,80,40,S.card2,S.line,2); text('Rašyk komentarą…',190,902,F(600,30),S.mute,'left'); x.restore();
    ssChip(W/2,1110,'Vartotojo vardas iš ketlyga.lt',p(lt,1.8,2.1),YEL,'#3A2A00',38); x.restore(); }
  // step 3 — random pick (9.4 – 12.4)
  if(t>S3-.05&&t<PR+.05){ const ko=fo(t,PR+.05), lt=t-S3; x.save(); x.globalAlpha=ko; stepBadge(3,'Atsitiktinis laimėtojas',p(lt,0,.35));
    const kk=p(lt,.3,.6); x.save(); x.globalAlpha*=clamp(kk*2); ssCard(140,520,800,560,40,S.card,S.line,2);
    x.save(); rr(140,520,800,560,40); x.clip(); const spin=lt<2.2?(1-eOut(clamp((lt-.4)/1.8)))*2600:0, off=(spin+lt*0)%140;
    for(let i=-1;i<6;i++){ const y=560+i*140+off; rr(190,y,700,100,24); x.fillStyle=S.card2; x.fill(); circle(250,y+50,30,'#33405A'); rr(305,y+38,[300,240,330,260,280,310,250][(i+7)%7],24,12); x.fillStyle='#33405A'; x.fill(); }
    x.restore(); x.restore();
    const kw=p(lt,2.25,2.55); if(kw>0){ x.save(); x.translate(W/2,800); const e=eBack(kw); x.scale(e,e); ssCard(-380,-75,760,150,36,'#12281C',S.green,5); text('🏆',-290,4,EMF(80),'#fff');
      text('LAIMĖTOJAS',-200,4,F(900,64),S.green,'left'); x.restore(); confetti(t,S3+2.3,W/2,800,90,9); }
    x.restore(); }
  // prize (12.4 – 15.0)
  if(t>PR-.05&&t<CTA+.05){ const ko=fo(t,CTA+.05), lt=t-PR; bounceText('3 DIENOS',W/2,420,150,YEL,PR,t,{wiggle:.03,outT:CTA-.3}); bounceText('PREMIUM',W/2,560,110,S.green,PR+.25,t,{outT:CTA-.3});
    x.save(); x.globalAlpha=ko; PERKS.forEach((pk,i)=>{ const k=p(lt,.6+i*.3,1.0+i*.3); if(k<=0) return; const cy=760+i*150; x.save(); x.globalAlpha*=clamp(k*2); x.translate((1-eOut5(k))*-700,0);
      ssCard(110,cy-58,860,116,30,S.card,S.line,2); ssCheck(180,cy,32,S.green,1); text(pk,235,cy+2,F(800,42),S.text,'left'); x.restore(); }); x.restore(); }
  // CTA (15 – 18)
  if(t>CTA-.05){ const lt=t-CTA; ssLockup(W/2,470,p(lt,0,.5)); bounceText('ketlyga.lt',W/2,630,120,S.green,CTA+.2,t,{wiggle:.02});
    ssButton(W/2,830,'Komentuok savo vardą 👇',p(lt,.6,1.0),t,44);
    fadeLine('Laimėtoją paskelbsime Stories. Konkursas nesusijęs su Instagram.',W/2,990,F(600,28),S.mute,p(lt,1.0,1.4),10);
    sticker('🎁',W/2,1180,170,p(lt,.9,1.25),t); }
  ssCaptions(t,CUES); ssFinish(t); }

window.renderAudio=async function(){ const K=synthKit(T); musicHouse(K,T,GV?.45:.72,0); if(GV) await voTrack(K,GV.voice,GV.vo);
  K.whoosh(.25,.3,.15); K.impact(.35,.35); K.chime(.6,.12,1046.5); boing(K,H1+.3,.6);
  K.whoosh(S1+.1,.35,.15); K.typing(S1+.9*K1,S1+1.8*K1,.12); K.click(S1+2.55*K1,.4); K.pop(S1+2.6*K1,760,.12);
  K.whoosh(S2+.1,.35,.15); K.typing(S2+.9,S2+1.9,.12); K.pop(S2+1.85,700,.1);
  K.whoosh(S3+.1,.35,.15); for(let i=0;i<14;i++) K.tick(S3+.45+Math.pow(i/14,1.6)*1.8,i%2===0,.4); K.impact(S3+2.25,.4); K.chime(S3+2.3,.15,1174.7);
  K.whoosh(PR+.05,.35,.15); PERKS.forEach((p_,i)=>K.pop(PR+.65+i*.3,700+i*80,.1)); K.whoosh(CTA+.05,.35,.15); K.pop(CTA+.65,700,.12); horn(K,CTA+1.4,.6);
  return await K.ctx.startRendering(); };
