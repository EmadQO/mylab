(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function geldoc(b){
 head(b,'ژل داک');
 A.css('gdx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#7a4bd1}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#7a4bd1"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('geldoc.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.gd=Math.max(save.gd,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

  function fs(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 var G={sel:null,done:0,r:0,t:1,A:1,q:0,ans:0};
 /* gel drawing helper: lanes with bands */
 function gelSV(w,h,lanes,opt){var sv=mksv(w,h);E(sv,'rect',{x:0,y:0,width:w,height:h,fill:'#0a0f16'});
  var ml=opt.ml||0,lw=(w-20-ml)/lanes.length;lanes.forEach(function(L,i){var x=10+ml+i*lw;E(sv,'rect',{x:x+4,y:12,width:lw-8,height:10,rx:2,fill:'#1b2633'});
   L.forEach(function(bd){var y=bd[0],d=bd[1];var o=Math.min(1,d);var sat=d>=opt.sat;
    var r=E(sv,'rect',{x:x+6,y:y-(sat?4:2),width:lw-12,height:sat?9:4,rx:2,fill:sat?'#ffffff':'#ff9a3a',opacity:o,'data-d':d.toFixed(2)});if(sat)r.setAttribute('filter','');
    if(sat)E(sv,'rect',{x:x+3,y:y-8,width:lw-6,height:17,rx:6,fill:'#ffffff',opacity:.35})})});return sv}
 function ypos(bp){return 24+ (Math.log(3000)-Math.log(bp))/(Math.log(3000)-Math.log(100))*(190-24-10)}
 /* L1: match stain to light */
 var ST=[['اتیدیوم بروماید','uv'],['GelRed','uv'],['SYBR Safe','blue'],['کوماسی بلو','white']];
 var MD={uv:'نور UV (فرابنفش)',blue:'نور آبی',white:'نور سفید'};
 function l1(){clear();S.mode='l1';G.sel=null;G.done=0;
  mission.innerHTML='<b>رنگ و نور:</b> هر رنگ ژل با یه نور خاص دیده می‌شه. اول رنگ رو انتخاب کن، بعد نوری که باید روشن کنی. UV برای پوست و چشم خطرناکه، پس در دستگاه باید بسته بشه.';
  var sv=mksv(300,150);E(sv,'rect',{x:0,y:0,width:300,height:150,fill:'#1d2b3a'});E(sv,'rect',{x:60,y:30,width:180,height:90,rx:8,fill:'#0a0f16',stroke:'#c4ccd4','stroke-width':4});
  G.sg=E(sv,'rect',{x:70,y:40,width:160,height:70,rx:4,fill:'#7a5cff',opacity:0});G.tx=TX(sv,150,85,'',12,'#fff');
  E(sv,'rect',{x:100,y:122,width:100,height:16,rx:3,fill:'#c4ccd4',stroke:'#14202e'});art.appendChild(sv);
  var rs=el('div','','');rs.style.cssText='margin:10px 16px 0;font-weight:800;font-size:13px';rs.textContent='رنگ ژل:';body.appendChild(rs);
  var g=el('div','pbs','');g.style.gridTemplateColumns='1fr 1fr';
  shuf(ST).forEach(function(s){var b=el('button','pbtn',s[0]);b.type='button';b.setAttribute('data-m',s[1]);b.addEventListener('click',function(){if(S.mode!=='l1'||b.disabled)return;G.sel=b;g.querySelectorAll('.pbtn').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel')});g.appendChild(b)});body.appendChild(g);
  var rm=el('div','','');rm.style.cssText='margin:10px 16px 0;font-weight:800;font-size:13px';rm.textContent='نور دستگاه:';body.appendChild(rm);
  var g2=el('div','pbs','');g2.style.gridTemplateColumns='1fr 1fr 1fr';
  ['uv','blue','white'].forEach(function(m){var b=el('button','pbtn',MD[m]);b.type='button';b.id='gdM'+m;b.addEventListener('click',function(){if(S.mode!=='l1')return;
   if(!G.sel){toast('اول یه رنگ ژل انتخاب کن.');return}
   if(G.sel.getAttribute('data-m')===m){G.sel.disabled=true;G.sel.classList.remove('sel');G.sel.classList.add('sel');G.sel.textContent='✓ '+G.sel.textContent;G.sel=null;G.done++;prog(G.done,4);A.beep(650,.06,'triangle');
    var c={uv:'#7a5cff',blue:'#3fa0ff',white:'#f5f5f5'}[m];G.sg.setAttribute('fill',c);G.sg.setAttribute('opacity',.55);G.tx.textContent=MD[m];
    if(G.done>=4){S.mode='none';setTimeout(function(){showResult('<h2>نور‌ها رو درست وصل کردی!</h2><p>اتیدیوم بروماید و GelRed با UV دیده می‌شن. SYBR Safe با نور آبی ایمن‌تره و کوماسی (پروتئین) با نور سفید دیده می‌شه. موقع UV در دستگاه رو ببند و دستکش بپوش.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},500)}}
   else{mist('این رنگ با '+MD[m]+' دیده نمی‌شه.')}});g2.appendChild(b)});body.appendChild(g2);prog(0,4);hs.set('','اول رنگ، بعد نور.')}
 /* L2: exposure */
 var AM=[.35,1,.25];
 var W=[.25,.45,.7,1,.6];
 function l2(){clear();S.mode='l2';G.r=0;e2()}
 function e2(){art.textContent='';body.textContent='';G.A=AM[G.r];G.t=1;
  mission.innerHTML='<b>زمان نوردهی ('+fa(G.r+1)+' از ۳):</b> با اسلایدر زمان نوردهی رو طوری تنظیم کن که ضعیف‌ترین باند دیده بشه و روشن‌ترین باند سفید و سیر نشه. بعد «عکس بگیر» رو بزن.';
  G.sv=gelSV(300,120,[[],[],[]],{sat:2});G.sv.setAttribute('data-a',G.A);art.appendChild(G.sv);G.sv.id='gdGel';
  var c=el('div','ctl2','<span>نوردهی</span><input type="range" id="gdE" min="0.2" max="10" step="0.1" value="1"><b id="gdEv">۱٫۰ ثانیه</b>');body.appendChild(c);
  G.inp=c.querySelector('#gdE');G.ev=c.querySelector('#gdEv');G.inp.addEventListener('input',function(){G.t=+G.inp.value;G.ev.textContent=fs(G.t.toFixed(1))+' ثانیه';draw()});
  G.st=el('div','','');G.st.style.cssText='margin:8px 16px 0;padding:8px 10px;border:3px solid #14202e;background:#fff8e8;font-weight:800;font-size:13px';body.appendChild(G.st);
  var bt=el('button','btn go bigb','📸 عکس بگیر');bt.id='gdCap';bt.type='button';bt.addEventListener('click',cap);body.appendChild(bt);
  draw();prog(G.r,3);hs.set('','کم باشه باند ضعیف دیده نمی‌شه، زیاد باشه همه سفید می‌شن.')}
 function dv(w){return 1-Math.exp(-G.A*w*G.t)}
 function draw(){var sv=G.sv;sv.textContent='';E(sv,'rect',{x:0,y:0,width:300,height:120,fill:'#0a0f16'});
  var lw=(300-20)/3;for(var i=0;i<3;i++){var x=10+i*lw;E(sv,'rect',{x:x+4,y:8,width:lw-8,height:8,rx:2,fill:'#1b2633'});
   for(var j=0;j<5;j++){var d=dv(W[j]);var y=26+j*18;if(i===1)d=dv(W[4-j]);var sat=d>.9;
    E(sv,'rect',{x:x+8,y:y-(sat?4:0),width:lw-16,height:sat?12:5,rx:3,fill:sat?'#fff':'#ff9a3a',opacity:Math.max(.04,d)});if(sat)E(sv,'rect',{x:x+3,y:y-9,width:lw-6,height:22,rx:8,fill:'#fff',opacity:.3})}}
  var mx=dv(1),mn=dv(.25),st;if(mx>.9)st='⚠️ روشن‌ترین باند سیر شده (saturated).';else if(mn<.3)st='🔅 ضعیف‌ترین باند هنوز کم‌نوره.';else st='✅ نوردهی خوبه. عکس بگیر.';
  if(G.st&&G.stt!==st){G.stt=st;G.st.textContent=st}}
 function cap(){if(S.mode!=='l2')return;var mx=dv(1),mn=dv(.25);
  if(mx>.9){mist('باندهای روشن سیر شدن و جزئیات از دست رفت. زمان رو کم کن.');return}
  if(mn<.3){mist('باندهای ضعیف دیده نمی‌شن. زمان رو بیشتر کن.');return}
  A.beep(750,.1,'triangle');G.r++;prog(G.r,3);S.mode='wait';
  if(G.r>=3){setTimeout(function(){showResult('<h2>عکس‌ها شفاف شدن!</h2><p>نوردهی کم، باند ضعیف رو نشون نمی‌ده و نوردهی زیاد باند رو سیر می‌کنه؛ هیچ‌کدوم برای تخمین مقدار یا اندازه خوب نیست. مقدار DNA روی زمان لازم اثر داره.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},400)}else{hs.set('good','عالی!');setTimeout(function(){S.mode='l2';e2()},800)}}
 /* L3: read gel */
 var LAD=[100,200,300,500,750,1000,1500,2000,3000];
 var Z={n:0,cy:100,cur:false,task:null};
 function bpAt(y){var f=(y-24)/(190-24-10);return Math.exp(Math.log(3000)-f*(Math.log(3000)-Math.log(100)))}
 function l3(){clear();S.mode='l3';Z.n=0;q3()}
 function q3(){art.textContent='';body.textContent='';
  if(Z.n>=4){S.mode='none';finish(['ژل رو حرفه‌ای خوندی!','نردبان اندازه رو نشون می‌ده، باند پایین‌تر کوچیک‌تره، لاین بدون باند کنترل منفیه و اسمیر نشونهٔ DNA تخریب‌شده‌ست.']);return}
  var k=['size','find','neg','smear'][Z.n],lane=function(b){return b?[[ypos(b),.9]]:[]},ladder=LAD.map(function(b){return [ypos(b),.9]});
  var lanes,ans=0,bp=0,T={k:k};
  if(k==='size'){bp=pick([350,450,650,850,1200]);lanes=[ladder,lane(bp),lane(pick([250,1800])),lane(pick([600,1000]))];ans=1;T.bp=bp}
  if(k==='find'){var bs=shuf([400,800,1600]);lanes=[ladder].concat(bs.map(lane));T.bp=800;ans=bs.indexOf(800)+1}
  if(k==='neg'){ans=1+Math.floor(Math.random()*3);lanes=[ladder];for(var i=1;i<=3;i++)lanes.push(i===ans?[]:lane(700))}
  if(k==='smear'){ans=1+Math.floor(Math.random()*3);lanes=[ladder];for(var i=1;i<=3;i++)lanes.push(i===ans?[[ypos(150),.35],[ypos(300),.35],[ypos(600),.4],[ypos(1200),.4],[ypos(2500),.3]]:lane(pick([500,900])))}
  T.ans=ans;Z.task=T;Z.cur=k==='size';Z.cy=100;
  var ml=30,lw=(300-20-ml)/lanes.length;var sv=gelSV(300,200,lanes,{sat:2,ml:ml});sv.id='gdS3';sv.setAttribute('data-ans',ans);sv.style.touchAction='none';
  LAD.forEach(function(b){TX(sv,34,ypos(b)+3,fa(b),9,'#c9d6e2','end')});
  for(var i=0;i<lanes.length;i++){TX(sv,10+ml+i*lw+lw/2,10,i?fa(i):'L',9,'#ffd84a');var hr=E(sv,'rect',{x:10+ml+i*lw,y:14,width:lw,height:180,fill:'#fff',opacity:.01,'data-lane':i,style:'cursor:pointer'});(function(i){hr.addEventListener('click',function(){tapL(i)})})(i);
   if(i===ans&&k==='size')sv.setAttribute('data-by',ypos(bp).toFixed(1))}
  Z.cl=E(sv,'path',{d:'M12 100H292',stroke:'#6ce0a0','stroke-width':2,'stroke-dasharray':'5 3',opacity:Z.cur?1:0});Z.ct=TX(sv,288,96,'',10,'#6ce0a0','end');
  art.appendChild(sv);Z.sv=sv;
  var q={size:'نشانگر سبز رو بکش (یا با دکمه‌ها جابه‌جا کن) تا روی باند <b>خط ۱</b> بیفته. بعد «ثبت اندازه» رو بزن؛ عددی که نشانگر نشون می‌ده اندازهٔ باند رو به bp می‌گه.',find:'کدوم خط باند <b>۸۰۰ جفت‌باز</b> داره؟ روی همون خط بزن. (با نردبان مقایسه کن)',neg:'کدوم خط <b>کنترل منفی</b> (بدون DNA) ـه؟ روی همون خط بزن.',smear:'یکی از خط‌ها به‌جای باند تمیز <b>اسمیر</b> (رگهٔ پیوسته) داره، یعنی DNAش تخریب شده. روی اون خط بزن.'}[k];
  mission.innerHTML='<b>کار '+fa(Z.n+1)+' از ۴:</b> '+q;
  Z.st=el('div','','');Z.st.style.cssText='background:#14202e;color:#fff;padding:8px 10px;margin:0 0 8px;font-size:13px;line-height:1.9;border:2px solid #14202e';body.appendChild(Z.st);
  if(Z.cur){
   var g=el('div','pbs','');g.style.gridTemplateColumns='1fr 1fr 1fr';
   [['⬆️ بالاتر',-3,'gdUp'],['⬇️ پایین‌تر',3,'gdDn']].forEach(function(x){var bt=el('button','pbtn',x[0]);bt.id=x[2];bt.type='button';bt.style.minHeight='46px';bt.addEventListener('click',function(){setC(Z.cy+x[1])});g.appendChild(bt)});
   var ok=el('button','pbtn','✅ ثبت اندازه');ok.id='gdOK';ok.type='button';ok.style.minHeight='46px';ok.addEventListener('click',regS);g.appendChild(ok);body.appendChild(g);
   var P=function(e){var pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(sv.getScreenCTM().inverse())};
   var dr=false;sv.addEventListener('pointerdown',function(e){if(S.mode!=='l3')return;dr=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}setC(P(e).y)});sv.addEventListener('pointermove',function(e){if(dr)setC(P(e).y)});sv.addEventListener('pointerup',function(){dr=false});sv.addEventListener('pointercancel',function(){dr=false});
   setC(100)}
  else{Z.st.innerHTML='👉 روی خطی که فکر می‌کنی درسته بزن.';}
  prog(Z.n,4);hs.set('','')}
 function setC(y){y=Math.max(24,Math.min(185,y));Z.cy=y;Z.cl.setAttribute('d','M12 '+y+'H292');Z.ct.setAttribute('y',y-4);Z.ct.textContent='≈ '+fa(Math.round(bpAt(y)/10)*10)+' bp';Z.st.innerHTML='نشانگر روی <b>'+fa(Math.round(bpAt(y)/10)*10)+' جفت‌باز</b> قرار داره.<br>باند خط ۱ رو پیدا کن و نشانگر رو روش بذار.';Z.sv.setAttribute('data-cy',y.toFixed(1))}
 function nextT(){Z.n++;prog(Z.n,4);S.mode='wait';setTimeout(function(){S.mode='l3';q3()},800)}
 function regS(){if(S.mode!=='l3'||Z.task.k!=='size')return;var by=ypos(Z.task.bp);if(Math.abs(Z.cy-by)<=7){A.beep(700,.1,'triangle');toast('درسته! اندازهٔ باند حدود '+fa(Z.task.bp)+' bp');nextT()}else mist('نشانگر هنوز روی باند نیست. باند خط ۱ رو پیدا کن و نشانگر رو دقیقاً روش بذار.')}
 function tapL(i){if(S.mode!=='l3'||Z.task.k==='size'||i===0)return;if(i===Z.task.ans){A.beep(700,.1,'triangle');var m={find:'درسته! باند ۸۰۰ تقریباً بین ۷۵۰ و ۱۰۰۰ نردبانه.',neg:'درسته! کنترل منفی نباید باند بده.',smear:'درسته! اسمیر یعنی DNA تکه‌تکه شده.'}[Z.task.k];toast(m);nextT()}else mist(Z.task.k==='find'?'اندازهٔ باندش با ۸۰۰ نمی‌خونه. با نردبان مقایسه کن.':Z.task.k==='neg'?'این خط باند داره؛ کنترل منفی باید خالی باشه.':'این خط باند تمیز داره، اسمیر نیست.')}
 INTRO=[['۱. رنگ و نور','نور مناسب هر رنگ ژل رو پیدا کن.',l1],['۲. زمان نوردهی','عکس رو نه کم‌نور بگیر نه سیر.',l2],['۳. خط‌کش روی ژل','اندازهٔ باند رو با نشانگر بخون و لاین‌های خاص رو پیدا کن.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> ژل داک از ژل الکتروفورز عکس می‌گیره. نور درست رو انتخاب کن، نوردهی رو تنظیم کن و باندها رو بخون.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){}};
}
LD.dev.gd=geldoc;

})();
