(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function qpcr(b){
 head(b,'qPCR (ریل‌تایم)');
 A.css('qpx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#c9602b}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#c9602b"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('qpcr.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.qp=Math.max(save.qp,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 function fs(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 /* ---- L1: plate layout ---- */
 var PT=[['ntc','NTC (بدون الگو)',2,'#9aa7b3'],['s1','استاندارد ۱۰⁶',2,'#e2582f'],['s2','استاندارد ۱۰⁴',2,'#e29a3e'],['s3','استاندارد ۱۰²',2,'#d6c23a'],['smp','نمونهٔ مجهول',3,'#3fbf6c']];
 var P1={tool:0,w:{}};
 function l1(){clear();S.mode='l1';P1.tool=0;P1.w={};art.textContent='';body.textContent='';
  mission.innerHTML='<b>پلیت ۲۴ چاهکی:</b> یه ابزار انتخاب کن و روی چاهک‌ها بزن. هر گروه تکرار (replicate) باید توی <b>یه ردیف</b> کنار هم باشه. تعداد لازم روی دکمه‌هاست. NTC کنترل منفیه.';
  var sv=mksv(300,150);sv.id='qpS1';E(sv,'rect',{x:0,y:0,width:300,height:150,fill:'#2b3a4a'});
  for(var r=0;r<4;r++)for(var c=0;c<6;c++){(function(r,c){var g=E(sv,'g',{'data-w':r+'-'+c,style:'cursor:pointer'});var ce=E(g,'circle',{cx:40+c*44,cy:28+r*32,r:13,fill:'#0f1a26',stroke:'#7e92a6','stroke-width':2});g.addEventListener('click',function(){if(S.mode!=='l1')return;var k=r+'-'+c;if(P1.w[k]===P1.tool)delete P1.w[k];else P1.w[k]=P1.tool;paint1()})})(r,c)}
  art.appendChild(sv);
  var row=el('div','pbs','');row.style.gridTemplateColumns='1fr 1fr';PT.forEach(function(t,i){var b=el('button','pbtn','');b.id='qpT'+i;b.type='button';b.style.minHeight='44px';b.addEventListener('click',function(){P1.tool=i;paint1()});row.appendChild(b)});body.appendChild(row);
  var ok=el('button','btn go bigb','بررسی پلیت');ok.id='qpOK';ok.type='button';ok.addEventListener('click',chk1);body.appendChild(ok);paint1();prog(0,1);hs.set('','')}
 function paint1(){var cnt=PT.map(function(){return 0});var sv=document.getElementById('qpS1');if(!sv)return;
  Object.keys(P1.w).forEach(function(k){cnt[P1.w[k]]++});
  sv.querySelectorAll('[data-w]').forEach(function(g){var k=g.getAttribute('data-w'),t=P1.w[k],ce=g.firstChild;if(t===undefined){ce.setAttribute('fill','#0f1a26');g.removeAttribute('data-t')}else{ce.setAttribute('fill',PT[t][3]);g.setAttribute('data-t',PT[t][0])}});
  PT.forEach(function(t,i){var b=document.getElementById('qpT'+i);b.textContent=t[1]+' ('+fa(cnt[i])+'/'+fa(t[2])+')';b.style.outline=P1.tool===i?'4px solid #14202e':'none'})}
 function chk1(){if(S.mode!=='l1')return;var by={};Object.keys(P1.w).forEach(function(k){var t=P1.w[k];(by[t]=by[t]||[]).push(k)});
  for(var i=0;i<PT.length;i++){var L=by[i]||[];if(L.length!==PT[i][2]){mist('تعداد «'+PT[i][1]+'» باید '+fa(PT[i][2])+' تا باشه.');return}
   var rows={};L.forEach(function(k){rows[k.split('-')[0]]=1});if(Object.keys(rows).length>1){mist('تکرارهای «'+PT[i][1]+'» باید توی یه ردیف باشن.');return}
   var cols=L.map(function(k){return +k.split('-')[1]}).sort(function(a,b){return a-b});if(cols[cols.length-1]-cols[0]!==cols.length-1){mist('تکرارهای «'+PT[i][1]+'» باید کنار هم باشن.');return}}
  A.beep(700,.1,'triangle');prog(1,1);S.mode='none';setTimeout(function(){showResult('<h2>پلیت درست چیده شد!</h2><p>NTC آلودگی رو نشون می‌ده، استانداردها خط کالیبراسیون رو می‌سازن و تکرارها دقت رو کنترل می‌کنن.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},300)}
 /* ---- L2: threshold & Ct ---- */
 var C2={th:.3,step:0,svg:null,cur:[]};
 function sig(c,m){return .02+.96/(1+Math.exp(-(c-m)/1.5))}
 function ctAt(m,th){var p=(th-.02)/.96;if(p<=0||p>=1)return null;return m+1.5*Math.log(p/(1-p))}
 var CURV=[['A','نمونه A',15],['B','نمونه B',19],['C','نمونه C',24],['N1','NTC ۱',99],['N2','NTC ۲',34]];
 function l2(){clear();S.mode='l2';C2.step=0;C2.th=.9;art.textContent='';body.textContent='';draw2();q2()}
 function draw2(){var sv=mksv(300,190);sv.id='qpS2';C2.svg=sv;E(sv,'rect',{x:0,y:0,width:300,height:190,fill:'#0f1a26'});
  E(sv,'rect',{x:30,y:20+150*(1-.5),width:260,height:150*.4,fill:'#3fbf6c',opacity:.12});
  for(var k=0;k<=4;k++){E(sv,'path',{d:'M30 '+(20+k*37.5)+'H290',stroke:'#2b3a4a'})}
  [0,10,20,30,40].forEach(function(c){TX(sv,30+c*6.5,176,fa(c),9,'#9db3c7')});TX(sv,160,188,'چرخه',9,'#9db3c7');
  var cl=['#e2582f','#e29a3e','#6ce0a0','#7fd4f5','#c8a0e0'];
  CURV.forEach(function(cv,i){var g=E(sv,'g',{'data-s':cv[0],style:'cursor:pointer'});var d='';for(var c=0;c<=40;c++){var y=sig(c,cv[2]+7);if(cv[2]===99)y=.02+Math.random()*.005;d+=(c?'L':'M')+(30+c*6.5)+' '+(170-y*150)}
   E(g,'path',{d:d,fill:'none',stroke:cl[i],'stroke-width':3});E(g,'path',{d:d,fill:'none',stroke:'transparent','stroke-width':14});
   g.addEventListener('click',function(){tap2(cv)})});
  C2.line=E(sv,'path',{d:'M30 0H290',stroke:'#fff','stroke-width':2,'stroke-dasharray':'5 3'});upd2();art.appendChild(sv)}
 function upd2(){var y=170-C2.th*150;C2.line.setAttribute('d','M30 '+y+'H290');var sv=C2.svg;sv.setAttribute('data-th',C2.th.toFixed(2));
  CURV.forEach(function(cv){var g=sv.querySelector('[data-s='+cv[0]+']'),c=cv[2]===99?null:ctAt(cv[2]+7,C2.th);g.setAttribute('data-ct',c===null?'none':c.toFixed(1))})}
 function q2(){body.textContent='';var m=mission;
  if(C2.step===0){m.innerHTML='<b>مرحله ۱ از ۳:</b> خط آستانه (threshold) رو بکش روی بخش <b>نمایی</b> منحنی‌ها، یعنی منطقهٔ سبز. بالای نویز پایه و زیر فلات. بعد «ثبت» رو بزن.';
   var sl=el('input','','');sl.type='range';sl.id='qpTh';sl.min=3;sl.max=100;sl.value=90;sl.style.width='90%';sl.addEventListener('input',function(){C2.th=sl.value/100;upd2()});var w=el('div','','');w.style.textAlign='center';w.appendChild(sl);body.appendChild(w);
   var ok=el('button','btn go bigb','ثبت آستانه');ok.id='qpOK';ok.type='button';ok.addEventListener('click',function(){if(S.mode!=='l2')return;if(C2.th>=.1&&C2.th<=.5){A.beep(700,.1,'triangle');C2.step=1;prog(1,3);q2()}else if(C2.th<.1)mist('آستانه تو نویز پایه‌ست؛ بالاترش ببر.');else mist('آستانه تو فلاته؛ باید توی بخش نمایی باشه.')});body.appendChild(ok);prog(0,3);hs.set('','')}
  else if(C2.step===1){m.innerHTML='<b>مرحله ۲ از ۳:</b> Ct یعنی چرخه‌ای که منحنی از آستانه رد می‌شه. <b>کدوم نمونه الگوی اولیهٔ بیشتری داره؟</b> روی منحنیش بزن.';hs.set('','Ct کمتر یعنی الگوی بیشتر')}
  else{m.innerHTML='<b>مرحله ۳ از ۳:</b> دو تا کنترل منفی (NTC) داریم. باید هیچ‌کدوم تقویت نشن. <b>کدوم NTC آلوده‌ست؟</b> روی منحنیش بزن.';hs.set('','')}}
 function tap2(cv){if(S.mode!=='l2'||C2.step===0)return;var id=cv[0];
  if(C2.step===1){if(id==='A'){A.beep(700,.1,'triangle');C2.step=2;prog(2,3);q2()}else mist(cv[2]===99||cv[0]==='N2'?'اون کنترل منفیه.':'Ct این نمونه بالاتره. منحنی‌ای که زودتر بالا می‌ره الگوی بیشتری داره.')}
  else{if(id==='N2'){A.beep(700,.1,'triangle');prog(3,3);S.mode='none';showResult('<h2>منحنی‌ها رو درست خوندی!</h2><p>آستانه روی فاز نمایی، Ct پایین یعنی الگوی زیاد و تقویت NTC یعنی آلودگی.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])}else mist(id==='N1'?'NTC ۱ تقویت نشده؛ این یکی تمیزه.':'این NTC نیست. دنبال کنترل منفی‌ای باش که تقویت شده.')}}
 /* ---- L3: standard curve ---- */
 var K3={n:0,ans:0,ct:0,pts:[],rm:0,out:0,svg:null};
 var X3=function(x){return 30+(x-2.5)*50},Y3=function(c){return 20+(c-10)/28*140};
 function l3(){clear();S.mode='l3';K3.n=0;r3()}
 function r3(){art.textContent='';body.textContent='';
  if(K3.n>=2){S.mode='none';finish(['از روی خط استاندارد غلظت رو پیدا کردی!','شیب خط حدود ۳٫۳۲− یعنی بازده ۱۰۰٪. نقطهٔ پرت رو حذف کن و Ct مجهول رو روی خط بخون.'])}
  else{
  K3.ct=+(16+Math.random()*10).toFixed(1);K3.pts=[];K3.out=0;K3.rm=0;K3.fit=false;var bad={};while(Object.keys(bad).length<2){bad[Math.floor(Math.random()*15)]=1}
  var sv=mksv(300,190);sv.id='qpS3';K3.svg=sv;E(sv,'rect',{x:0,y:0,width:300,height:190,fill:'#0f1a26'});
  E(sv,'path',{d:'M30 20V160H290',stroke:'#9db3c7',fill:'none'});[3,4,5,6,7].forEach(function(x){TX(sv,X3(x),174,fa(x),9,'#9db3c7')});TX(sv,160,188,'log۱۰ غلظت (کپی)',9,'#9db3c7');TX(sv,12,90,'Ct',9,'#9db3c7');
  var xs=[7,6,5,4,3],i=0;xs.forEach(function(x){for(var r=0;r<3;r++){var ct=12+(7-x)*3.35+(Math.random()-.5)*.3,isb=!!bad[i];if(isb)ct+=(Math.random()<.5?1:-1)*(1.3+Math.random()*.4);
    var cc=E(sv,'circle',{cx:X3(x)+(r-1)*7,cy:Y3(ct),r:5,fill:'#e29a3e',stroke:'#14202e','stroke-width':1.5,style:'cursor:pointer','data-dot':i,'data-out':isb?1:0});K3.out+=isb?1:0;
    (function(cc,isb){cc.addEventListener('click',function(){if(S.mode!=='l3'||K3.fit||cc.getAttribute('data-gone'))return;if(isb){cc.setAttribute('data-gone',1);cc.setAttribute('opacity',.15);K3.rm++;A.beep(650,.06,'triangle');if(K3.rm>=K3.out)fit3()}else mist('این نقطه با بقیهٔ تکرارهاش جوره؛ فقط نقطهٔ پرت رو حذف کن.')})})(cc,isb);i++}});
  art.appendChild(sv);K3.ans=7-(K3.ct-12)/3.35;sv.setAttribute('data-ans',K3.ans.toFixed(2));
  mission.innerHTML='<b>خط استاندارد '+fa(K3.n+1)+' از ۲:</b> اول نقطه‌های پرت رو (<b>'+fa(K3.out)+'</b> تا) با زدن روشون حذف کن. بعد Ct مجهول = <b>'+fs(K3.ct)+'</b> رو روی خط پیدا کن و log غلظتش رو با اسلایدر بذار.';
  prog(K3.n,2);hs.set('','نقطه‌های پرت از تکرارهاشون جدان')}}
 function fit3(){K3.fit=true;var sv=K3.svg;E(sv,'path',{d:'M'+X3(7)+' '+Y3(12)+'L'+X3(3)+' '+Y3(12+4*3.35),stroke:'#6ce0a0','stroke-width':2});
  E(sv,'path',{d:'M30 '+Y3(K3.ct)+'H290',stroke:'#fff','stroke-width':1.5,'stroke-dasharray':'5 3'});TX(sv,262,Y3(K3.ct)-4,'Ct='+fs(K3.ct),9,'#fff');
  K3.cur=E(sv,'path',{d:'M'+X3(5)+' 20V160',stroke:'#ff6b9a','stroke-width':2});
  var w=el('div','','');w.style.textAlign='center';var sl=el('input','','');sl.type='range';sl.id='qpX';sl.min=250;sl.max=750;sl.value=500;sl.style.width='90%';var lab=el('div','','');lab.textContent='log غلظت = '+fs('5.00');
  sl.addEventListener('input',function(){var x=sl.value/100;K3.cur.setAttribute('d','M'+X3(x)+' 20V160');lab.textContent='log غلظت = '+fs(x.toFixed(2))});w.appendChild(sl);w.appendChild(lab);body.appendChild(w);
  var ok=el('button','btn go bigb','ثبت');ok.id='qpOK3';ok.type='button';ok.addEventListener('click',function(){if(S.mode!=='l3')return;var x=sl.value/100;if(Math.abs(x-K3.ans)<=.25){A.beep(700,.1,'triangle');K3.n++;prog(K3.n,2);S.mode='wait';setTimeout(function(){S.mode='l3';r3()},700)}else mist('جای خط عمودی با نقطهٔ برخورد خط و Ct نمی‌خونه. خط سفید رو دنبال کن تا به خط سبز برسه.')});body.appendChild(ok);
  hs.set('','خط صورتی باید زیر محل برخورد بیفته')}
 INTRO=[['۱. چیدن پلیت','NTC، استانداردها و نمونه رو توی ردیف‌های درست بچین.',l1],['۲. خوندن منحنی تقویت','آستانه رو بذار و از روی Ct نمونه‌ها رو بخون.',l2],['۳. خط استاندارد','نقطهٔ پرت رو حذف کن و غلظت مجهول رو از روی خط پیدا کن.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> qPCR هم DNA رو تکثیر می‌کنه و هم همزمان فلورسانس رو می‌خونه. پلیت رو بچین، منحنی‌ها رو بخون و غلظت مجهول رو پیدا کن.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){}};
}
LD.dev.qp=qpcr;

})();
