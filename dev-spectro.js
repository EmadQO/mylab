(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function spectro(b){
 head(b,'اسپکتروفتومتر');
 A.css('sp','.spsv{width:100%;display:block;background:#14202e;border:4px solid #14202e;touch-action:manipulation}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 13.5px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.spctl{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.spctl input{flex:1;accent-color:#1aa7c0;min-width:0;height:28px}.spctl b{width:64px;text-align:left;flex:none}.spb{margin:12px 16px 0;width:calc(100% - 32px);height:56px;font-size:19px;user-select:none;-webkit-user-select:none;touch-action:none}.spq{margin:8px 16px 0;font-weight:800;font-size:14.5px;line-height:1.8}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#1aa7c0"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('spectrophotometer.html'));
 var S={lv:0,mist:0,mode:'none'};
 function setHud(){hud.querySelector('.lvn').textContent='مرحلهٔ '+fa(S.lv+1)+' از ۳';hud.querySelector('.bsm').textContent='خطا: '+fa(S.mist)}
 function mist(m){S.mist++;setHud();toast(m);art.classList.remove('hit');void art.offsetWidth;art.classList.add('hit');A.beep(120,.25,'sawtooth')}
 function clear(){art.textContent='';body.textContent='';mtP.hidden=true;S.mode='none'}
 function prog(n,t){mtP.hidden=false;mtP.querySelector('i').style.width=Math.round(n/t*100)+'%';mtP.querySelector('b').textContent=fa(n)+'/'+fa(t)}
 function E(p,t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
 function mksv(h){var s=E(null,'svg',{viewBox:'0 0 300 '+(h||200),class:'spsv'});s.setAttribute('direction','ltr');return s}
 function rnd(a,b){return a+Math.random()*(b-a)}
 function TX(p,x,y,t,sz,fill,anc){var e=E(p,'text',{x:x,y:y,'font-size':sz||11,fill:fill||'#fff','text-anchor':anc||'middle','font-family':'Vazirmatn,Tahoma,sans-serif'});e.textContent=t;return e}
 /* ---------- L1: cuvette prep ---------- */
 var C={r:0,step:0,fill:0,hold:false,sm:0,sv:null,lq:null};
 var MAT=[['۲۶۰ نانومتر (اندازه‌گیری DNA، نور فرابنفش)','کوارتز'],['۵۹۵ نانومتر (رنگ برادفورد)، یک‌بار مصرف و ارزان','پلاستیک']];
 function l1(){clear();S.mode='l1';C.r=0;c1(0)}
 function c1(step){
  art.textContent='';body.textContent='';C.step=step;
  var sv=mksv(200);C.sv=sv;
  var cvx=E(sv,'g',{});E(cvx,'rect',{x:105,y:20,width:90,height:160,rx:6,fill:'#dff4f8',stroke:'#eaf7fa','stroke-width':4,opacity:.9});
  C.lq=E(cvx,'rect',{x:109,y:176,width:82,height:0,fill:'#e8805a'});
  E(sv,'path',{d:'M105 56h-14M105 104h-14',stroke:'#fff','stroke-width':2});TX(sv,66,60,'حداکثر',10,'#f3b0a6');TX(sv,66,108,'حداقل',10,'#9be3c8');
  if(step===0){E(sv,'rect',{x:105,y:56,width:90,height:48,fill:'#3fbf6c',opacity:.25});}
  art.appendChild(sv);
  if(step===0){
   mission.innerHTML='<b>پر کردن کوت ('+fa(C.r+1)+' از ۲):</b> دکمه رو نگه دار تا کوت پر بشه. رهاش کن وقتی مایع تو ناحیهٔ سبز بود. کم باشه نور از مایع رد نمی‌شه و زیاد باشه سرریز می‌کنه.';
   var bt=el('button','btn go spb','نگه دار تا پر بشه');bt.type='button';body.appendChild(bt);C.fill=0;C.hold=false;S.mode='l1';
   function dn(e){e.preventDefault();if(S.mode==='l1')C.hold=true}
   function up(){if(!C.hold)return;C.hold=false;var lv=C.fill;
    if(lv>=.45&&lv<=.75){A.beep(660,.08,'triangle');hs.set('good','حجم درسته!');setTimeout(function(){c1(1)},400)}
    else{mist(lv<.45?'کم بود. مایع باید بالاتر از خط حداقل بیاد.':'زیاد بود و سرریز کرد.');C.fill=0}}
   bt.addEventListener('pointerdown',dn);bt.addEventListener('pointerup',up);bt.addEventListener('pointerleave',up);bt.addEventListener('pointercancel',up);
   bt.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){dn(e)}});bt.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter')up()});
   C.bt=bt;prog(C.r*3,6);hs.set('','دکمه رو نگه دار.');
  }
  if(step===1){
   C.lq.setAttribute('y',176-.6*160);C.lq.setAttribute('height',.6*160);
   mission.innerHTML='<b>تمیز کردن کوت ('+fa(C.r+1)+' از ۲):</b> اثر انگشت روی وجه‌های شفاف جلوی نور رو می‌گیره. روی هر لکه بزن تا پاک بشه. کوت رو از کناره‌های مات بگیر.';
   C.sm=0;var pts=[[125,50],[165,80],[135,120],[170,150]];C.n=pts.length;
   pts.forEach(function(p){var g=E(sv,'g',{style:'cursor:pointer'});E(g,'circle',{cx:p[0],cy:p[1],r:13,fill:'#8a7a60',opacity:.55,class:'smg'});E(g,'circle',{cx:p[0],cy:p[1],r:22,fill:'transparent'});
    g.addEventListener('click',function(){if(S.mode!=='l1'||g.getAttribute('data-x'))return;g.setAttribute('data-x','1');g.style.opacity=0;A.beep(800,.04,'triangle');C.sm++;hs.set('good','تمیز شد: '+fa(C.sm)+' از '+fa(C.n));if(C.sm>=C.n)setTimeout(function(){c1(2)},350)})});
   E(sv,'rect',{x:99,y:20,width:6,height:160,fill:'url(#)',opacity:0});prog(C.r*3+1,6);hs.set('','روی لکه‌ها بزن.');
  }
  if(step===2){
   C.lq.setAttribute('y',176-.6*160);C.lq.setAttribute('height',.6*160);
   var m=MAT[C.r];mission.innerHTML='<b>جنس کوت ('+fa(C.r+1)+' از ۲):</b> می‌خوای در '+m[0]+' اندازه بگیری. کوت مناسب رو انتخاب کن.';
   var list=['پلاستیک','شیشه','کوارتز'];list.forEach(function(n){var bt=el('button','pop',n==='کوارتز'?'کوارتز (شفاف تا فرابنفش)':(n==='شیشه'?'شیشه (فقط نور مرئی)':'پلاستیک (یک‌بار مصرف، مرئی)'));bt.type='button';bt.setAttribute('data-ok',n===m[1]?'1':'0');
    bt.addEventListener('click',function(){if(S.mode!=='l1')return;
     if(n===m[1]){bt.classList.add('ok');A.beep(700,.1,'triangle');C.r++;if(C.r>=2){S.mode='none';prog(6,6);setTimeout(function(){showResult('<h2>کوت آماده‌ست!</h2><p>کوت باید تا حجم درست پر بشه، وجه‌های شفافش تمیز باشن و جنسش به طول موج بخوره: کوارتز برای فرابنفش، پلاستیک یا شیشه برای نور مرئی.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},400)}else setTimeout(function(){c1(0)},500)}
     else{bt.classList.add('bad');bt.disabled=true;mist(n==='شیشه'?'شیشه نور فرابنفش رو جذب می‌کنه.':(n==='پلاستیک'?'پلاستیک معمولی فرابنفش رو جذب می‌کنه.':'برای نور مرئی ارزان‌تر از کوارتز هم کار می‌کنه.'))}});body.appendChild(bt)});
   prog(C.r*3+2,6);hs.set('','با طول موج جنس رو انتخاب کن.');
  }
 }
 /* ---------- L2: lambda max ---------- */
 var P={r:0,lam:0,wl:550,trace:[],sv:null,pt:null};
 function absAt(l){return 1.2*Math.exp(-Math.pow((l-P.lam)/42,2))+.03}
 function l2(){clear();S.mode='l2';P.r=0;p2()}
 function p2(){
  art.textContent='';body.textContent='';
  var opts=[470,520,560,610,640];P.lam=opts[Math.floor(Math.random()*opts.length)];P.wl=P.r?420:680;P.trace=[];
  mission.innerHTML='<b>پیدا کردن λmax ('+fa(P.r+1)+' از ۲):</b> طول موجی رو پیدا کن که نمونه بیشترین جذب رو داره. طول موج رو حرکت بده و نمودار رو دنبال کن. وقتی روی قله بودی «تأیید» رو بزن.';
  var sv=mksv(200);P.sv=sv;
  var grd=E(sv,'defs',{});grd.innerHTML='<linearGradient id="spg"><stop offset="0" stop-color="#7a3cff"/><stop offset=".18" stop-color="#2f6bd6"/><stop offset=".38" stop-color="#2ec4a6"/><stop offset=".58" stop-color="#ffd84a"/><stop offset=".78" stop-color="#ff8a2e"/><stop offset="1" stop-color="#d6453a"/></linearGradient>';
  E(sv,'rect',{x:20,y:170,width:260,height:14,fill:'url(#spg)'});
  E(sv,'path',{d:'M20 20V160H280',fill:'none',stroke:'#fff','stroke-width':2});TX(sv,150,198,'طول موج (nm)',10);TX(sv,12,90,'A',11);
  [400,500,600,700].forEach(function(v){var x=20+(v-400)/300*260;E(sv,'path',{d:'M'+x+' 160v5',stroke:'#fff'});TX(sv,x,168,fa(v),8)});
  P.line=E(sv,'polyline',{points:'',fill:'none',stroke:'#ffd84a','stroke-width':2.5});P.dot=E(sv,'circle',{r:5,fill:'#fff',stroke:'#14202e','stroke-width':2});P.cur=E(sv,'path',{d:'M0 170V160',stroke:'#fff','stroke-dasharray':'3 3'});
  P.rd=TX(sv,150,14,'',12,'#ffd84a');
  art.appendChild(sv);
  var c=el('div','spctl','<span>طول موج</span><input id="spL" type="range" min="400" max="700" step="1" value="'+P.wl+'"><b></b>');body.appendChild(c);
  var sl=c.querySelector('input'),sb=c.querySelector('b');
  function upd(){P.wl=+sl.value;sb.textContent=fa(P.wl)+' nm';var a=absAt(P.wl),x=20+(P.wl-400)/300*260,y=160-a/1.3*140;P.dot.setAttribute('cx',x);P.dot.setAttribute('cy',y);P.cur.setAttribute('d','M'+x+' 170V'+y);P.rd.textContent='A = '+fa(a.toFixed(2));P.trace.push(x.toFixed(0)+','+y.toFixed(0));P.trace.sort(function(a,b){return a.split(',')[0]-b.split(',')[0]});P.line.setAttribute('points',P.trace.join(' '))}
  sl.addEventListener('input',upd);upd();
  var ok=el('button','btn go spb','تأیید این قله');ok.type='button';body.appendChild(ok);
  ok.addEventListener('click',function(){if(S.mode!=='l2')return;
   if(Math.abs(P.wl-P.lam)<=12){A.beep(700,.1,'triangle');P.r++;prog(P.r,2);
    if(P.r>=2){S.mode='none';setTimeout(function(){showResult('<h2>قله رو پیدا کردی!</h2><p>بیشترین حساسیت اندازه‌گیری در λmax هست، چون تغییر کوچک غلظت بیشترین تغییر جذب رو می‌ده. همیشه اندازه‌گیری رو در λmax انجام بده.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},350)}else{hs.set('good','درست بود!');setTimeout(p2,500)}}
   else mist('قله اینجا نیست. جایی که A بیشتره رو پیدا کن.')});
  prog(P.r,2);hs.set('','اول سراسر طیف رو بگرد.');
 }
 /* ---------- L3: calibration ---------- */
 function fs(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 var K={n:0,pts:[],AL:.05,AR:.5,ph:1,mk:50,sl:.0072,cu:0,drag:null};
 function l3(){clear();S.mode='l3';K.n=0;k3r()}
 function k3r(){art.textContent='';body.textContent='';K.ph=1;K.sl=.006+Math.random()*.003;K.AL=.08;K.AR=.4;K.mk=50;K.cu=[30,40,55,65,80][Math.floor(Math.random()*5)];
  var cs=[10,25,50,75,100],bad=K.n===1?2:(K.n===0?-1:3);K.pts=cs.map(function(c,i){var A=K.sl*c+(Math.random()-.5)*.03;if(i===bad)A+=(Math.random()<.5?1:-1)*.17;return {c:c,A:Math.max(.01,A),out:i===bad,ex:false}});
  mission.innerHTML='<b>منحنی کالیبراسیون ('+fa(K.n+1)+' از ۳):</b> ۱) دو دستهٔ دایره‌ای (سر چپ و راست خط) رو بالا و پایین بکش تا خط از میان نقطه‌های استاندارد (نقطه‌های سفید) بگذره. اگه یه نقطه معلومه خراب بوده (مثلاً حباب تو کوت)، روش بزن تا حذفش کنی. ۲) وقتی R² از ۰٫۹۸ بیشتر شد، «خط خوبه» رو بزن و بعد غلظت نمونهٔ مجهول رو پیدا کن.';
  var sv=mksv(200);sv.id='spS3';sv.style.touchAction='none';
  var X=function(c){return 36+c/100*240},Y=function(a){return 170-a/.8*140};K.X=X;K.Y=Y;
  E(sv,'path',{d:'M36 16V170H284',fill:'none',stroke:'#fff','stroke-width':2});TX(sv,160,194,'غلظت (µg/mL)',10);TX(sv,14,92,'A',11);
  [0,25,50,75,100].forEach(function(v){var x=X(v);E(sv,'path',{d:'M'+x+' 170v5',stroke:'#fff'});TX(sv,x,184,fa(v),8)});[0,.2,.4,.6,.8].forEach(function(v){var y=Y(v);E(sv,'path',{d:'M31 '+y+'h5',stroke:'#fff'});TX(sv,24,y+3,fa(v.toFixed(1)),8,'#fff','end')});
  K.ln=E(sv,'line',{x1:X(0),y1:Y(K.AL),x2:X(100),y2:Y(K.AR),stroke:'#ffd84a','stroke-width':3});
  K.cs=K.pts.map(function(p,i){var c=E(sv,'circle',{cx:X(p.c),cy:Y(p.A),r:6,fill:'#fff',stroke:'#14202e','stroke-width':1,style:'cursor:pointer','data-i':i,'data-c':p.c,'data-a':p.A.toFixed(4),'data-out':p.out?1:0});c.addEventListener('click',function(){tapP(i)});return c});
  K.hL=E(sv,'circle',{cx:X(0),cy:Y(K.AL),r:11,fill:'#ffd84a',stroke:'#14202e','stroke-width':3,'data-h':'L',style:'cursor:ns-resize'});K.hR=E(sv,'circle',{cx:X(100),cy:Y(K.AR),r:11,fill:'#ffd84a',stroke:'#14202e','stroke-width':3,'data-h':'R',style:'cursor:ns-resize'});
  K.sl2=E(sv,'line',{x1:36,y1:0,x2:284,y2:0,stroke:'#e8805a','stroke-dasharray':'4 3','stroke-width':1.5,opacity:0});K.slT=TX(sv,282,0,'نمونه',9,'#e8805a','end');K.slT.setAttribute('opacity',0);
  K.mkL=E(sv,'line',{x1:0,y1:16,x2:0,y2:170,stroke:'#6ce0a0','stroke-width':2,opacity:0});K.mkC=E(sv,'circle',{cx:0,cy:0,r:8,fill:'#6ce0a0',stroke:'#14202e','stroke-width':2,opacity:0});
  sv.setAttribute('data-pts',JSON.stringify(K.pts.map(function(p){return [p.c,+p.A.toFixed(4),p.out?1:0]})));
  var P=function(e){var pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(sv.getScreenCTM().inverse())};
  var pdn=function(e){if(S.mode!=='l3')return;var t=e.target;if(K.ph===1&&t.getAttribute&&t.getAttribute('data-h')){K.drag=t.getAttribute('data-h');try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}else if(K.ph===2){K.mv=true;setMk(P(e).x);try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}};
  var pmv=function(e){if(S.mode!=='l3')return;if(K.drag){var a=Math.max(-.05,Math.min(.8,(170-P(e).y)/140*.8));if(K.drag==='L')K.AL=a;else K.AR=a;upd()}else if(K.mv)setMk(P(e).x)};
  var pup=function(){K.drag=null;K.mv=false};
  sv.addEventListener('pointerdown',pdn);sv.addEventListener('pointermove',pmv);sv.addEventListener('pointerup',pup);sv.addEventListener('pointercancel',pup);
  art.appendChild(sv);K.sv=sv;
  K.st=el('div','','');K.st.style.cssText='background:#14202e;color:#fff;padding:8px 10px;margin:0 0 8px;font-size:13px;line-height:1.9;border:2px solid #14202e';body.appendChild(K.st);
  K.ok=el('button','btn go bigb','✅ خط خوبه');K.ok.id='spFit';K.ok.type='button';K.ok.style.minHeight='52px';body.appendChild(K.ok);K.ok.addEventListener('click',fitOK);
  K.rd=el('button','btn go bigb','📍 ثبت غلظت');K.rd.id='spOK';K.rd.type='button';K.rd.style.minHeight='52px';K.rd.hidden=true;body.appendChild(K.rd);K.rd.addEventListener('click',readOK);
  prog(K.n,3);upd();hs.set('','دسته‌ها رو بکش تا خط به نقطه‌ها برسه.')}
 function r2(){var P=K.pts.filter(function(p){return !p.ex});if(P.length<3)return 0;var m=P.reduce(function(s,p){return s+p.A},0)/P.length,sr=0,st=0;P.forEach(function(p){var y=K.AL+(K.AR-K.AL)*p.c/100;sr+=Math.pow(p.A-y,2);st+=Math.pow(p.A-m,2)});return Math.max(0,1-sr/st)}
 function upd(){K.ln.setAttribute('y1',K.Y(K.AL));K.ln.setAttribute('y2',K.Y(K.AR));K.hL.setAttribute('cy',K.Y(K.AL));K.hR.setAttribute('cy',K.Y(K.AR));K.cs.forEach(function(c,i){c.setAttribute('fill',K.pts[i].ex?'#555':'#fff');c.setAttribute('opacity',K.pts[i].ex?.35:1)});
  if(K.ph===1){var r=r2();K.rr=r;K.st.innerHTML='R² = <b>'+fs(r.toFixed(3))+'</b> '+(r>=.98?'✅ عالیه! «خط خوبه» رو بزن.':'(باید حداقل ۰٫۹۸ بشه)')+(K.pts.some(function(p){return p.out&&!p.ex})?'<br>⚠️ یه نقطه معلومه از بقیه دوره.':'')}}
 function tapP(i){if(S.mode!=='l3'||K.ph!==1)return;var p=K.pts[i];if(p.ex){p.ex=false;upd();return}
  if(!p.out){mist('این نقطه به بقیه می‌خونه و خراب نیست؛ حذفش نکن.');return}p.ex=true;A.beep(600,.08,'triangle');toast('حذف شد. نقطهٔ پرت معمولاً از حباب، کثیفی کوت یا خطای رقیق‌سازیه.');upd()}
 function fitOK(){if(S.mode!=='l3'||K.ph!==1)return;if(K.rr<.98){mist('خط هنوز از نقطه‌ها دوره (R² کمه). دسته‌ها رو جابه‌جا کن یا نقطهٔ خراب رو حذف کن.');return}
  K.ph=2;K.sv.setAttribute('data-cu',K.cu);K.ok.hidden=true;K.rd.hidden=false;K.hL.setAttribute('opacity',.3);K.hR.setAttribute('opacity',.3);var A=K.sl*K.cu;K.A=A;var y=K.Y(A);K.sl2.setAttribute('y1',y);K.sl2.setAttribute('y2',y);K.sl2.setAttribute('opacity',1);K.slT.setAttribute('y',y-4);K.slT.setAttribute('opacity',1);K.mkL.setAttribute('opacity',1);K.mkC.setAttribute('opacity',1);setMk(K.X(50));
  mission.innerHTML='<b>غلظت نمونه:</b> خط نارنجی چین جذب نمونهٔ مجهوله ('+fs(A.toFixed(2))+'). روی محور غلظت بکش یا بزن تا نشانهٔ سبز جایی بیاد که خط زرد به جذب نمونه می‌رسه، بعد «ثبت غلظت».'}
 function setMk(x){var c=Math.max(0,Math.min(100,(x-36)/240*100));K.mk=c;var xx=K.X(c),A=K.AL+(K.AR-K.AL)*c/100;K.mkL.setAttribute('x1',xx);K.mkL.setAttribute('x2',xx);K.mkC.setAttribute('cx',xx);K.mkC.setAttribute('cy',K.Y(A));K.mkC.setAttribute('data-c',c.toFixed(1));K.st.innerHTML='غلظت انتخابی: <b>'+fa(Math.round(c))+' µg/mL</b> · جذب خط: <b>'+fs(A.toFixed(2))+'</b> · جذب نمونه: <b>'+fs(K.A.toFixed(2))+'</b>'}
 function readOK(){if(S.mode!=='l3'||K.ph!==2)return;var t=K.cu;if(Math.abs(K.mk-t)<=Math.max(4,t*.08)){A.beep(700,.1,'triangle');K.n++;prog(K.n,3);S.mode='wait';toast('درسته! غلظت نمونه حدود '+fa(t)+' µg/mL');
   if(K.n>=3)setTimeout(function(){S.mode='none';finish()},900);else setTimeout(function(){S.mode='l3';k3r()},1100)}
  else mist('هنوز دقیق نیست. جایی رو پیدا کن که خط زرد به جذب نمونه می‌رسه.')}
 function finish(){var st=S.mist<=2?3:(S.mist<=5?2:1);save.sp=Math.max(save.sp,st);persist(S.mist);updStars();
  showResult('<h2>اسپکتروفتومتر رو رام کردی!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. کوت درست، طول موج قله و خوندن منحنی کالیبراسیون، سه مهارت اصلی کار با اسپکتروفتومترن.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}
 var INTRO=[['۱. آماده‌سازی کوت','کوت رو پر کن، تمیز کن و جنسش رو درست انتخاب کن.',l1],['۲. پیدا کردن λmax','طول موجی رو پیدا کن که نمونه بیشترین جذب رو داره.',l2],['۳. منحنی کالیبراسیون','خط کالیبراسیون رو از میان نقطه‌ها بگذرون و غلظت مجهول رو پیدا کن.',l3]];
 window.__intro=function(k){intro(k)};
 function intro(k){S.lv=k;setHud();S.mode='none';var I=INTRO[k];showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> اسپکتروفتومتر مقدار نوری رو که نمونه جذب می‌کنه می‌خونه. کوت رو آماده کن، طول موج مناسب رو پیدا کن و غلظت رو حساب کن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l1'&&C.step===0&&C.hold){C.fill=Math.min(1,C.fill+dt*.42);C.lq.setAttribute('height',C.fill*160);C.lq.setAttribute('y',176-C.fill*160);if(C.fill>=1){C.hold=false;mist('سرریز کرد!');C.fill=0;C.lq.setAttribute('height',0)}}}};
}
LD.dev.sp=spectro;

})();
