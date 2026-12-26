(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function pipette(b){
 head(b,'میکروپیپت');
 A.css('mp','.mpsv{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:manipulation}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.mpctl{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.mpctl input{flex:1;accent-color:#8a9a24;min-width:0;height:28px}.mpctl b{width:60px;text-align:left;flex:none}.mpb{margin:12px 16px 0;width:calc(100% - 32px);height:54px;font-size:18px}.mpq{margin:8px 16px 0;font-weight:800;font-size:14.5px;line-height:1.8}.pbs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:10px 4px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 14px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11.5px}.pbs .pbtn.sel{background:#e3ee8e;transform:translateY(2px);box-shadow:0 1px 0 #14202e}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#8a9a24"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('micropipette.html'));
 var S={lv:0,mist:0,mode:'none'};
 function setHud(){hud.querySelector('.lvn').textContent='مرحلهٔ '+fa(S.lv+1)+' از ۳';hud.querySelector('.bsm').textContent='خطا: '+fa(S.mist)}
 function mist(m){S.mist++;setHud();toast(m);art.classList.remove('hit');void art.offsetWidth;art.classList.add('hit');A.beep(120,.25,'sawtooth')}
 function clear(){art.textContent='';body.textContent='';mtP.hidden=true;S.mode='none'}
 function prog(n,t){mtP.hidden=false;mtP.querySelector('i').style.width=Math.round(n/t*100)+'%';mtP.querySelector('b').textContent=fa(n)+'/'+fa(t)}
 function E(p,t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
 function mksv(h){var s=E(null,'svg',{viewBox:'0 0 300 '+(h||200),class:'mpsv'});s.setAttribute('direction','ltr');return s}
 function TX(p,x,y,t,sz,fill,anc){var e=E(p,'text',{x:x,y:y,'font-size':sz||11,fill:fill||'#fff','text-anchor':anc||'middle','font-family':'Vazirmatn,Tahoma,sans-serif'});e.textContent=t;return e}
 function pick(a){return a[Math.floor(Math.random()*a.length)]}
 /* ---------- L1: read the dial ---------- */
 var D={n:0,list:[]};
 function l1(){clear();S.mode='l1';D.n=0;D.list=[];var ty=['P1000','P200','P20','P1000','P20'];ty.sort(function(){return Math.random()-.5});ty.forEach(function(t){D.list.push(mk1(t))});q1()}
 function mk1(t){
  var d1,d2,d3,val;
  if(t==='P1000'){d1=pick([0,0,1]);d2=d1?0:Math.floor(Math.random()*10);d3=d1?0:Math.floor(Math.random()*10);if(!d1&&d2===0&&d3===0)d3=5;val=(d1*100+d2*10+d3)*10}
  else if(t==='P200'){d1=pick([0,1]);d2=Math.floor(Math.random()*10);d3=Math.floor(Math.random()*10);if(d1===1&&d2>0)d2=0;if(!d1&&!d2)d2=pick([3,4,8]);val=d1*100+d2*10+d3}
  else{d1=pick([0,1]);d2=Math.floor(Math.random()*10);d3=Math.floor(Math.random()*10);if(d1===1&&(d2>0||d3>0)){d2=0;d3=0}if(!d1&&!d2)d2=pick([3,7]);val=(d1*100+d2*10+d3)/10}
  var f=function(v){return v%1?String(v):String(v)};
  var ans=val,wrong1=t==='P20'?val*10:val/10,wrong2=t==='P1000'?val/10:val*10;if(wrong2===wrong1)wrong2=val*2;
  return {t:t,d:[d1,d2,d3],ans:val,opts:[val,wrong1,wrong2]}}
 function fmt(v){return fa(String(v).replace('.','٫'))+' µL'}
 function q1(){
  art.textContent='';body.textContent='';
  if(D.n>=D.list.length){S.mode='none';setTimeout(function(){showResult('<h2>عددها رو درست خوندی!</h2><p>P1000: عدد سه‌رقمی ضربدر ۱۰ میکرولیتره. P200: همون عدد میکرولیتره. P20: رقم آخر (قرمز) اعشاره. قبل از کشیدن، همیشه عدد رو یه بار دیگه چک کن.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},300);return}
  var q=D.list[D.n];
  mission.innerHTML='<b>خواندن عدد ('+fa(D.n+1)+' از '+fa(D.list.length)+'):</b> عددهای پنجرهٔ پیپت رو بخون و حجم رو پیدا کن. <br>P1000: عدد سه‌رقمی × ۱۰ µL | P200: همون عدد µL | P20: رقم آخر (قرمز) اعشار.';
  var sv=mksv(170);E(sv,'rect',{x:100,y:6,width:100,height:158,rx:12,fill:'#c5d44e',stroke:'#14202e','stroke-width':4});
  TX(sv,150,28,q.t,16,'#14202e').setAttribute('font-weight',800);
  E(sv,'rect',{x:118,y:44,width:64,height:84,rx:6,fill:'#14202e'});
  [0,1,2].forEach(function(i){E(sv,'rect',{x:122,y:48+i*26,width:56,height:24,rx:3,fill:'#f6f6f0'});var red=q.t==='P20'&&i===2;TX(sv,150,67+i*26,String(q.d[i]),20,red?'#d6453a':'#14202e').setAttribute('font-weight',800)});
  E(sv,'rect',{x:140,y:134,width:20,height:24,fill:'#e8e8f0',stroke:'#14202e','stroke-width':2});
  art.appendChild(sv);
  var os=q.opts.slice().sort(function(){return Math.random()-.5});
  os.forEach(function(o){var bt=el('button','pop',fmt(o));bt.type='button';bt.setAttribute('data-ok',o===q.ans?'1':'0');
   bt.addEventListener('click',function(){if(S.mode!=='l1')return;if(o===q.ans){bt.classList.add('ok');A.beep(700,.1,'triangle');D.n++;prog(D.n,D.list.length);setTimeout(q1,600)}else{bt.classList.add('bad');bt.disabled=true;mist('اشتباهه. نوع پیپت ('+q.t+') قاعدهٔ خوندن رو مشخص می‌کنه.')}});body.appendChild(bt)});
  prog(D.n,D.list.length);hs.set('','سؤال '+fa(D.n+1)+' از '+fa(D.list.length));
 }
 /* ---------- L2: draw and dispense ---------- */
 var R={r:0,ph:0,v:0,last:0,lt:0,sv:null};
 function l2(){clear();S.mode='l2';R.r=0;r2()}
 var PH=['۱. پلانجر رو تا توقف اول (ناحیهٔ سبز) فشار بده.','۲. نوک رو توی مایع فرو ببر.','۳. پلانجر رو آروم رها کن تا مایع کشیده بشه. سریع رها کنی حباب میاد.','۴. نوک رو ببر تو لولهٔ مقصد.','۵. پلانجر رو تا توقف دوم (ته) فشار بده تا همه خالی بشه.'];
 function r2(){
  art.textContent='';body.textContent='';R.ph=0;R.v=0;
  mission.innerHTML='<b>کشیدن و ریختن ('+fa(R.r+1)+' از ۲):</b> مراحل رو به ترتیب انجام بده. با لغزنده پلانجر رو حرکت بده و با دکمه نوک رو جابه‌جا کن.';
  var sv=mksv(200);R.sv=sv;
  E(sv,'rect',{x:40,y:10,width:12,height:56,rx:3,fill:'#e8e8f0',stroke:'#14202e','stroke-width':2});R.kn=E(sv,'rect',{x:34,y:6,width:24,height:12,rx:4,fill:'#d6453a',stroke:'#14202e','stroke-width':2});
  E(sv,'rect',{x:26,y:66,width:40,height:70,rx:8,fill:'#c5d44e',stroke:'#14202e','stroke-width':3});
  E(sv,'rect',{x:34,y:56,width:24,height:6,fill:'#3fbf6c',opacity:.0});
  R.tip=E(sv,'path',{d:'M38 136h16l-5 40h-6z',fill:'#e8f4f8',stroke:'#14202e','stroke-width':2});R.liq=E(sv,'rect',{x:43,y:176,width:6,height:0,fill:'#e8805a'});
  E(sv,'path',{d:'M130 150l8 40h40l8-40',fill:'#dff4f8',stroke:'#fff','stroke-width':2,opacity:.8});R.sl=E(sv,'rect',{x:140,y:160,width:36,height:28,fill:'#e8805a',opacity:.9});TX(sv,158,148,'نمونه',10);
  E(sv,'path',{d:'M222 150l8 40h40l8-40',fill:'#dff4f8',stroke:'#fff','stroke-width':2,opacity:.8});R.dl=E(sv,'rect',{x:232,y:186,width:36,height:0,fill:'#e8805a',opacity:.9});TX(sv,250,148,'مقصد',10);
  E(sv,'rect',{x:70,y:20,width:200,height:30,rx:4,fill:'#14202e'});R.msg=TX(sv,170,40,'',11,'#ffd84a');
  art.appendChild(sv);
  var c=el('div','mpctl','<span>پلانجر</span><input id="mpP" type="range" min="0" max="100" step="1" value="0"><b></b>');body.appendChild(c);
  var sl=c.querySelector('input'),sb=c.querySelector('b');R.sl_=sl;
  var act=el('button','btn go mpb','فرو بردن نوک');act.type='button';body.appendChild(act);R.act=act;
  function show(){R.msg.textContent=PH[R.ph].slice(0,34);hs.set('',PH[R.ph]);act.hidden=!(R.ph===1||R.ph===3);act.textContent=R.ph===1?'فرو بردن نوک در نمونه':'بردن نوک به لولهٔ مقصد'}
  function plunger(v){R.kn.setAttribute('y',6+v*.38);sb.textContent=fa(v)}
  var lastV=0,lastT=0;
  sl.addEventListener('input',function(){if(S.mode!=='l2')return;var v=+sl.value,now=performance.now();plunger(v);
   if(R.ph===0){if(v>56){mist('از توقف اول رد شدی! برگرد و روی ناحیهٔ سبز بایست.');sl.value=0;plunger(0)}else if(v>=44){R.ph=1;A.beep(600,.06,'triangle');show()}}
   else if(R.ph===1){if(v<40){sl.value=50;plunger(50);}}
   else if(R.ph===2){var dt=Math.max(1,now-lastT),sp=(lastV-v)/dt*1000;
    if(v<lastV&&sp>70&&lastT&&v<46){mist('خیلی سریع رها کردی! حباب هوا کشیده شد.');R.ph=1;sl.value=50;plunger(50);R.liq.setAttribute('height',0);show();lastV=50;lastT=0;return}
    var f=clamp((50-v)/50,0,1);R.liq.setAttribute('y',176-f*30);R.liq.setAttribute('height',f*30);R.sl.setAttribute('height',28-f*10);R.sl.setAttribute('y',160+f*10);
    if(v<=2){R.ph=3;A.beep(600,.06,'triangle');show()}}
   else if(R.ph===3){if(v>3){sl.value=0;plunger(0)}}
   else if(R.ph===4){if(v>=96){R.liq.setAttribute('height',0);R.dl.setAttribute('y',186-14);R.dl.setAttribute('height',14);A.beep(700,.1,'triangle');R.r++;prog(R.r,2);
     if(R.r>=2){S.mode='none';setTimeout(function(){showResult('<h2>مایع رو دقیق جابه‌جا کردی!</h2><p>تا توقف اول فشار بده، آروم رها کن تا حباب نیاد، و برای تخلیه تا توقف دوم برو. نوک رو بعد از کار حتماً دور بنداز.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},350)}else{hs.set('good','عالی!');setTimeout(r2,700)}}}
   lastV=v;lastT=now});
  act.addEventListener('click',function(){if(S.mode!=='l2')return;
   if(R.ph===1){R.ph=2;lastV=50;lastT=0;R.tip.setAttribute('transform','translate(112,12)');R.kn.parentNode&&0;A.beep(500,.05,'triangle');show()}
   else if(R.ph===3){R.ph=4;R.tip.setAttribute('transform','translate(204,12)');show()}});
  var d=el('div','mpq','');d.textContent='';body.appendChild(d);
  prog(R.r,2);show();plunger(0);
  // move tip with plunger group positions
  var up=el('button','btn alt mpb','آوردن نوک بالا (برای شروع مجدد)');
 }
 /* ---------- L3: choose pipette and load the plate ---------- */
 var T={n:0,list:[],sel:null};
 var PT=[['P2','۰٫۲ تا ۲',.2,2],['P20','۲ تا ۲۰',2,20],['P200','۲۰ تا ۲۰۰',20,200],['P1000','۱۰۰ تا ۱۰۰۰',100,1000]];
 function need(v){return v<=2?'P2':(v<=20?'P20':(v<=100?'P200':(v<=200?'P200':'P1000')))}
 function l3(){clear();S.mode='l3';T.n=0;var vs=[1.2,7,15,45,85,350,800,.5].sort(function(){return Math.random()-.5}).slice(0,6);T.list=vs.map(function(v,i){return {v:v,well:Math.floor(Math.random()*24)}});q3()}
 function q3(){
  art.textContent='';body.textContent='';
  if(T.n>=T.list.length){S.mode='none';finish();return}
  var q=T.list[T.n];T.sel=null;
  mission.innerHTML='<b>پر کردن پلیت ('+fa(T.n+1)+' از '+fa(T.list.length)+'):</b> باید <b>'+fa(String(q.v).replace('.','٫'))+' µL</b> بریزی تو چاهک روشن. پیپتی رو انتخاب کن که این حجم تو محدودهٔ اونه، بعد روی چاهک بزن.';
  var sv=mksv(170);E(sv,'rect',{x:10,y:10,width:280,height:150,rx:8,fill:'#2b3d52',stroke:'#fff','stroke-width':2});
  for(var i=0;i<24;i++){var cx=36+(i%6)*46,cy=34+Math.floor(i/6)*38;var w=E(sv,'circle',{cx:cx,cy:cy,r:14,fill:i===q.well?'#ffd84a':'#0f1a26',stroke:'#7aa0c0','stroke-width':2,style:'cursor:pointer','data-t':i===q.well?'1':'0'});
   (function(w,i){w.addEventListener('click',function(){if(S.mode!=='l3')return;
    if(!T.sel){mist('اول پیپت رو انتخاب کن.');return}
    if(i!==q.well){mist('این چاهک نیست. چاهک زرد رو بزن.');return}
    var ok=need(q.v);
    if(T.sel!==ok){var P=PT.filter(function(p){return p[0]===T.sel})[0];mist(T.sel+' فقط '+P[1]+' µL رو دقیق برمی‌داره. '+(q.v<P[2]?'این حجم برای این پیپت کمه.':'این حجم برای این پیپت زیاده.'));return}
    w.setAttribute('fill','#e8805a');A.beep(700,.1,'triangle');T.n++;prog(T.n,T.list.length);setTimeout(q3,600)})})(w,i)}
  art.appendChild(sv);
  var g=el('div','pbs','');PT.forEach(function(p){var bt=el('button','pbtn',p[0]+'<small>'+p[1]+' µL</small>');bt.type='button';bt.setAttribute('data-ok',p[0]===need(q.v)?'1':'0');bt.setAttribute('data-p',p[0]);bt.innerHTML=p[0]+'<small>'+p[1]+' µL</small>';
   bt.addEventListener('click',function(){if(S.mode!=='l3')return;T.sel=p[0];Array.prototype.forEach.call(g.children,function(c){c.classList.remove('sel')});bt.classList.add('sel');A.beep(500,.04,'triangle')});g.appendChild(bt)});
  body.appendChild(g);prog(T.n,T.list.length);hs.set('','پیپت مناسب رو انتخاب کن و چاهک زرد رو بزن.');
 }
 function finish(){var st=S.mist<=2?3:(S.mist<=5?2:1);save.mp=Math.max(save.mp,st);persist();updStars();
  showResult('<h2>دستت تو پیپت‌زدن حرفه‌ای شد!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. خوندن درست عدد، آروم رها کردن پلانجر و انتخاب پیپت با محدودهٔ مناسب، پایهٔ دقت هر آزمایشه.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}
 var INTRO=[['۱. خواندن عدد پیپت','عددهای پنجرهٔ پیپت رو بخون و حجم رو پیدا کن.',l1],['۲. کشیدن و ریختن','مایع رو با دو توقف پلانجر درست جابه‌جا کن.',l2],['۳. پیپت مناسب','برای هر حجم پیپت درست رو انتخاب کن و پلیت رو پر کن.',l3]];
 function intro(k){S.lv=k;setHud();S.mode='none';var I=INTRO[k];showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> میکروپیپت حجم‌های خیلی کم مایع رو دقیق جابه‌جا می‌کنه. عدد رو بخون، دو توقف رو بشناس و پیپت مناسب رو انتخاب کن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){}};
}
LD.dev.mp=pipette;

})();
