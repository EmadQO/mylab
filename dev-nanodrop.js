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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.nd=Math.max(save.nd,st);persist();updStars();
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
 function l2(){clear();S.mode='l2';Q.n=0;q2()}
 function q2(){art.textContent='';body.textContent='';
  if(Q.n>=4){S.mode='none';showResult('<h2>طیف‌ها رو درست خوندی!</h2><p>DNA خالص A260/A280 نزدیک ۱٫۸ و A260/A230 بین ۲ تا ۲٫۲ داره. نسبت ۲۸۰ پایین یعنی پروتئین، نسبت ۲۳۰ پایین یعنی نمک، فنل یا گوانیدین.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}]);return}
  var ty=TY[Math.floor(Math.random()*3)],r=function(x,s){return (x+(Math.random()-.5)*s)};var a=r(ty[2],.08),c=r(ty[3],.1);
  var sv=mksv(300,170);sv.setAttribute('data-t',ty[0]);art.appendChild(sv);spec(sv,ty[0]);
  mission.innerHTML='<b>نمونه '+fa(Q.n+1)+' از ۴:</b> A260/A280 = <b>'+fs(a.toFixed(2))+'</b> و A260/A230 = <b>'+fs(c.toFixed(2))+'</b>. این نمونهٔ DNA چه وضعی داره؟';
  var g=el('div','','');TY.forEach(function(t){var bt=el('button','pop',t[1]);bt.type='button';bt.setAttribute('data-ok',t[0]===ty[0]?'1':'0');
   bt.addEventListener('click',function(){if(S.mode!=='l2')return;if(t[0]===ty[0]){bt.classList.add('ok');A.beep(700,.1,'triangle');Q.n++;prog(Q.n,4);S.mode='wait';setTimeout(function(){S.mode='l2';q2()},600)}else{bt.classList.add('bad');bt.disabled=true;mist('نه. به نسبت ۲۸۰ و ۲۳۰ نگاه کن و برگرد به طیف.')}});g.appendChild(bt)});body.appendChild(g);prog(Q.n,4);hs.set('','عدد ۲۸۰ پایین یعنی پروتئین؛ ۲۳۰ پایین یعنی نمک یا فنل.')}
 /* L3 quiz */
 var QZ=[
  ['چرا قبل از اولین نمونه با همون بافر بلنک می‌گیریم؟',['خط پایهٔ جذب رو با بافر خالی تنظیم می‌کنه',1],['برای ضدعفونی پدستال',0],['برای گرم کردن دستگاه',0],['برای نشون دادن غلظت',0]],
  ['A260 یه نمونهٔ DNA دو رشته‌ای رقیق‌نشده ۰٫۸ شده. غلظت تقریبی؟',['۴۰ ng/µL',1],['۱۶ ng/µL',0],['۸۰ ng/µL',0],['۸ ng/µL',0]],
  ['A260/A280 نزدیک ۲٫۰ معمولاً نشونهٔ چه نمونهٔ خالصیه؟',['RNA',1],['DNA دو رشته‌ای',0],['پروتئین',0],['نمک',0]],
  ['بعد از هر اندازه‌گیری با پدستال چی کار می‌کنی؟',['با دستمال بدون پرز پاک می‌کنم',1],['با ناخن می‌خارونم',0],['با اتانول می‌ریزم و می‌ذارم خشک شه',0],['بازو رو می‌بندم و می‌رم',0]]];
 var Z={n:0};
 function l3(){clear();S.mode='l3';Z.n=0;q3()}
 function q3(){art.textContent='';body.textContent='';
  if(Z.n>=QZ.length){S.mode='none';finish(['نانودراپ رو درست یاد گرفتی!','بلنک، تمیز بودن پدستال، نسبت‌های ۲۶۰/۲۸۰ و ۲۶۰/۲۳۰ تعیین‌کنندهٔ کیفیت اندازه‌گیری‌ان.']);return}
  var q=QZ[Z.n];N.down=false;N.drop='none';var sv=mksv(300,200);unit(sv);N.scr='A260: 0.8';paint();art.appendChild(sv);
  mission.innerHTML='<b>سؤال '+fa(Z.n+1)+' از '+fa(QZ.length)+':</b> '+q[0];
  shuf(q.slice(1)).forEach(function(o){var bt=el('button','pop',o[0]);bt.type='button';bt.setAttribute('data-ok',o[1]?'1':'0');
   bt.addEventListener('click',function(){if(S.mode!=='l3')return;if(o[1]){bt.classList.add('ok');A.beep(700,.1,'triangle');Z.n++;prog(Z.n,QZ.length);setTimeout(q3,600)}else{bt.classList.add('bad');bt.disabled=true;mist('اشتباهه. دوباره فکر کن.')}});body.appendChild(bt)});
  prog(Z.n,QZ.length);hs.set('','')}
 INTRO=[['۱. روش کار','بلنک، نمونه و تمیز کردن رو به ترتیب درست انجام بده.',l1],['۲. خوندن طیف','کیفیت نمونه رو از روی طیف و نسبت‌ها تشخیص بده.',l2],['۳. نکته‌های کاربردی','غلظت و آداب کار رو درست جواب بده.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> نانودراپ با دو میکرولیتر نمونه غلظت و خلوص DNA و RNA رو می‌خونه. با ترتیب درست کار کن و طیف‌ها رو بخون.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(ARM&&ARM.parentNode){var t=N.down?1:0;N.a+=(t-N.a)*Math.min(1,dt*8);ARM.setAttribute('transform','rotate('+((1-N.a)*55)+' 222 101)')}}};
}
LD.dev.nd=nanodrop;

})();
