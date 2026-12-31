(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function pipette(b){
 head(b,'میکروپیپت');
 A.css('mp','.mpsv{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:manipulation}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.mpctl{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.mpctl input{flex:1;accent-color:#8a9a24;min-width:0;height:28px}.mpctl b{width:60px;text-align:left;flex:none}.zb{position:relative;height:8px;background:#cfd6c0;border:2px solid #14202e;margin-bottom:2px}.zb i{position:absolute;top:0;bottom:0}.z1{left:44%;width:12%;background:#3fbf6c}.z2{left:96%;width:4%;background:#d6453a}.mpb{margin:12px 16px 0;width:calc(100% - 32px);height:54px;font-size:18px}.mpq{margin:8px 16px 0;font-weight:800;font-size:14.5px;line-height:1.8}.pbs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:10px 4px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 14px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11.5px}.pbs .pbtn.sel{background:#e3ee8e;transform:translateY(2px);box-shadow:0 1px 0 #14202e}');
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
  if(D.n>=D.list.length){S.mode='none';setTimeout(function(){showResult('<h2>عددها رو درست تنظیم کردی!</h2><p>P1000: عدد سه‌رقمی ضربدر ۱۰ میکرولیتره. P200: همون عدد میکرولیتره. P20: رقم آخر (قرمز) اعشاره. قبل از کشیدن، همیشه عدد رو یه بار دیگه چک کن.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},200);return}
  var q=D.list[D.n],cur=[0,0,0];
  mission.innerHTML='<b>تنظیم پیپت ('+fa(D.n+1)+' از '+fa(D.list.length)+'):</b> پیپت <b>'+q.t+'</b> رو روی <b>'+fmt(q.ans)+'</b> تنظیم کن. با فلش‌ها عدد پنجره رو بچرخون و «تأیید» رو بزن.<br>P1000: عدد سه‌رقمی × ۱۰ µL | P200: همون عدد µL | P20: رقم آخر (قرمز) اعشار.';
  art.setAttribute('data-target',q.ans);art.setAttribute('data-digits',q.d.join(''));
  var sv=mksv(170);E(sv,'rect',{x:100,y:6,width:100,height:158,rx:12,fill:'#c5d44e',stroke:'#14202e','stroke-width':4});
  TX(sv,150,28,q.t,16,'#14202e').setAttribute('font-weight',800);
  E(sv,'rect',{x:118,y:44,width:64,height:84,rx:6,fill:'#14202e'});var tx=[];
  [0,1,2].forEach(function(i){E(sv,'rect',{x:122,y:48+i*26,width:56,height:24,rx:3,fill:'#f6f6f0'});var red=q.t==='P20'&&i===2;tx.push(TX(sv,150,67+i*26,'0',20,red?'#d6453a':'#14202e'));tx[i].setAttribute('font-weight',800)});
  E(sv,'rect',{x:140,y:134,width:20,height:24,fill:'#e8e8f0',stroke:'#14202e','stroke-width':2});
  art.appendChild(sv);
  var row=el('div','pbs','');row.style.gridTemplateColumns='1fr 1fr 1fr';
  function bt(txt,id,fn){var b=el('button','pbtn',txt);b.id=id;b.type='button';b.style.minHeight='46px';b.addEventListener('click',function(){if(S.mode!=='l1')return;fn();tx.forEach(function(t,i){t.textContent=String(cur[i])})});return b}
  [0,1,2].forEach(function(i){row.appendChild(bt('▲','mpU'+i,function(){cur[i]=(cur[i]+1)%10}))});
  [0,1,2].forEach(function(i){row.appendChild(bt('▼','mpD'+i,function(){cur[i]=(cur[i]+9)%10}))});
  body.appendChild(row);
  var ok=el('button','btn go bigb','تأیید');ok.id='mpOK';ok.type='button';ok.addEventListener('click',function(){if(S.mode!=='l1')return;
   if(cur.join('')===q.d.join('')){A.beep(700,.1,'triangle');D.n++;prog(D.n,D.list.length);S.mode='wait';setTimeout(function(){S.mode='l1';q1()},500)}
   else mist('عدد پنجره درست نیست. نوع پیپت ('+q.t+') قاعدهٔ خوندن رو مشخص می‌کنه.')});body.appendChild(ok);
  prog(D.n,D.list.length);hs.set('','مرحله '+fa(D.n+1)+' از '+fa(D.list.length))
 }
 /* ---------- L2: draw and dispense ---------- */
 var R={tdy:0,drop:false,fin:false,r:0,ph:0,x:210,y:175,tx:210,ty:175,d:0,lh:0,sH:34,dH:0,ok:false};
 function l2(){clear();S.mode='l2';R.r=0;r2()}
 var PH=['۱. پلانجر رو تا توقف اول (ناحیهٔ سبز) فشار بده.','۲. دکمه رو بزن تا نوک بره تو مایع.','۳. پلانجر رو آروم رها کن تا مایع کشیده بشه. سریع رها کنی حباب میاد.','۴. دکمه رو بزن تا نوک بره تو لولهٔ مقصد.','۵. پلانجر رو تا توقف دوم (ته) فشار بده تا همه خالی بشه.','۶. نوک رو ببر بالای ظرف پسماند. نوک مصرف‌شده زباله‌ست و فقط باید تو اون ظرف بیفته.','۶. نوک در حال افتادنه…'];
 var PIPSVG='<defs><clipPath id="mpTip"><path d="M-13 -70H13L2 0H-2Z"/></clipPath><clipPath id="mpCS"><path d="M50 205H150L138 262H62Z"/></clipPath><clipPath id="mpCD"><path d="M270 205H370L358 262H282Z"/></clipPath></defs>'
 +'<rect id="mpSrc" x="40" y="228" width="120" height="34" fill="#e8805a" clip-path="url(#mpCS)"/><path d="M50 205H150L138 262H62Z" fill="#dff4f8" fill-opacity=".25" stroke="#c5d44e" stroke-width="3" stroke-linejoin="round"/>'
 +'<rect id="mpDst" x="260" y="262" width="120" height="0" fill="#e8805a" clip-path="url(#mpCD)"/><path d="M270 205H370L358 262H282Z" fill="#dff4f8" fill-opacity=".25" stroke="#c5d44e" stroke-width="3" stroke-linejoin="round"/>'
 +'<text x="100" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" font-family="Vazirmatn,Tahoma,sans-serif">نمونه</text><text x="320" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" font-family="Vazirmatn,Tahoma,sans-serif">لولهٔ مقصد</text>'
 +'<g id="mpBinBack"></g><g id="mpPP" transform="translate(210 175) scale(.62)"><g id="mpTg"><path d="M-13 -70H13L2 0H-2Z" fill="#e8f4f8" fill-opacity=".85" stroke="#14202e" stroke-width="3" stroke-linejoin="round"/><rect id="mpLq" x="-14" y="0" width="28" height="0" fill="#e8805a" clip-path="url(#mpTip)"/></g>'
 +'<rect x="-16" y="-76" width="32" height="8" rx="2" fill="#6b7a1a" stroke="#14202e" stroke-width="3"/><rect x="-31" y="-160" width="62" height="86" rx="12" fill="#c5d44e" stroke="#14202e" stroke-width="4"/>'
 +'<rect x="-17" y="-146" width="34" height="38" rx="3" fill="#14202e"/><text x="0" y="-119" text-anchor="middle" font-size="22" font-weight="800" fill="#6ce0a0" font-family="Silkscreen,monospace">100</text>'
 +'<rect x="31" y="-150" width="9" height="26" rx="3" fill="#d6453a" stroke="#14202e" stroke-width="3"/>'
 +'<g id="mpPl"><rect x="-6" y="-212" width="12" height="54" fill="#e8e8f0" stroke="#14202e" stroke-width="3"/><rect x="-18" y="-226" width="36" height="16" rx="5" fill="#d6453a" stroke="#14202e" stroke-width="3"/></g></g>'
 +'<path d="M176 228h68l-6 34h-56z" fill="#7a8a9a" stroke="#14202e" stroke-width="2.5" stroke-linejoin="round"/><rect x="172" y="222" width="76" height="8" rx="2" fill="#4d5b69" stroke="#14202e" stroke-width="2"/><text x="210" y="250" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Vazirmatn,Tahoma,sans-serif">پسماند</text>';
 function paintP(){
  var g=art.querySelector('#mpPP');if(!g)return;
  g.setAttribute('transform','translate('+R.x.toFixed(1)+' '+R.y.toFixed(1)+') scale(.62)');
  art.querySelector('#mpTg').setAttribute('transform','translate(0 '+R.tdy.toFixed(1)+')');art.querySelector('#mpPl').setAttribute('transform','translate(0 '+R.d.toFixed(1)+')');
  var l=art.querySelector('#mpLq');l.setAttribute('y',-R.lh);l.setAttribute('height',R.lh);
  var s_=art.querySelector('#mpSrc');s_.setAttribute('y',262-R.sH);s_.setAttribute('height',R.sH);
  var d_=art.querySelector('#mpDst');d_.setAttribute('y',262-R.dH);d_.setAttribute('height',R.dH)}
 function done2(){R.r++;prog(R.r,2);S.mode='wait';
  if(R.r>=2){setTimeout(function(){showResult('<h2>مایع رو دقیق جابه‌جا کردی!</h2><p>تا توقف اول فشار بده، آروم رها کن تا حباب نیاد، و برای تخلیه تا توقف دوم برو. نوک مصرف‌شده زباله‌ست: همیشه با دکمهٔ جداکننده بنداز تو ظرف پسماند، نه رو میز یا زمین.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},400)}else{hs.set('good','عالی!');setTimeout(function(){S.mode='l2';r2()},800)}}
 function r2(){
  art.textContent='';body.textContent='';R.ph=0;R.x=R.tx=210;R.y=R.ty=175;R.d=0;R.lh=0;R.sH=34;R.dH=0;R.tdy=0;R.drop=false;R.fin=false;
  mission.innerHTML='<b>کشیدن و ریختن ('+fa(R.r+1)+' از ۲):</b> مراحل رو به ترتیب انجام بده. با لغزنده پلانجر رو فشار بده و با دکمه نوک رو جابه‌جا کن.';
  var sv=mksv(270);sv.setAttribute('viewBox','0 0 420 270');sv.innerHTML=PIPSVG;art.appendChild(sv);
  var c=el('div','mpctl','<span>پلانجر</span><div dir="ltr" style="flex:1;min-width:0"><div class="zb"><i class="z1"></i><i class="z2"></i></div><input id="mpP" type="range" min="0" max="100" step="1" value="0"></div><b></b>');body.appendChild(c);
  var sl=c.querySelector('input'),sb=c.querySelector('b');
  var act=el('button','btn go mpb','');act.type='button';body.appendChild(act);
  function show(){hs.set('',PH[R.ph]);act.hidden=!(R.ph===1||R.ph===3||R.ph===5);act.textContent=R.ph===1?'بردن نوک تو نمونه':(R.ph===3?'بردن نوک به لولهٔ مقصد':(R.ph===5?'بردن نوک بالای ظرف پسماند':'جدا کردن نوک'));
   if(R.ph===1){R.tx=100;R.ty=235}else if(R.ph===3){R.tx=345;R.ty=215}else if(R.ph===0){R.tx=210;R.ty=175}}
  function dOf(v){return v<=50?v/50*14:14+(v-50)/50*10}
  function plunger(v){R.d=dOf(v);sb.textContent=fa(v)}
  var lastV=0,lastT=0;
  sl.addEventListener('input',function(){if(S.mode!=='l2')return;var v=+sl.value,now=performance.now();plunger(v);
   if(R.ph===0){if(v>56){mist('از توقف اول رد شدی! برگرد و روی ناحیهٔ سبز بایست.');sl.value=0;plunger(0)}else if(v>=44){R.ph=1;A.beep(600,.06,'triangle');show()}}
   else if(R.ph===1){if(v<40){sl.value=50;plunger(50)}}
   else if(R.ph===2){var dt=Math.max(1,now-lastT),sp=(lastV-v)/dt*1000;
    if(v<lastV&&sp>70&&lastT&&v<46){mist('خیلی سریع رها کردی! حباب هوا کشیده شد.');R.ph=1;R.lh=0;R.sH=34;R.tx=210;R.ty=175;sl.value=50;plunger(50);setTimeout(function(){R.tx=100;R.ty=235},500);show();lastV=50;lastT=0;return}
    var f=clamp((50-v)/50,0,1);R.lh=f*50;R.sH=34-f*8;
    if(v<=2){R.ph=3;A.beep(600,.06,'triangle');show()}}
   else if(R.ph===3){if(v>3){sl.value=0;plunger(0)}}
   else if(R.ph===4){var g=clamp(1-v/60,0,1);R.lh=50*g;R.dH=8*(1-g);
    if(v>=96){R.lh=0;R.dH=8;A.beep(700,.1,'triangle');R.ph=5;sl.value=100;show()}}
   lastV=v;lastT=now});
  act.addEventListener('click',function(){if(S.mode!=='l2')return;
   if(R.ph===1){R.ph=2;lastV=50;lastT=0;A.beep(500,.05,'triangle');show()}
   else if(R.ph===3){R.ph=4;show()}
   else if(R.ph===5){if(!R.eject){R.eject=true;R.tx=210;R.ty=185;act.textContent='جدا کردن نوک تو ظرف پسماند';return}R.ph=6;R.drop=true;act.hidden=true;hs.set('','نوک رفت تو ظرف پسماند.')}});
  R.eject=false;
  prog(R.r,2);show();plunger(0);paintP();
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
  var sv=mksv(190);E(sv,'rect',{x:8,y:8,width:284,height:174,rx:10,fill:'#2b3d52',stroke:'#fff','stroke-width':2});
  for(var i=0;i<24;i++){var cx=40+(i%6)*44,cy=36+Math.floor(i/6)*40;var w=E(sv,'circle',{cx:cx,cy:cy,r:13,fill:i===q.well?'#ffd84a':'#0f1a26',stroke:'#7aa0c0','stroke-width':2,style:'cursor:pointer','data-t':i===q.well?'1':'0'});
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
 function finish(){var st=S.mist<=2?3:(S.mist<=5?2:1);save.mp=Math.max(save.mp,st);persist(S.mist);updStars();
  showResult('<h2>دستت تو پیپت‌زدن حرفه‌ای شد!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. خوندن درست عدد، آروم رها کردن پلانجر و انتخاب پیپت با محدودهٔ مناسب، پایهٔ دقت هر آزمایشه.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}
 var INTRO=[['۱. تنظیم عدد پیپت','عدد پنجرهٔ پیپت رو روی حجم خواسته‌شده تنظیم کن.',l1],['۲. کشیدن و ریختن','مایع رو با دو توقف پلانجر درست جابه‌جا کن.',l2],['۳. پیپت مناسب','برای هر حجم پیپت درست رو انتخاب کن و پلیت رو پر کن.',l3]];
 function intro(k){S.lv=k;setHud();S.mode='none';var I=INTRO[k];showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> میکروپیپت حجم‌های خیلی کم مایع رو دقیق جابه‌جا می‌کنه. عدد رو بخون، دو توقف رو بشناس و پیپت مناسب رو انتخاب کن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l2'||S.mode==='wait'){var k=1-Math.exp(-7*dt);if(R.drop&&!R.fin){R.tdy+=dt*240;if(R.tdy>=125){R.fin=true;done2()}}R.x+=(R.tx-R.x)*k;R.y+=(R.ty-R.y)*k;paintP()}}};
}
LD.dev.mp=pipette;

})();
