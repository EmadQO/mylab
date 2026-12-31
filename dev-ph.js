(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function phmeter(b){
 head(b,'پی‌اچ متر');
 A.css('phx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#2f9a6a}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#2f9a6a"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('phmeter.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.ph=Math.max(save.ph,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 var H={show:7,val:7,clean:true,where:'air',settle:0,seq:['b7','b4','b10'],done:0,tgt:0,r:0,tol:.06,stable:0};
 var PHV={b7:7,b4:4,b10:10,air:7,water:7};
 function m2(v){return fa(v.toFixed(2).replace('.','٫'))}
 function meter(sv,col){E(sv,'rect',{x:10,y:10,width:130,height:70,rx:8,fill:'#14202e'});H.dsp=TX(sv,75,52,'7.00',28,'#6ce0a0');H.dsp.setAttribute('font-family','Silkscreen,monospace');H.dsp.setAttribute('font-weight','800');H.st=TX(sv,75,72,'',10,'#ffd84a');
  E(sv,'rect',{x:196,y:30,width:8,height:100,rx:3,fill:'#cfe8f6',stroke:'#14202e','stroke-width':2});E(sv,'path',{d:'M140 45Q200 40 200 30',fill:'none',stroke:'#14202e','stroke-width':3});
  H.el=E(sv,'g',{});H.el.setAttribute('transform','translate(0 0)');}
 function beaker(sv,col,lbl){var b=E(sv,'path',{d:'M170 120H240L234 190H176Z',fill:'#dff4f8','fill-opacity':.3,stroke:'#fff','stroke-width':3});H.liq=E(sv,'path',{d:'M173 140H237L234 188H176Z',fill:col,opacity:.75});TX(sv,205,205,lbl,11,'#fff')}
 function elPos(sv,dip){var y=dip?0:-60;sv.querySelector('#hel')&&sv.querySelector('#hel').setAttribute('transform','translate(0 '+y+')')}
 function scene(sv,col,lbl,dip){meter(sv);beaker(sv,col,lbl);var g=E(sv,'g',{id:'hel'});E(g,'rect',{x:198,y:60,width:4,height:90,fill:'#8d99a6',stroke:'#14202e'});E(g,'ellipse',{cx:200,cy:152,rx:7,ry:9,fill:'#e8d27a',stroke:'#14202e','stroke-width':2});elPos(sv,dip)}
 /* L1: calibration */
 var NAME={b7:'بافر ۷',b4:'بافر ۴',b10:'بافر ۱۰'};
 function l1(){clear();S.mode='l1';H.clean=false;H.where='air';H.done=0;H.show=7;H.val=7;H.settle=0;H.stable=0;
  mission.innerHTML='<b>کالیبراسیون سه‌نقطه‌ای:</b> ترتیب: بافر ۷، بعد ۴، بعد ۱۰. قبل از هر بافر الکترود رو با آب مقطر بشور. وقتی عدد ثابت شد (پایدار)، دکمهٔ کالیبره رو بزن.';
  var sv=mksv(300,220);H.sv=sv;scene(sv,'#e8d27a','',false);art.appendChild(sv);
  var g=el('div','pbs','');['b7','b4','b10'].forEach(function(k){var bt=el('button','pbtn',NAME[k]);bt.type='button';bt.setAttribute('data-k',k);bt.addEventListener('click',function(){dip(k)});g.appendChild(bt)});body.appendChild(g);
  var row=el('div','pbs','');row.style.gridTemplateColumns='1fr 1fr';var r=el('button','pbtn','شستن با آب مقطر');r.id='phRinse';r.type='button';var c=el('button','pbtn','کالیبره');c.id='phCal';c.type='button';row.appendChild(r);row.appendChild(c);body.appendChild(row);
  r.addEventListener('click',function(){if(S.mode!=='l1')return;H.clean=true;H.where='water';H.settle=.4;elPos(H.sv,true);H.liq.setAttribute('fill','#cfeaff');A.beep(450,.05,'triangle');hs.set('','الکترود تمیزه. حالا یه بافر بردار.')});
  c.addEventListener('click',function(){if(S.mode!=='l1')return;var k=H.where;if(['b7','b4','b10'].indexOf(k)<0){mist('الکترود تو بافر نیست.');return}
   if(H.settle>0){mist('عدد هنوز ثابت نشده. صبر کن تا «پایدار» بشه.');return}
   H.done++;prog(H.done,3);A.beep(750,.1,'triangle');H.clean=false;H.where='air';elPos(H.sv,false);hs.set('good',NAME[k]+' ثبت شد.');
   if(H.done>=3){S.mode='none';setTimeout(function(){showResult('<h2>کالیبراسیون کامل شد!</h2><p>شیب الکترود ۹۸٪ شد. بین بافرها همیشه با آب مقطر بشور تا بافرها قاطی نشن. بافرهای تازه و هم‌دما استفاده کن.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},500)}});
  prog(0,3);hs.set('','اول الکترود رو بشور.')}
 function dip(k){if(S.mode!=='l1')return;
  if(!H.clean){mist('اول الکترود رو با آب مقطر بشور، وگرنه بافرها آلوده می‌شن.');return}
  var need=H.seq[H.done];if(k!==need){mist('ترتیب اشتباهه. الان نوبت '+NAME[need]+' ه (۷، بعد ۴، بعد ۱۰).');return}
  H.where=k;H.settle=1.6;H.liq.setAttribute('fill',k==='b7'?'#9ad7a0':(k==='b4'?'#f08a7a':'#7fa0f0'));elPos(H.sv,true);A.beep(500,.05,'triangle');hs.set('','صبر کن عدد ثابت بشه…')}
 /* L2: adjust pH */
 var TT=[[6.2,7.4,'۷٫۴۰'],[8.6,7.0,'۷٫۰۰']];
 function l2(){clear();S.mode='l2';H.r=0;t2()}
 function t2(){art.textContent='';body.textContent='';H.val=TT[H.r][0];H.show=H.val;H.tgt=TT[H.r][1];H.settle=0;H.where='sample';
  mission.innerHTML='<b>تنظیم pH ('+fa(H.r+1)+' از ۲):</b> pH بافر رو به <b>'+TT[H.r][2]+'</b> برسون (±۰٫۰۶). قلیایی pH رو بالا می‌بره و اسید پایین. غلیظ قوی‌تره، رقیق ملایم. بعد از هر قطره صبر کن عدد ثابت بشه، بعد ثبت کن.';
  var sv=mksv(300,220);H.sv=sv;scene(sv,'#cfe6ff','بافر',true);art.appendChild(sv);
  var row=el('div','pbs','');row.style.gridTemplateColumns='1fr 1fr';
  [['phNa','قلیایی غلیظ +',.25],['phNaD','قلیایی رقیق +',.05],['phHc','اسید غلیظ −',-.25],['phHcD','اسید رقیق −',-.05]].forEach(function(x){var b=el('button','pbtn',x[1]);b.id=x[0];b.type='button';b.addEventListener('click',function(){if(S.mode!=='l2')return;H.val=clamp(H.val+x[2],1,13);H.settle=1.2;A.beep(520+x[2]*600,.04,'triangle')});row.appendChild(b)});
  var rec=el('button','btn go bigb','ثبت pH');rec.id='phRec';rec.type='button';body.appendChild(row);body.appendChild(rec);
  rec.addEventListener('click',function(){if(S.mode!=='l2')return;if(H.settle>0){mist('عدد هنوز ثابت نشده. صبر کن.');return}
   if(Math.abs(H.val-H.tgt)>H.tol+1e-6){mist('pH الان '+m2(H.val)+' ه، تا '+TT[H.r][2]+' فاصله داره.');return}
   A.beep(750,.1,'triangle');H.r++;prog(H.r,2);S.mode='wait';
   if(H.r>=2){setTimeout(function(){showResult('<h2>pH دقیق تنظیم شد!</h2><p>اول با قطرهٔ غلیظ نزدیک شو و آخرش با رقیق دقیق کن. حوصله کن تا عدد ثابت بشه، وگرنه از هدف رد می‌شی.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},400)}else{hs.set('good','عالی!');setTimeout(function(){S.mode='l2';t2()},800)}});
  prog(H.r,2);hs.set('','با غلیظ نزدیک شو و با رقیق دقیق کن.')}
 var QZ=[
  ['الکترود شیشه‌ای pH رو بعد از کار کجا نگه می‌داری؟',['تو محلول نگهدارنده (مثلاً KCl)',1],['خشک تو هوا',0],['تو آب مقطر',0],['تو الکل',0]],
  ['شیب (slope) الکترود بعد از کالیبراسیون ۸۲٪ شد. یعنی چی؟',['الکترود فرسوده‌ست؛ باید تمیز یا عوض بشه',1],['همه‌چی عالیه',0],['بافر ۷ زیاد بود',0],['دما خیلی کمه',0]],
  ['pH نمونه با دما تغییر می‌کنه. برای اندازه‌گیری دقیق باید…',['دمای نمونه رو ثبت یا جبران کنم (ATC)',1],['فقط عدد رو بنویسم',0],['نمونه رو یخ کنم و گرم بخونم',0],['بافر قدیمی بردارم',0]],
  ['وقتی نمونه عوض می‌شه، با الکترود چی کار کنیم؟',['با آب مقطر بشورم و با دستمال نرم فقط خشک‌گیری کنم، نه مالش',1],['با دستمال محکم بمالم',0],['همون‌طور تو نمونه بعدی بذارم',0],['با الکل بشورم',0]]];
 var Z={n:0};
 var E3={n:0,seq:[],i:0,steps:0,drag:false,sv:null};
 var SIT=[{t:'الکترود تازه از یه نمونهٔ اسیدی بیرون اومد و باید بره تو نمونهٔ بعدی. چه کار کنی؟',seq:['rinse','blot','sample'],why:{rinse:'اول باید با آب مقطر شسته بشه.',blot:'بعد از شستن باید آروم خشک بشه (با دستمال فقط بزن، نمالش)',sample:'بعد از شستن و خشک کردن می‌ره تو نمونه.',kcl:'الان وقت ذخیره‌سازی نیست.',water:'الکترود تو آب مقطر نگهداری نمی‌شه.'}},
  {t:'پایان روزه و الکترود رو برای نگهداری می‌ذاری. کجا؟',seq:['kcl'],why:{rinse:'الان وقت شستن نیست؛ جای نگهداریش رو پیدا کن.',blot:'دستمال جای نگهداری نیست.',sample:'تو نمونه نمی‌مونه.',water:'تو آب مقطر یون‌های لایهٔ شیشه شسته می‌شه و الکترود خراب می‌شه. محلول KCl لازمه.'}},
  {t:'الکترود چند روزه خشک مونده و جواب‌هاش کنده. قبل از استفاده چه کار کنی؟',seq:['kcl'],why:{rinse:'شستن کافی نیست؛ لایهٔ شیشه باید دوباره آبدار بشه.',blot:'خشک‌ترش نکن.',sample:'اینجوری ریسک اندازهٔ غلط داری.',water:'آب مقطر یون‌ها رو می‌شوره. باید تو KCl خیس بخوره.'}},
  {t:'الکترود از بافر ۷ بیرون اومده و باید بره تو بافر ۴ (کالیبراسیون). چه مسیری؟',seq:['rinse','blot','sample'],why:{rinse:'اول بشورش تا بافر ۷ با بافر ۴ قاطی نشه.',blot:'بعد از شستن آروم خشکش کن.',sample:'بعد از شستن و خشک کردن می‌ره تو بافر ۴.',kcl:'الان که نمی‌خوای ذخیره کنی.',water:'آب مقطر جای نگهداری نیست.'}}];
 var ST3=[['rinse','شستن','آب مقطر','#7fd4f5'],['blot','خشک کردن','دستمال','#f5f0e0'],['sample','نمونه / بافر','بیکر','#c8a0e0'],['kcl','نگهداری','KCl ۳ مولار','#7fe3a0'],['water','آب مقطر','ظرف آب','#bfe6f5']];
 function l3(){clear();S.mode='l3';E3.n=0;E3.steps=0;p3r()}
 function p3r(){art.textContent='';body.textContent='';
  if(E3.n>=SIT.length){S.mode='none';finish(['از الکترود مثل یه حرفه‌ای مراقبت کردی!','شستن، خشک کردن آروم، ذخیره تو KCl و هیچ‌وقت آب مقطر؛ چهار قاعدهٔ الکترود شیشه‌ای‌ان.']);return}
  var q=SIT[E3.n];E3.seq=q.seq.slice();E3.i=0;
  mission.innerHTML='<b>موقعیت '+fa(E3.n+1)+' از ۴:</b> '+q.t+'<br>الکترود (دایرهٔ سبز بالا) رو بکش و بنداز روی ایستگاه درست. اگه چند مرحله لازمه، یکی‌یکی انجام بده.';
  var sv=mksv(300,180);sv.id='phS3';sv.style.touchAction='none';E(sv,'rect',{x:0,y:0,width:300,height:180,fill:'#1d2b3a'});E3.sv=sv;
  ST3.forEach(function(st,i){var cx=30+i*60;var g=E(sv,'g',{'data-station':st[0]});E(g,'rect',{x:cx-26,y:90,width:52,height:74,rx:6,fill:st[3],opacity:.85,stroke:'#14202e','stroke-width':3});TX(g,cx,112,st[1],10,'#14202e');TX(g,cx,128,st[2],9,'#14202e');
   if(st[0]==='water'||st[0]==='kcl'||st[0]==='sample'||st[0]==='rinse')E(g,'rect',{x:cx-20,y:140,width:40,height:20,fill:st[3],stroke:'#14202e','stroke-width':1,opacity:.6})});
  E3.tok=E(sv,'g',{'data-tok':1,style:'cursor:grab'});E(E3.tok,'rect',{x:-3,y:-14,width:6,height:34,fill:'#c4ccd4','data-tok':1});E(E3.tok,'circle',{cx:0,cy:24,r:11,fill:'#3fc46a',stroke:'#14202e','stroke-width':3,'data-tok':1});E3.tok.setAttribute('transform','translate(150 20)');
  E3.lb=TX(sv,150,82,'',10,'#ffd84a');art.appendChild(sv);sv.setAttribute('data-next',E3.seq[0]);
  var P=function(e){var pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(sv.getScreenCTM().inverse())};
  sv.addEventListener('pointerdown',function(e){if(S.mode!=='l3'||e.target.getAttribute('data-tok')!=='1')return;E3.drag=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  sv.addEventListener('pointermove',function(e){if(!E3.drag)return;var p=P(e);E3.tok.setAttribute('transform','translate('+Math.max(10,Math.min(290,p.x))+' '+Math.max(14,Math.min(130,p.y-24))+')')});
  var drop=function(e){if(!E3.drag)return;E3.drag=false;var p=P(e),st=null;for(var i=0;i<ST3.length;i++){var cx=30+i*60;if(p.x>=cx-28&&p.x<=cx+28&&p.y>=84&&p.y<=170)st=ST3[i][0]}
   E3.tok.setAttribute('transform','translate(150 20)');if(!st)return;
   if(st===E3.seq[E3.i]){A.beep(680,.08,'triangle');E3.steps++;E3.i++;prog(E3.steps,8);if(E3.i>=E3.seq.length){E3.n++;S.mode='wait';toast('درسته!');setTimeout(function(){S.mode='l3';p3r()},900)}else{sv.setAttribute('data-next',E3.seq[E3.i]);E3.lb.textContent='✓ ادامه بده'}}
   else mist(q.why[st]||'این ایستگاه برای این موقعیت درست نیست.')};
  sv.addEventListener('pointerup',drop);sv.addEventListener('pointercancel',function(){E3.drag=false});
  prog(E3.steps,8);hs.set('','الکترود رو بکش روی ایستگاه.')}
 INTRO=[['۱. کالیبراسیون','با سه بافر ۷، ۴ و ۱۰ الکترود رو کالیبره کن.',l1],['۲. تنظیم pH','با قطره‌های اسید و قلیا pH رو به هدف برسون.',l2],['۳. جای الکترود','الکترود رو تو هر موقعیت ببر سر ایستگاه درست.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> pH متر اسیدی یا قلیایی بودن محلول رو اندازه می‌گیره. کالیبره کن، pH رو تنظیم کن و مراقبت از الکترود رو یاد بگیر.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(!H.dsp||!H.dsp.parentNode)return;var tgt=S.mode==='l1'?(['b7','b4','b10'].indexOf(H.where)>=0?PHV[H.where]:7):H.val;if(H.settle>0)H.settle=Math.max(0,H.settle-dt);H.show+=(tgt-H.show)*Math.min(1,dt*(S.mode==='l1'?3.2:5));if(H.settle<=0&&Math.abs(H.show-tgt)<.02)H.show=tgt;H.dsp.textContent=H.show.toFixed(2);H.dsp.setAttribute('data-ph',H.val.toFixed(2));H.st.textContent=(S.mode==='l1'||S.mode==='l2')?(H.settle>0||Math.abs(H.show-tgt)>.02?'در حال خواندن…':'پایدار'):'';}};
}
LD.dev.ph=phmeter;

})();
