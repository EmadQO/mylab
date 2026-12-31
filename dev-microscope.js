(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function mic(b){
 head(b,'میکروسکوپ');
 A.css('mi','.misv{width:100%;display:block;background:#14202e;border:4px solid #14202e;touch-action:none}.mictl{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.mictl input{flex:1;accent-color:#8a4fc7;min-width:0;height:28px}.micb{margin:12px 16px 0;width:calc(100% - 32px);height:56px;font-size:19px}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#8a4fc7"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('microscope.html'));
 var S={lv:0,mist:0,mode:'none'};
 function setHud(){hud.querySelector('.lvn').textContent='مرحلهٔ '+fa(S.lv+1)+' از ۳';hud.querySelector('.bsm').textContent='خطا: '+fa(S.mist)}
 function mist(m){S.mist++;setHud();toast(m);art.classList.remove('hit');void art.offsetWidth;art.classList.add('hit');A.beep(120,.25,'sawtooth')}
 function clear(){art.textContent='';body.textContent='';mtP.hidden=true;S.mode='none'}
 function prog(n,t){mtP.hidden=false;mtP.querySelector('i').style.width=Math.round(n/t*100)+'%';mtP.querySelector('b').textContent=fa(n)+'/'+fa(t)}
 function E(p,t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
 function mksv(vb){var s=E(null,'svg',{viewBox:vb||'0 0 300 200',class:'misv'});s.setAttribute('direction','ltr');return s}
 function cell(g,x,y,r,dead,two){var c=E(g,'g',{transform:'translate('+x+','+y+')'});E(c,'circle',{r:r,fill:dead?'#6f9ee0':'#e8a2b8',stroke:dead?'#2d4f9a':'#a8486a','stroke-width':2});
  if(two){E(c,'circle',{cx:-r*.35,r:r*.28,fill:'#8a2d4d'});E(c,'circle',{cx:r*.35,r:r*.28,fill:'#8a2d4d'})}else E(c,'circle',{r:r*.3,fill:dead?'#2d4f9a':'#8a2d4d'});return c}
 function rnd(a,b){return a+Math.random()*(b-a)}
 /* L1 focus */
 var F={r:0,opt:0,tol:8,v:50,ob:[4,10,40]};var TOL=[12,7,4];
 function l1(){clear();S.mode='l1';F.r=0;f1()}
 function f1(){
  art.textContent='';body.textContent='';
  F.opt=Math.round(rnd(15,85));F.tol=TOL[F.r];F.v=Math.round(F.opt<50?rnd(70,95):rnd(5,30));
  mission.innerHTML='<b>فوکوس ('+fa(F.r+1)+' از ۳):</b> عدسی '+fa(F.ob[F.r])+'× است. با پیچ ریز تصویر رو تیز کن و «تأیید» رو بزن. هر چی بزرگ‌نمایی بیشتر، جای فوکوس باریک‌تره.';
  var sv=mksv();E(sv,'defs',{}).innerHTML='<filter id="mb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur id="mbg" stdDeviation="0"/></filter><clipPath id="mcl"><circle cx="150" cy="100" r="92"/></clipPath>';
  E(sv,'circle',{cx:150,cy:100,r:96,fill:'#0b1420'});var g=E(sv,'g',{'clip-path':'url(#mcl)'});E(g,'rect',{x:50,y:0,width:200,height:200,fill:'#fdf6d8'});var cg=E(g,'g',{filter:'url(#mb)'});
  for(var i=0;i<16;i++){var a=i*2.4,rr=14+((i*29)%70);cell(cg,150+Math.cos(a)*rr,100+Math.sin(a)*rr,8+(i%3)*3,i%5===0,false)}
  art.appendChild(sv);F.sv=sv;
  var c=el('div','mictl','<span>فوکوس</span><input id="miF" type="range" min="0" max="100" step="1" value="'+F.v+'">');body.appendChild(c);
  var sl=c.querySelector('input');sl.addEventListener('input',function(){F.v=+sl.value;blur1()});
  var bt=el('button','btn go micb','تأیید');bt.type='button';body.appendChild(bt);bt.addEventListener('click',ok1);
  blur1();prog(F.r,3);hs.set('','پیچ ریز رو آروم حرکت بده.');
 }
 function blur1(){var d=Math.abs(F.v-F.opt);var s=d<=F.tol*.4?0:(d-F.tol*.4)*.28;document.getElementById('mbg').setAttribute('stdDeviation',s.toFixed(2))}
 function ok1(){
  if(S.mode!=='l1')return;
  if(Math.abs(F.v-F.opt)<=F.tol){A.beep(660,.1,'triangle');F.r++;prog(F.r,3);
   if(F.r>=3){S.mode='none';setTimeout(function(){showResult('<h2>تصویر تیزه!</h2><p>با بزرگ‌نمایی بیشتر، فقط با پیچ ریز فوکوس می‌کنی چون محدودهٔ فوکوس خیلی باریک می‌شه. پیچ درشت با ۴۰× لام رو می‌شکنه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},300)}else{hs.set('good','تیز شد!');setTimeout(f1,500)}}
  else mist('هنوز تاره! فوکوس رو دقیق‌تر کن.');
 }
 /* L2 count */
 var Q={n:0,live:0,left:0,time:0,round:0,tt:0};
 function l2(){clear();S.mode='l2';Q.round=0;q2()}
 function q2(){S.mode='l2';
  art.textContent='';body.textContent='';
  mission.innerHTML='<b>شمارش سلول ('+fa(Q.round+1)+' از ۲):</b> رنگ تریپان بلو زده شده. سلول‌های مرده آبی‌ان و زنده‌ها صورتی. فقط سلول‌های زنده رو لمس کن تا شمرده بشن، قبل از تموم شدن زمان.';
  var sv=mksv();E(sv,'rect',{x:0,y:0,width:300,height:200,fill:'#fdf6d8'});
  for(var i=1;i<6;i++){E(sv,'line',{x1:i*50,y1:0,x2:i*50,y2:200,stroke:'#b8a96a','stroke-width':1});}for(var j=1;j<4;j++)E(sv,'line',{x1:0,y1:j*50,x2:300,y2:j*50,stroke:'#b8a96a','stroke-width':1});
  var nl=9+Q.round*3,nd=4+Q.round*2,pts=[];
  function pos(){for(var t=0;t<200;t++){var x=rnd(20,280),y=rnd(20,180),ok=true;pts.forEach(function(p){if(Math.hypot(p[0]-x,p[1]-y)<30)ok=false});if(ok){pts.push([x,y]);return [x,y]}}return [rnd(20,280),rnd(20,180)]}
  Q.live=nl;Q.left=nl;Q.time=Q.round?20:26;Q.tt=0;
  for(var k=0;k<nl+nd;k++){(function(dead){var p=pos();var c=cell(sv,p[0],p[1],10,dead,false);c.style.cursor='pointer';c.setAttribute('data-d',dead?'1':'0');c.setAttribute('class','mcell');
   c.addEventListener('click',function(){if(S.mode!=='l2'||c.getAttribute('data-x'))return;
    if(dead){mist('این سلول مرده‌ست (آبی)!')}else{c.setAttribute('data-x','1');c.setAttribute('opacity',.2);Q.left--;A.beep(700,.05,'triangle');prog(nl-Q.left,nl);hs.set('good','شمرده شد: '+fa(nl-Q.left)+' از '+fa(nl));
     if(Q.left<=0){S.mode='none';Q.round++;if(Q.round>=2)setTimeout(function(){showResult('<h2>همه رو شمردی!</h2><p>رنگ تریپان بلو فقط تو سلول‌های مرده نفوذ می‌کنه. درصد زنده بودن = زنده‌ها تقسیم بر کل ضربدر ۱۰۰.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},350);else setTimeout(q2,600)}}})})(k>=nl)}
  art.appendChild(sv);var tm=el('div','mission','');tm.style.textAlign='center';tm.textContent='';body.appendChild(tm);Q.tm=tm;prog(0,nl);hs.set('','فقط صورتی‌ها!');
 }
 function tick2(dt){Q.tt+=dt;var r=Math.ceil(Q.time-Q.tt);Q.tm.textContent='زمان: '+fa(Math.max(0,r))+' ثانیه';
  if(Q.tt>=Q.time){S.mode='none';mist('زمان تموم شد. دوباره شمارش کن.');setTimeout(function(){S.mode='l2';q2()},700)}}
 /* L3 find */
 var P={n:0,vx:0,vy:0};
 function l3(){clear();S.mode='l3';P.n=0;p3()}
 function p3(){S.mode='l3';
  art.textContent='';body.textContent='';
  mission.innerHTML='<b>پیدا کردن ('+fa(P.n+1)+' از ۳):</b> صفحه رو با کشیدن حرکت بده (مثل جابه‌جا کردن لام). سلولی رو پیدا کن که <b>دو هسته</b> داره و لمسش کن.';
  var W=700,Hh=480,sv=mksv('0 0 300 200');var g=E(sv,'g',{});E(sv,'rect',{x:0,y:0,width:300,height:200,fill:'none'});
  var bg=E(g,'rect',{x:0,y:0,width:W,height:Hh,fill:'#fdf6d8'});
  var cnt=26+P.n*10,pts=[],T=Math.floor(rnd(0,cnt));
  for(var i=0;i<cnt;i++){var x,y,ok,t=0;do{ok=true;x=rnd(25,W-25);y=rnd(25,Hh-25);pts.forEach(function(p){if(Math.hypot(p[0]-x,p[1]-y)<34)ok=false});t++}while(!ok&&t<200);pts.push([x,y]);
   var c=cell(g,x,y,11,i%6===0,i===T);c.style.cursor='pointer';c.setAttribute('data-t',i===T?'1':'0');(function(c,isT){c.addEventListener('click',function(){if(P.moved>6||S.mode!=='l3')return;
    if(isT){S.mode='none';A.beep(700,.1,'triangle');P.n++;prog(P.n,3);hs.set('good','پیداش کردی!');if(P.n>=3)setTimeout(finish,400);else setTimeout(function(){S.mode='l3';p3()},600)}else mist('این یه هستهٔ بیشتر ندارد. دنبال دو هسته بگرد.')})})(c,i===T)}
  P.vx=Math.round(rnd(0,W-300));P.vy=Math.round(rnd(0,Hh-200));P.W=W;P.H=Hh;P.g=g;P.sv=sv;P.moved=0;
  g.setAttribute('transform','translate('+(-P.vx)+','+(-P.vy)+')');
  var dn=false,sx=0,sy=0,ox=0,oy=0;
  sv.addEventListener('pointerdown',function(e){dn=true;P.moved=0;sx=e.clientX;sy=e.clientY;ox=P.vx;oy=P.vy});
  sv.addEventListener('pointermove',function(e){if(!dn)return;var r=sv.getBoundingClientRect(),k=300/r.width;var dx=(e.clientX-sx),dy=(e.clientY-sy);P.moved=Math.max(P.moved,Math.hypot(dx,dy));P.vx=clamp(ox-dx*k,0,W-300);P.vy=clamp(oy-dy*k,0,Hh-200);g.setAttribute('transform','translate('+(-P.vx)+','+(-P.vy)+')')});
  window.addEventListener('pointerup',function(){dn=false;setTimeout(function(){P.moved=0},0)});
  art.appendChild(sv);prog(P.n,3);hs.set('','صفحه بزرگ‌تر از قابه. بکش!');
 }
 function finish(){var st=S.mist<=2?3:(S.mist<=5?2:1);save.mi=Math.max(save.mi,st);persist(S.mist);updStars();
  showResult('<h2>ماهر شدی!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. فوکوس دقیق، شمارش درست سلول‌های زنده و گشتن منظم تو لام، سه مهارت اصلی کار با میکروسکوپ‌ان.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}
 var INTRO=[['۱. فوکوس','تصویر تار رو با پیچ ریز تیز کن.',l1],['۲. شمارش سلول','فقط سلول‌های زنده رو بشمار.',l2],['۳. پیدا کردن','تو یه میدان بزرگ سلول خاص رو پیدا کن.',l3]];
 function intro(k){S.lv=k;setHud();S.mode='none';var I=INTRO[k];showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> میکروسکوپ رو درست استفاده کن: فوکوس، شمارش و گشتن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l2')tick2(dt)}};
}
LD.dev.mi=mic;

})();
