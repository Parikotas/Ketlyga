// Content 5 — "Ženklas, kurį visi mato" · Jessica · sign 205 "Priešpriešinio eismo pirmenybė"
window.FPS=30; window.NAME='ketlyga_zenklas_205.mp4'; window.PREVIEW_T=1.0; window.T=27.5;
const VO=.2, S205=loadImg(SIGN_URL(205)); window.ready=()=>S205.complete&&S205.naturalWidth>0;
const CUES=voCues([[0,1.9,'Šitą ženklą matei ne kartą.'],[2.18,3.92,'Bet ar žinai, ką jis reiškia?'],[4.38,7.66,'Raudona rodyklė aukštyn, juoda – žemyn.'],
  [8.08,10.52,'Tai „Priešpriešinio eismo pirmenybė“.'],[10.98,16.06,'Į siaurą kelio ruožą įvažiuoti negalima, jeigu tai apsunkintų priešpriešinį eismą –'],
  [16.42,18.46,'pirmiausia praleidi atvažiuojančius.'],[18.96,21.0,'Atspėjai? Parašyk komentaruose.'],[21.12,23.54,'ketlyga.lt']],VO,T);
const at=s=>s+VO;

function draw(t){ globalT=t; funBg(t, t<at(8.0)?'155,123,255':t<at(18.9)?'77,163,255':'245,184,61');
  // A+B — mystery sign, then arrow labels (0 – 8.0)
  if(t<at(8.05)){ const ko=fo(t,at(8.05)); x.save(); x.globalAlpha=ko; signCard(S205,W/2,700,520,p(t,-.3,.15),Math.sin(t*1.6)*.03);
    if(t<at(4.4)) [[230,430,2.2],[860,470,2.45],[200,1000,2.7],[880,1030,2.95]].forEach(([qx,qy,q0],i)=>{ const k=p(t,at(q0),at(q0+.3)); if(k<=0) return;
      x.save(); x.globalAlpha*=clamp(k*2)*(1-p(t,at(4.1),at(4.4))); x.translate(qx,qy+Math.sin(t*3+i)*12); const e=eBack(k); x.scale(e,e); text('?',0,0,F(900,130),YEL); x.restore(); });
    const kr=p(t,at(4.4),at(4.7)), kb=p(t,at(6.45),at(6.75));
    if(kr>0){ x.save(); x.globalAlpha*=kr; ring(W/2+75,700,105,8,S.red,.9); x.restore(); ssChip(W/2+260,1060,'raudona ↑',kr,S.redBg,S.red,42); }
    if(kb>0){ x.save(); x.globalAlpha*=kb; ring(W/2-75,700,105,8,'#FFFFFF',.9); x.restore(); ssChip(W/2-260,1060,'juoda ↓',kb,S.card2,S.text,42); }
    x.restore(); }
  // C — the name (8.08 – 10.9)
  if(t>at(8.0)&&t<at(10.95)){ const ko=fo(t,at(10.95)); x.save(); x.globalAlpha=ko; signCard(S205,W/2,480,300,1); x.restore();
    bounceText('PRIEŠPRIEŠINIO EISMO',W/2,800,80,'#FFFFFF',at(8.2),t,{outT:at(10.65),stagger:.02}); bounceText('PIRMENYBĖ',W/2,920,120,YEL,at(9.75),t,{wiggle:.03,outT:at(10.65)}); }
  // D — narrow road: oncoming car goes first (10.98 – 18.9)
  if(t>at(10.9)&&t<at(18.95)){ const ko=fo(t,at(18.95)), k=p(t,at(10.95),at(11.35)); x.save(); x.globalAlpha=ko*clamp(k*2);
    x.fillStyle='#2A3142'; x.fillRect(300,240,480,1120); x.fillStyle='#0E1628'; x.beginPath(); x.moveTo(300,640); x.lineTo(430,700); x.lineTo(430,900); x.lineTo(300,960); x.closePath(); x.fill();
    x.beginPath(); x.moveTo(780,640); x.lineTo(650,700); x.lineTo(650,900); x.lineTo(780,960); x.closePath(); x.fill();
    x.strokeStyle='#E8ECF2'; x.lineWidth=6; x.setLineDash([40,34]); x.beginPath(); x.moveTo(540,240); x.lineTo(540,640); x.moveTo(540,960); x.lineTo(540,1360); x.stroke(); x.setLineDash([]);
    x.save(); x.beginPath(); x.rect(300,240,480,1120); x.clip();
    const ko2=eInOut(p(t,at(12.0),at(17.0))), oy=lerp(170,1500,ko2), ox=oy<640?420:oy<960?540:420; topCar(ox,oy,120,210,YEL,Math.PI);
    const my=t<at(17.2)?lerp(1450,1150,eOut(p(t,at(11.2),at(12.2)))):lerp(1150,300,eInOut(p(t,at(17.2),at(18.9)))), mx=my<960&&my>640?540:660; topCar(mx,my,120,210,S.green,0);
    x.restore(); signCard(S205,880,1180,150,p(t,at(11.4),at(11.8))); ssChip(W/2,300,'Siaurame ruože',p(t,at(11.6),at(11.9)),S.card2,S.text,38);
    ssChip(W/2,1290,'Pirmiausia – atvažiuojantys',p(t,at(16.45),at(16.75)),'#12281C',S.green,40,(cx,cy,r)=>ssCheck(cx,cy,r)); x.restore(); }
  // E — did you guess? (18.96 – 21.1)
  if(t>at(18.9)&&t<at(21.15)){ const ko=fo(t,at(21.15)); bounceText('ATSPĖJAI?',W/2,600,150,YEL,at(18.96),t,{wiggle:.05,outT:at(20.85)});
    x.save(); x.globalAlpha=ko; ssChip(W/2,780,'Parašyk komentaruose',p(t,at(19.9),at(20.2)),S.card2,S.text,44); sticker('👇',W/2,1000,200,p(t,at(20.1),at(20.45)),t); x.restore(); }
  if(t>at(21.1)) ctaEnd(t,at(21.12),'Daugiau ženklų',false,false);
  ssCaptions(t,CUES); ssFinish(t); }

window.renderAudio=async function(){ const K=synthKit(T); musicTenseToBright(K,T,.38,at(8.1)); await voTrack(K,'vo/c5_zenklas_205.mp3',VO);
  K.pop(at(.05),520,.08); [2.2,2.45,2.7,2.95].forEach((q,i)=>K.pop(at(q),600+i*60,.07)); K.thunk(at(4.45),.22); K.thunk(at(6.5),.22);
  K.chime(at(9.8),.1,1046.5); K.whoosh(at(11.0),.35,.1); K.whoosh(at(14.0),1.2,.1); K.pop(at(16.5),760,.09); K.whoosh(at(17.6),.8,.1);
  boing(K,at(19.0),.5); K.pop(at(20.15),700,.08); K.pop(at(22.1),700,.08); horn(K,at(23.0),.45);
  return await K.ctx.startRendering(); };
