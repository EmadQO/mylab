(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function lyophilizer(b){
 head(b,'فریزدرایر');
 A.css('lyx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#6a9fb5}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#6a9fb5"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('lyophilizer.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.ly=Math.max(save.ly,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 function fs(s){return String(s).replace('-','\u2212').replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 /* ---- L1: freeze settings ---- */
 var BT=[['پروتئین ساده',-40],['واکسن با قند',-32],['آنتی‌بادی با مانیتول',-25]];
 var F1={n:0,run:0,t:0,rate:1,tf:-40,svg:null};
 function l1(){clear();S.mode='l1';F1.n=0;r1()}
 function r1(){art.textContent='';body.textContent='';
  if(F1.n>=3){S.mode='none';showResult('<h2>انجماد رو درست تنظیم کردی!</h2><p>دمای نهایی باید حداقل چند درجه زیر Tg′ (دمای شیشه‌ای شدن منجمد) باشه و سرعت سرد کردن هم متعادل، نه خیلی تند و نه خیلی کند.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}]);return}
  var b=BT[F1.n];F1.run=0;F1.t=0;F1.rate=1;F1.tf=-40;
  mission.innerHTML='<b>دستهٔ '+fa(F1.n+1)+' از ۳: '+b[0]+'.</b> دمای شیشه‌ای شدن منجمد (Tg′) این محصول <b>'+fs(b[1])+'°C</b>ـه. دمای نهایی قفسه رو حداقل ۵ درجه زیر اون بذار (ولی از ۴۵− سردتر نرو) و سرعت سرد کردن رو بین ۰٫۳ تا ۱٫۲ درجه در دقیقه بذار. بعد «شروع انجماد» رو بزن.';
  var sv=mksv(300,150);sv.id='lyS1';F1.svg=sv;sv.setAttribute('data-tg',b[1]);E(sv,'rect',{x:0,y:0,width:300,height:150,fill:'#1d2b3a'});
  for(var i=0;i<6;i++)E(sv,'rect',{x:40+i*38,y:60,width:24,height:40,rx:4,fill:'#e8f4fa',stroke:'#14202e','stroke-width':2,opacity:.9});F1.ice=E(sv,'rect',{x:40,y:80,width:0,height:20,fill:'#bfe6f5',opacity:.9});
  F1.tx=TX(sv,150,30,'دمای محصول: ۲۵°C',13,'#fff');F1.tx2=TX(sv,150,130,'',11,'#ffd84a');art.appendChild(sv);
  function sl(id,lab,min,max,step,val,fn){var w=el('div','','');w.style.cssText='text-align:center;margin:6px 0';var l=el('div','','');l.textContent=lab;var s=el('input','','');s.type='range';s.id=id;s.min=min;s.max=max;s.step=step;s.value=val;s.style.width='85%';var o=el('b','','');s.addEventListener('input',function(){fn(+s.value);o.textContent=' '+fs(s.value)});o.textContent=' '+fs(val);l.appendChild(o);w.appendChild(l);w.appendChild(s);body.appendChild(w)}
  sl('lyTf','دمای نهایی قفسه (°C)',-60,-10,1,-40,function(v){F1.tf=v});sl('lyR','سرعت سرد کردن (°C/min)',0.1,3,0.1,1,function(v){F1.rate=v});
  var go=el('button','btn go bigb','شروع انجماد');go.id='lyGo';go.type='button';go.addEventListener('click',function(){if(S.mode!=='l1')return;
   var tg=b[1];if(F1.tf>tg-5){mist('قفسه به اندازهٔ کافی سرد نیست؛ محصول کامل جامد نمی‌شه و موقع خشک کردن فرو می‌ریزه.');return}
   if(F1.tf<-45){mist('زیادی سرد کردی؛ انرژی هدر می‌ره و خشک کردن طولانی می‌شه.');return}
   if(F1.rate>1.2){mist('سرد کردن زیادی تنده؛ کریستال‌های ریز یخ ساخته می‌شه و خشک کردن کند می‌شه.');return}
   if(F1.rate<.3){mist('سرد کردن زیادی کنده؛ کریستال‌های درشت و نامنظم و دسته‌ای نابرابر.');return}
   S.mode='wait';F1.t=0;F1.running=true;go.disabled=true});body.appendChild(go);prog(F1.n,3);hs.set('','')}
 function tk1(dt){if(!F1.running)return;F1.t+=dt;var p=Math.min(1,F1.t/3);F1.ice.setAttribute('width',p*218);F1.tx.textContent='دمای محصول: '+fs(Math.round(25+(F1.tf-25)*p))+'°C';
  if(p>=1){F1.running=false;A.beep(700,.1,'triangle');F1.n++;prog(F1.n,3);setTimeout(function(){S.mode='l1';r1()},800)}}
 /* ---- L2: primary drying ---- */
 var D2={pump:false,cond:false,ice:100,Ts:-20,P:.5,Tp:-45,col:0,svg:null,done:false,cl:0};
 function l2(){clear();S.mode='l2';D2.pump=false;D2.cond=false;D2.ice=100;D2.Ts=-20;D2.P=.5;D2.col=0;D2.done=false;D2.cl=0;art.textContent='';body.textContent='';
  mission.innerHTML='<b>خشک کردن اولیه:</b> اول کندانسور و پمپ خلأ رو روشن کن. بعد دمای قفسه و فشار رو طوری بذار که دمای <b>محصول</b> بین ۳۸− و ۳۰− بمونه. از ۳۰− گرم‌تر بشه محصول فرو می‌ریزه (collapse)، سردتر بشه خیلی کند خشک می‌شه. صبر کن یخ تموم بشه.';
  var sv=mksv(300,170);sv.id='lyS2';D2.svg=sv;E(sv,'rect',{x:0,y:0,width:300,height:170,fill:'#1d2b3a'});
  E(sv,'rect',{x:20,y:94,width:260,height:14,fill:'#9aa7b3',stroke:'#14202e','stroke-width':2});
  D2.vials=[];for(var i=0;i<6;i++){E(sv,'rect',{x:40+i*38,y:56,width:24,height:38,rx:4,fill:'#e8f4fa',stroke:'#14202e','stroke-width':2});D2.vials.push(E(sv,'rect',{x:42+i*38,y:58,width:20,height:34,fill:'#bfe6f5'}))}
  D2.tp=TX(sv,150,28,'',13,'#fff');D2.sub=TX(sv,150,48,'',10,'#ffd84a');D2.st=TX(sv,150,150,'',11,'#ffd84a');art.appendChild(sv);
  var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr';[['lyCond','کندانسور (−۵۰)',function(b){D2.cond=!D2.cond;b.textContent=D2.cond?'کندانسور ✓':'کندانسور (−۵۰)'}],['lyPump','پمپ خلأ',function(b){if(!D2.cond){mist('اول کندانسور رو روشن کن؛ بخار آب باید جایی یخ بزنه تا پمپ خراب نشه.');return}D2.pump=!D2.pump;b.textContent=D2.pump?'پمپ ✓':'پمپ خلأ'}]].forEach(function(q){var b=el('button','pbtn',q[1]);b.id=q[0];b.type='button';b.style.minHeight='46px';b.addEventListener('click',function(){if(S.mode==='l2')q[2](b)});r.appendChild(b)});body.appendChild(r);
  function sl(id,lab,min,max,step,val,fn){var w=el('div','','');w.style.cssText='text-align:center;margin:6px 0';var l=el('div','','');l.textContent=lab;var s=el('input','','');s.type='range';s.id=id;s.min=min;s.max=max;s.step=step;s.value=val;s.style.width='85%';var o=el('b','','');s.addEventListener('input',function(){fn(+s.value);o.textContent=' '+fs(s.value)});o.textContent=' '+fs(val);l.appendChild(o);w.appendChild(l);w.appendChild(s);body.appendChild(w)}
  sl('lyTs','دمای قفسه (°C)',-40,40,1,-20,function(v){D2.Ts=v});sl('lyP','فشار (mbar)',0.02,0.6,0.01,0.5,function(v){D2.P=v});
  prog(0,100);hs.set('','')}
 function tk2(dt){var Tp=-45+(D2.Ts+45)*(.30+.5*D2.P);
  var sub=0;if(D2.pump&&D2.P<.4)sub=Math.max(0,(Tp+45)/15)*6*(1-D2.P);
  if(D2.pump&&Tp>-30){D2.cl+=dt;if(D2.cl>1.2){D2.cl=0;D2.ice=Math.min(100,D2.ice+15);mist('محصول فرو ریخت (collapse)! دمای محصول از ۳۰− بالاتر رفت. قفسه رو سردتر کن.')}}else D2.cl=0;
  if(!D2.done){D2.ice=Math.max(0,D2.ice-sub*dt);prog(Math.round(100-D2.ice),100);D2.svg.setAttribute('data-tp',Tp.toFixed(1));D2.svg.setAttribute('data-ice',D2.ice.toFixed(0));
   D2.tp.textContent='دمای محصول: '+fs(Math.round(Tp))+'°C';D2.sub.textContent=D2.pump?(D2.P>=.4?'فشار زیاده؛ بخار خارج نمی‌شه':'سرعت تصعید: '+fs(sub.toFixed(1))+'٪ در ثانیه'):'پمپ خاموشه';D2.vials.forEach(function(v){v.setAttribute('height',34*D2.ice/100)});
   if(D2.ice<=0){D2.done=true;S.mode='wait';A.beep(700,.1,'triangle');setTimeout(function(){showResult('<h2>یخ تموم شد!</h2><p>خشک کردن اولیه تموم شد. حالا آب باقی‌ماندهٔ چسبیده رو با خشک کردن ثانویه می‌گیریم.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},400)}}}
 /* ---- L3: secondary + seal ---- */
 var Q3={T:-30,M:8,hold:false,st:0,svg:null,rate:0};
 function l3(){clear();S.mode='l3';Q3.T=-30;Q3.M=8;Q3.hold=false;Q3.st=0;art.textContent='';body.textContent='';
  mission.innerHTML='<b>خشک کردن ثانویه و درزگیری:</b> دکمهٔ «گرم کردن» رو نگه دار تا قفسه گرم بشه. تا وقتی رطوبت <b>بالای ۵٪</b>ـه دما نباید از ۵°C بیشتر بشه. بعد که رطوبت زیر ۱٪ اومد به ترتیب: <b>درپوش‌گذاری ← شکستن خلأ با نیتروژن ← مهر</b>.';
  var sv=mksv(300,150);sv.id='lyS3';Q3.svg=sv;E(sv,'rect',{x:0,y:0,width:300,height:150,fill:'#1d2b3a'});
  for(var i=0;i<6;i++)E(sv,'rect',{x:40+i*38,y:60,width:24,height:40,rx:4,fill:'#e8f4fa',stroke:'#14202e','stroke-width':2});Q3.stp=E(sv,'rect',{x:34,y:50,width:220,height:8,fill:'#14202e',opacity:0});
  Q3.tx=TX(sv,150,24,'',12,'#fff');Q3.tm=TX(sv,150,132,'',12,'#ffd84a');art.appendChild(sv);upd3();
  var hb=el('button','btn go bigb','گرم کردن (نگه دار)');hb.id='lyRamp';hb.type='button';hb.addEventListener('pointerdown',function(e){if(S.mode==='l3'){Q3.hold=true;e.preventDefault()}});['pointerup','pointerleave','pointercancel'].forEach(function(ev){hb.addEventListener(ev,function(){Q3.hold=false})});body.appendChild(hb);
  var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr 1fr';[['lyStop','درپوش‌گذاری',1],['lyVent','شکستن خلأ (N₂)',2],['lyCap','مهر آلومینیومی',3]].forEach(function(q){var b=el('button','pbtn',q[1]);b.id=q[0];b.type='button';b.style.minHeight='46px';b.addEventListener('click',function(){if(S.mode!=='l3')return;
   if(Q3.M>1){mist('رطوبت هنوز بالای ۱٪ـه؛ اول خشک کردن رو کامل کن.');return}
   if(q[2]!==Q3.st+1){mist(q[2]===2?'اول باید درپوش‌ها بسته بشن، وگرنه هوای مرطوب مستقیم به محصول می‌رسه.':q[2]===3?'اول خلأ رو بشکن و بعد مهر کن.':'درپوش‌گذاری اولین کاره.');return}
   Q3.st=q[2];A.beep(650,.06,'triangle');if(q[2]===1)Q3.stp.setAttribute('opacity',1);prog(Q3.st+1,4);if(Q3.st===3){S.mode='none';finish(['خشک کردن و درزگیری رو درست انجام دادی!','دمای ثانویه رو آروم بالا ببر، تحت خلأ درپوش بذار، بعد با نیتروژن خلأ رو بشکن و مهر کن.'])}});r.appendChild(b)});body.appendChild(r);prog(1,4);hs.set('','')}
 function upd3(){Q3.tx.textContent='دمای قفسه: '+fs(Math.round(Q3.T))+'°C   رطوبت: '+fs(Q3.M.toFixed(1))+'٪';Q3.svg.setAttribute('data-T',Q3.T.toFixed(1));Q3.svg.setAttribute('data-M',Q3.M.toFixed(2));Q3.svg.setAttribute('data-st',Q3.st)}
 function tk3(dt){if(Q3.st>=1){upd3();return}
  Q3.T+=(Q3.hold?3.5:-1)*dt;Q3.T=Math.max(-40,Math.min(45,Q3.T));
  Q3.M=Math.max(0,Q3.M-Math.max(0,(Q3.T+30))*.012*dt);
  if(Q3.M>5&&Q3.T>5){mist('زود گرم کردی! تا وقتی رطوبت بالاست محصول فرو می‌ریزه.');Q3.T=-10;Q3.hold=false}
  if(Q3.T>40){mist('دمای قفسه از ۴۰°C رد شد؛ پروتئین آسیب می‌بینه.');Q3.T=25;Q3.hold=false}
  Q3.tm.textContent=Q3.M<=1?'آماده برای درزگیری':'';upd3()}
 INTRO=[['۱. انجماد','دمای نهایی و سرعت سرد کردن رو برای هر محصول درست بذار.',l1],['۲. خشک کردن اولیه','با فشار و دمای قفسه، دمای محصول رو تو محدودهٔ امن نگه دار.',l2],['۳. ثانویه و درزگیری','رطوبت رو کم کن و به ترتیب درپوش بذار، خلأ رو بشکن و مهر کن.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> فریزدرایر آب نمونه رو بدون ذوب شدن یخ از محصول جدا می‌کنه. انجماد، خشک کردن اولیه و درزگیری رو درست انجام بده.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l1'||F1.running){tk1(dt)}if(S.mode==='l2'){tk2(dt)}if(S.mode==='l3'){tk3(dt)}}};
}
LD.dev.ly=lyophilizer;

})();
