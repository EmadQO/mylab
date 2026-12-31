(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function westernblot(b){
 head(b,'وسترن بلات');
 A.css('wtx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#6a5acd}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#6a5acd"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('westernblot.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.wt=Math.max(save.wt,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 function fs(s){return String(s).replace('-','\u2212').replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 /* ---- L1: load wells ---- */
 var W1={boiled:false,sel:-1,put:{},svg:null,run:false,t:0};
 var TB=[['نردبان پروتئینی','#9fb8d0'],['کنترل','#e8d8a0'],['تیمار شده','#f0b0c8']];
 function l1(){clear();S.mode='l1';W1.boiled=false;W1.sel=-1;W1.put={};W1.run=false;art.textContent='';body.textContent='';
  mission.innerHTML='<b>بارگذاری ژل SDS-PAGE:</b> اول نمونه‌ها رو با بافر لیملی ۵ دقیقه بجوشون (دکمهٔ «جوشوندن»). بعد یه لوله رو انتخاب کن و روی چاهک مربوطه بزن: <b>نردبان چاهک ۱، کنترل چاهک ۲، تیمار شده چاهک ۳</b>.';
  var sv=mksv(300,170);sv.id='wtS1';W1.svg=sv;E(sv,'rect',{x:0,y:0,width:300,height:170,fill:'#1d2b3a'});E(sv,'rect',{x:30,y:84,width:240,height:70,rx:4,fill:'#c8d8e8',opacity:.45,stroke:'#14202e','stroke-width':3});
  for(var i=0;i<5;i++){(function(i){var g=E(sv,'g',{'data-well':i,style:'cursor:pointer'});E(g,'rect',{x:44+i*44,y:80,width:28,height:22,fill:'#0f1a26',stroke:'#7e92a6','stroke-width':2});W1['w'+i]=E(g,'rect',{x:46+i*44,y:92,width:24,height:0,fill:'#2a6fd0'});TX(g,58+i*44,122,fa(i+1),10,'#9db3c7');
   g.addEventListener('click',function(){if(S.mode!=='l1')return;if(W1.sel<0){mist('اول یه لوله انتخاب کن.');return}if(i!==W1.sel){mist('این نمونه باید تو چاهک '+fa(W1.sel+1)+' بره؛ ترتیب رو با آزمایش بعدی قاطی نکن.');return}if(W1.put[i])return;W1.put[i]=1;W1['w'+i].setAttribute('height',10);W1.sel=-1;refresh();A.beep(650,.06,'triangle');prog(Object.keys(W1.put).length,3);
    if(Object.keys(W1.put).length>=3){S.mode='none';setTimeout(function(){showResult('<h2>نمونه‌ها درست بارگذاری شدن!</h2><p>نمونه‌ها با بافر لیملی جوشونده می‌شن تا پروتئین‌ها باز بشن، و نردبان همیشه یه چاهک جدا داره تا اندازه‌ها رو بخونی.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},400)}})})(i)}
  W1.pb=E(sv,'rect',{x:30,y:20,width:0,height:8,fill:'#ff9a3a'});E(sv,'rect',{x:30,y:20,width:240,height:8,fill:'none',stroke:'#7e92a6'});TX(sv,150,48,'',10,'#ffd84a');art.appendChild(sv);
  var bo=el('button','btn go bigb','جوشوندن (۵ دقیقه)');bo.id='wtBoil';bo.type='button';bo.addEventListener('click',function(){if(S.mode!=='l1'||W1.boiled||W1.run)return;W1.run=true;W1.t=0;bo.disabled=true});body.appendChild(bo);
  var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr 1fr';TB.forEach(function(t,i){var b=el('button','pbtn',t[0]);b.id='wtTube'+i;b.type='button';b.style.minHeight='48px';b.addEventListener('click',function(){if(S.mode!=='l1')return;if(!W1.boiled){mist('نمونه‌ها رو اول بجوشون.');return}if(W1.put[i])return;W1.sel=i;refresh()});r.appendChild(b)});body.appendChild(r);W1.r=r;refresh();prog(0,3);hs.set('','')}
 function refresh(){W1.r.childNodes.forEach(function(b,i){b.style.outline=W1.sel===i?'4px solid #14202e':'none';b.style.opacity=W1.put[i]?.4:1})}
 function tk1(dt){if(!W1.run)return;W1.t+=dt;W1.pb.setAttribute('width',Math.min(240,W1.t/2.5*240));if(W1.t>=2.5){W1.run=false;W1.boiled=true;A.beep(700,.1,'triangle')}}
 /* ---- L2: transfer sandwich ---- */
 var LY=['اسفنج','کاغذ صافی','ژل','غشای PVDF','کاغذ صافی','اسفنج'];
 var T2={st:0,act:false,roll:0,flip:true,svg:null,drag:false,dx:0};
 function l2(){clear();S.mode='l2';T2.st=0;T2.act=false;T2.roll=0;T2.flip=true;art.textContent='';body.textContent='';draw2();q2()}
 function draw2(){art.textContent='';var sv=mksv(300,190);sv.id='wtS2';T2.svg=sv;sv.style.touchAction='none';E(sv,'rect',{x:0,y:0,width:300,height:190,fill:'#1d2b3a'});
  var cl=['#e8d8a0','#f4f1e6','#6aa0e0','#b8c8a8','#f4f1e6','#e8d8a0'],hh=[18,8,14,6,8,18];var y=170;
  for(var i=0;i<T2.st&&i<6;i++){y-=hh[i]+2;E(sv,'rect',{x:80,y:y,width:140,height:hh[i],rx:3,fill:cl[i],stroke:'#14202e','stroke-width':2});}
  TX(sv,150,184,'−  کاتد (سیاه)',9,'#9db3c7');TX(sv,150,14,'+  آند (قرمز)',9,'#ff9a8a');T2.bub=[];
  if(T2.st>=6){for(var k=0;k<4;k++)if(T2.roll<3)T2.bub.push(E(sv,'circle',{cx:95+k*32,cy:100+(k%2)*10,r:4,fill:'#fff',opacity:.6}));
   if(T2.roll>=3){var ar=T2.flip;TX(sv,150,160,ar?'ژل رو به آند ←':'ژل رو به کاتد ✓',11,ar?'#ff9a8a':'#6ce0a0')}}
  art.appendChild(sv);
  var P=function(e){var pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(sv.getScreenCTM().inverse())};
  sv.addEventListener('pointerdown',function(e){if(S.mode!=='l2'||T2.st<6||T2.roll>=3)return;T2.drag=true;T2.dx=P(e).x;T2.mv=0;try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  sv.addEventListener('pointermove',function(e){if(!T2.drag)return;T2.mv=Math.max(T2.mv,Math.abs(P(e).x-T2.dx))});
  var up=function(){if(!T2.drag)return;T2.drag=false;if(T2.mv>90){T2.roll++;A.beep(500,.05,'triangle');if(T2.roll>=3){draw2();q2()}else T2.bub.forEach(function(b,i){if(i<T2.roll+1)b.setAttribute('opacity',0)})}};
  sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up);sv.setAttribute('data-st',T2.st);sv.setAttribute('data-roll',T2.roll)}
 function q2(){body.textContent='';var m=mission;
  if(T2.st<6){m.innerHTML='<b>ساخت ساندویچ انتقال:</b> از پایین (طرف کاتد) به این ترتیب بچین: اسفنج، کاغذ صافی، ژل، غشای PVDF، کاغذ صافی، اسفنج. غشای PVDF رو قبل از استفاده با متانول فعال کن.';
   var mo=el('button','pbtn',T2.act?'PVDF فعال شد ✓':'فعال کردن PVDF با متانول');mo.id='wtMeoh';mo.type='button';mo.style.minHeight='46px';mo.addEventListener('click',function(){if(S.mode!=='l2')return;T2.act=true;mo.textContent='PVDF فعال شد ✓'});body.appendChild(mo);
   var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr';['اسفنج','کاغذ صافی','ژل','غشای PVDF'].forEach(function(t,i){var b=el('button','pbtn',t);b.id='wtL'+i;b.type='button';b.style.minHeight='44px';b.addEventListener('click',function(){if(S.mode!=='l2')return;add2(i)});r.appendChild(b)});body.appendChild(r);prog(T2.st,8)}
  else if(T2.roll<3){m.innerHTML='<b>حباب‌ها:</b> حباب هوا جلوی انتقال رو می‌گیره. با یه غلتک آروم روی ساندویچ بکش: روی تصویر <b>۳ بار از چپ به راست بکش</b>.';prog(7,8)}
  else{m.innerHTML='<b>داخل تانک:</b> ژل باید رو به <b>کاتد (−)</b> باشه و غشا رو به آند (+)، چون پروتئین‌ها منفی‌ان و به سمت + می‌رن. جهت رو درست کن و «شروع انتقال» رو بزن.';
   var fl=el('button','pbtn','برگردوندن کاست');fl.id='wtFlip';fl.type='button';fl.style.minHeight='46px';fl.addEventListener('click',function(){if(S.mode!=='l2')return;T2.flip=!T2.flip;draw2();q2()});var fr=el('div','pbs','');fr.style.gridTemplateColumns='1fr';fr.appendChild(fl);body.appendChild(fr);
   var ok=el('button','btn go bigb','شروع انتقال');ok.id='wtRun';ok.type='button';ok.addEventListener('click',function(){if(S.mode!=='l2')return;if(T2.flip){mist('جهت اشتباهه! پروتئین‌ها از ژل به سمت آند می‌رن؛ باید غشا بین ژل و آند باشه.');return}A.beep(700,.1,'triangle');prog(8,8);S.mode='none';showResult('<h2>انتقال درست شروع شد!</h2><p>ژل رو به کاتد، غشا رو به آند، بدون حباب و PVDF فعال‌شده؛ پروتئین‌ها منتقل می‌شن.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])});body.appendChild(ok);prog(7,8)}}
 function add2(i){var need=[0,1,2,3,1,0][T2.st];if(i!==need){mist('لایهٔ بعدی «'+LY[T2.st]+'»ـه.');return}if(i===3&&!T2.act){mist('غشای PVDF رو اول با متانول فعال کن؛ بدون اون آبدوسته نمی‌شه و پروتئین نمی‌گیره.');return}T2.st++;A.beep(500+T2.st*40,.05,'triangle');draw2();q2()}
 /* ---- L3: read blot ---- */
 var R3={n:0,svg:null,ans:0};
 var KY=function(k){return 30+(Math.log(130)-Math.log(k))/(Math.log(130)-Math.log(20))*130};
 function l3(){clear();S.mode='l3';R3.n=0;r3()}
 function lane(sv,i,ks,ints,lab){var x=100+i*44;var g=E(sv,'g',{'data-lane':i});E(g,'rect',{x:x-18,y:20,width:36,height:150,fill:'#0f1a26',stroke:'#2b3a4a','data-lane':i});ks.forEach(function(k,j){E(g,'rect',{x:x-15,y:KY(k)-3,width:30,height:6,fill:'#e8f0ff',opacity:ints[j],'data-band':lab[j]})});return g}
 function r3(){art.textContent='';body.textContent='';
  if(R3.n>=3){S.mode='none';finish(['بلات رو درست خوندی!','باند هدف رو با نردبان پیدا کن، بارگذاری رو با کنترل (مثل بتا-اکتین) بسنج و برای مقایسه هدف رو به کنترل نرمال کن.']);return}
  var sv=mksv(300,190);sv.id='wtS3';R3.svg=sv;E(sv,'rect',{x:0,y:0,width:300,height:190,fill:'#1d2b3a'});
  var lad=[130,95,72,55,43,34,26];var lg=lane(sv,-1,lad,lad.map(function(){return .8}),lad.map(function(){return 'ladder'}));
  lad.forEach(function(k){TX(sv,18,KY(k)+3,fs(k),9,'#9db3c7')});TX(sv,18,16,'kDa',9,'#9db3c7');
  var rnd=function(a,b){return a+Math.random()*(b-a)};
  if(R3.n===0){var T=[55,43,72][Math.floor(Math.random()*3)];
   mission.innerHTML='<b>باند هدف ('+fa(R3.n+1)+' از ۳):</b> پروتئین هدف حدود <b>'+fa(T)+' kDa</b>ـه. تو لین نمونه، باند با اندازهٔ درست رو پیدا کن و روش بزن. بقیه باندها غیراختصاصی‌ان.';
   var ks=[T,T===55?80:55,26],lab=['target','ns','ns'];var g=lane(sv,1,ks,[.9,.7,.5],lab);R3.ans='target';
   g.querySelectorAll('[data-band]').forEach(function(b){b.setAttribute('height',10);b.setAttribute('y',+b.getAttribute('y')-2);b.style.cursor='pointer';b.addEventListener('click',function(){if(S.mode!=='l3')return;if(b.getAttribute('data-band')==='target'){A.beep(700,.1,'triangle');R3.n++;prog(R3.n,3);S.mode='wait';setTimeout(function(){S.mode='l3';r3()},700)}else mist('این باند با اندازهٔ هدف نمی‌خونه؛ با نردبان مقایسه کن.')})});
   lane(sv,2,[55],[.2],['x']);}
  else{var n=4,acts=[],tars=[];for(var i=0;i<n;i++){acts.push(rnd(.3,.95));tars.push(rnd(.3,.95))}
   if(R3.n===1){var low=Math.floor(Math.random()*n);for(var i=0;i<n;i++)acts[i]=rnd(.75,.95);acts[low]=.2;
    mission.innerHTML='<b>کنترل بارگذاری ('+fa(R3.n+1)+' از ۳):</b> باند پایینی بتا-اکتین (۴۳ kDa) کنترل بارگذاریه و باید همه‌جا یکسان باشه. <b>کدوم لین کمتر بارگذاری شده؟</b> روش بزن.';R3.ans=low}
   else{var best=Math.floor(Math.random()*n);for(var i=0;i<n;i++){acts[i]=rnd(.35,.9);tars[i]=acts[i]*rnd(.5,.8)}tars[best]=Math.min(.98,acts[best]*1.6);var mx=0;for(var i=0;i<n;i++)if(tars[i]>tars[mx])mx=i;
    mission.innerHTML='<b>نرمال‌سازی ('+fa(R3.n+1)+' از ۳):</b> هدف (باند بالایی) رو بر اکتین (باند پایینی) تقسیم کن. <b>کدوم لین بیشترین بیان نسبی رو داره؟</b> روش بزن؛ ممکنه پررنگ‌ترین باند هدف جواب نباشه.';R3.ans=best}
   for(var i=0;i<n;i++){var g=lane(sv,i,[55,43],[R3.n===1?.5:tars[i],acts[i]],['t','a']);g.setAttribute('data-act',acts[i].toFixed(2));
    if(R3.n===1){g.querySelectorAll('[data-band=t]').forEach(function(b){b.setAttribute('opacity',.5)})}
    (function(i,g){g.style.cursor='pointer';g.addEventListener('click',function(){if(S.mode!=='l3')return;if(i===R3.ans){A.beep(700,.1,'triangle');R3.n++;prog(R3.n,3);S.mode='wait';setTimeout(function(){S.mode='l3';r3()},700)}else mist(R3.n===1?'اکتین این لین روشن‌تره؛ دنبال لین کم‌رنگ بگرد.':'نسبت هدف به اکتین این لین بیشترین نیست.')})})(i,g)}
   sv.setAttribute('data-ans',R3.ans)}
  art.appendChild(sv);if(R3.n===0)sv.setAttribute('data-ans','target');prog(R3.n,3);hs.set('','')}
 INTRO=[['۱. بارگذاری ژل','نمونه‌ها رو بجوشون و تو چاهک‌های درست بریز.',l1],['۲. انتقال','ساندویچ رو درست بچین، حباب‌ها رو بگیر و جهت رو درست کن.',l2],['۳. خوندن بلات','باند هدف رو پیدا کن و با کنترل بارگذاری مقایسه کن.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> وسترن بلات یه پروتئین مشخص رو توی مخلوط پروتئین‌ها پیدا می‌کنه. ژل رو بارگذاری کن، انتقال بده و باندها رو بخون.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l1'||W1.run){tk1(dt)}}};
}
LD.dev.wt=westernblot;

})();
