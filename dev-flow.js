(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function flowc(b){
 head(b,'فلوسایتومتر');
 A.css('fcx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#b0309a}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#b0309a"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('flow.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.fc=Math.max(save.fc,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 /* ---------- L1: single-file stream ---------- */
 var F={cells:[],t:0,next:0,good:0,last:-9,sp:3,sv:null,ev:null,slow:0,run:false,fl:0};
 function l1(){clear();S.mode='l1';F.cells=[];F.t=0;F.next=.3;F.good=0;F.last=-9;F.sp=3;F.slow=0;F.fl=0;
  mission.innerHTML='<b>جریان تک‌سلولی:</b> سلول‌ها باید یکی‌یکی از جلوی لیزر رد بشن. سرعت نمونه رو طوری تنظیم کن که <b>۲۵ رویداد درست</b> بگیری. اگه خیلی تند باشه، دو سلول با هم رد می‌شن (دوقلو/doublet) و خطا حساب می‌شه.';
  var sv=mksv(300,220);F.sv=sv;E(sv,'rect',{x:0,y:0,width:300,height:220,fill:'#1d2b3a'});
  E(sv,'path',{d:'M110 0H190L158 120H142Z',fill:'#2a4a6a'});E(sv,'rect',{x:142,y:120,width:16,height:100,fill:'#2a4a6a'});
  E(sv,'rect',{x:20,y:158,width:260,height:3,fill:'#ff4b4b'});TX(sv,60,152,'لیزر',11,'#ff8a8a');
  F.g=E(sv,'g',{});F.txt=TX(sv,150,206,'رویداد: ۰ / ۲۵',13,'#fff');art.appendChild(sv);
  var c=el('div','ctl2','<span>سرعت نمونه</span><input id="fcS" type="range" min="1" max="10" step="1" value="3"><b>۳</b>');body.appendChild(c);
  var inp=c.querySelector('input');inp.addEventListener('input',function(){F.sp=+inp.value;c.querySelector('b').textContent=fa(F.sp)});
  prog(0,25);hs.set('','سرعت کم، رویداد کم. سرعت زیاد، دوقلو. وسط رو پیدا کن.');
 }
 function spawn(){var d=F.sp>4&&Math.random()<Math.min(.9,(F.sp-4)/6);F.cells.push({y:-6,x:150,d:d,hit:false})}
 function tickF(dt){F.t+=dt;F.next-=dt;
  if(F.next<=0){spawn();F.next=(-Math.log(1-Math.random())/(F.sp*.9))*.8+.15}
  var g=F.g;g.textContent='';
  F.cells.forEach(function(c){c.y+=dt*(70+F.sp*6);
   if(!c.hit&&c.y>=159){c.hit=true;E(F.sv,'rect',{x:20,y:154,width:260,height:12,fill:'#ff4b4b',opacity:.4,class:'fcFl'});F.fl=.12;
    if(c.d){mist('دو سلول با هم رد شدن (doublet). سرعت نمونه رو کمتر کن.')}else{F.good++;A.beep(500+F.good*10,.04,'triangle');prog(Math.min(25,F.good),25)}
    F.txt.textContent='رویداد: '+fa(F.good)+' / ۲۵';
    if(F.good>=25&&S.mode==='l1'){S.mode='none';setTimeout(function(){showResult('<h2>جریان کاملاً تک‌سلولی شد!</h2><p>سرعت پایین باعث می‌شه سلول‌ها یکی‌یکی از لیزر رد بشن. سرعت بالا نرخ رویداد رو زیاد می‌کنه ولی دوقلو و ابهام می‌سازه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},500)}}
   var r=5;E(g,'circle',{cx:c.x,cy:c.y,r:r,fill:c.d?'#ffb347':'#6ce0a0'});if(c.d)E(g,'circle',{cx:c.x+6,cy:c.y-6,r:r,fill:'#ffb347'})});
  F.cells=F.cells.filter(function(c){return c.y<225});
  Array.prototype.forEach.call(F.sv.querySelectorAll('.fcFl'),function(e){if(F.fl<=0)e.remove()});F.fl=Math.max(0,F.fl-dt);
  if(F.sp<=1){F.slow+=dt;if(F.slow>6){F.slow=0;toast('خیلی آهسته‌ست؛ سرعت رو یکم بیشتر کن.')}}}
 /* ---------- L2: gating ---------- */
 var G={r:0,pts:[],gate:null,sv:null,dr:null};
 var GR=[
  {t:'FSC (اندازه) و SSC (پیچیدگی داخل). لنفوسیت‌ها رو که کوچیک و ساده‌ان (پایین-چپ) گیت کن.',xl:'FSC',yl:'SSC',cl:[{x:.28,y:.22,sx:.05,sy:.05,n:40,t:1},{x:.55,y:.45,sx:.06,sy:.07,n:25},{x:.8,y:.8,sx:.07,sy:.07,n:30},{x:.08,y:.1,sx:.03,sy:.03,n:15}]},
  {t:'CD3 (محور افقی) در برابر CD4 (محور عمودی). سلول‌های T کمکی (دو مثبت) بالا-راست‌ان.',xl:'CD3',yl:'CD4',cl:[{x:.75,y:.75,sx:.06,sy:.06,n:35,t:1},{x:.75,y:.25,sx:.06,sy:.06,n:30},{x:.22,y:.22,sx:.07,sy:.07,n:30},{x:.2,y:.75,sx:.05,sy:.05,n:12}]},
  {t:'رنگ زنده/مرده روی محور عمودی. سلول‌های زنده رنگ کمی می‌گیرن (پایین). فقط زنده‌ها رو گیت کن.',xl:'FSC',yl:'رنگ مرگ',cl:[{x:.55,y:.18,sx:.12,sy:.05,n:50,t:1},{x:.4,y:.78,sx:.1,sy:.07,n:20}]}];
 function gauss(){var u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
 function l2(){clear();S.mode='l2';G.r=0;g2()}
 function g2(){art.textContent='';body.textContent='';var d=GR[G.r];G.pts=[];
  mission.innerHTML='<b>گیتینگ ('+fa(G.r+1)+' از ۳):</b> '+d.t+' روی نمودار بکش تا یه مستطیل بسازی، بعد دکمهٔ تأیید رو بزن.';
  var sv=mksv(300,230);G.sv=sv;E(sv,'rect',{x:0,y:0,width:300,height:230,fill:'#101c28'});E(sv,'rect',{x:34,y:10,width:256,height:190,fill:'#16283a',stroke:'#fff','stroke-width':1.5});
  TX(sv,162,222,d.xl,11,'#9fb2c2');TX(sv,12,105,d.yl,10,'#9fb2c2');
  var X=function(v){return 34+v*256},Y=function(v){return 200-v*190};
  d.cl.forEach(function(c){for(var i=0;i<c.n;i++){var x=clamp(c.x+gauss()*c.sx,.02,.98),y=clamp(c.y+gauss()*c.sy,.02,.98);G.pts.push({x:x,y:y,t:!!c.t,e:E(sv,'circle',{cx:X(x),cy:Y(y),r:2.6,fill:c.t?'#6ce0a0':'#7fb6ff','data-t':c.t?'1':'0'})})}});
  G.gate=E(sv,'rect',{x:0,y:0,width:0,height:0,fill:'rgba(255,216,74,.15)',stroke:'#ffd84a','stroke-width':2,'stroke-dasharray':'4 3'});G.box=null;
  var pt=function(e){var r=sv.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*300,y:(e.clientY-r.top)/r.height*230}};
  sv.addEventListener('pointerdown',function(e){if(S.mode!=='l2')return;G.dr=pt(e);G.box=null;sv.setPointerCapture&&sv.setPointerCapture(e.pointerId)});
  sv.addEventListener('pointermove',function(e){if(!G.dr)return;var p=pt(e);setG(G.dr,p)});
  sv.addEventListener('pointerup',function(e){if(!G.dr)return;var p=pt(e);setG(G.dr,p);G.dr=null});
  art.appendChild(sv);
  var bt=el('button','btn go bigb','تأیید گیت');bt.type='button';bt.id='fcOk';body.appendChild(bt);
  bt.addEventListener('click',function(){if(S.mode!=='l2')return;if(!G.box||G.box.w<10){toast('اول یه مستطیل روی نمودار بکش.');return}
   var tin=0,tt=0,oin=0;G.pts.forEach(function(p){var px=X(p.x),py=Y(p.y),inn=px>=G.box.x&&px<=G.box.x+G.box.w&&py>=G.box.y&&py<=G.box.y+G.box.h;if(p.t){tt++;if(inn)tin++}else if(inn)oin++});
   var cap=tin/tt,imp=oin/Math.max(1,tin+oin);
   if(cap<.85){mist('گیتت بعضی از سلول‌های هدف رو جا انداخته ('+fa(Math.round(cap*100))+'٪ گرفتی).');return}
   if(imp>.12){mist('گیتت سلول‌های اضافی هم گرفته. تنگ‌ترش کن.');return}
   A.beep(700,.1,'triangle');G.r++;prog(G.r,3);S.mode='wait';
   if(G.r>=3){setTimeout(function(){showResult('<h2>گیتینگ دقیق بود!</h2><p>گیت‌گذاری یعنی انتخاب جمعیت مورد نظر از میان همهٔ سلول‌ها. گیت خیلی گشاد، ناخالصی می‌گیره و گیت خیلی تنگ، سلول‌ها رو از دست می‌ده.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},400)}else{hs.set('good','گیت خوبه!');setTimeout(function(){S.mode='l2';g2()},700)}});
  prog(G.r,3);hs.set('','با انگشت یا موس روی نمودار بکش.')}
 function setG(a,b){var x=Math.min(a.x,b.x),y=Math.min(a.y,b.y),w=Math.abs(a.x-b.x),h=Math.abs(a.y-b.y);G.box={x:x,y:y,w:w,h:h};G.gate.setAttribute('x',x);G.gate.setAttribute('y',y);G.gate.setAttribute('width',w);G.gate.setAttribute('height',h)}
 /* ---------- L3: compensation ---------- */
 var C3={r:0,s:0,c:0,pts:[]};
 function l3(){clear();S.mode='l3';C3.r=0;c3()}
 function c3(){art.textContent='';body.textContent='';C3.s=pick([.25,.35,.5,.6,.45]);C3.c=0;C3.pts=[];
  mission.innerHTML='<b>جبران‌سازی ('+fa(C3.r+1)+' از ۳):</b> نمونهٔ فقط‌FITC (کنترل تک‌رنگ) کمی هم تو کانال PE نور می‌ده (سرریز طیف). لغزنده رو تنظیم کن تا جمعیت دقیقاً <b>افقی</b> بشه (روی خط چین)، یعنی سرریز حذف شده.';
  var sv=mksv(300,230);E(sv,'rect',{x:0,y:0,width:300,height:230,fill:'#101c28'});E(sv,'rect',{x:34,y:10,width:256,height:190,fill:'#16283a',stroke:'#fff','stroke-width':1.5});
  E(sv,'path',{d:'M34 124H290',stroke:'#ffd84a','stroke-width':1.5,'stroke-dasharray':'5 4'});TX(sv,162,222,'FITC',11,'#9fb2c2');TX(sv,12,105,'PE',11,'#9fb2c2');
  for(var i=0;i<60;i++){var x=.15+Math.random()*.8;C3.pts.push({x:x,n:gauss()*.015,e:E(sv,'circle',{r:2.6,fill:'#6ce0a0'})})}
  art.appendChild(sv);
  var c=el('div','ctl2','<span>جبران‌سازی</span><input id="fcC" type="range" min="0" max="80" step="1" value="0"><b>۰٪</b>');body.appendChild(c);var inp=c.querySelector('input');
  function paint(){C3.c=+inp.value/100;c.querySelector('b').textContent=fa(inp.value)+'٪';C3.pts.forEach(function(p){var y=.4+C3.s*p.x+p.n-C3.c*p.x;p.e.setAttribute('cx',34+p.x*256);p.e.setAttribute('cy',200-clamp(y,0,1)*190*1.0)})}
  inp.addEventListener('input',paint);paint();
  var bt=el('button','btn go bigb','تأیید جبران‌سازی');bt.type='button';bt.id='fcOk';body.appendChild(bt);
  bt.addEventListener('click',function(){if(S.mode!=='l3')return;
   if(Math.abs(C3.c-C3.s)>.06){mist(C3.c<C3.s?'هنوز سرریز مونده؛ جمعیت کج رو به بالاست. بیشتر جبران کن.':'بیش‌جبران شد؛ جمعیت رو به پایین کج شده. کمتر کن.');return}
   A.beep(700,.1,'triangle');C3.r++;prog(C3.r,3);S.mode='wait';
   if(C3.r>=3){setTimeout(function(){finish(['جبران‌سازی دقیق بود!','بدون جبران‌سازی، رنگ‌ها قاطی می‌شن و جمعیت‌های دروغین می‌سازن. همیشه با کنترل‌های تک‌رنگ تنظیم کن.'])},400)}else{hs.set('good','عالی!');setTimeout(function(){S.mode='l3';c3()},700)}});
  prog(C3.r,3);hs.set('','جمعیت باید موازی خط چین زرد بشه.')}
 INTRO=[['۱. جریان تک‌سلولی','سرعت نمونه رو تنظیم کن تا سلول‌ها یکی‌یکی از لیزر رد بشن.',l1],['۲. گیتینگ','روی نمودار، جمعیت درست رو با مستطیل جدا کن.',l2],['۳. جبران‌سازی','سرریز رنگ‌ها رو با لغزنده حذف کن.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> فلوسایتومتر سلول‌ها رو یکی‌یکی از جلوی لیزر رد می‌کنه و اندازه و رنگ هر کدوم رو می‌خونه. جریان رو تنظیم کن، جمعیت‌ها رو گیت کن و رنگ‌ها رو جبران کن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l1')tickF(dt)}};
}
LD.dev.fc=flowc;

})();
