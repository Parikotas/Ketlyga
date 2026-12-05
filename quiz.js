// =====================================================================
//  Sign quiz content video: hook → 3 questions (real sign image, 3 options, 3-s countdown, reveal + meaning) → CTA
//  Sign images load at render time from the client's own site (CORS allowed).
// =====================================================================
const SIGN_URL=n=>`https://saugus-startas.vercel.app/signs/${n}.png`;
function loadImg(src){ const i=new Image(); i.crossOrigin='anonymous'; i.src=src; return i; }
function drawContain(img,cx,cy,box){ if(!img.complete||!img.naturalWidth) return; const s=Math.min(box/img.naturalWidth,box/img.naturalHeight);
  const w=img.naturalWidth*s, h=img.naturalHeight*s; x.drawImage(img,cx-w/2,cy-h/2,w,h); }
function countdown(cx,cy,r,k,label){ ring(cx,cy,r,14,S.line); if(k>0){ x.save(); x.strokeStyle=YEL; x.lineWidth=14; x.lineCap='round'; x.beginPath(); x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-k)); x.stroke(); x.restore(); }
  text(label,cx,cy+4,F(900,r*1.05),'#FFFFFF'); }

// cfg: {hook:[line1,line2], qs:[{n, opts:[a,b,c], ok, meaning}], outro, T}
function makeQuiz(cfg){
  const imgs=cfg.qs.map(q=>loadImg(SIGN_URL(q.n)));
  const H0=cfg.h0||2.6, QL=6.2, QS=cfg.qs.map((q,i)=>H0+i*QL), OUT=H0+cfg.qs.length*QL;
  window.quizReady=()=>imgs.every(i=>i.complete&&i.naturalWidth>0);
  window.draw=function(t){ globalT=t; funBg(t, t<H0?'245,184,61':t<OUT?'77,163,255':'52,208,107');
    // hook
    if(t<H0+.05){ bounceText(cfg.hook[0],W/2,600,150,'#FFFFFF',-.35,t,{wiggle:.04,outT:H0-.3});
      bounceText(cfg.hook[1],W/2,780,64,YEL,.3,t,{outT:H0-.3,stagger:.02});
      x.save(); x.globalAlpha=fo(t,H0); sticker(cfg.emoji||'🤔',W/2,1040,230,p(t,.6,.95),t); x.restore(); }
    // questions
    cfg.qs.forEach((q,i)=>{ const t0=QS[i], te=t0+QL; if(t<t0-.05||t>te+.05) return; const lt=t-t0, ko=1-p(lt,QL-.3,QL), kin=p(lt,0,.35);
      x.save(); x.globalAlpha=ko; ssChip(W/2,300,`${i+1} / ${cfg.qs.length}`,kin,S.card2,S.text,36);
      // sign card
      x.save(); x.translate(W/2,560); const e=eBack(kin); x.scale(e,e); ssCard(-230,-230,460,460,48,'#FFFFFF',null);
      drawContain(imgs[i],0,0,380); x.restore();
      // options
      const rev=p(lt,4.0,4.25);
      q.opts.forEach((o,j)=>{ const k=p(lt,.45+j*.15,.85+j*.15); if(k<=0) return; const cy=930+j*130, ok=j===q.ok;
        const fill=rev>0?(ok?'#12281C':'#1A1418'):S.card, stroke=rev>0?(ok?S.green:'#5A2A33'):S.line;
        x.save(); x.globalAlpha*=clamp(k*2)*(rev>0&&!ok?lerp(1,.45,rev):1); x.translate((1-eOut5(k))*700,0);
        if(rev>0&&ok){ x.translate(W/2,cy); const pop=1+.06*Math.sin(Math.min(1,rev)*Math.PI); x.scale(pop,pop); x.translate(-W/2,-cy); }
        ssCard(100,cy-55,880,110,30,fill,stroke,rev>0&&ok?4:2); circle(165,cy,30,rev>0&&ok?S.green:S.line); text('ABC'[j],165,cy+2,F(900,30),rev>0&&ok?S.gdark:S.text);
        text(o,220,cy+2,F(700,o.length>34?30:o.length>26?34:42),S.text,'left'); if(rev>0&&ok) ssCheck(925,cy,30,S.green,rev); x.restore(); });
      // countdown
      if(lt>1.0&&lt<4.1){ const c=clamp((lt-1.0)/3); countdown(900,560,70,c,String(Math.max(1,3-Math.floor(c*3)))); }
      // meaning
      const km=p(lt,4.35,4.7); if(km>0){ x.save(); x.globalAlpha*=clamp(km*2); const y0=1310+(1-eOut(km))*30, mf=F(600,34);
        const lines=[]; let cur=''; q.meaning.split(' ').forEach(w=>{ const tst=cur?cur+' '+w:w; if(tw(tst,mf)>820&&cur){ lines.push(cur); cur=w; } else cur=tst; }); lines.push(cur);
        const h=80+lines.length*46; ssCard(90,y0-50,900,h,30,S.card2,S.green,3); text(`Nr. ${q.n} – ${q.opts[q.ok]}`,130,y0-6,F(800,34),S.green,'left');
        lines.forEach((l,li)=>text(l,130,y0+44+li*46,mf,S.text,'left')); x.restore(); }
      x.restore(); });
    // outro + CTA
    if(t>OUT-.05){ const lt=t-OUT; if(lt<3.0){ bounceText('Kiek atspėjai?',W/2,560,120,'#FFFFFF',OUT,t,{outT:OUT+2.7});
        bounceText('Parašyk komentaruose',W/2,700,64,YEL,OUT+.35,t,{outT:OUT+2.7,stagger:.02}); x.save(); x.globalAlpha=1-p(lt,2.7,2.95);
        sticker('👇',W/2,950,200,p(lt,.6,.95),t); x.restore(); }
      else ctaEnd(t,OUT+3.0,cfg.cta||'Visi ženklai – nemokamai',false,false); }
    ssFinish(t); };
  window.renderAudio=async function(){ const K=synthKit(T); (cfg.music||musicBouncy)(K,T,cfg.vo?.5:.75); if(cfg.vo){ await voTrack(K,cfg.vo.intro,.15); await voTrack(K,cfg.vo.outro,OUT+.15); }
    K.whoosh(.25,.3,.15); boing(K,.4,.7);
    QS.forEach((t0,i)=>{ K.whoosh(t0+.05,.35,.16); K.pop(t0+.3,600,.12); [0,1,2].forEach(j=>K.pop(t0+.5+j*.15,700+j*90,.08));
      [0,1,2].forEach(s=>K.tick(t0+1.0+s,true,.5)); K.chime(t0+4.0,.14,[880,987.77,1046.5][i%3]); K.pop(t0+4.35,760,.1); });
    K.whoosh(OUT+.05,.35,.16); boing(K,OUT+.6,.7); K.pop(OUT+3.9,700,.12); horn(K,OUT+4.8,.6);
    return await K.ctx.startRendering(); };
  return OUT+7.5; }
