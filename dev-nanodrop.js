(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function nanodrop(b){
 head(b,'نانودراپ');
 A.css('ndx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#0e8a7d}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#0e8a7d"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('nanodrop.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.nd=Math.max(save.nd,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

  function fs(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 var N={clean:false,drop:'none',down:false,blanked:false,meas:false,a:0,steps:0,scr:'READY',sv:null,sc:0};
 var ARM=null,DROP=null,SCR=null;
 function unit(sv){
  E(sv,'rect',{x:0,y:0,width:300,height:200,fill:'#1d2b3a'});
  E(sv,'rect',{x:50,y:128,width:200,height:50,rx:6,fill:'#dfe6ec',stroke:'#14202e','stroke-width':4});
  E(sv,'rect',{x:62,y:140,width:76,height:26,rx:3,fill:'#14202e'});SCR=TX(sv,100,158,N.scr,11,'#6ce0a0');SCR.setAttribute('font-family','monospace');
  E(sv,'circle',{cx:170,cy:128,r:11,fill:'#9aa7b3',stroke:'#14202e','stroke-width':3});
  N.dirt=E(sv,'circle',{cx:176,cy:126,r:3,fill:'#9a6a3a',opacity:N.clean?0:1});
  DROP=E(sv,'ellipse',{cx:170,cy:123,rx:7,ry:4,fill:'#7fd4f5',opacity:0,stroke:'#14202e'});
  ARM=E(sv,'g',{});E(ARM,'rect',{x:100,y:95,width:128,height:12,rx:5,fill:'#c4ccd4',stroke:'#14202e','stroke-width':3});E(ARM,'circle',{cx:170,cy:112,r:7,fill:'#e8f0f5',stroke:'#14202e','stroke-width':3});E(ARM,'circle',{cx:222,cy:101,r:6,fill:'#14202e'});
  N.ray=E(sv,'path',{d:'M170 118V122',stroke:'#ffd84a','stroke-width':3,opacity:0});
  paint()}
 function paint(){if(!DROP)return;DROP.setAttribute('opacity',N.drop==='none'?0:1);DROP.setAttribute('fill',N.drop==='smp'?'#f3a6c8':'#7fd4f5');N.dirt.setAttribute('opacity',N.clean?0:1);N.ray.setAttribute('opacity',N.down&&N.drop!=='none'?.9:0);
  if(SCR)SCR.textContent=N.scr}
 function pbs(items){var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr';items.forEach(function(i){var b=el('button','pbtn',i[1]);b.id=i[0];b.type='button';b.style.minHeight='46px';b.addEventListener('click',i[2]);r.appendChild(b)});body.appendChild(r);return r}
 function ok(n){N.sc=n;prog(n,5);A.beep(650,.06,'triangle')}
 /* L1: blank then measure */
 function l1(){clear();S.mode='l1';N.clean=false;N.drop='none';N.down=false;N.blanked=false;N.meas=false;N.a=0;N.sc=0;N.scr='READY';
  mission.innerHTML='<b>روش درست کار با نانودراپ:</b> پدستال کثیفه. ترتیب درست رو خودت پیدا کن: تمیز کردن، بلنک با بافر، بعد نمونه و در آخر دوباره تمیز کردن. دکمه‌ها همیشه فعالن و هر کار تو زمان اشتباه، خطاست.';
  var sv=mksv(300,200);art.appendChild(sv);unit(sv);
  var bt={};
  pbs([['ndWipe','🧻 پاک کردن پدستال',wipe],['ndArm','⬇️ بازو پایین/بالا',arm],['ndBuf','💧 ۲µL بافر (بلنک)',buf],['ndSmp','🧬 ۲µL نمونه',smp],['ndBlank','⚪ ثبت Blank',blank],['ndMeas','📈 اندازه‌گیری',meas]]);
  prog(0,5);hs.set('','هر دکمه یه کاره؛ فکر کن چی باید اول بیاد.')}
 function bad(m){mist(m);paint()}
 function wipe(){if(S.mode!=='l1')return;if(N.down){bad('بازو پایینه! اول بازو رو بالا بیار، بعد پاک کن.');return}
  var had=N.drop!=='none'||!N.clean;N.drop='none';N.clean=true;N.scr=N.blanked?(N.meas?'DONE':'BLANKED'):'READY';paint();A.beep(500,.04,'triangle');
  if(N.meas){ok(5);S.mode='none';setTimeout(function(){showResult('<h2>اندازه‌گیری تموم شد!</h2><p>ترتیب درست: پاک کردن، بلنک با همون بافر نمونه، پاک کردن، نمونه، و بعد از کار دوباره پاک کردن. بلنک خط پایه‌ی عدده، پدستال باید همیشه تمیز باشه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},500)}
  else if(N.blanked&&N.sc===2){}else if(N.blanked&&N.sc<2){ok(2)}}
 function arm(){if(S.mode!=='l1')return;
  if(!N.down){if(N.drop==='none'){bad('هنوز قطره‌ای نذاشتی. بازو رو بدون قطره پایین نیار.');return}N.down=true}else N.down=false;paint()}
 function buf(){if(S.mode!=='l1')return;
  if(N.down){bad('بازو پایینه.');return}
  if(!N.clean){bad('پدستال هنوز کثیفه. اول تمیزش کن.');return}
  if(N.drop!=='none'){bad('یه قطره از قبل هست.');return}
  if(N.blanked){bad('بلنک انجام شده. حالا نوبت نمونه‌ست.');return}
  N.drop='buf';paint();A.beep(520,.05,'triangle')}
 function smp(){if(S.mode!=='l1')return;
  if(N.down){bad('بازو پایینه.');return}
  if(!N.blanked){bad('اول بلنک با بافر بگیر. بدون بلنک عدد مرجع نداری.');return}
  if(!N.clean||N.drop!=='none'){bad('قطرهٔ بافر هنوز روی پدستاله. اول پاکش کن.');return}
  N.drop='smp';N.scr='SAMPLE';paint();A.beep(520,.05,'triangle');ok(3)}
 function blank(){if(S.mode!=='l1')return;
  if(!N.down||N.drop!=='buf'){bad('بلنک وقتی معنی داره که قطرهٔ بافر روی پدستال باشه و بازو پایین.');return}
  if(N.blanked){bad('بلنک قبلاً ثبت شده.');return}
  N.blanked=true;N.scr='BLANK OK';paint();N.down=false;paint();ok(1);toast('بلنک ثبت شد. حالا بازو بالا رفت؛ پدستال رو پاک کن.')}
 function meas(){if(S.mode!=='l1')return;
  if(!N.blanked){bad('بدون بلنک نمی‌شه اندازه گرفت.');return}
  if(N.drop!=='smp'||!N.down){bad('نمونه روی پدستال نیست یا بازو پایین نیست.');return}
  N.meas=true;N.scr='85.4 ng/µL';N.down=false;paint();ok(4);toast('عدد خونده شد. بازو بالا رفت؛ پدستال رو پاک کن.')}
 /* L2: classify spectra */
 var TY=[['pure','خالص',1.85,2.1],['prot','آلودگی پروتئین',1.42,1.9],['salt','آلودگی نمک یا فنل',1.82,0.85]];
 var Q={n:0,k:'',s:null};
 function spec(sv,t){
  E(sv,'rect',{x:0,y:0,width:300,height:170,fill:'#fff'});for(var i=0;i<5;i++){E(sv,'path',{d:'M30 '+(20+i*30)+'H285',stroke:'#e4e8ee'})}
  var pts=[];for(var w=220;w<=320;w+=4){var y=Math.exp(-Math.pow((w-260)/20,2))+(t==='prot'?.55:.3)*Math.exp(-Math.pow((w-280)/12,2));
   if(t==='salt')y+=.95*Math.exp(-Math.pow((w-228)/10,2));else y+=.25*Math.exp(-Math.pow((w-228)/11,2));
   if(t==='salt')y*=.9;pts.push((30+(w-220)*2.55).toFixed(1)+' '+(150-Math.min(1.2,y)*110).toFixed(1))}
  E(sv,'path',{d:'M'+pts.join('L'),fill:'none',stroke:'#e2582f','stroke-width':3});
  [[230,'۲۳۰'],[260,'۲۶۰'],[280,'۲۸۰'],[300,'۳۰۰']].forEach(function(a){var x=30+(a[0]-220)*2.55;E(sv,'path',{d:'M'+x+' 150V155',stroke:'#14202e'});TX(sv,x,166,a[1],9,'#14202e')});
  E(sv,'path',{d:'M30 150H285',stroke:'#14202e','stroke-width':2});TX(sv,150,14,'طیف جذب (nm)',10,'#14202e')}
 var D2={n:0,d:0,raw:0,f:50,tr:0,ty:'DNA',sel:0,ans:0,st:'dil'};
 function l2(){clear();S.mode='l2';D2.n=0;q2()}
 function q2(){art.textContent='';body.textContent='';
  if(D2.n>=3){S.mode='none';showResult('<h2>رقیق‌سازی رو حرفه‌ای انجام دادی!</h2><p>جذب باید بین ۰٫۱ و ۱ باشه. بعدش غلظت = A260 × ضریب (۵۰ برای DNA و ۴۰ برای RNA) × ضریب رقیق‌سازی.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}]);return}
  D2.ty=Math.random()<.5?'DNA':'RNA';D2.f=D2.ty==='DNA'?50:40;D2.tr=Math.round((150+Math.random()*450)/5)*5;D2.raw=D2.tr/D2.f;D2.d=0;D2.st='dil';
  var sv=mksv(300,200);unit(sv);N.scr='A260: '+D2.raw.toFixed(1);paint();art.appendChild(sv);
  mission.innerHTML='<b>نمونه '+fa(D2.n+1)+' از ۳ ('+D2.ty+'):</b> نانودراپ بدون رقیق‌سازی A260 = <b>'+fs(D2.raw.toFixed(1))+'</b> نشون می‌ده؛ خیلی بالاست! اول رقیق‌ش کن تا جذب بیفته بین ۰٫۱ و ۱، بعد غلظت اصلی رو حساب کن.';
  var m=el('div','','');m.id='ndM2';m.setAttribute('data-raw',D2.raw);m.setAttribute('data-f',D2.f);m.setAttribute('data-true',D2.tr);m.style.textAlign='center';m.style.margin='6px 0';body.appendChild(m);
  var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr 1fr 1fr';[2,5,10,20].forEach(function(k){var b=el('button','pbtn','×'+fa(k));b.id='ndD'+k;b.type='button';b.style.minHeight='46px';
   b.addEventListener('click',function(){if(S.mode!=='l2'||D2.st!=='dil')return;var A=D2.raw/k;
    if(A>1){mist('هنوز جذب ('+fs(A.toFixed(2))+') بالاتر از ۱ـه؛ رقیق‌تر کن.');return}
    if(A<0.1){mist('زیادی رقیق شد ('+fs(A.toFixed(2))+'). جذب زیر ۰٫۱ دقیق نیست.');return}
    D2.d=k;D2.st='calc';N.scr='A260: '+A.toFixed(2);paint();A.beep&&0;m.innerHTML='رقیق‌سازی ×'+fa(k)+' → جذب = <b>'+fs(A.toFixed(2))+'</b>. حالا غلظت نمونهٔ اصلی چنده؟ ضریب '+D2.ty+' = '+fa(D2.f);sl.disabled=false;ok.disabled=false;ar.textContent=''});r.appendChild(b)});body.appendChild(r);
  var ar=el('div','','');ar.style.textAlign='center';var sl=el('input','','');sl.type='range';sl.id='ndAns';sl.min=0;sl.max=800;sl.step=5;sl.value=0;sl.disabled=true;sl.style.width='80%';
  sl.addEventListener('input',function(){ar.textContent=fs(sl.value)+' ng/µL'});body.appendChild(sl);body.appendChild(ar);
  var ok=el('button','btn go bigb','ثبت');ok.id='ndOK';ok.type='button';ok.disabled=true;ok.addEventListener('click',function(){if(S.mode!=='l2'||D2.st!=='calc')return;var v=+sl.value;
   if(Math.abs(v-D2.tr)<=D2.tr*.06){A.beep(700,.1,'triangle');D2.n++;prog(D2.n,3);S.mode='wait';setTimeout(function(){S.mode='l2';q2()},700)}else mist('غلظت درست حدود '+(v>D2.tr?'کمتر':'بیشتر')+' از اینه. جذب × ضریب × رقیق‌سازی رو دوباره حساب کن.')});body.appendChild(ok);
  prog(D2.n,3);hs.set('','')}
 var CT=[['pure','DNA خالص',1.8,2.1],['prot','آلودگی پروتئین',1.45,1.4],['salt','آلودگی نمک/فنل',1.85,0.9]];
 var C3={t:[],n:0,sv:null,lastId:0};
 function l3(){clear();S.mode='l3';C3.n=0;C3.t=[];C3.lastId=0;art.textContent='';body.textContent='';
  var sv=mksv(300,170);sv.id='ndS3';C3.sv=sv;E(sv,'rect',{x:0,y:0,width:300,height:170,fill:'#1d2b3a'});E(sv,'rect',{x:0,y:100,width:300,height:16,fill:'#3a4a5a'});
  E(sv,'rect',{x:90,y:20,width:120,height:110,fill:'none',stroke:'#ffd84a','stroke-width':2,'stroke-dasharray':'5 4'});TX(sv,150,14,'منطقهٔ تشخیص',10,'#ffd84a');art.appendChild(sv);
  for(var i=0;i<6;i++){var ty=CT[Math.floor(Math.random()*3)];if(i<3)ty=CT[i];C3.t.push({ty:ty,x:-60-i*95,g:null,id:i})}
  C3.t=shuf(C3.t).map(function(t,i){t.x=-60-i*95;return t});
  C3.t.forEach(function(t){var g=E(sv,'g',{'data-tube':t.ty[0]});E(g,'rect',{x:-9,y:58,width:18,height:42,rx:5,fill:'#e8f0f5',stroke:'#14202e','stroke-width':3});E(g,'rect',{x:-6,y:76,width:12,height:21,fill:t.ty[0]==='pure'?'#7fd4f5':t.ty[0]==='prot'?'#f3a6c8':'#f5d27f'});
   var a=t.ty[2]+(Math.random()-.5)*.08,c=t.ty[3]+(Math.random()-.5)*.1;TX(g,0,36,'۲۸۰: '+fs(a.toFixed(2)),9,'#fff');TX(g,0,48,'۲۳۰: '+fs(c.toFixed(2)),9,'#fff');t.g=g;g.setAttribute('transform','translate('+t.x+' 0)');g.setAttribute('data-x',t.x)});
  var r=el('div','pbs','');r.style.gridTemplateColumns='1fr 1fr 1fr';CT.forEach(function(k,i){var b=el('button','pbtn',k[1]);b.id='ndB'+i;b.type='button';b.style.minHeight='52px';b.addEventListener('click',function(){bin(k[0])});r.appendChild(b)});body.appendChild(r);
  mission.innerHTML='<b>خط نمونه‌ها:</b> هر لوله وقتی وارد منطقهٔ زرد شد، از روی دو نسبتش (۲۶۰/۲۸۰ و ۲۶۰/۲۳۰ که روش نوشته) نوعش رو بزن. خالص: ۲۸۰ حدود ۱٫۸ و ۲۳۰ حدود ۲. پروتئین: ۲۸۰ پایین (۱٫۵). نمک/فنل: ۲۳۰ پایین (زیر ۱٫۵).';
  prog(0,6);hs.set('','')}
 function bin(k){if(S.mode!=='l3')return;var best=null;C3.t.forEach(function(t){if(t.done)return;if(t.x>=90&&t.x<=210&&(!best||Math.abs(t.x-150)<Math.abs(best.x-150)))best=t});
  if(!best){mist('هنوز لوله‌ای تو منطقهٔ تشخیص نیست.');return}
  if(best.ty[0]===k){best.done=true;best.g.setAttribute('opacity',.25);A.beep(700,.08,'triangle');C3.n++;prog(C3.n,6);if(C3.n>=6){S.mode='none';finish(['خط کنترل کیفیت رو بدون خطا بستی!','نسبت ۲۶۰/۲۸۰ پایین یعنی پروتئین، ۲۶۰/۲۳۰ پایین یعنی نمک یا فنل.'])}}
  else mist('این لوله از نوع «'+best.ty[1]+'»ه. دوباره نسبت‌ها رو نگاه کن.')}
 function tk3(dt){C3.t.forEach(function(t){if(t.done&&t.x>330)return;t.x+=26*dt;if(t.x>240&&!t.done&&!t.miss){t.miss=1;mist('لولهٔ «'+t.ty[1]+'» بدون تشخیص رد شد!');t.x=-60;t.miss=0}if(t.x>330&&t.done){t.x=900}t.g.setAttribute('transform','translate('+t.x+' 0)');t.g.setAttribute('data-x',t.x)})}
 INTRO=[['۱. روش کار','بلنک، نمونه و تمیز کردن رو به ترتیب درست انجام بده.',l1],['۲. رقیق‌سازی و حساب','نمونهٔ غلیظ رو رقیق کن و غلظت واقعی رو حساب کن.',l2],['۳. خط کنترل کیفیت','لوله‌ها رو از روی نسبت‌ها دسته‌بندی کن.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> نانودراپ با دو میکرولیتر نمونه غلظت و خلوص DNA و RNA رو می‌خونه. با ترتیب درست کار کن و طیف‌ها رو بخون.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l3'){tk3(dt)}if(ARM&&ARM.parentNode){var t=N.down?1:0;N.a+=(t-N.a)*Math.min(1,dt*8);ARM.setAttribute('transform','rotate('+((1-N.a)*55)+' 222 101)')}}};
}
LD.dev.nd=nanodrop;

})();
