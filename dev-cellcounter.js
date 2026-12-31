(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function cellcounter(b){
 head(b,'شمارشگر سلول (نئوبار)');
 A.css('ccx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#b8446e}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#b8446e"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('cellcounter.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.cc=Math.max(save.cc,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 function fs(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 function cellsAt(g,list){list.forEach(function(c){var gg=E(g,'g',{'data-cell':c.id,'data-t':c.dead?'dead':'live','data-ex':c.ex?1:0,style:'cursor:pointer'});E(gg,'circle',{cx:c.x,cy:c.y,r:7,fill:c.dead?'#2a6fd0':'#f4f1e6',stroke:c.dead?'#123a7a':'#8a8a78','stroke-width':1.6});E(gg,'circle',{cx:c.x,cy:c.y,r:14,fill:'transparent'})})}
 /* ---- L1: mix and load ---- */
 var M1={n:0,mix:0,fill:0,hold:false,spd:20,svg:null,bar:null,lock:false};
 function l1(){clear();S.mode='l1';M1.n=0;r1()}
 function r1(){art.textContent='';body.textContent='';
  if(M1.n>=2){S.mode='none';showResult('<h2>لام رو درست پر کردی!</h2><p>سوسپانسیون رو با تریپان بلو یک به یک مخلوط کن، خوب پیپتاژ کن و فقط به اندازه‌ای که زیر لامل بره بریز؛ سرریز به شیار کنار، حجم رو خراب می‌کنه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}]);return}
  M1.mix=0;M1.fill=0;M1.hold=false;M1.lock=false;M1.spd=M1.n===0?22:34;
  mission.innerHTML='<b>سمت '+fa(M1.n+1)+' از ۲ لام:</b> اول سوسپانسیون سلولی و تریپان بلو رو با <b>۵ بار پیپتاژ</b> مخلوط کن (دکمهٔ «پیپتاژ»). بعد دکمهٔ «ریختن» رو نگه دار تا زیر لامل پر بشه و درست رو خط پر، رها کن. اگه بیشتر بریزی تو شیار سرریز می‌شه.';
  var sv=mksv(300,150);sv.id='ccS1';M1.svg=sv;E(sv,'rect',{x:0,y:0,width:300,height:150,fill:'#1d2b3a'});
  E(sv,'rect',{x:50,y:30,width:200,height:90,rx:6,fill:'#dfe6ec',stroke:'#14202e','stroke-width':4});
  E(sv,'rect',{x:80,y:46,width:140,height:58,fill:'#14202e'});M1.f=E(sv,'rect',{x:80,y:46,width:0,height:58,fill:'#3fa0e0',opacity:.8});
  E(sv,'rect',{x:80,y:46,width:140,height:58,fill:'none',stroke:'#fff','stroke-width':2,'stroke-dasharray':'4 3'});E(sv,'path',{d:'M212 40V110',stroke:'#6ce0a0','stroke-width':2});TX(sv,212,36,'خط پر',9,'#6ce0a0');
  M1.vt=TX(sv,150,142,'',10,'#ffd84a');art.appendChild(sv);
  var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr';
  var mx=el('button','pbtn','پیپتاژ (۰/۵)');mx.id='ccMix';mx.type='button';mx.style.minHeight='48px';mx.addEventListener('click',function(){if(S.mode!=='l1'||M1.mix>=5)return;M1.mix++;mx.textContent=M1.mix>=5?'مخلوط شد ✓':'پیپتاژ ('+fa(M1.mix)+'/۵)';A.beep(500+M1.mix*60,.05,'triangle')});
  var ld=el('button','pbtn','ریختن (نگه دار)');ld.id='ccLoad';ld.type='button';ld.style.minHeight='48px';
  ld.addEventListener('pointerdown',function(e){if(S.mode!=='l1'||M1.lock)return;if(M1.mix<5){mist('اول سلول‌ها رو خوب مخلوط کن؛ سلول‌ها ته لوله ته‌نشین می‌شن.');return}M1.hold=true;e.preventDefault()});
  ['pointerup','pointerleave','pointercancel'].forEach(function(ev){ld.addEventListener(ev,function(){if(!M1.hold)return;M1.hold=false;judge1()})});
  r.appendChild(mx);r.appendChild(ld);body.appendChild(r);prog(M1.n,2);hs.set('','')}
 function judge1(){if(M1.lock)return;var f=M1.fill;
  if(f>=92){M1.lock=true;A.beep(700,.1,'triangle');M1.n++;prog(M1.n,2);S.mode='wait';setTimeout(function(){S.mode='l1';r1()},800)}
  else if(f>0){mist('کم ریختی ('+fa(Math.round(f))+'٪)؛ زیر لامل هنوز جای خالی داره. حباب هوا هم می‌ندازه.');M1.fill=0;M1.f.setAttribute('width',0)}}
 function tk1(dt){if(!M1.hold||M1.lock)return;M1.fill+=M1.spd*dt;M1.f.setAttribute('width',Math.min(140,M1.fill*1.4));M1.svg.setAttribute('data-fill',M1.fill.toFixed(0));
  if(M1.fill>=104){M1.hold=false;mist('سرریز شد! مایع رفت تو شیار.');M1.fill=0;M1.f.setAttribute('width',0)}}
 /* ---- L2: count ---- */
 var K2={n:0,ans:0,hit:0,svg:null,bad:0};
 function l2(){clear();S.mode='l2';K2.n=0;r2()}
 function r2(){art.textContent='';body.textContent='';
  if(K2.n>=2){S.mode='none';showResult('<h2>درست شمردی!</h2><p>سلول‌های زنده بی‌رنگ و گرد، مرده‌ها آبی. قاعدهٔ مرز: سلول‌های روی خط بالا و چپ رو می‌شماری و روی خط پایین و راست رو نه.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}]);return}
  K2.hit=0;K2.bad=0;var list=[],id=0,live=0,x0=30,y0=20,W=240,H=140;
  var nl=14+Math.floor(Math.random()*8);
  for(var i=0;i<nl;i++){list.push({id:id++,x:x0+14+Math.random()*(W-28),y:y0+14+Math.random()*(H-28),dead:false,ex:false})}
  for(var i=0;i<3;i++){list.push({id:id++,x:x0+14+Math.random()*(W-28),y:y0+14+Math.random()*(H-28),dead:true,ex:false})}
  var ex=[[x0+W,y0+30+Math.random()*80],[x0+30+Math.random()*180,y0+H],[x0+W,y0+10+Math.random()*100]];
  ex.forEach(function(p){list.push({id:id++,x:p[0],y:p[1],dead:false,ex:true})});
  var inc=[[x0,y0+30+Math.random()*80],[x0+40+Math.random()*160,y0]];inc.forEach(function(p){list.push({id:id++,x:p[0],y:p[1],dead:false,ex:false})});
  K2.ans=list.filter(function(c){return !c.dead&&!c.ex}).length;
  mission.innerHTML='<b>مربع '+fa(K2.n+1)+' از ۲:</b> روی هر سلول <b>زنده</b> (سفید) بزن تا شمرده بشه. سلول‌های آبی مرده‌ان. سلول‌هایی که روی خط <b>پایین یا راست</b> مربع ان رو نشمار؛ ولی روی خط بالا و چپ رو بشمار. بعد «تموم شد» رو بزن.';
  var sv=mksv(300,180);sv.id='ccS2';K2.svg=sv;sv.setAttribute('data-ans',K2.ans);E(sv,'rect',{x:0,y:0,width:300,height:180,fill:'#2a3b4d'});
  E(sv,'rect',{x:x0,y:y0,width:W,height:H,fill:'#eef3ee'});E(sv,'path',{d:'M'+x0+' '+y0+'H'+(x0+W)+'M'+x0+' '+y0+'V'+(y0+H),fill:'none',stroke:'#14202e','stroke-width':3});E(sv,'path',{d:'M'+(x0+W)+' '+y0+'V'+(y0+H)+'H'+x0,fill:'none',stroke:'#d6453a','stroke-width':3,'stroke-dasharray':'6 4'});
  var g=E(sv,'g',{});cellsAt(g,list);
  g.querySelectorAll('[data-cell]').forEach(function(c){c.addEventListener('click',function(){if(S.mode!=='l2'||c.getAttribute('data-m'))return;
   if(c.getAttribute('data-t')==='dead'){mist('این سلول مرده‌ست (آبی)؛ شمرده نمی‌شه.');return}
   if(c.getAttribute('data-ex')==='1'){mist('این روی خط پایین یا راسته؛ نباید بشمریش.');return}
   c.setAttribute('data-m',1);c.firstChild.setAttribute('fill','#6ce0a0');K2.hit++;K2.cnt.textContent='شمرده: '+fa(K2.hit);A.beep(500+K2.hit*15,.04,'triangle')})});
  K2.cnt=TX(sv,150,172,'شمرده: ۰',11,'#ffd84a');art.appendChild(sv);
  var ok=el('button','btn go bigb','تموم شد');ok.id='ccDone';ok.type='button';ok.addEventListener('click',function(){if(S.mode!=='l2')return;
   if(K2.hit===K2.ans){A.beep(700,.1,'triangle');K2.n++;prog(K2.n,2);S.mode='wait';setTimeout(function(){S.mode='l2';r2()},800)}else mist('هنوز '+fa(K2.ans-K2.hit)+' سلول زنده نشمردی. دوباره دقیق نگاه کن.')});body.appendChild(ok);prog(K2.n,2);hs.set('','')}
 /* ---- L3: seed the right volume ---- */
 var Z3={n:0,V:0,cur:0,hold:false,svg:null,tg:0,lock:false};
 function l3(){clear();S.mode='l3';Z3.n=0;r3()}
 function r3(){art.textContent='';body.textContent='';
  if(Z3.n>=3){S.mode='none';finish(['سلول‌ها رو دقیق کاشتی!','غلظت = میانگین شمارش × ضریب رقت (۲) × ۱۰⁴ در میلی‌لیتر؛ بعد حجم لازم = تعداد هدف ÷ غلظت.']);return}
  var AV=[25,40,50,80][Math.floor(Math.random()*4)],NT=[1e5,2e5,3e5,4e5,5e5][Math.floor(Math.random()*5)];
  Z3.tg=NT/(AV*2e4)*1000;Z3.cur=0;Z3.hold=false;Z3.lock=false;
  mission.innerHTML='<b>کاشت '+fa(Z3.n+1)+' از ۳:</b> میانگین شمارش چهار مربع = <b>'+fa(AV)+'</b> سلول و رقت = ۲ (با تریپان بلو). می‌خوای <b>'+fs((NT/1e5).toFixed(0)+'×۱۰⁵')+'</b> سلول بکاری. چند میکرولیتر از سوسپانسیون لازمه؟<br>غلظت (سلول/mL) = میانگین × ۲ × ۱۰⁴. دکمهٔ «ریختن» رو نگه دار و روی حجم درست رها کن.';
  var sv=mksv(300,150);sv.id='ccS3';Z3.svg=sv;sv.setAttribute('data-tg',Z3.tg.toFixed(1));E(sv,'rect',{x:0,y:0,width:300,height:150,fill:'#1d2b3a'});
  E(sv,'rect',{x:110,y:30,width:80,height:90,rx:8,fill:'#bfe6f5',opacity:.35,stroke:'#14202e','stroke-width':3});Z3.lq=E(sv,'rect',{x:113,y:117,width:74,height:0,fill:'#f0b0c8',opacity:.85});
  Z3.tx=TX(sv,150,142,'۰ µL',14,'#ffd84a');art.appendChild(sv);
  var ld=el('button','btn go bigb','ریختن (نگه دار)');ld.id='ccPour';ld.type='button';
  ld.addEventListener('pointerdown',function(e){if(S.mode!=='l3'||Z3.lock)return;Z3.hold=true;e.preventDefault()});
  ['pointerup','pointerleave','pointercancel'].forEach(function(ev){ld.addEventListener(ev,function(){if(!Z3.hold)return;Z3.hold=false;judge3()})});body.appendChild(ld);prog(Z3.n,3);hs.set('','')}
 function judge3(){if(Z3.lock||Z3.cur<=0)return;if(Math.abs(Z3.cur-Z3.tg)<=Z3.tg*.1){Z3.lock=true;A.beep(700,.1,'triangle');Z3.n++;prog(Z3.n,3);S.mode='wait';setTimeout(function(){S.mode='l3';r3()},900)}
  else{mist((Z3.cur>Z3.tg?'زیاد':'کم')+' ریختی ('+fs(Math.round(Z3.cur))+' µL). حجم درست رو از غلظت حساب کن.');Z3.cur=0;Z3.lq.setAttribute('height',0);Z3.tx.textContent=fa(0)+' µL'}}
 function tk3(dt){if(!Z3.hold||Z3.lock)return;Z3.cur+=130*dt;Z3.lq.setAttribute('height',Math.min(80,Z3.cur/1300*80*1.6));Z3.lq.setAttribute('y',117-Math.min(80,Z3.cur/1300*80*1.6));Z3.tx.textContent=fs(Math.round(Z3.cur))+' µL';Z3.svg.setAttribute('data-cur',Z3.cur.toFixed(0));if(Z3.cur>1500){Z3.hold=false;judge3()}}
 INTRO=[['۱. مخلوط و پر کردن','با تریپان بلو مخلوط کن و لام رو به اندازه پر کن.',l1],['۲. شمارش','سلول‌های زندهٔ داخل مربع رو با قاعدهٔ مرز بشمار.',l2],['۳. کاشت','از روی شمارش حجم لازم رو حساب کن و بریز.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> لام نئوبار سلول‌ها رو زیر میکروسکوپ می‌شماره. سلول‌ها رو با تریپان بلو مخلوط کن، لام رو پر کن، بشمار و حجم کاشت رو حساب کن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l1'){tk1(dt)}if(S.mode==='l3'){tk3(dt)}}};
}
LD.dev.cc=cellcounter;

})();
