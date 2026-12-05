// "Kas važiuoja pirmas?" – animated top-down intersection quiz · Killian (ElevenLabs) · KET 157 p.
window.FPS=30; window.NAME='ketlyga_kas_vaziuoja_pirmas.mp4'; window.PREVIEW_T=1.0; window.T=27.5; window.ready=()=>true;
const QV=.2, AV=12.6, CD0=9.6;          // question voice start, answer voice start, countdown start
const CUES=[...voCues([[0,0.95,'Kas važiuoja pirmas?'],[1.54,7.2,'Tu suki į kairę, o priešpriešais atvažiuojanti mašina suka į dešinę – į tą pačią gatvę.'],[7.8,9.14,'Turi tris sekundes.']],QV,AV),
  ...voCues([[0,2.3,'Pirmoji važiuoja pilka mašina.'],[2.48,8.3,'Sukdamas į kairę, privalai duoti kelią priešpriešais važiuojantiems tiesiai arba į dešinę.'],[8.5,10.68,'Atspėjai? Parašyk komentaruose!',11.0]],AV,T)];
const CX=540, CY=820;   // intersection centre; roads 280 px wide
function bez(p0,p1,p2,u){ const a=(1-u)*(1-u), b=2*(1-u)*u, c=u*u; return [a*p0[0]+b*p1[0]+c*p2[0], a*p0[1]+b*p1[1]+c*p2[1]]; }
function pathPos(seg,u){ // seg: list of [p0,p1,p2] beziers, u 0..1 over all
  const n=seg.length, k=Math.min(n-1,Math.floor(u*n)), lu=u*n-k; const p=bez(...seg[k],lu), q=bez(...seg[k],Math.min(1,lu+.01)), r=bez(...seg[k],Math.max(0,lu-.01));
  return [p[0],p[1],Math.atan2(q[1]-r[1],q[0]-r[0])+Math.PI/2]; }
const GREY=[[[470,240],[470,450],[470,600]],[[470,600],[470,750],[330,750]],[[330,750],[200,750],[-160,750]]];
const GREEN=[[[610,1500],[610,1300],[610,1080]],[[610,1080],[610,750],[360,750]],[[360,750],[200,750],[-160,750]]];
function blinkCar(px,py,ang,col,side,blink,t){ x.save(); x.translate(px,py); x.rotate(ang); topCar(0,0,120,210,col,0);
  if(blink && Math.floor(t*3)%2===0){ circle(side*48,-92,16,'#FFB020'); circle(side*48,92,14,'#FFB020'); } x.restore(); }
function roads(){ x.fillStyle='#2A3142'; x.fillRect(CX-140,0,280,H); x.fillRect(0,CY-140,W,280);
  x.strokeStyle='#E8ECF2'; x.lineWidth=6; x.setLineDash([40,34]); x.beginPath(); x.moveTo(CX,0); x.lineTo(CX,CY-140); x.moveTo(CX,CY+140); x.lineTo(CX,H); x.moveTo(0,CY); x.lineTo(CX-140,CY); x.moveTo(CX+140,CY); x.lineTo(W,CY); x.stroke(); x.setLineDash([]);
  x.fillStyle='#3B6B3F'; [[0,0],[CX+140,0],[0,CY+140],[CX+140,CY+140]].forEach(([a,b])=>{ x.globalAlpha=.25; x.fillRect(a,b,a?W-a:CX-140,b?H-b:CY-140); x.globalAlpha=1; }); }

