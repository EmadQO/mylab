(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function sonicator(b){
 head(b,'سونیکاتور');
 A.css('snx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#8a5ac8}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#8a5ac8"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('sonicator.html'));
 var S={lv:0,mist:0,mode:'none'};
 function setHud(){hud.querySelector('.lvn').textContent='مرحلهٔ '+fa(S.lv+1)+' از ۳';hud.querySelector('.bsm').textContent='خطا: '+fa(S.mist)}
 function mist(m){S.mist++;setHud();toast(m);art.classList.remove('hit');void art.offsetWidth;art.classList.add('hit');A.beep(120,.25,'sawtooth')}
 function clear(){art.textContent='';body.textContent='';mtP.hidden=true;S.mode='none'}
 function prog(n,t){mtP.hidden=false;mtP.querySelector('i').style.width=Math.round(n/t*100)+'%';mtP.querySelector('b').textContent=fa(n)+'/'+fa(t)}
 function E(p,t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
 function mksv(w,h){var s=E(null,'svg',{viewBox:'0 0 '+w+' '+h,class:'SV'});s.setAttribute('direction','ltr');return s}
 function TX(p,x,y,t,sz,fill,anc){var e=E(p,'text',{x:x,y:y,'font-size':sz||11,fill:fill||'#fff','text-anchor':anc||'middle','font-family':'Vazirmatn,Tahoma,sans-serif'});e.textContent=t;return e}
 function pick(a){return a[Math.floor(Math.random()*a.length)]}
 function shuf(a){return a.slice().sort(function(){return Math.random()-.5})}
 var INTRO=[];function intro(k){S.lv=k;setHud();S.mode='none';var I=INTRO[k];showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 window.__intro=function(k){intro(k)};
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.sn=Math.max(save.sn,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 function fs(s){return String(s).replace('-','\u2212').replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 /* ---- L1: pulse and ice ---- */
 var P1={T:4,ly:0,hold:false,svg:null,lock:false,dep:55};
 function l1(){clear();S.mode='l1';P1.T=4;P1.ly=0;P1.hold=false;P1.lock=false;P1.dep=55;art.textContent='';body.textContent='';
  mission.innerHTML='<b>شکستن سلول‌ها:</b> دکمهٔ «سونیکیشن» رو نگه دار تا سلول‌ها بشکنن (لیز ۱۰۰٪). ولی نمونه گرم می‌شه! دمای نمونه رو <b>زیر ۱۰°C</b> نگه دار: وقتی نزدیک ۸ شد دکمه رو رها کن تا تو یخ سرد بشه. عمق پروب هم تو بازهٔ سبز باشه، وگرنه کف می‌کنه.';
  var sv=mksv(300,170);sv.id='snS1';P1.svg=sv;E(sv,'rect',{x:0,y:0,width:300,height:170,fill:'#1d2b3a'});
  E(sv,'rect',{x:90,y:110,width:120,height:50,rx:6,fill:'#bfe6f5',opacity:.5,stroke:'#14202e','stroke-width':3});E(sv,'rect',{x:130,y:80,width:40,height:70,rx:6,fill:'#e8f4fa',stroke:'#14202e','stroke-width':3});
  P1.liq=E(sv,'rect',{x:132,y:100,width:36,height:48,fill:'#f0b0c8'});P1.sh=E(sv,'rect',{x:147,y:10,width:6,height:60,fill:'#9aa7b3',stroke:'#14202e','stroke-width':2});P1.pr=E(sv,'rect',{x:145,y:70,width:10,height:30,fill:'#c4ccd4',stroke:'#14202e','stroke-width':2});P1.wv=E(sv,'path',{d:'',stroke:'#ffd84a','stroke-width':2,fill:'none'});
  P1.tx=TX(sv,60,24,'',12,'#fff');P1.tl=TX(sv,240,24,'',12,'#6ce0a0');art.appendChild(sv);
  var w=el('div','','');w.style.cssText='text-align:center;margin:6px 0';var l=el('div','','عمق پروب (سبز: ۴۰ تا ۷۰)');var s=el('input','','');s.type='range';s.dir='ltr';s.id='snD';s.min=0;s.max=100;s.value=55;s.style.width='85%';s.addEventListener('input',function(){P1.dep=+s.value;upd1()});w.appendChild(l);w.appendChild(s);body.appendChild(w);
  var b=el('button','btn go bigb','سونیکیشن (نگه دار)');b.id='snHold';b.type='button';b.addEventListener('pointerdown',function(e){if(S.mode==='l1'){P1.hold=true;e.preventDefault()}});['pointerup','pointerleave','pointercancel'].forEach(function(ev){b.addEventListener(ev,function(){P1.hold=false})});body.appendChild(b);upd1();prog(0,100);hs.set('','')}
 function upd1(){P1.pr.setAttribute('y',40+P1.dep*.6);P1.sh.setAttribute('height',30+P1.dep*.6);P1.svg.setAttribute('data-T',P1.T.toFixed(1));P1.svg.setAttribute('data-ly',P1.ly.toFixed(0));P1.tx.textContent='دما: '+fs(P1.T.toFixed(1))+'°C';P1.tl.textContent='لیز: '+fs(Math.round(P1.ly))+'٪'}
 function tk1(dt){if(P1.lock)return;
  if(P1.hold){if(P1.dep<40||P1.dep>70){mist(P1.dep<40?'پروب بالاست؛ نمونه کف می‌کنه و پروتئین‌ها دناتوره می‌شن.':'پروب به ته لوله خورده؛ لوله و نوک پروب آسیب می‌بینن.');P1.hold=false;return}
   P1.T+=2.6*dt;P1.ly=Math.min(100,P1.ly+26*dt);P1.wv.setAttribute('d','M150 '+(70+P1.dep*.6)+'q'+(Math.random()*10-5)+' 10 '+(Math.random()*10-5)+' 20');
   if(P1.T>10){mist('نمونه داغ شد (بالای ۱۰°C)! پروتئین‌ها دناتوره شدن. دوباره شروع کن.');P1.T=4;P1.ly=0;P1.hold=false}}
  else{P1.T=Math.max(4,P1.T-2*dt);P1.wv.setAttribute('d','')}
  P1.liq.setAttribute('fill',P1.ly>90?'#e8d8a0':'#f0b0c8');prog(Math.round(P1.ly),100);upd1();
  if(P1.ly>=100){P1.lock=true;S.mode='none';A.beep(700,.1,'triangle');setTimeout(function(){showResult('<h2>سلول‌ها رو بدون داغ کردن شکستی!</h2><p>پالس‌های کوتاه با استراحت روی یخ؛ پروب تو عمق درست و دمای نمونه همیشه پایین.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},300)}}
 /* ---- L2: shear DNA ---- */
 var Q2={n:0,size:5000,f:.7,T:4,lock:false,svg:null,ice:0,cfg:[[6000,.7],[8000,.65],[4000,.75]]};
 function l2(){clear();S.mode='l2';Q2.n=0;r2()}
 function r2(){art.textContent='';body.textContent='';
  if(Q2.n>=3){S.mode='none';showResult('<h2>DNA رو دقیق بریدی!</h2><p>برای ChIP قطعه‌ها باید حدود ۲۰۰ تا ۵۰۰ جفت‌باز باشن. پالس‌های کوتاه، سرد کردن بین پالس‌ها و توقف به‌موقع.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}]);return}
  Q2.size=Q2.cfg[Q2.n][0];Q2.f=Q2.cfg[Q2.n][1];Q2.T=4;Q2.lock=false;Q2.ice=0;
  mission.innerHTML='<b>نمونه '+fa(Q2.n+1)+' از ۳:</b> کروماتین رو با پالس‌های کوتاه بشکن تا اندازهٔ قطعه‌ها <b>بین ۲۰۰ و ۵۰۰ جفت‌باز</b> بیفته (ناحیهٔ سبز). هر پالس دما رو بالا می‌بره؛ بین پالس‌ها «یخ» بزن. وقتی تو ناحیهٔ سبز بودی «کافیه» رو بزن. کمتر از ۲۰۰ شد، نمونه خراب شده.';
  var sv=mksv(300,150);sv.id='snS2';Q2.svg=sv;E(sv,'rect',{x:0,y:0,width:300,height:150,fill:'#1d2b3a'});
  var X=function(b){return 30+(Math.log10(b)-1.7)/(Math.log10(10000)-1.7)*240};E(sv,'rect',{x:X(200),y:40,width:X(500)-X(200),height:40,fill:'#3fbf6c',opacity:.35});
  E(sv,'path',{d:'M30 60H270',stroke:'#7e92a6','stroke-width':2});[100,500,1000,5000].forEach(function(b){TX(sv,X(b),100,fs(b),9,'#9db3c7')});TX(sv,150,118,'اندازهٔ قطعه (bp)',10,'#9db3c7');
  Q2.mk=E(sv,'circle',{cx:X(Q2.size),cy:60,r:8,fill:'#ffd84a',stroke:'#14202e','stroke-width':2});Q2.X=X;Q2.tx=TX(sv,60,24,'',12,'#fff');art.appendChild(sv);upd2();
  var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr 1fr';
  [['snPulse','پالس',function(){if(Q2.T>10){mist('نمونه داغ شده؛ اول یخ بزن.');return}Q2.size*=Q2.f*(0.95+Math.random()*.1);Q2.T+=2.5;A.beep(300,.08,'sawtooth');upd2();if(Q2.size<200){mist('زیادی بریدی (زیر ۲۰۰ bp)! نمونه خراب شد.');Q2.size=Q2.cfg[Q2.n][0];Q2.T=4;upd2()}}],
   ['snIce','یخ',function(){Q2.T=Math.max(4,Q2.T-5);upd2()}],
   ['snOK','کافیه',function(){if(Q2.size>=200&&Q2.size<=500){A.beep(700,.1,'triangle');Q2.n++;prog(Q2.n,3);S.mode='wait';setTimeout(function(){S.mode='l2';r2()},800)}else mist(Q2.size>500?'قطعه‌ها هنوز بزرگن (حدود '+fs(Math.round(Q2.size))+' bp). چند پالس دیگه لازمه.':'قطعه‌ها کوچیک شدن.')}]].forEach(function(q){var b=el('button','pbtn',q[1]);b.id=q[0];b.type='button';b.style.minHeight='48px';b.addEventListener('click',function(){if(S.mode==='l2')q[2]()});r.appendChild(b)});body.appendChild(r);prog(Q2.n,3);hs.set('','')}
 function upd2(){Q2.mk.setAttribute('cx',Q2.X(Math.max(50,Math.min(10000,Q2.size))));Q2.svg.setAttribute('data-size',Q2.size.toFixed(0));Q2.tx.textContent='دما: '+fs(Q2.T.toFixed(1))+'°C  ·  '+fs(Math.round(Q2.size))+' bp'}
 /* ---- L3: set-up drag ---- */
 var U3={st:0,drag:false,px:60,py:60,svg:null};
 function l3(){clear();S.mode='l3';U3.st=0;U3.px=40;U3.py=40;U3.ear=false;U3.door=false;art.textContent='';body.textContent='';
  mission.innerHTML='<b>راه‌اندازی ایمن:</b> ۱) لوله‌ی نمونه رو بکش تو سطل یخ ۲) گوشی محافظ رو بزن ۳) پروب رو بکش وسط لوله، نه به دیواره بخوره و نه به ته؛ بعد «تنظیم شد» ۴) در اتاقک رو ببند ۵) «شروع».';
  var sv=mksv(300,190);sv.id='snS3';U3.svg=sv;sv.style.touchAction='none';E(sv,'rect',{x:0,y:0,width:300,height:190,fill:'#1d2b3a'});
  E(sv,'rect',{x:150,y:120,width:110,height:56,rx:8,fill:'#bfe6f5',opacity:.55,stroke:'#14202e','stroke-width':3,'data-zone':'ice'});TX(sv,205,168,'سطل یخ',10,'#14202e');
  U3.tb=E(sv,'g',{'data-tube':1,style:'cursor:grab'});E(U3.tb,'rect',{x:-16,y:-30,width:32,height:60,rx:6,fill:'#e8f4fa',stroke:'#14202e','stroke-width':3,'data-tube':1});E(U3.tb,'rect',{x:-13,y:-8,width:26,height:34,fill:'#f0b0c8','data-tube':1});U3.tb.setAttribute('transform','translate(60 130)');U3.tube={x:60,y:130};
  U3.pr=E(sv,'g',{'data-probe':1,style:'cursor:grab',transform:'translate(60 30)'});E(U3.pr,'rect',{x:-3,y:-30,width:6,height:50,fill:'#9aa7b3',stroke:'#14202e','stroke-width':2,'data-probe':1});E(U3.pr,'rect',{x:-6,y:20,width:12,height:6,fill:'#c4ccd4','data-probe':1});
  U3.lb=TX(sv,150,18,'',11,'#ffd84a');sv.querySelectorAll('text').forEach(function(t){t.setAttribute('pointer-events','none')});art.appendChild(sv);
  var P=function(e){var pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(sv.getScreenCTM().inverse())};
  sv.addEventListener('pointerdown',function(e){sv.setAttribute('data-st',U3.st+'/'+S.mode);if(S.mode!=='l3')return;var t=e.target.getAttribute('data-tube'),p=e.target.getAttribute('data-probe');if(t&&U3.st===0)U3.drag='tube';else if(p&&U3.st>=2&&U3.st<3)U3.drag='probe';else{if(t||p)mist('اول مرحلهٔ قبلی رو انجام بده.');return}try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  sv.addEventListener('pointermove',function(e){if(!U3.drag)return;var q=P(e);var x=Math.max(10,Math.min(290,q.x)),y=Math.max(20,Math.min(180,q.y));if(U3.drag==='tube'){U3.tube={x:x,y:Math.max(60,y)};U3.tb.setAttribute('transform','translate('+U3.tube.x+' '+U3.tube.y+')')}else{U3.pxy=[x,y];U3.pr.setAttribute('transform','translate('+x+' '+(y-24)+')');sv.setAttribute('data-px',x.toFixed(0));sv.setAttribute('data-py',y.toFixed(0))}});
  var up=function(){if(!U3.drag)return;var d=U3.drag;U3.drag=false;if(d==='tube'){if(U3.tube.x>=150&&U3.tube.x<=260&&U3.tube.y>=120){U3.tube={x:205,y:140};U3.tb.setAttribute('transform','translate(205 140)');U3.st=1;U3.lb.textContent='✓ لوله تو یخه';A.beep(650,.06,'triangle')}else{U3.tube={x:60,y:130};U3.tb.setAttribute('transform','translate(60 130)');mist('لوله باید داخل سطل یخ بره.')}}};
  sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);
  function bt(id,txt,fn){var b=el('button','pbtn',txt);b.id=id;b.type='button';b.style.minHeight='46px';b.addEventListener('click',function(){if(S.mode==='l3')fn()});return b}
  var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr';
  r.appendChild(bt('snEar','گوشی محافظ',function(){if(U3.st<1){mist('اول لوله رو تو یخ بذار.');return}U3.ear=true;if(U3.st===1)U3.st=2;U3.lb.textContent='✓ گوشی زده شد؛ پروب رو بکش تو لوله';A.beep(650,.06,'triangle')}));
  r.appendChild(bt('snSet','تنظیم شد',function(){if(U3.st<2||!U3.pxy){mist('پروب رو تو لوله ببر.');return}var dx=Math.abs(U3.pxy[0]-U3.tube.x),dy=U3.pxy[1]-(U3.tube.y-30);
   if(dx>7){mist('پروب به دیوارهٔ لوله نزدیکه؛ وسط لوله ببرش.');return}if(U3.pxy[1]<U3.tube.y-18){mist('پروب هنوز بالای مایعه یا بیرونه؛ پایین‌تر بیارش.');return}if(U3.pxy[1]>U3.tube.y+14){mist('پروب به ته لوله خورده؛ کمی بالاتر.');return}U3.st=3;U3.lb.textContent='✓ پروب درسته؛ در رو ببند';A.beep(650,.06,'triangle')}));
  r.appendChild(bt('snDoor','بستن در اتاقک',function(){if(U3.st<3){mist('اول پروب رو درست تنظیم کن.');return}U3.door=true;U3.st=4;U3.lb.textContent='✓ در بسته شد';A.beep(650,.06,'triangle')}));
  r.appendChild(bt('snGo','شروع',function(){if(!U3.ear){mist('بدون گوشی محافظ شروع نکن؛ صدای سونیکاتور آسیب می‌زنه.');return}if(U3.st<4){mist('اول در رو ببند.');return}S.mode='none';finish(['راه‌اندازی ایمن و درست بود!','لوله تو یخ، گوشی محافظ، پروب وسط و بدون تماس با دیواره و ته، و در بسته؛ بعد شروع.'])}));body.appendChild(r);prog(1,5);hs.set('','')}
 INTRO=[['۱. پالس و یخ','سلول‌ها رو بشکن و دما رو پایین نگه دار.',l1],['۲. بریدن DNA','قطعه‌ها رو تو بازهٔ درست نگه دار.',l2],['۳. راه‌اندازی ایمن','لوله، پروب و محافظ رو درست بچین.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> سونیکاتور با امواج صوتی سلول‌ها رو می‌شکنه و DNA رو می‌بره. پالس‌ها و دما رو کنترل کن و ایمن راه‌اندازی کن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l1'){tk1(dt)}}};
}
LD.dev.sn=sonicator;

})();
