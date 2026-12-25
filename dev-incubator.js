(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function incubator(b){
 head(b,'انکوباتور');
 var nf1=new Intl.NumberFormat('fa-IR',{minimumFractionDigits:1,maximumFractionDigits:1}),nfE=new Intl.NumberFormat('en',{minimumFractionDigits:1,maximumFractionDigits:1});
 var SPEC=[
  {n:'سلول‌های انسانی',T:37,C:5,cell:1,W:1,col:'#fff2c4',d:'سلول‌های انسانی مثل بدن خودمون دمای ۳۷ و گاز CO₂ می‌خوان، و تشت آب جلوی خشک‌شدن محیطشون رو می‌گیره.',fact:'محیط کشت سلول‌های انسانی با CO₂ رنگش رو نگه می‌داره: کم باشه بنفش‌صورتی می‌شه و زیاد باشه زرد.'},
  {n:'باکتری E. coli',T:37,C:0,cell:0,W:0,col:'#d8f56a',d:'باکتری رودهٔ آدمه. دمای بدن رو دوست داره و CO₂ اضافه نمی‌خواد.',fact:'E. coli تو دمای بدن تو حدود ۲۰ دقیقه دو برابر می‌شه. برای همین تند رشد می‌کنه.'},
  {n:'مخمر نان',T:30,C:0,cell:0,W:0,col:'#fff0d0',d:'مخمر نون تو هوای خنک‌تر از بدن راحت‌تره و CO₂ اضافه نمی‌خواد.',fact:'مخمر نون حدود ۳۰ درجه از همه راحت‌تره. گرم‌تر که بشه رشدش کند می‌شه.'}
 ];
 var LV=[
  {sp:0,show:3,time:33,rate:4.9,gi:5.4,gs:22,ev:11,swarm:0,sw:0},
  {sp:1,show:2,time:30,rate:5.6,gi:4.2,gs:27,ev:9,swarm:0,sw:0},
  {sp:2,show:1,time:30,rate:5.8,gi:3.7,gs:31,ev:8.5,swarm:1,sw:4},
  {sp:-1,show:0,time:32,rate:5.6,gi:3.1,gs:35,ev:7,swarm:1,sw:5}
 ];
 var NL=LV.length,TX=119,TY=116;
 var S={lv:0,lives:3,hinted:false,pick:null,phase:'setup'};
 var snd=true;try{snd=localStorage.getItem('labdoor-snd')!=='0'}catch(e){}
 var AC=null;
 function beep(f,d,t,v){if(!snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.type=t||'square';o.frequency.value=f;g.gain.value=v||.035;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.stop(AC.currentTime+d)}catch(e){}}

 var hud=el('div','ichud','<span class="lvn"></span><button class="snd" type="button"></button><span class="hearts"></span>');
 b.appendChild(hud);
 var sndB=hud.querySelector('.snd');function sndT(){sndB.textContent=snd?'صدا: روشن':'صدا: خاموش'}sndT();
 sndB.addEventListener('click',function(){snd=!snd;try{localStorage.setItem('labdoor-snd',snd?'1':'0')}catch(e){}sndT();beep(660,.08)});

 var art=el('div','art');
 art.innerHTML='<div class="ev" id="icev"></div><svg id="icsv" viewBox="0 0 300 210" direction="ltr" shape-rendering="crispEdges" aria-hidden="true">'
  +'<rect x="30" y="8" width="240" height="196" fill="#14202e"/><rect x="34" y="12" width="232" height="188" fill="#dfe6ee"/><rect x="34" y="12" width="232" height="4" fill="#fff"/>'
  +'<rect x="44" y="24" width="150" height="164" fill="#14202e"/><rect x="48" y="28" width="142" height="156" fill="#a9d4ea"/><rect id="icAura" x="48" y="28" width="142" height="156" fill="#fff" opacity="0"/>'
  +'<rect x="48" y="66" width="142" height="4" fill="#14202e"/><rect x="48" y="150" width="142" height="5" fill="#14202e"/><rect id="icTray" x="52" y="172" width="134" height="8" fill="#3fa7d6" opacity="0"/>'
  +'<rect x="202" y="24" width="56" height="52" fill="#14202e"/><rect x="205" y="27" width="50" height="46" fill="#0a1620"/>'
  +'<text id="icT" x="230" y="45" text-anchor="middle" font-size="14" font-weight="700" fill="#5be3d0" font-family="Silkscreen,Courier New,monospace" direction="ltr" style="unicode-bidi:isolate">30.0°</text><text x="230" y="56" text-anchor="middle" font-size="8" fill="#f6c453" opacity=".8" font-family="Silkscreen,Courier New,monospace" direction="ltr">CO2</text>'
  +'<text id="icC" x="230" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#f6c453" font-family="Silkscreen,Courier New,monospace" direction="ltr" style="unicode-bidi:isolate">2.0%</text>'
  +'<rect x="204" y="92" width="54" height="6" fill="#aab6c2"/><rect x="204" y="104" width="54" height="6" fill="#aab6c2"/><rect x="204" y="116" width="54" height="6" fill="#aab6c2"/>'
  +'<rect x="204" y="150" width="12" height="12" fill="#3fb56b" id="icLed"/><rect x="220" y="150" width="12" height="12" fill="#6b7380"/>'
  +'<rect x="196" y="40" width="4" height="80" fill="#14202e"/>'
  +'<g id="icFl"></g><g id="icCells"></g><g id="icGerms"></g><g id="icFx"></g>'
  +'<text id="icCb" x="8" y="30" font-size="20" font-weight="800" fill="#f6c453" stroke="#14202e" stroke-width="4" paint-order="stroke" font-family="Vazirmatn,Tahoma,sans-serif" direction="ltr"></text>'
  +'<text id="icBig" x="119" y="118" text-anchor="middle" font-size="46" font-weight="800" fill="#f6c453" stroke="#14202e" stroke-width="6" paint-order="stroke" font-family="Vazirmatn,Tahoma,sans-serif" direction="rtl"></text></svg>';
 b.appendChild(art);
 var svg=art.querySelector('#icsv'),gFl=svg.querySelector('#icFl'),gCe=svg.querySelector('#icCells'),gGe=svg.querySelector('#icGerms'),gFx=svg.querySelector('#icFx');
 var tAura=svg.querySelector('#icAura'),tTray=svg.querySelector('#icTray'),tT=svg.querySelector('#icT'),tC=svg.querySelector('#icC'),tCb=svg.querySelector('#icCb'),tBig=svg.querySelector('#icBig'),led=svg.querySelector('#icLed'),evB=art.querySelector('#icev');

 function R(p,x,y,w,h,f){var r=document.createElementNS(NS,'rect');r.setAttribute('x',x);r.setAttribute('y',y);r.setAttribute('width',w);r.setAttribute('height',h);r.setAttribute('fill',f);p.appendChild(r);return r}
 /* pixel flask */
 var med=[],cells=[],FB=148,NW=[12,12,12,12],BW=[18,24,30,36,42,46,50,52,54],FT=FB-61;
 (function(){
  var y=FT,rows=[],i;NW.forEach(function(w){rows.push([w,4])});BW.forEach(function(w){rows.push([w,5])});
  R(gFl,TX-9,FT-5,18,6,'#14202e');R(gFl,TX-7,FT-4,14,4,'#596673');
  var yy=FT;rows.forEach(function(r){R(gFl,TX-r[0]/2-2,yy,r[0]+4,r[1],'#14202e');yy+=r[1]});
  yy=FT;rows.forEach(function(r,k){var inM=k>=NW.length+3;var e=R(gFl,TX-r[0]/2,yy,r[0],r[1],inM?'#e04a38':'#f4fbff');if(inM){med.push(e);}else e.setAttribute('opacity','.9');yy+=r[1]});
  var mr=[];yy=FT;rows.forEach(function(r,k){if(k>=NW.length+3)mr.push([TX-r[0]/2,yy,r[0],r[1]]);yy+=r[1]});
  for(i=0;i<64;i++){var q=mr[Math.floor(Math.random()*mr.length)];var x=Math.round((q[0]+2+Math.random()*(q[2]-7))/3)*3,y2=Math.round((q[1]+Math.random()*(q[3]-2))/1)+0;
   var c=R(gCe,x,y2,3,3,'#fff2c4');c.setAttribute('opacity','0');cells.push(c)}
  R(gFl,TX-20,FB,40,2,'rgba(0,0,0,.25)');
 })();

 /* germs */
 var GP=['.xxxxx.','xxxxxxx','xwoxwox','xxxxxxx','.xxxxx.','x.x.x.x'];
 function germEl(col){
  var g=document.createElementNS(NS,'g');g.setAttribute('class','gm');
  var hit=document.createElementNS(NS,'circle');hit.setAttribute('r','28');hit.setAttribute('fill','rgba(0,0,0,0)');g.appendChild(hit);
  var inner=document.createElementNS(NS,'g');inner.setAttribute('transform','translate(-10.5,-9)');
  GP.forEach(function(row,j){for(var i=0;i<7;i++){var ch=row[i];if(ch==='.')continue;R(inner,i*3,j*3,3,3,ch==='x'?col:(ch==='w'?'#fff':'#14202e'))}});
  g.appendChild(inner);return g;
 }
 var G=[],P=[];
 function spark(x,y,col){for(var i=0;i<8;i++){var a=Math.random()*6.28,v=40+Math.random()*60;P.push({e:R(gFx,x,y,3,3,col),x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.45})}}
 function spawn(fast,side){
  var s=side==null?Math.floor(Math.random()*4):side,x,y;
  if(s===0){x=-14;y=20+Math.random()*170}else if(s===1){x=314;y=20+Math.random()*170}else if(s===2){x=20+Math.random()*260;y=-14}else{x=20+Math.random()*260;y=224}
  var e=germEl(fast?'#b46cf0':'#4fbf4a');gGe.appendChild(e);
  var o={e:e,x:x,y:y,sp:L.gs*(fast?1.5:1)*(.9+Math.random()*.25),ph:Math.random()*6,fast:fast,dead:false};
  e.addEventListener('pointerdown',function(ev){ev.preventDefault();ev.stopPropagation();killG(o)});
  G.push(o);
 }
 function killG(o){
  if(o.dead||S.phase!=='run')return;o.dead=true;
  gGe.removeChild(o.e);spark(o.x,o.y,o.fast?'#b46cf0':'#4fbf4a');spark(o.x,o.y,'#fff');
  S.kills++;S.combo++;S.maxCombo=Math.max(S.maxCombo,S.combo);S.g=Math.min(100,S.g+.8*Math.min(S.combo,5));
  beep(520+Math.min(S.combo,8)*70,.09,'square');
 }

 /* UI */
 var mission=el('div','mission','');b.appendChild(mission);
 function mt(lab,cl,col){var m=el('div','mt','<span>'+lab+'</span><div class="bar"><i style="background:'+col+'"></i></div><b></b>');return {box:m,bar:m.querySelector('i'),t:m.querySelector('b')}}
 var mG=mt('رشد کشت','','var(--good)'),mK=mt('آلودگی','','var(--coral)'),mTm=mt('زمان','','var(--blue)');
 b.appendChild(mG.box);b.appendChild(mK.box);b.appendChild(mTm.box);
 var ui=el('div','ui');b.appendChild(ui);
 var rT=stepRow('دما',function(){if(S.phase!=='over'){S.T=clamp(Math.round(S.T)-1,20,45);beep(300,.04)}},function(){if(S.phase!=='over'){S.T=clamp(Math.round(S.T)+1,20,45);beep(360,.04)}});
 var rC=stepRow('گاز CO₂',function(){if(S.phase!=='over'){S.C=clamp(Math.round(S.C)-1,0,10);beep(300,.04)}},function(){if(S.phase!=='over'){S.C=clamp(Math.round(S.C)+1,0,10);beep(360,.04)}});
 var rW=el('div','row','<span class="nm">تشت آب (رطوبت)</span><button class="pm" type="button" style="width:auto;padding:0 16px;font-size:15px">خاموش</button>');
 var wb=rW.querySelector('button');wb.addEventListener('click',function(){if(S.phase!=='over'){S.W=!S.W;beep(420,.05)}});
 [rT.row,rC.row,rW].forEach(function(r){r.style.margin='8px 16px 0';ui.appendChild(r)});
 var bt=el('div','btns');bt.style.gridTemplateColumns='1fr';var goB=el('button','btn go');goB.type='button';goB.textContent='شروع شیفت ▶';
 var hintB=el('button','btn alt');hintB.type='button';hintB.textContent='سرنخ می‌خوام (یه ستاره کم می‌شه)';
 bt.appendChild(goB);bt.appendChild(hintB);ui.appendChild(bt);
 var hs=hint();b.appendChild(hs.box);
 b.appendChild(lessonLink('incubator.html'));

 var L,sp;
 function medCol(){
  if(S.k>=55)return '#a8b84e';
  if(!sp.cell)return sp.n.indexOf('مخمر')>=0?'#f2dfa0':'#f0e08a';
  return S.C<sp.C-1.2?'#d6459a':(S.C>sp.C+1.2?'#e8c030':'#e04a38');
 }
 function hearts(){var h='';for(var i=0;i<3;i++)h+=i<S.lives?'♥':'<i>♥</i>';hud.querySelector('.hearts').innerHTML=h}
 function load(){
  L=LV[S.lv];
  if(L.sp<0){if(!S.pick)S.pick=Math.floor(Math.random()*3);sp=SPEC[S.pick]}else sp=SPEC[L.sp];
  G.forEach(function(o){if(o.e.parentNode)o.e.parentNode.removeChild(o.e)});G=[];
  S.phase='setup';S.T=30;S.C=2;S.W=false;S.g=0;S.k=0;S.t=0;S.combo=0;S.maxCombo=0;S.kills=0;S.hits=0;S.okT=0;S.okC=0;S.evT=9;S.evL=0;S.gT=5;S.swarmDone=false;S.cd=0;S.bigT=0;S.shownC='';S.shownN=-1;
  hud.querySelector('.lvn').textContent='مرحلهٔ '+fa(S.lv+1)+' از '+fa(NL);hearts();
  tBig.textContent='';tCb.textContent='';evB.classList.remove('on');led.setAttribute('fill','#3fb56b');
  var info;
  if(L.show===3)info='اعداد مناسب: دما '+fa(sp.T)+'° ، CO₂ '+fa(sp.C)+'٪ ، تشت آب '+(sp.W?'روشن':'لازم نیست')+'.';
  else if(L.show===2)info='یه سرنخ: دمای مناسبش '+fa(sp.T)+'° ه. CO₂ و تشت آب رو خودت حدس بزن.';
  else if(L.show===1)info='این بار عدد بهت نمی‌دم! از توضیح بالا حدس بزن.';
  else info='مرحلهٔ آخره و بدون سرنخ. هر چی از صفحهٔ انکوباتور یادت مونده به کار ببر.';
  mission.innerHTML='<b>سفارش شب‌شیفت:</b> '+sp.n+' رو کشت بده. '+sp.d+'<br>'+info+'<br><b>حواست باشه:</b> وسط شیفت میکروب‌های سبز از بیرون می‌آن، روشون بزن تا نابود شن! گاهی هم دما یا گاز می‌پره، درستش کن.';
  mission.hidden=false;mG.box.hidden=mK.box.hidden=mTm.box.hidden=false;
  bt.hidden=false;goB.hidden=false;hintB.hidden=L.show>=2;
  hs.set('','اول دما و گاز و تشت آب رو تنظیم کن، بعد «شروع شیفت» رو بزن. شیفت که شروع شد دیگه وقت نیست!');
  S.shownC='';paint(true);
 }
 goB.addEventListener('click',function(){if(S.phase!=='setup')return;S.phase='cd';S.cd=3;mission.hidden=true;bt.hidden=true;hs.set('','');beep(440,.1)});
 hintB.addEventListener('click',function(){S.hinted=true;hs.set('warn','سرنخ: دما '+fa(sp.T)+'° ، CO₂ '+fa(sp.C)+'٪ ، تشت آب '+(sp.W?'روشن':'لازم نیست')+'.');hintB.hidden=true});

 function paint(force){
  var Td=Math.round(S.T*10)/10,Cd=Math.round(S.C*10)/10;
  rT.val.textContent=nf1.format(S.T)+' °C';rC.val.textContent=nf1.format(S.C)+'٪';wb.textContent=S.W?'روشن':'خاموش';
  tT.textContent=nfE.format(S.T)+'°';tC.textContent=nfE.format(S.C)+'%';
  tTray.setAttribute('opacity',S.W?.85:0);
  var dT=S.T-sp.T;tAura.setAttribute('fill',dT<-2?'#4a8cff':'#ff8a3c');tAura.setAttribute('opacity',Math.abs(dT)>2?Math.min(.4,(Math.abs(dT)-2)*.08+.12):0);
  var mc=medCol();if(mc!==S.shownC||force){S.shownC=mc;med.forEach(function(e){e.setAttribute('fill',mc)})}
  var n=Math.floor(S.g/100*cells.length);if(n!==S.shownN||force){S.shownN=n;cells.forEach(function(c,i){c.setAttribute('opacity',i<n?1:0);c.setAttribute('fill',S.k>=55?'#6b7a2a':sp.col)})}
  mG.bar.style.width=Math.round(S.g)+'%';mG.t.textContent=fa(Math.round(S.g))+'٪';
  mK.bar.style.width=Math.round(S.k)+'%';mK.t.textContent=fa(Math.round(S.k))+'٪';
  var tl=Math.max(0,L.time-S.t);mTm.bar.style.width=Math.round(S.t/L.time*100)+'%';mTm.t.textContent=fa(Math.ceil(tl))+' ث';
  tCb.textContent=S.combo>=2?'×'+fa(S.combo):'';
 }
 var EVS=[['درِ انکوباتور باز شد! دما افتاد.','T',-3],['کپسول CO₂ داره تموم می‌شه!','C',-2.2],['نوسان برق! دما پرید بالا.','T',2.7],['شیر گاز گیر کرد و CO₂ زیاد شد!','C',2.2]];
 function banner(t,cl){evB.textContent=t;evB.classList.add('on');S.evL=2.6;evB.style.background=cl||'#fff';evB.style.color=cl?'#fff':'';beep(180,.25,'sawtooth',.03)}
 function hitFx(){art.classList.remove('hit');void art.offsetWidth;art.classList.add('hit')}

 function end(win,reason){
  S.phase='over';evB.classList.remove('on');tBig.textContent='';
  if(win){
   beep(660,.12);setTimeout(function(){beep(880,.2)},130);
   var st=S.lives-(S.hinted?1:0);st=clamp(st,1,3);
   var stat='میکروب نابودشده: <b>'+fa(S.kills)+'</b> ، بیشترین کمبو: <b>'+fa(S.maxCombo)+'</b> ، آلودگی نهایی: <b>'+fa(Math.round(S.k))+'٪</b>';
   if(S.lv<NL-1){
    showResult('<h2>کشت موفق بود!</h2><p>'+stat+'<br>'+sp.fact+'</p>',[{t:'مرحلهٔ بعد ▶',f:function(){S.lv++;S.pick=null;load()}}]);
   }else{
    save.ic=Math.max(save.ic,st);persist();updStars();
    showResult('<h2>شیفت شب تموم شد!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>'+stat+'<br>'+sp.fact+(S.hinted?'<br>چون سرنخ گرفتی یه ستاره کم شد.':'')+'</p>',[{t:'از اول',cls:'alt',f:restartAll},{t:'بازگشت به اتاق',f:closeBench}]);
   }
   return;
  }
  S.lives--;hearts();beep(140,.5,'sawtooth',.05);
  var msg=[];
  if(reason==='k')msg.push('میکروب‌ها آلودگی رو به ۱۰۰٪ رسوندن. تو آزمایشگاه واقعی هم یه ذره آلودگی کل کشت رو خراب می‌کنه، برای همین همه‌چی باید استریل باشه.');
  else{
   var ft=S.okT/Math.max(1,S.t),fc=S.okC/Math.max(1,S.t);
   if(S.T>sp.T+3.5)msg.push('دما خیلی بالا رفت و سلول‌ها آسیب دیدن.');
   if(ft<.6)msg.push('دما بیشتر وقت از حد مناسب ('+fa(sp.T)+'°) دور بود.');
   if(fc<.6)msg.push(sp.cell?'CO₂ بیشتر وقت از '+fa(sp.C)+'٪ دور بود.':'این میکروب CO₂ اضافه نمی‌خواد و گاز زیاد محیط رو اسیدی می‌کنه.');
   if(sp.W&&!S.W)msg.push('تشت آب روشن نبود و محیط داشت خشک می‌شد.');
   if(S.k>=40)msg.push('آلودگی رشد رو کند کرده بود.');
   if(!msg.length)msg.push('رشد یه کم کند بود. دقیق‌تر تنظیم کن و میکروب‌ها رو زودتر بزن.');
  }
  if(S.lives<=0)showResult('<h2>قلب‌هات تموم شد</h2><p>'+msg.join('<br>')+'<br>از مرحلهٔ اول شروع می‌کنیم.</p>',[{t:'از اول',cls:'alt',f:restartAll},{t:'بازگشت به اتاق',f:closeBench}]);
  else showResult('<h2>شیفت خراب شد</h2><p>'+msg.join('<br>')+'<br>یه قلب ازت کم شد.</p>',[{t:'دوباره امتحان کن',f:load}]);
 }
 function restartAll(){S.lv=0;S.lives=3;S.hinted=false;S.pick=null;load()}

 function tick(dt){
  var i;
  for(i=P.length-1;i>=0;i--){var p=P[i];p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.e.setAttribute('x',p.x.toFixed(0));p.e.setAttribute('y',p.y.toFixed(0));p.e.setAttribute('opacity',Math.max(0,p.l*2.2));if(p.l<=0){gFx.removeChild(p.e);P.splice(i,1)}}
  if(S.evL>0){S.evL-=dt;if(S.evL<=0)evB.classList.remove('on')}
  if(S.phase==='cd'){
   var n0=Math.ceil(S.cd);S.cd-=dt;var n1=Math.ceil(S.cd);
   if(S.cd>0){tBig.textContent=fa(n1);if(n1!==n0)beep(440,.09)}
   else if(S.cd>-.6){tBig.textContent='برو!';if(S.phase!=='run'&&n0>0)beep(880,.18)}
   if(S.cd<=0&&S.phase==='cd'){S.phase='run';S.bigT=.7}
  }
  if(S.phase==='run'){
   if(S.bigT>0){S.bigT-=dt;tBig.textContent='برو!';if(S.bigT<=0)tBig.textContent=''}
   S.t+=dt;
   S.T=clamp(S.T-.08*dt,20,45);S.C=clamp(S.C-(sp.cell?.055:.025)*dt,0,10);
   S.evT-=dt;
   if(S.evT<=0){var pool=sp.cell?EVS:[EVS[0],EVS[2],EVS[3]],e=pool[Math.floor(Math.random()*pool.length)];if(e[1]==='T')S.T=clamp(S.T+e[2],20,45);else S.C=clamp(S.C+e[2],0,10);banner(e[0],'#c4443a');S.evT=L.ev*(.8+Math.random()*.5)}
   if(Math.abs(S.T-sp.T)<=1.4)S.okT+=dt;
   if(sp.cell?Math.abs(S.C-sp.C)<=1.4:S.C<=1.4)S.okC+=dt;
   var fT=clamp(1-Math.abs(S.T-sp.T)/5,0,1),fC=sp.cell?clamp(1-Math.abs(S.C-sp.C)/3.7,0,1):(S.C>1.2?clamp(1-(S.C-1.2)/6,.3,1):1),fW=(sp.W&&!S.W)?.6:1,fK=1-S.k/175;
   var rate=L.rate*fT*fC*fW*fK;
   if(S.T>sp.T+3.5){rate=0;S.g=Math.max(0,S.g-(S.T-sp.T-3.5)*3*dt)}
   S.g=Math.min(100,S.g+rate*dt);
   S.gT-=dt;if(S.gT<=0){spawn(S.lv>=2&&Math.random()<.28);S.gT=L.gi*(.75+Math.random()*.5)}
   if(L.swarm&&!S.swarmDone&&S.t>L.time*.5){S.swarmDone=true;banner('هجوم گروهی میکروب‌ها!','#7c5cd6');for(i=0;i<(L.sw||3);i++)spawn(i%2===1,i%4)}
   for(i=G.length-1;i>=0;i--){var o=G[i];if(o.dead){G.splice(i,1);continue}
    var dx=TX-o.x,dy=TY-o.y,d=Math.hypot(dx,dy)||1;o.ph+=dt*5;
    o.x+=dx/d*o.sp*dt+(-dy/d)*Math.sin(o.ph)*14*dt;o.y+=dy/d*o.sp*dt+(dx/d)*Math.sin(o.ph)*14*dt;
    o.e.setAttribute('transform','translate('+o.x.toFixed(1)+','+(o.y+Math.round(Math.sin(o.ph)*1.5)).toFixed(1)+')');
    if(d<24){o.dead=true;if(o.e.parentNode)o.e.parentNode.removeChild(o.e);G.splice(i,1);S.k=Math.min(100,S.k+(o.fast?20:14));S.hits++;S.combo=0;hitFx();beep(110,.3,'sawtooth',.05);spark(TX,TY,'#e8453c')}}
   led.setAttribute('fill',(S.k>50||Math.abs(S.T-sp.T)>3)?'#e8453c':'#3fb56b');
   if(S.g>=100)end(true);else if(S.k>=100)end(false,'k');else if(S.t>=L.time)end(false,'time');
  }
  paint();
 }
 load();
 return {tick:tick};
}
LD.dev.ic=incubator;
})();
