// "Kas važiuoja pirmas?" – animated top-down intersection quiz · Killian (ElevenLabs) · KET – dešinės ranka
window.FPS=30; window.NAME='ketlyga_kas_vaziuoja_pirmas_2.mp4'; window.PREVIEW_T=1.0; window.T=31.4; window.ready=()=>true;
const QV=.2, AV=13.6, CD0=10.4, AT=23.7, END=26.2;          // question voice start, answer voice start, countdown start
const CUES=[...voCues([[0,1.1,'Kas važiuoja pirmas?'],[1.78,4.74,'Lygiareikšmių kelių sankryža, jokių ženklų.'],[5.28,9.42,'Tu važiuoji tiesiai, o iš dešinės atvažiuoja mašina, irgi tiesiai.'],[9.82,11.04,'Turi tris sekundes.']],QV,AV),
  ...voCues([[0,2.28,'Pirma važiuoja mašina iš dešinės.'],[2.62,7.46,'Lygiareikšmių kelių sankryžoje privalai duoti kelią iš dešinės atvažiuojantiems,'],[7.58,9.48,'jeigu jūsų trajektorijos kertasi.'],[9.96,12.06,'Atspėjai? Parašyk komentaruose!',12.4]],AV,T)];
const CX=540, CY=820;   // intersection centre; roads 280 px wide
function bez(p0,p1,p2,u){ const a=(1-u)*(1-u), b=2*(1-u)*u, c=u*u; return [a*p0[0]+b*p1[0]+c*p2[0], a*p0[1]+b*p1[1]+c*p2[1]]; }
function pathPos(seg,u){ // seg: list of [p0,p1,p2] beziers, u 0..1 over all
  const n=seg.length, k=Math.min(n-1,Math.floor(u*n)), lu=u*n-k; const p=bez(...seg[k],lu), q=bez(...seg[k],Math.min(1,lu+.01)), r=bez(...seg[k],Math.max(0,lu-.01));
  return [p[0],p[1],Math.atan2(q[1]-r[1],q[0]-r[0])+Math.PI/2]; }
const GREY=[[[1300,750],[1050,750],[800,750]],[[800,750],[540,750],[280,750]],[[280,750],[40,750],[-200,750]]];
const GREEN=[[[610,1560],[610,1320],[610,1080]],[[610,1080],[610,820],[610,560]],[[610,560],[610,180],[610,-200]]];
function blinkCar(px,py,ang,col,side,blink,t){ x.save(); x.translate(px,py); x.rotate(ang); topCar(0,0,120,210,col,0);
  if(blink && Math.floor(t*3)%2===0){ circle(side*48,-92,16,'#FFB020'); circle(side*48,92,14,'#FFB020'); } x.restore(); }
function roads(){ x.fillStyle='#2A3142'; x.fillRect(CX-140,0,280,H); x.fillRect(0,CY-140,W,280);
  x.strokeStyle='#E8ECF2'; x.lineWidth=6; x.setLineDash([40,34]); x.beginPath(); x.moveTo(CX,0); x.lineTo(CX,CY-140); x.moveTo(CX,CY+140); x.lineTo(CX,H); x.moveTo(0,CY); x.lineTo(CX-140,CY); x.moveTo(CX+140,CY); x.lineTo(W,CY); x.stroke(); x.setLineDash([]);
  x.fillStyle='#3B6B3F'; [[0,0],[CX+140,0],[0,CY+140],[CX+140,CY+140]].forEach(([a,b])=>{ x.globalAlpha=.25; x.fillRect(a,b,a?W-a:CX-140,b?H-b:CY-140); x.globalAlpha=1; }); }

