(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function elisa(b){
 head(b,'الایزا ریدر');
 A.css('elx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#e2582f}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#e2582f"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('elisa.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.el=Math.max(save.el,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 /* ---------- L1: plate layout ---------- */
 var K={bl:['بلانک','#9aa7b4'],s1:['استاندارد ۱','#f0a080'],s2:['استاندارد ۲','#e87050'],s3:['استاندارد ۳','#c43e22'],u1:['نمونهٔ ۱','#7bc77f'],u2:['نمونهٔ ۲','#3da45a']};
 var LAY=[['bl','s1','s2','s3','u1','u2'],['s1','s2','s3','bl','u1','u2'],['u1','u2','bl','s1','s2','s3']];
 var P={lay:null,sel:null,done:0};
 function l1(){clear();S.mode='l1';P.lay=pick(LAY);P.sel=null;P.done=0;
  var rows=['A','B'];
  mission.innerHTML='<b>چیدن پلیت:</b> هر ماده باید <b>دوتایی (duplicate)</b> بره، یعنی هر ستون هر دو ردیف A و B. ستون‌ها از چپ به راست:<br>'+P.lay.map(function(k,i){return '<b>'+fa(i+1)+'.</b> '+K[k][0]}).join(' | ')+'<br>اول ماده رو انتخاب کن، بعد روی چاهک بزن.';
  var sv=mksv(300,120);E(sv,'rect',{x:6,y:6,width:288,height:108,rx:10,fill:'#f1e6d0',stroke:'#14202e','stroke-width':3});
  for(var c=0;c<6;c++){TX(sv,40+c*44,24,fa(c+1),11,'#14202e')}
  rows.forEach(function(r,ri){TX(sv,16,66+ri*38,r,11,'#14202e');
   for(var c=0;c<6;c++){var w=E(sv,'circle',{cx:40+c*44,cy:62+ri*38,r:16,fill:'#fff',stroke:'#14202e','stroke-width':2.5,'data-t':P.lay[c],style:'cursor:pointer'});
    (function(w,k){w.addEventListener('click',function(){if(S.mode!=='l1'||w.getAttribute('data-f'))return;
     if(!P.sel){mist('اول یه ماده انتخاب کن.');return}
     if(P.sel!==k){mist('این چاهک مال «'+K[k][0]+'» نیست. به ترتیب ستون‌ها نگاه کن.');return}
     w.setAttribute('fill',K[k][1]);w.setAttribute('data-f','1');A.beep(650,.06,'triangle');P.done++;prog(P.done,12);
     if(P.done>=12){S.mode='none';setTimeout(function(){showResult('<h2>پلیت آماده‌ست!</h2><p>دوتایی گذاشتن باعث می‌شه خطای پیپت کردن رو بفهمی. بلانک هم برای کم کردن زمینهٔ رنگه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},400)}})})(w,P.lay[c])}});
  art.appendChild(sv);
  var g=el('div','pbs','');Object.keys(K).forEach(function(k){var bt=el('button','pbtn',K[k][0]);bt.type='button';bt.setAttribute('data-k',k);bt.style.borderBottomColor=K[k][1];
   bt.addEventListener('click',function(){if(S.mode!=='l1')return;P.sel=k;Array.prototype.forEach.call(g.children,function(c){c.classList.remove('sel')});bt.classList.add('sel');A.beep(500,.04,'triangle')});g.appendChild(bt)});
  body.appendChild(g);prog(0,12);hs.set('','دوتایی یعنی هر ماده تو دو ردیف.');
 }
 /* ---------- L2: ELISA steps ---------- */
 var ST=[['coat','آنتی‌بادی پوشش','#e8b04a','y'],['block','بلاک‌کننده (BSA)','#9aa7b4','b'],['samp','نمونه','#3da45a','a'],['det','آنتی‌بادی دوم + آنزیم','#3a7be0','y2'],['tmb','سوبسترا TMB','#4aa3f0','t'],['stop','محلول توقف (اسید)','#f0d23a','s']];
 var Q={i:0,w:0,need:false,tw:0,wait:0,stage:0};
 function l2(){clear();S.mode='l2';Q.i=0;Q.w=0;Q.need=false;Q.wait=0;Q.stage=0;draw2();
  var g=el('div','pbs','');ST.forEach(function(s){var bt=el('button','pbtn',s[1]);bt.type='button';bt.setAttribute('data-k',s[0]);bt.style.borderBottom='6px solid '+s[2];
   bt.addEventListener('click',function(){if(S.mode!=='l2')return;rg(s[0])});g.appendChild(bt)});body.appendChild(g);
  var wb=el('button','btn go bigb','شستشو (۰ از ۳)');wb.type='button';wb.id='elWash';body.appendChild(wb);
  wb.addEventListener('click',function(){if(S.mode!=='l2')return;if(!Q.need){toast('الان شستشو لازم نیست.');return}Q.w++;A.beep(420+Q.w*60,.05,'triangle');wb.textContent='شستشو ('+fa(Q.w)+' از ۳)';if(Q.w>=3){Q.need=false;Q.w=0;wb.textContent='شستشو (۰ از ۳)';hs.set('good','خوبه! نوبت ماده بعدی.')}draw2()});
  prog(0,6);hs.set('','ترتیب: پوشش، بلاک، نمونه، آنتی‌بادی دوم، TMB، توقف. بعد هر کدوم از چهار تای اول، سه بار شستشو.');
  mission.innerHTML='<b>مراحل الایزا:</b> مواد رو به ترتیب درست بریز. بعد از هر ماده، پلیت رو سه بار بشور (به جز آخرین‌ها).'}
 function rg(k){var s=ST[Q.i];
  if(Q.need){mist('اول پلیت رو سه بار بشور!');return}
  if(k!==s[0]){mist('الان نوبت «'+s[1]+'» نیست. ترتیب الایزا رو دنبال کن.');return}
  if(k==='stop'&&Q.wait>0){mist('صبر کن رنگ آبی بیاد، بعد توقف بزن.');return}
  A.beep(600,.06,'triangle');Q.stage=Q.i+1;Q.i++;prog(Q.i,6);
  if(k==='tmb'){Q.wait=1.8;hs.set('','رنگ آبی داره درمیاد…')}
  else if(Q.i<=4){Q.need=true;Q.w=0}
  draw2();
  if(Q.i>=6){S.mode='none';setTimeout(function(){showResult('<h2>الایزا کامل شد!</h2><p>رنگ زرد یعنی واکنش متوقف شده و آمادهٔ خوندن در ۴۵۰ نانومتره. شستشو اجازه نمی‌ده مواد اضافه باقی بمونه و زمینه رو بالا ببره.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},900)}}
 function draw2(){art.textContent='';var sv=mksv(300,210);E(sv,'rect',{x:0,y:0,width:300,height:210,fill:'#f5efe4'});
  var liq=Q.stage>=6?'#f0d23a':(Q.stage>=5?'#4aa3f0':(Q.stage>=1?'#fff7e6':'#fff'));
  E(sv,'path',{d:'M90 30H210L196 180Q196 190 186 190H114Q104 190 104 180Z',fill:'#eef4f6',stroke:'#14202e','stroke-width':4,'stroke-linejoin':'round'});
  if(Q.stage>=3)E(sv,'path',{d:'M97 100H203L196 180Q196 188 186 188H114Q104 188 104 180Z',fill:liq,opacity:.9});
  for(var i=0;i<5;i++){var x=112+i*19,y=176;
   if(Q.stage>=1)E(sv,'path',{d:'M'+x+' '+y+'l0-10M'+x+' '+(y-10)+'l-5-6M'+x+' '+(y-10)+'l5-6',stroke:'#e2582f','stroke-width':2.5,fill:'none','stroke-linecap':'round'});
   if(Q.stage>=2)E(sv,'rect',{x:x-8,y:y+4,width:16,height:4,fill:'#9aa7b4'});
   if(Q.stage>=3)E(sv,'circle',{cx:x,cy:y-22,r:3.5,fill:'#3da45a'});
   if(Q.stage>=4){E(sv,'path',{d:'M'+x+' '+(y-26)+'l0-12M'+x+' '+(y-38)+'l-5-6M'+x+' '+(y-38)+'l5-6',stroke:'#3a7be0','stroke-width':2.5,fill:'none','stroke-linecap':'round'});E(sv,'circle',{cx:x,cy:y-47,r:3.5,fill:'#ffd84a'})}}
  TX(sv,150,22,Q.stage<6?'مرحله: '+(Q.i<6?ST[Q.i][1]:''):'تمام!',13,'#14202e');
  if(Q.need)TX(sv,150,205,'شستشو لازمه: '+fa(Q.w)+'/۳',12,'#c0392b');
  art.appendChild(sv)}
 /* ---------- L3: read results ---------- */
 var STD=[0,25,50,100,200],SA=[0,.13,.30,.65,1.30];
 function conc(a){for(var i=1;i<STD.length;i++){if(a<=SA[i]){return STD[i-1]+(a-SA[i-1])/(SA[i]-SA[i-1])*(STD[i]-STD[i-1])}}return 999}
 function fs(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 var Z={n:0,list:[],c:50,dil:false};
 function od(c){for(var i=1;i<STD.length;i++){if(c<=STD[i]){return SA[i-1]+(c-STD[i-1])/(STD[i]-STD[i-1])*(SA[i]-SA[i-1])}}return SA[SA.length-1]}
 function l3(){clear();S.mode='l3';Z.n=0;var ns=shuf([.17,.22,.35,.47,.52,.58]).slice(0,2);var L=[{net:ns[0]},{net:ns[1]},{hi:true,raw:2.9,net2:pick([.45,.5,.55,.6])}];Z.list=shuf(L);q3()}
 function q3(){art.textContent='';body.textContent='';
  if(Z.n>=Z.list.length){S.mode='none';finish(['منحنی استاندارد رو مثل حرفه‌ای‌ها خوندی!','بلانک رو کم کن، جذب نمونه رو روی منحنی پیدا کن و اگه بالاتر از استاندارد بود رقیق کن و ضریب رقت رو ضرب کن.']);return}
  var q=Z.list[Z.n];Z.dil=false;Z.c=50;var blank=.06;
  mission.innerHTML='<b>نمونهٔ '+fa(Z.n+1)+' از ۳:</b> خط سبز چین جذب نمونه‌ست (بعد از کم کردن بلانک ۰٫۰۶). اسلایدر رو بکش تا نقطه روی منحنی دقیقاً به خط سبز برسه، بعد «ثبت غلظت» رو بزن. اگه نمونه بالاتر از بالاترین استاندارد بود باید رقیق کنی.';
  var mx=3.2;var X=function(c){return 36+c/200*236},Y=function(a){return 128-a/mx*108};
  var sv=mksv(300,150);sv.id='elS3';E(sv,'rect',{x:0,y:0,width:300,height:150,fill:'#14202e'});E(sv,'path',{d:'M36 128H272M36 128V16',stroke:'#fff','stroke-width':2,fill:'none'});
  var d='';STD.forEach(function(c,i){d+=(i?'L':'M')+X(c)+' '+Y(SA[i]);E(sv,'circle',{cx:X(c),cy:Y(SA[i]),r:4,fill:'#ffd84a'})});E(sv,'path',{d:d,stroke:'#ee7a52','stroke-width':3,fill:'none'});
  TX(sv,154,144,'غلظت (pg/mL)',10,'#9fb2c2');TX(sv,16,70,'A',11,'#9fb2c2');
  Z.line=E(sv,'path',{d:'',stroke:'#6ce0a0','stroke-width':2,'stroke-dasharray':'5 4'});Z.mk=E(sv,'circle',{cx:X(50),cy:Y(od(50)),r:7,fill:'#fff',stroke:'#e2582f','stroke-width':3});Z.vl=E(sv,'path',{d:'',stroke:'#fff','stroke-width':1,'stroke-dasharray':'3 3',opacity:.5});
  Z.lt=TX(sv,200,30,'',11,'#6ce0a0');art.appendChild(sv);
  function tgt(){return q.hi&&!Z.dil?q.raw-blank:(q.hi?q.net2:q.net)}
  function tc(){return q.hi?(Z.dil?conc(q.net2):1000):conc(q.net)}
  function paint(){var a=tgt();Z.line.setAttribute('d','M36 '+Y(a)+'H272');var ya=Math.min(Y(od(Z.c)),128);Z.mk.setAttribute('cx',X(Z.c));Z.mk.setAttribute('cy',ya);Z.vl.setAttribute('d','M'+X(Z.c)+' '+ya+'V128');
   Z.lt.textContent='جذب نمونه: '+fs(a.toFixed(2));sv.setAttribute('data-true',tc().toFixed(1));sv.setAttribute('data-hi',q.hi&&!Z.dil?'1':'0');
   var cur=od(Z.c),diff=cur-a,msg=(q.hi&&!Z.dil)?'👉 جذب نمونه از بالاترین استاندارد هم بیشتره! باید رقیق کنی.':Math.abs(diff)<.02?'✅ نقطه روی خطه! ثبت کن.':diff<0?'⬆️ جذب منحنی کمه؛ غلظت رو بیشتر کن.':'⬇️ جذب منحنی زیاده؛ غلظت رو کمتر کن.';
   st.innerHTML='غلظت روی منحنی: <b>'+fa(Math.round(Z.c))+' pg/mL</b> · جذب منحنی: <b>'+fs(cur.toFixed(2))+'</b><br>'+msg}
  var st=el('div','','');st.style.cssText='background:#14202e;color:#fff;padding:8px 10px;margin:0 0 8px;font-size:13px;line-height:1.9;border:2px solid #14202e';body.appendChild(st);
  var c=el('div','ctl2','<span>غلظت</span><input type="range" id="elC" min="0" max="200" step="1" value="50"><b>۵۰</b>');body.appendChild(c);var ip=c.querySelector('input');ip.addEventListener('input',function(){if(S.mode!=='l3')return;Z.c=+ip.value;c.querySelector('b').textContent=fa(Z.c);paint()});
  var g=el('div','pbs','');g.style.gridTemplateColumns='1fr 1fr';var b1=el('button','pbtn','🧪 رقیق‌سازی ۱ به ۱۰');b1.id='elDil';b1.type='button';var b2=el('button','pbtn','✅ ثبت غلظت');b2.id='elOK';b2.type='button';b1.style.minHeight=b2.style.minHeight='48px';g.appendChild(b1);g.appendChild(b2);body.appendChild(g);
  b1.addEventListener('click',function(){if(S.mode!=='l3')return;if(!q.hi){mist('نمونه داخل محدودهٔ منحنیه؛ رقیق‌سازی لازم نیست و غلظت رو غلط می‌کنه.');return}if(Z.dil)return;Z.dil=true;b1.disabled=true;toast('رقیق شد ۱ به ۱۰ و دوباره خونده شد. حالا روی منحنی پیداش کن و ضریب رقت ×۱۰ رو در نظر بگیر.');paint()});
  b2.addEventListener('click',function(){if(S.mode!=='l3')return;
   if(q.hi&&!Z.dil){mist('جذب نمونه خارج از منحنیه؛ نمی‌شه ثبتش کرد. اول رقیق کن.');return}
   var t=q.hi?conc(q.net2):conc(q.net);if(Math.abs(Z.c-t)<=Math.max(3,t*.08)){A.beep(700,.1,'triangle');Z.n++;prog(Z.n,3);S.mode='wait';toast(q.hi?'غلظت اصلی = '+fa(Math.round(t))+' × ۱۰ = '+fa(Math.round(t*10))+' pg/mL':'درسته! غلظت حدود '+fa(Math.round(t))+' pg/mL');setTimeout(function(){S.mode='l3';q3()},1100)}
   else mist('نقطه هنوز روی خط سبز نیست. جذب منحنی رو با خط یکی کن.')});
  prog(Z.n,3);paint();hs.set('','اسلایدر رو تکون بده تا نقطه به خط سبز برسه.')}
 INTRO=[['۱. چیدن پلیت','بلانک، استانداردها و نمونه‌ها رو دوتایی تو چاهک‌ها بچین.',l1],['۲. مراحل الایزا','مواد رو به ترتیب بریز و بعد از هر کدوم پلیت رو بشور.',l2],['۳. پیدا کردن غلظت','نقطه رو روی منحنی استاندارد ببر تا به جذب نمونه برسه.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> الایزا نشون می‌ده چقدر از یه پروتئین توی نمونه هست. پلیت رو بچین، مراحل رو به ترتیب انجام بده و نتیجه رو بخون.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l2'&&Q.wait>0){Q.wait=Math.max(0,Q.wait-dt);if(Q.wait===0)hs.set('good','رنگ آبی اومد. حالا محلول توقف رو بریز.')}}};
}
LD.dev.el=elisa;

})();
