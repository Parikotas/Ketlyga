// =====================================================================
//  "Tiesa ar mitas?" content video: hook → statements (TIESA / MITAS buttons, 3-s countdown, stamp, explanation + KET ref) → CTA
// =====================================================================
// cfg: {items:[{txt:[line1,line2,..], truth:bool, why, ref, em}], music}
function makeMyth(cfg){
  const H0=cfg.h0||2.6, QL=6.6, QS=cfg.items.map((q,i)=>H0+i*QL), OUT=H0+cfg.items.length*QL;
  window.ready=()=>true;
  window.draw=function(t){ globalT=t; funBg(t, t<H0?'155,123,255':t<OUT?'77,163,255':'52,208,107');
    if(t<H0+.05){ bounceText('TIESA',W/2,520,170,S.green,-.35,t,{wiggle:.03,outT:H0-.3}); bounceText('ar',W/2,660,80,'#FFFFFF',.15,t,{outT:H0-.3});
      bounceText('MITAS?',W/2,800,170,S.red,.3,t,{wiggle:.03,outT:H0-.3}); x.save(); x.globalAlpha=fo(t,H0); sticker('🧐',W/2,1080,210,p(t,.8,1.15),t); x.restore(); }
    cfg.items.forEach((q,i)=>{ const t0=QS[i], te=t0+QL; if(t<t0-.05||t>te+.05) return; const lt=t-t0, ko=1-p(lt,QL-.3,QL), kin=p(lt,0,.4); x.save(); x.globalAlpha=ko;
      ssChip(W/2,300,`${i+1} / ${cfg.items.length}`,kin,S.card2,S.text,36);
      // statement card
      x.save(); x.translate(W/2,560+(1-eOut5(kin))*120); x.globalAlpha*=clamp(kin*2); ssCard(-450,-200,900,400,44,S.card,S.line,2);
      if(q.em){ x.save(); x.font=EMF(90); x.textAlign='center'; x.textBaseline='middle'; x.fillText(q.em,0,-120); x.restore(); }
      q.txt.forEach((l,li)=>text(l,0,(q.em?-20:-60)+li*70+(q.txt.length===2?20:0),F(800,52),S.text)); x.restore();
      // buttons
      const rev=p(lt,4.1,4.4);
      [['TIESA',true,-215],['MITAS',false,215]].forEach(([lb,val,dx],j)=>{ const k=p(lt,.6+j*.15,1.0+j*.15); if(k<=0) return; const win=val===q.truth, col=val?S.green:S.red;
        x.save(); x.translate(W/2+dx,900); const e=eBack(k)*(rev>0?(win?1+.08*Math.sin(Math.min(1,rev)*Math.PI):lerp(1,.9,rev)):1); x.scale(e,e);
        x.globalAlpha*=clamp(k*2)*(rev>0&&!win?lerp(1,.35,rev):1); ssCard(-190,-70,380,140,70,rev>0&&win?col:S.card2,col,4);
        text(lb,0,4,F(900,56),rev>0&&win?(val?S.gdark:'#FFFFFF'):col); x.restore(); });
      if(lt>1.1&&lt<4.2){ const c=clamp((lt-1.1)/3); countdown(W/2,1075,60,c,String(Math.max(1,3-Math.floor(c*3)))); }
      // stamp
      if(rev>0){ x.save(); x.translate(W/2+(q.truth?-215:215),760); x.rotate(-.12); const s2=lerp(2.2,1,eOut(rev)); x.scale(s2,s2); x.globalAlpha*=clamp(rev*2);
        const col=q.truth?S.green:S.red; x.lineWidth=8; x.strokeStyle=col; rr(-150,-46,300,92,16); x.stroke(); text(q.truth?'TIESA':'MITAS',0,4,F(900,58),col); x.restore(); }
      // explanation
      const km=p(lt,4.5,4.85); if(km>0){ x.save(); x.globalAlpha*=clamp(km*2); const y0=1200+(1-eOut(km))*30, mf=F(600,36);
        const lines=[]; let cur=''; q.why.split(' ').forEach(w=>{ const tst=cur?cur+' '+w:w; if(tw(tst,mf)>820&&cur){ lines.push(cur); cur=w; } else cur=tst; }); lines.push(cur);
        ssCard(90,y0-60,900,100+lines.length*48,30,S.card2,q.truth?S.green:S.red,3); text(q.ref,130,y0-18,F(800,30),q.truth?S.green:S.red,'left');
        lines.forEach((l,li)=>text(l,130,y0+30+li*48,mf,S.text,'left')); x.restore(); }
      x.restore(); });
    if(t>OUT-.05){ const lt=t-OUT; if(lt<3.0){ bounceText('Kiek atspėjai?',W/2,560,120,'#FFFFFF',OUT,t,{outT:OUT+2.7});
        bounceText('Parašyk komentaruose',W/2,700,64,YEL,OUT+.35,t,{outT:OUT+2.7,stagger:.02}); x.save(); x.globalAlpha=1-p(lt,2.7,2.95); sticker('👇',W/2,950,200,p(lt,.6,.95),t); x.restore(); }
      else ctaEnd(t,OUT+3.0,'Pasitikrink žinias',false,false); }
    ssFinish(t); };
  window.renderAudio=async function(){ const K=synthKit(T); (cfg.music||musicHouse)(K,T,cfg.vo?.5:.7,0); if(cfg.vo){ await voTrack(K,cfg.vo.intro,.15); await voTrack(K,cfg.vo.outro,OUT+.15); }
    K.whoosh(.25,.3,.15); boing(K,.4,.7); boing(K,.8,.6);
    QS.forEach((t0,i)=>{ K.whoosh(t0+.25,.35,.16); [0,1].forEach(j=>K.pop(t0+.7+j*.15,650+j*120,.1)); [0,1,2].forEach(s=>K.tick(t0+1.1+s,true,.5));
      cfg.items[i].truth?K.chime(t0+4.1,.14,1046.5):(K.thunk(t0+4.1,.5),K.impact(t0+4.1,.25)); K.pop(t0+4.5,760,.1); });
    K.whoosh(OUT+.25,.35,.16); boing(K,OUT+.6,.7); K.pop(OUT+3.9,700,.12); horn(K,OUT+4.8,.6);
    return await K.ctx.startRendering(); };
  return OUT+7.5; }
