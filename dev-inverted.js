(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function inverted(b){
 head(b,'میکروسکوپ وارونه');
 A.css('ivx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#3d7a8a}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#3d7a8a"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('inverted.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.iv=Math.max(save.iv,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 function fs(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 function cells(g,n,seed,spread){var rs=seed;function rnd(){rs=(rs*9301+49297)%233280;return rs/233280}
  for(var i=0;i<n;i++){var x=20+rnd()*260,y=20+rnd()*140,a=rnd()*180,l=10+rnd()*10;var e=E(g,'ellipse',{cx:x,cy:y,rx:l,ry:3.2+rnd()*2,fill:'#b8c8b0',opacity:.9,stroke:'#6d8a66','stroke-width':1.2,transform:'rotate('+a.toFixed(0)+' '+x.toFixed(0)+' '+y.toFixed(0)+')'});E(g,'circle',{cx:x,cy:y,r:2,fill:'#6d8a66'})}}
 /* ---- L1: procedure + focus ---- */
 var V={st:0,flip:false,placed:false,obj:0,f:0,tf:0,lamp:false};
 function l1(){clear();S.mode='l1';V.st=0;V.flip=false;V.placed=false;V.obj=0;V.lamp=false;V.tf=20+Math.floor(Math.random()*60);V.f=Math.random()<.5?5:95;art.textContent='';body.textContent='';
  mission.innerHTML='<b>راه‌اندازی میکروسکوپ اینورت:</b> این میکروسکوپ <b>از زیر</b> نگاه می‌کنه چون سلول‌ها ته فلاسک چسبیدن. به ترتیب: ۱) لامپ ۲) فلاسک رو با سلول‌ها رو به <b>پایین</b> بذار ۳) عدسی ×۴ ۴) فوکوس.';
  var sv=mksv(300,200);sv.id='ivS1';sv.setAttribute('data-target',V.tf);art.appendChild(sv);draw1();
  var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr';
  [['ivLamp','روشن کردن لامپ',function(){if(V.st!==0){mist('لامپ رو اول از همه روشن کن.');return}V.lamp=true;V.st=1;ok1()}],
   ['ivFlip','برگردوندن فلاسک',function(){if(V.placed)return;V.flip=!V.flip;draw1()}],
   ['ivPlace','گذاشتن فلاسک روی استیج',function(){if(V.st!==1){mist(V.st===0?'اول لامپ رو روشن کن.':'فلاسک قبلاً گذاشته شده.');return}if(!V.flip){mist('سلول‌ها رو به بالا گذاشتی! عدسی از زیر نگاه می‌کنه، سلول‌ها باید پایین باشن.');return}V.placed=true;V.st=2;ok1()}],
   ['iv4','عدسی ×۴',function(){if(V.st!==2){mist('اول فلاسک رو درست بذار.');return}V.obj=4;V.st=3;ok1()}],
   ['iv40','عدسی ×۴۰',function(){if(V.st!==2){mist('اول فلاسک رو درست بذار.');return}mist('با ×۴۰ شروع نکن؛ میدان دید خیلی کوچیکه و فوکوس رو گم می‌کنی. از ×۴ شروع کن.')}]].forEach(function(b){var bt=el('button','pbtn',b[1]);bt.id=b[0];bt.type='button';bt.style.minHeight='44px';bt.addEventListener('click',function(){if(S.mode==='l1')b[2]()});r.appendChild(bt)});body.appendChild(r);
  var w=el('div','','');w.style.cssText='text-align:center;margin:8px 0';var sl=el('input','','');sl.type='range';sl.id='ivF';sl.min=0;sl.max=100;sl.value=V.f;sl.style.width='90%';sl.addEventListener('input',function(){V.f=+sl.value;blur1()});w.appendChild(sl);body.appendChild(w);
  var okb=el('button','btn go bigb','تصویر شفافه');okb.id='ivOK';okb.type='button';okb.addEventListener('click',function(){if(S.mode!=='l1')return;if(V.st!==3){mist('هنوز مراحل قبلی تموم نشده.');return}
   if(Math.abs(V.f-V.tf)<=5){A.beep(700,.1,'triangle');prog(4,4);S.mode='none';setTimeout(function(){showResult('<h2>میکروسکوپ آماده‌ست!</h2><p>لامپ، فلاسک با سلول‌های پایین، عدسی کم‌بزرگ‌نمایی و بعد فوکوس؛ ترتیب کار با میکروسکوپ اینورت.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},300)}else mist('هنوز تصویر تار شده. فوکوس رو آروم تنظیم کن.')});body.appendChild(okb);prog(0,4);hs.set('','')}
 function ok1(){A.beep(650,.06,'triangle');prog(V.st,4);draw1()}
 function draw1(){var sv=document.getElementById('ivS1');if(!sv)return;sv.textContent='';E(sv,'rect',{x:0,y:0,width:300,height:200,fill:'#1d2b3a'});
  E(sv,'rect',{x:20,y:176,width:150,height:12,fill:'#14202e'});E(sv,'rect',{x:40,y:20,width:14,height:156,fill:'#c4ccd4',stroke:'#14202e','stroke-width':3});E(sv,'rect',{x:40,y:20,width:70,height:10,fill:'#c4ccd4',stroke:'#14202e','stroke-width':3});
  E(sv,'circle',{cx:100,cy:42,r:7,fill:V.lamp?'#ffd84a':'#5a6a7a',stroke:'#14202e','stroke-width':2});if(V.lamp)E(sv,'path',{d:'M100 49V110',stroke:'#ffd84a',opacity:.4,'stroke-width':10});
  E(sv,'rect',{x:60,y:132,width:90,height:6,fill:'#9aa7b3',stroke:'#14202e','stroke-width':2});
  E(sv,'rect',{x:92,y:150,width:16,height:26,fill:'#2b3a4a',stroke:'#14202e','stroke-width':2});TX(sv,100,168,V.obj?('×'+fa(V.obj)):'',9,'#fff');
  var fy=V.placed?100:70,g=E(sv,'g',{});E(g,'rect',{x:66,y:fy,width:68,height:30,rx:4,fill:'#bfe6f5',opacity:.5,stroke:'#14202e','stroke-width':2});
  var cy=V.flip?fy+26:fy+4;for(var i=0;i<6;i++)E(g,'ellipse',{cx:74+i*10,cy:cy,rx:4,ry:2,fill:'#3fbf6c'});TX(sv,100,fy-4,V.flip?'سلول‌ها پایین ↓':'سلول‌ها بالا ↑',9,'#fff');
  var vw=E(sv,'g',{id:'ivV'});E(vw,'circle',{cx:230,cy:100,r:58,fill:'#e9f0ea',stroke:'#14202e','stroke-width':4});var cg=E(vw,'g',{'clip-path':'url(#ivclip)'});
  var defs=E(sv,'defs',{});var cp=E(defs,'clipPath',{id:'ivclip'});E(cp,'circle',{cx:230,cy:100,r:56,});
  var fl=E(defs,'filter',{id:'ivbl'});V.bl=E(fl,'feGaussianBlur',{stdDeviation:0});
  var ig=E(sv,'g',{'clip-path':'url(#ivclip)',filter:'url(#ivbl)',transform:'translate(142 25) scale(.55)',opacity:V.st===3?1:(V.lamp?.25:0)});cells(ig,30,7,1);blur1()}
 function blur1(){if(V.bl)V.bl.setAttribute('stdDeviation',(Math.abs(V.f-V.tf)/6).toFixed(1))}
 /* ---- L2: phase ring alignment ---- */
 var Ph={n:0,dx:0,dy:0,r:50,drag:false,svg:null};
 var OB=[['×۱۰',46],['×۲۰',38],['×۴۰',30]];
 function l2(){clear();S.mode='l2';Ph.n=0;r2()}
 function r2(){art.textContent='';body.textContent='';
  if(Ph.n>=3){S.mode='none';finish(['فاز کنتراست رو تنظیم کردی!','حلقهٔ فاز عدسی باید دقیقاً روی حلقهٔ نوری کندانسور بیفته؛ با هر عدسی جدید دوباره هم‌محورش کن.']);return}
  Ph.r=OB[Ph.n][1];var a=Math.random()*6.28,d=16+Math.random()*10;Ph.dx=Math.cos(a)*d;Ph.dy=Math.sin(a)*d;
  mission.innerHTML='<b>عدسی '+OB[Ph.n][0]+' ('+fa(Ph.n+1)+' از ۳):</b> سلول‌ها بی‌رنگن و تو نور عادی نامرئی‌ان. حلقهٔ تیرهٔ فاز (دایرهٔ سبز) رو بکش تا دقیقاً روی حلقهٔ نورانی (زرد) بیفته. بعد «تأیید» رو بزن.';
  var sv=mksv(300,200);sv.id='ivS2';Ph.svg=sv;sv.style.touchAction='none';E(sv,'rect',{x:0,y:0,width:300,height:200,fill:'#101a24'});
  E(sv,'circle',{cx:90,cy:100,r:Ph.r*.9,fill:'none',stroke:'#ffd84a','stroke-width':8,opacity:.9});
  Ph.ring=E(sv,'circle',{cx:90+Ph.dx,cy:100+Ph.dy,r:Ph.r*.9,fill:'none',stroke:'#3fbf6c','stroke-width':6,'data-ring':1,style:'cursor:grab'});
  E(sv,'circle',{cx:225,cy:100,r:60,fill:'#e9f0ea',stroke:'#14202e','stroke-width':4});  Ph.vw=E(sv,'rect',{x:165,y:40,width:120,height:120,rx:60,fill:'#e9f0ea'});
  var ig=E(sv,'g',{transform:'translate(167 45) scale(.4)',opacity:.1});Ph.img=ig;cells(ig,30,11+Ph.n,1);
  Ph.lab=TX(sv,225,185,'',11,'#fff');Ph.lab.setAttribute('direction','rtl');art.appendChild(sv);Ph.upd();
  var P=function(e){var pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(sv.getScreenCTM().inverse())};
  sv.addEventListener('pointerdown',function(e){if(S.mode!=='l2'||e.target.getAttribute('data-ring')!=='1')return;var q=P(e);Ph.gx=q.x-90-Ph.dx;Ph.gy=q.y-100-Ph.dy;Ph.drag=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  sv.addEventListener('pointermove',function(e){if(!Ph.drag)return;var p=P(e);Ph.dx=Math.max(-40,Math.min(40,p.x-Ph.gx-90));Ph.dy=Math.max(-40,Math.min(40,p.y-Ph.gy-100));Ph.upd()});
  sv.addEventListener('pointerup',function(){Ph.drag=false});sv.addEventListener('pointercancel',function(){Ph.drag=false});
  var ok=el('button','btn go bigb','تأیید هم‌محوری');ok.id='ivOK2';ok.type='button';ok.addEventListener('click',function(){if(S.mode!=='l2')return;if(Math.hypot(Ph.dx,Ph.dy)<=4){A.beep(700,.1,'triangle');Ph.n++;prog(Ph.n,3);S.mode='wait';setTimeout(function(){S.mode='l2';r2()},800)}else mist('هنوز حلقه‌ها هم‌محور نیستن. تصویر سلول‌ها هنوز کم‌رنگه.')});body.appendChild(ok);prog(Ph.n,3);hs.set('','هر چی حلقه‌ها نزدیک‌تر، تصویر کنتراست بیشتر')}
 Ph.upd=function(){Ph.ring.setAttribute('cx',90+Ph.dx);Ph.ring.setAttribute('cy',100+Ph.dy);var d=Math.hypot(Ph.dx,Ph.dy);Ph.svg.setAttribute('data-d',d.toFixed(1));var c=Math.max(0,1-d/30);Ph.img.setAttribute('opacity',(.1+.9*c).toFixed(2));Ph.lab.textContent='کنتراست: '+fa(Math.round(c*100))+'٪'};
 /* ---- L3: scan flask ---- */
 var Fk={n:0,x:1,y:1,seen:{},cont:null,kind:0};
 function l3(){clear();S.mode='l3';Fk.n=0;r3()}
 function r3(){art.textContent='';body.textContent='';
  if(Fk.n>=3){S.mode='none';finish(['بازرسی کشت رو کامل انجام دادی!','قبل از تأیید سلامت فلاسک، همهٔ میدان‌ها رو بگرد؛ آلودگی ممکنه فقط یه گوشه باشه.']);return}
  Fk.x=0;Fk.y=0;Fk.seen={'0-0':1};Fk.cont=(Fk.n===1)?null:[Math.floor(Math.random()*3),Math.floor(Math.random()*3)];if(Fk.cont&&Fk.cont[0]===0&&Fk.cont[1]===0)Fk.cont=[2,1];
  mission.innerHTML='<b>فلاسک '+fa(Fk.n+1)+' از ۳:</b> با فلش‌ها استیج رو حرکت بده و همهٔ ۹ میدان رو ببین. اگه ذرات ریز متحرک یا رشتهٔ کدر (آلودگی) دیدی «آلودگی دارم» رو بزن. اگه تمیزه، بعد از دیدن همهٔ میدان‌ها «تمیزه» رو بزن.';
  var sv=mksv(300,180);sv.id='ivS3';art.appendChild(sv);drawF();
  var g=el('div','pbs','');g.style.gridTemplateColumns='1fr 1fr 1fr 1fr';[['ivUp','▲',0,-1],['ivDn','▼',0,1],['ivLf','◀',-1,0],['ivRt','▶',1,0]].forEach(function(b){var bt=el('button','pbtn',b[1]);bt.id=b[0];bt.type='button';bt.style.minHeight='46px';bt.addEventListener('click',function(){if(S.mode!=='l3')return;var nx=Fk.x+b[2],ny=Fk.y+b[3];if(nx<0||nx>2||ny<0||ny>2)return;Fk.x=nx;Fk.y=ny;Fk.seen[nx+'-'+ny]=1;drawF()});g.appendChild(bt)});body.appendChild(g);
  var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr';
  var f=el('button','pbtn','آلودگی دارم');f.id='ivFound';f.type='button';f.style.minHeight='46px';f.addEventListener('click',function(){if(S.mode!=='l3')return;if(Fk.cont&&Fk.cont[0]===Fk.x&&Fk.cont[1]===Fk.y)next3();else mist('تو این میدان آلودگی نمی‌بینم.')});
  var c=el('button','pbtn','تمیزه');c.id='ivClean';c.type='button';c.style.minHeight='46px';c.addEventListener('click',function(){if(S.mode!=='l3')return;if(Object.keys(Fk.seen).length<9){mist('هنوز همهٔ میدان‌ها رو ندیدی.');return}if(Fk.cont){mist('این فلاسک یه جاش آلودگی داره! دوباره بگرد.');return}next3()});r.appendChild(f);r.appendChild(c);body.appendChild(r);prog(Fk.n,3);hs.set('','')}
 function next3(){A.beep(700,.1,'triangle');Fk.n++;prog(Fk.n,3);S.mode='wait';setTimeout(function(){S.mode='l3';r3()},700)}
 function drawF(){var sv=document.getElementById('ivS3');sv.textContent='';var has=Fk.cont&&Fk.cont[0]===Fk.x&&Fk.cont[1]===Fk.y;sv.setAttribute('data-cont',has?1:0);sv.setAttribute('data-pos',Fk.x+'-'+Fk.y);sv.setAttribute('data-seen',Object.keys(Fk.seen).length);
  E(sv,'rect',{x:0,y:0,width:300,height:180,fill:'#e9f0ea'});var cg=E(sv,'g',{});cells(cg,22,3+Fk.x*5+Fk.y*17+Fk.n*31,1);
  if(has){var rs=Fk.n+5;for(var i=0;i<60;i++){rs=(rs*9301+49297)%233280;var x=rs/233280*300;rs=(rs*9301+49297)%233280;var y=rs/233280*180;E(sv,'circle',{cx:x,cy:y,r:1.6,fill:'#5a3a1a'})}E(sv,'rect',{x:0,y:0,width:300,height:180,fill:'#d8c27a',opacity:.25})}
  var mm=E(sv,'g',{transform:'translate(240 126)'});E(mm,'rect',{x:-2,y:-2,width:54,height:54,fill:'#14202e',opacity:.7});for(var a=0;a<3;a++)for(var b=0;b<3;b++)E(mm,'rect',{x:a*18,y:b*18,width:16,height:16,fill:(a===Fk.x&&b===Fk.y)?'#ffd84a':(Fk.seen[a+'-'+b]?'#3fbf6c':'#4a5a6a')})}
 INTRO=[['۱. راه‌اندازی','لامپ، فلاسک، عدسی و فوکوس رو به ترتیب درست انجام بده.',l1],['۲. فاز کنتراست','حلقه‌های فاز رو هم‌محور کن تا سلول‌های شفاف دیده بشن.',l2],['۳. بازرسی فلاسک','کل فلاسک رو بگرد و آلودگی رو پیدا کن.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> میکروسکوپ وارونه از زیر فلاسک کشت سلول رو نگاه می‌کنه. راه‌اندازیش کن، فاز کنتراست رو تنظیم کن و فلاسک رو بازرسی کن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){}};
}
LD.dev.iv=inverted;

})();