function draw(t){ globalT=t; funBg(t, t<AV?'245,184,61':'52,208,107');
  const ko=fo(t,END-.05);
  if(t<END){ x.save(); x.globalAlpha=ko; roads();
    // grey car: waits, then goes first (AV+0.3 → AV+2.6); green car waits, then goes (AV+3.0 → AV+5.6)
    const ug=t<AV+.3?eOut(p(t,.3,1.5))*.32:lerp(.32,1,eInOut(p(t,AV+.3,AV+2.6))), ugr=t<AV+3.0?eOut(p(t,.3,1.5))*.32:lerp(.32,1,eInOut(p(t,AV+3.0,AV+5.6)));
    const g=pathPos(GREY,ug), m=pathPos(GREEN,ugr);
    // intended paths (dashed) during the question
    if(t<AV+.5){ x.save(); x.globalAlpha*=.5*p(t,5.6,6.2)*(1-p(t,AV,AV+.5)); x.lineWidth=10; x.setLineDash([22,18]); x.lineCap='round';
      x.strokeStyle='#C3CBD6'; x.beginPath(); for(let u=.32;u<=.75;u+=.01){ const q=pathPos(GREY,u); u===.32?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1]); } x.stroke();
      x.strokeStyle=S.green; x.beginPath(); for(let u=.32;u<=.75;u+=.01){ const q=pathPos(GREEN,u); u===.32?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1]); } x.stroke(); x.restore(); }
    blinkCar(g[0],g[1],g[2],'#B8BEC9',1,false,t); blinkCar(m[0],m[1],m[2],S.green,-1,false,t);
    if(t<AV) { ssChip(780,1090,'TU',p(t,5.4,5.7),S.green,S.gdark,40); ssChip(860,620,'Iš dešinės',p(t,7.0,7.3),S.card2,S.text,34); }
    x.restore(); }
  // title + options + countdown
  if(t<AV+.05){ bounceText('KAS VAŽIUOJA PIRMAS?',W/2,250,84,'#FFFFFF',-.35,t,{outT:AV-.3,stagger:.02});
    const ko2=fo(t,AV+.05); x.save(); x.globalAlpha=ko2; ssChip(W/2-250,1235,'A – Tu',p(t,8.0,8.3),S.card,S.text,46); ssChip(W/2+230,1235,'B – Iš dešinės',p(t,8.3,8.6),S.card,S.text,46);
    if(t>CD0&&t<CD0+3.05){ const c=clamp((t-CD0)/3); countdown(W/2,520,90,c,String(Math.max(1,3-Math.floor(c*3)))); } x.restore(); }
  // answer
  if(t>AV&&t<END){ const ko3=fo(t,END), kr=p(t,AV,AV+.3); x.save(); x.globalAlpha=ko3;
    x.save(); x.translate(W/2,260); x.rotate(-.06); const s2=lerp(2.2,1,eOut(kr)); x.scale(s2,s2); x.globalAlpha*=clamp(kr*2); x.lineWidth=8; x.strokeStyle=S.green; rr(-330,-60,660,120,20); x.stroke();
      text('B – IŠ DEŠINĖS',0,4,F(900,64),S.green); x.restore();
    ssChip(W/2,400,'Lygiareikšmė sankryža: duok kelią iš dešinės',p(t,AV+2.6,AV+2.9),'#12281C',S.green,36,(cx,cy,r)=>ssCheck(cx,cy,r)); x.restore(); }
  if(t>AT&&t<END){ bounceText('ATSPĖJAI?',W/2,560,150,YEL,AT,t,{wiggle:.05,outT:END-.3}); }
  if(t>END-.05) ctaEnd(t,END,'Pasitikrink žinias',false,false);
  ssCaptions(t,CUES); ssFinish(t); }

window.renderAudio=async function(){ const K=synthKit(T); musicTenseToBright(K,T,.38,AV); await voTrack(K,'vo/kp2_q.mp3',QV); await voTrack(K,'vo/kp2_ans.mp3',AV);
  for(let s=.3;s<AV+.3;s+=.6) K.click(s,.18); [0,1,2].forEach(s=>K.tick(CD0+s,true,.55)); K.impact(AV,.35); K.chime(AV+.05,.14,1046.5);
  K.whoosh(AV+1.2,.8,.12); K.whoosh(AV+4.0,.8,.12); K.pop(AV+2.65,760,.1); boing(K,AT+.05,.5); K.pop(END+1.05,700,.1); horn(K,END+1.95,.5);
  return await K.ctx.startRendering(); };
