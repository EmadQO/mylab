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
 var K={n:0,list:[]};
 function l3(){clear();S.mode='l3';K.n=0;K.list=mkq();q3()}
 function mkq(){
  var sl=.0072,a=[];
  var c1=[30,45,60,75][Math.floor(Math.random()*4)],c2=[25,50,65,85][Math.floor(Math.random()*4)],c3=[10,16,24][Math.floor(Math.random()*3)];
  a.push({t:'جذب نمونهٔ مجهول '+fa((c1*sl).toFixed(2))+' شد. غلظتش چقدره؟ (µg/mL)',A:c1*sl,ans:c1,opts:[c1,c1*2>100?c1+30:c1*2,Math.round(c1/2)],unit:' µg/mL'});
  a.push({t:'جذب نمونهٔ مجهول '+fa((c2*sl).toFixed(2))+' شد. غلظتش چقدره؟ (µg/mL)',A:c2*sl,ans:c2,opts:[c2,c2+25,Math.max(5,c2-30)],unit:' µg/mL'});
  a.push({t:'نمونه رو ۵ برابر رقیق کردی و جذبش '+fa((c3*sl).toFixed(2))+' شد. غلظت نمونهٔ اصلی چقدره؟',A:c3*sl,ans:c3*5,opts:[c3*5,c3,c3*10],unit:' µg/mL'});
  a.push({t:'جذب نمونه ۲٫۱۰ شد، یعنی از ناحیهٔ خطی منحنی بیرونه. چه کار کنی؟',A:2.1,ans:'رقیق کن و دوباره بخون',opts:['رقیق کن و دوباره بخون','همین عدد رو با فرمول به غلظت تبدیل کن','طول موج رو عوض کن و دوباره بخون'],unit:''});
  return a}
 function q3(){
  art.textContent='';body.textContent='';
  if(K.n>=K.list.length){S.mode='none';finish();return}
  var q=K.list[K.n];mission.innerHTML='<b>منحنی کالیبراسیون:</b> جذب استانداردها با غلظت رابطهٔ خطی داره (A = ۰٫۰۰۷۲ × غلظت). از روی منحنی غلظت نمونه رو بخون.';
  var sv=mksv(200);E(sv,'path',{d:'M36 16V170H284',fill:'none',stroke:'#fff','stroke-width':2});TX(sv,160,194,'غلظت (µg/mL)',10);TX(sv,14,92,'A',11);
  [0,25,50,75,100].forEach(function(v){var x=36+v/100*240;E(sv,'path',{d:'M'+x+' 170v5',stroke:'#fff'});TX(sv,x,184,fa(v),8)});
  [0,.2,.4,.6,.8].forEach(function(v){var y=170-v/.8*140;E(sv,'path',{d:'M31 '+y+'h5',stroke:'#fff'});TX(sv,24,y+3,fa(v.toFixed(1)),8,'#fff','end')});
  E(sv,'line',{x1:36,y1:170,x2:276,y2:170-.72/.8*140,stroke:'#ffd84a','stroke-width':2});
  [0,20,40,60,80,100].forEach(function(c){var y=170-Math.min(.8,c*.0072+(c%40?.01:-.008)*(c?1:0))/.8*140;E(sv,'circle',{cx:36+c/100*240,cy:y,r:3.5,fill:'#fff'})});
  if(q.A<.8){var y=170-q.A/.8*140;E(sv,'line',{x1:36,y1:y,x2:284,y2:y,stroke:'#e8805a','stroke-dasharray':'4 3','stroke-width':1.5});TX(sv,282,y-4,'نمونه',9,'#e8805a','end')}
  art.appendChild(sv);
  var h=el('div','spq','');h.textContent=q.t;body.appendChild(h);
  var os=q.opts.slice().sort(function(){return Math.random()-.5});
  os.forEach(function(o){var txt=typeof o==='number'?fa(o)+q.unit:o;var bt=el('button','pop',txt);bt.type='button';bt.setAttribute('data-ok',o===q.ans?'1':'0');
   bt.addEventListener('click',function(){if(S.mode!=='l3')return;if(o===q.ans){bt.classList.add('ok');A.beep(700,.1,'triangle');K.n++;prog(K.n,K.list.length);setTimeout(q3,600)}else{bt.classList.add('bad');bt.disabled=true;mist(typeof q.ans==='number'?'اشتباهه. غلظت = جذب ÷ شیب منحنی.':'اشتباهه. جذب بالای حدود ۱٫۵ دقیق نیست.')}});body.appendChild(bt)});
  prog(K.n,K.list.length);hs.set('','سؤال '+fa(K.n+1)+' از '+fa(K.list.length));
 }
 function finish(){var st=S.mist<=2?3:(S.mist<=5?2:1);save.sp=Math.max(save.sp,st);persist();updStars();
  showResult('<h2>اسپکتروفتومتر رو رام کردی!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. کوت درست، طول موج قله و خوندن منحنی کالیبراسیون، سه مهارت اصلی کار با اسپکتروفتومترن.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}
 var INTRO=[['۱. آماده‌سازی کوت','کوت رو پر کن، تمیز کن و جنسش رو درست انتخاب کن.',l1],['۲. پیدا کردن λmax','طول موجی رو پیدا کن که نمونه بیشترین جذب رو داره.',l2],['۳. منحنی کالیبراسیون','از روی جذب، غلظت نمونه رو بخون.',l3]];
 function intro(k){S.lv=k;setHud();S.mode='none';var I=INTRO[k];showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> اسپکتروفتومتر مقدار نوری رو که نمونه جذب می‌کنه می‌خونه. کوت رو آماده کن، طول موج مناسب رو پیدا کن و غلظت رو حساب کن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l1'&&C.step===0&&C.hold){C.fill=Math.min(1,C.fill+dt*.42);C.lq.setAttribute('height',C.fill*160);C.lq.setAttribute('y',176-C.fill*160);if(C.fill>=1){C.hold=false;mist('سرریز کرد!');C.fill=0;C.lq.setAttribute('height',0)}}}};
}
LD.dev.sp=spectro;

})();