function draw(t){ globalT=t; funBg(t, t<AV?'245,184,61':'52,208,107');
  const ko=fo(t,23.6);
  if(t<23.65){ x.save(); x.globalAlpha=ko; roads();
    // grey car: waits, then goes first (AV+0.3 → AV+2.6); green car waits, then goes (AV+3.0 → AV+5.6)
    const ug=t<AV+.3?eOut(p(t,.3,1.5))*.32:lerp(.32,1,eInOut(p(t,AV+.3,AV+2.6))), ugr=t<AV+3.0?eOut(p(t,.3,1.5))*.32:lerp(.32,1,eInOut(p(t,AV+3.0,AV+5.6)));
    const g=pathPos(GREY,ug), m=pathPos(GREEN,ugr);
    // intended paths (dashed) during the question
    if(t<AV+.5){ x.save(); x.globalAlpha*=.5*p(t,2.0,2.6)*(1-p(t,AV,AV+.5)); x.lineWidth=10; x.setLineDash([22,18]); x.lineCap='round';
      x.strokeStyle='#C3CBD6'; x.beginPath(); for(let u=.32;u<=.75;u+=.01){ const q=pathPos(GREY,u); u===.32?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1]); } x.stroke();
      x.strokeStyle=S.green; x.beginPath(); for(let u=.32;u<=.75;u+=.01){ const q=pathPos(GREEN,u); u===.32?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1]); } x.stroke(); x.restore(); }
    blinkCar(g[0],g[1],g[2],'#B8BEC9',1,ug<.55,t); blinkCar(m[0],m[1],m[2],S.green,-1,ugr<.55,t);
    if(t<AV) { ssChip(290,1250,'TU',p(t,2.0,2.3),S.green,S.gdark,40); ssChip(250,370,'Pilka mašina',p(t,4.0,4.3),S.card2,S.text,34); }
    x.restore(); }
  // title + options + countdown
  if(t<AV+.05){ bounceText('KAS VAŽIUOJA PIRMAS?',W/2,250,84,'#FFFFFF',-.35,t,{outT:AV-.3,stagger:.02});
    const ko2=fo(t,AV+.05); x.save(); x.globalAlpha=ko2; ssChip(W/2-230,1180,'A – Tu',p(t,6.0,6.3),S.card,S.text,46); ssChip(W/2+230,1180,'B – Pilka',p(t,6.3,6.6),S.card,S.text,46);
    if(t>CD0&&t<CD0+3.05){ const c=clamp((t-CD0)/3); countdown(W/2,520,90,c,String(Math.max(1,3-Math.floor(c*3)))); } x.restore(); }
  // answer
  if(t>AV&&t<23.65){ const ko3=fo(t,23.65), kr=p(t,AV,AV+.3); x.save(); x.globalAlpha=ko3;
    x.save(); x.translate(W/2,260); x.rotate(-.06); const s2=lerp(2.2,1,eOut(kr)); x.scale(s2,s2); x.globalAlpha*=clamp(kr*2); x.lineWidth=8; x.strokeStyle=S.green; rr(-330,-60,660,120,20); x.stroke();
      text('B – PILKA MAŠINA',0,4,F(900,64),S.green); x.restore();
    ssChip(W/2,400,'KET 157 p.: sukant į kairę – duok kelią',p(t,AV+2.6,AV+2.9),'#12281C',S.green,36,(cx,cy,r)=>ssCheck(cx,cy,r)); x.restore(); }
  if(t>21.1&&t<23.65){ bounceText('ATSPĖJAI?',W/2,560,150,YEL,21.1,t,{wiggle:.05,outT:23.35}); }
  if(t>23.6) ctaEnd(t,23.65,'Pasitikrink žinias',false,false);
  ssCaptions(t,CUES); ssFinish(t); }

window.renderAudio=async function(){ const K=synthKit(T); musicTenseToBright(K,T,.38,AV); await voTrack(K,'vo/kp_q.mp3',QV); await voTrack(K,'vo/kp_ans.mp3',AV);
  for(let s=.3;s<AV+.3;s+=.6) K.click(s,.18); [0,1,2].forEach(s=>K.tick(CD0+s,true,.55)); K.impact(AV,.35); K.chime(AV+.05,.14,1046.5);
  K.whoosh(AV+1.2,.8,.12); K.whoosh(AV+4.0,.8,.12); K.pop(AV+2.65,760,.1); boing(K,21.15,.5); K.pop(24.7,700,.1); horn(K,25.6,.5);
  return await K.ctx.startRendering(); };
