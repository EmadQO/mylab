(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function waterbath(b){
 head(b,'بن‌ماری و شیکر');
 A.css('wbx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#b5700f}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#b5700f"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('waterbath.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.wb=Math.max(save.wb,st);persist();updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 var W={lvl:0,fill:false,heat:false,tw:25,set:37,r:0,stable:0,sv:null,phase:0,rpm:0,tc:25,run:0};
 function bath(sv){E(sv,'rect',{x:0,y:0,width:300,height:200,fill:'#1d2b3a'});E(sv,'rect',{x:30,y:50,width:200,height:120,rx:8,fill:'#cfd8e0',stroke:'#14202e','stroke-width':4});
  W.wa=E(sv,'rect',{x:36,y:166,width:188,height:0,fill:'#6fc3e8',opacity:.85});E(sv,'rect',{x:236,y:60,width:50,height:60,rx:6,fill:'#14202e'});W.td=TX(sv,261,96,'25.0',16,'#6ce0a0');W.td.setAttribute('font-family','Silkscreen,monospace');TX(sv,261,112,'°C',9,'#9fb2c2');
  E(sv,'rect',{x:70,y:30,width:120,height:6,rx:3,fill:'#8d99a6'});for(var i=0;i<3;i++){E(sv,'rect',{x:84+i*38,y:36,width:12,height:70,rx:5,fill:'#fff',stroke:'#14202e','stroke-width':2});E(sv,'rect',{x:86+i*38,y:80,width:8,height:24,fill:'#e8805a'})}
  W.gz=E(sv,'rect',{x:36,y:166-.7*120,width:188,height:Math.round(.15*120),fill:'rgba(63,191,108,.28)'});W.gz.setAttribute('stroke','#3fbf6c');W.gz.setAttribute('stroke-dasharray','4 3');
  E(sv,'path',{d:'M50 160q15-10 30 0t30 0t30 0t30 0',stroke:'#e2582f','stroke-width':3,fill:'none',opacity:.3,id:'wbcoil'})}
 function paintW(){var h=W.lvl*120;W.wa.setAttribute('y',166-h);W.wa.setAttribute('height',h);W.td.textContent=W.tw.toFixed(1);W.td.setAttribute('data-w',W.tw.toFixed(2));W.td.setAttribute('fill',W.heat?'#ffb347':'#6ce0a0')}
 var TG=[37,56];
 function l1(){clear();S.mode='l1';W.r=0;b1()}
 function b1(){art.textContent='';body.textContent='';W.lvl=0;W.heat=false;W.tw=25;W.stable=0;W.fill=false;W.set=TG[W.r];
  mission.innerHTML='<b>راه‌اندازی بن‌ماری ('+fa(W.r+1)+' از ۲):</b> ۱) آب مقطر بریز تا سطح تو ناحیهٔ سبز بیاد (نگه‌دار). ۲) دما رو روی <b>'+fa(TG[W.r])+' °C</b> بذار و گرمکن رو روشن کن. ۳) وقتی دما ثابت شد ثبت کن. بدون آب گرمکن رو روشن نکن!';
  var sv=mksv(300,200);W.sv=sv;bath(sv);art.appendChild(sv);
  var c=el('div','ctl2','<span>دما</span><input id="wbT" type="range" min="20" max="80" step="1" value="25"><b>۲۵</b>');body.appendChild(c);var inp=c.querySelector('input');inp.addEventListener('input',function(){W.set=+inp.value;c.querySelector('b').textContent=fa(W.set);if(W.heat&&W.set>=75)mist('دمای خیلی بالا خطرناکه!')});W.set=25;
  var row=el('div','pbs','');row.style.gridTemplateColumns='1fr 1fr';var f=el('button','pbtn','نگه دار: آب بریز');f.id='wbFill';f.type='button';var h=el('button','pbtn','روشن کردن گرمکن');h.id='wbHeat';h.type='button';var r=el('button','pbtn','ثبت دما');r.id='wbRec';r.type='button';row.appendChild(f);row.appendChild(h);row.appendChild(r);body.appendChild(row);
  var on=function(){if(S.mode==='l1')W.fill=true},off=function(){W.fill=false};f.addEventListener('pointerdown',on);f.addEventListener('pointerup',off);f.addEventListener('pointerleave',off);f.addEventListener('pointercancel',off);
  h.addEventListener('click',function(){if(S.mode!=='l1')return;if(W.lvl<.5){mist('آب کافی نیست! گرمکن خشک می‌سوزه.');return}if(W.lvl>.88){mist('آب سرریز می‌شه. سطح رو پایین‌تر بیار.');return}W.heat=!W.heat;h.textContent=W.heat?'خاموش کردن گرمکن':'روشن کردن گرمکن';A.beep(500,.05,'triangle')});
  r.addEventListener('click',function(){if(S.mode!=='l1')return;if(!W.heat){mist('گرمکن روشن نیست.');return}if(W.lvl<.68||W.lvl>.86){mist('سطح آب باید تو ناحیهٔ سبز باشه.');return}
   if(Math.abs(W.set-TG[W.r])>.5){mist('دمای تنظیم‌شده '+fa(TG[W.r])+' نیست.');return}if(Math.abs(W.tw-TG[W.r])>.4||W.stable<1.2){mist('دما هنوز ثابت نشده. صبر کن.');return}
   A.beep(750,.1,'triangle');W.r++;prog(W.r,2);S.mode='wait';
   if(W.r>=2){setTimeout(function(){showResult('<h2>بن‌ماری آماده‌ست!</h2><p>همیشه آب مقطر، سطح مناسب و گرمکن زیر آب. دما رو با دماسنج جدا هم چک کن و بذار ثابت بشه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},400)}else{hs.set('good','عالی!');setTimeout(function(){S.mode='l1';b1()},800)}});
  prog(W.r,2);hs.set('','اول آب بریز.');paintW()}
 /* L2 shaker */
 var CU=[['E. coli','۳۷','۲۰۰',37,200],['مخمر','۳۰','۱۵۰',30,150]];
 function l2(){clear();S.mode='l2';W.r=0;s2()}
 function s2(){art.textContent='';body.textContent='';var cu=CU[W.r];W.rpm=0;W.tc=25;W.run=0;W.set=25;
  mission.innerHTML='<b>شیکر انکوباتور ('+fa(W.r+1)+' از ۲):</b> برای کشت <b>'+cu[0]+'</b>، دمای ~'+cu[1]+' °C و تکان حدود '+cu[2]+' دور در دقیقه (rpm) لازمه. دما و rpm رو تنظیم کن و شروع کن. تکان کم یعنی اکسیژن کم، و تکان زیاد یعنی پاشیدن.';
  var sv=mksv(300,190);W.sv=sv;E(sv,'rect',{x:0,y:0,width:300,height:190,fill:'#1d2b3a'});E(sv,'rect',{x:30,y:140,width:240,height:14,rx:5,fill:'#8d99a6',stroke:'#14202e','stroke-width':3});W.pl=E(sv,'g',{});
  [70,150,230].forEach(function(x){E(W.pl,'path',{d:'M'+(x-18)+' 138L'+(x-8)+' 96h16l10 42z',fill:'#e8f4f8','fill-opacity':.7,stroke:'#fff','stroke-width':3});E(W.pl,'path',{d:'M'+(x-16)+' 128L'+(x-12)+' 116h24l4 12z',fill:'#e8b04a',opacity:.9})});
  W.te=TX(sv,40,24,'۲۵ °C',14,'#fff','start');W.re=TX(sv,40,44,'۰ rpm',14,'#fff','start');art.appendChild(sv);
  var c1=el('div','ctl2','<span>دما</span><input id="wbT2" type="range" min="20" max="45" step="1" value="25"><b>۲۵</b>'),c2=el('div','ctl2','<span>rpm</span><input id="wbR" type="range" min="0" max="300" step="10" value="0"><b>۰</b>');body.appendChild(c1);body.appendChild(c2);
  var i1=c1.querySelector('input'),i2=c2.querySelector('input');i1.addEventListener('input',function(){W.set=+i1.value;c1.querySelector('b').textContent=fa(W.set)});i2.addEventListener('input',function(){W.rpm=+i2.value;c2.querySelector('b').textContent=fa(W.rpm)});
  var bt=el('button','btn go bigb','شروع کشت');bt.id='wbGo';bt.type='button';body.appendChild(bt);
  bt.addEventListener('click',function(){if(S.mode!=='l2')return;
   if(Math.abs(W.set-cu[3])>2){mist(W.set<cu[3]?'برای '+cu[0]+' دما کمه.':'برای '+cu[0]+' دما زیاده.');return}
   if(W.rpm<cu[4]-30){mist('تکان کمه؛ اکسیژن به کشت نمی‌رسه.');return}
   if(W.rpm>cu[4]+30){mist('تکان خیلی زیاده؛ کشت می‌پاشه و کف می‌کنه.');return}
   A.beep(750,.1,'triangle');W.r++;prog(W.r,2);S.mode='wait';
   if(W.r>=2){setTimeout(function(){showResult('<h2>کشت‌ها خوب رشد می‌کنن!</h2><p>هر میکروارگانیسم دما و تکان مخصوص خودش رو می‌خواد. فلاسک‌ها رو متقارن ببند و حجم مایع رو کمتر از یک‌پنجم فلاسک نگه دار تا نپاشه.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},400)}else{hs.set('good','کشت شروع شد!');setTimeout(function(){S.mode='l2';s2()},800)}});
  prog(W.r,2);hs.set('','دما و rpm رو با نوع کشت هماهنگ کن.')}
 var QZ=[
  ['چرا برای بن‌ماری آب مقطر می‌ریزیم؟',['آب معمولی رسوب می‌سازه و گرمکن رو خراب می‌کنه',1],['آب مقطر گرم‌تر می‌شه',0],['فرقی نداره',0],['آب مقطر رنگی نیست',0]],
  ['برای غیرفعال کردن کمپلمان سرم (heat inactivation) معمولاً چه دمایی و چه مدت؟',['حدود ۵۶ درجه برای ۳۰ دقیقه',1],['۱۰۰ درجه برای ۱ دقیقه',0],['۳۷ درجه برای ۳ ساعت',0],['۴ درجه یک شب',0]],
  ['لوله‌هایی که تو بن‌ماری می‌ذاری باید چطور باشن؟',['سطح مایع داخل لوله زیر سطح آب بن‌ماری باشه',1],['کامل بالای آب باشن',0],['درشون باز باشه',0],['تو آب غوطه‌ور کامل با دهانهٔ باز',0]],
  ['فلاسک‌های شیکر انکوباتور رو چطور می‌بندی؟',['متقارن و هم‌وزن تا ارتعاش نکنه',1],['فقط یه طرف',0],['هرچه سنگین‌تر بهتر',0],['بدون گیره',0]]];
 var Z={n:0};
 function l3(){clear();S.mode='l3';Z.n=0;q3()}
 function q3(){art.textContent='';body.textContent='';
  if(Z.n>=QZ.length){S.mode='none';finish(['بن‌ماری و شیکر رو رام کردی!','آب تمیز، دمای ثابت، سطح مناسب و بار متقارن، چهار قاعدهٔ اصلی‌ان.']);return}
  var q=QZ[Z.n];var sv=mksv(300,100);bath(sv);W.wa.setAttribute('y',46);W.wa.setAttribute('height',120);art.appendChild(sv);
  mission.innerHTML='<b>سؤال '+fa(Z.n+1)+' از '+fa(QZ.length)+':</b> '+q[0];
  shuf(q.slice(1)).forEach(function(o){var bt=el('button','pop',o[0]);bt.type='button';bt.setAttribute('data-ok',o[1]?'1':'0');
   bt.addEventListener('click',function(){if(S.mode!=='l3')return;if(o[1]){bt.classList.add('ok');A.beep(700,.1,'triangle');Z.n++;prog(Z.n,QZ.length);setTimeout(q3,600)}else{bt.classList.add('bad');bt.disabled=true;mist('اشتباهه. دوباره فکر کن.')}});body.appendChild(bt)});
  prog(Z.n,QZ.length)}
 INTRO=[['۱. راه‌اندازی بن‌ماری','آب بریز، دما رو تنظیم کن و صبر کن تا ثابت بشه.',l1],['۲. شیکر انکوباتور','دما و rpm مناسب هر کشت رو انتخاب کن.',l2],['۳. موقعیت‌های واقعی','قواعد درست کار با بن‌ماری و شیکر رو بشناس.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> بن‌ماری دما رو ثابت نگه می‌داره و شیکر انکوباتور کشت رو تکون می‌ده تا اکسیژن بگیره. دما و تکان درست رو تنظیم کن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l1'&&W.sv&&W.wa&&W.wa.parentNode){if(W.fill)W.lvl=Math.min(1,W.lvl+dt*.5);var tgt=W.heat?W.set:25;var d=tgt-W.tw;W.tw+=Math.sign(d)*Math.min(Math.abs(d),dt*(W.heat?6:2));if(W.heat&&Math.abs(W.tw-W.set)<.3)W.stable+=dt;else W.stable=0;paintW()}else if(S.mode==='l2'&&W.te&&W.te.parentNode){W.tc+=(W.set-W.tc)*Math.min(1,dt*2);W.te.textContent=fa(Math.round(W.tc))+' °C';W.re.textContent=fa(W.rpm)+' rpm';W.run+=dt*W.rpm/60*6.28;var a=Math.sin(W.run)*Math.min(8,W.rpm/30);W.pl.setAttribute('transform','translate('+a.toFixed(1)+' 0)')}}};
}
LD.dev.wb=waterbath;

})();
