(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function lntank(b){
 head(b,'تانک نیتروژن مایع');
 A.css('lnx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#4552b5}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#4552b5"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('lntank.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.ln=Math.max(save.ln,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 var N={sel:[],bad:0,tm:0,up:false,r:0,cane:'',box:0,sv:null,ok:0};
 var PPE=[['شیلد صورت',1],['دستکش عایق سرما',1],['پیش‌بند چرمی/ضدسرما',1],['کفش بسته',1],['دستکش لاتکس',0],['صندل',0],['ماسک جراحی فقط',0],['بدون محافظ',0]];
 /* L1 PPE */
 function l1(){clear();S.mode='l1';N.ok=0;
  mission.innerHTML='<b>ایمنی اول:</b> نیتروژن مایع ۱۹۶− درجه‌ست. فقط <b>۴ مورد درست</b> رو انتخاب کن که قبل از کار با تانک باید بپوشی.';
  var sv=mksv(300,150);E(sv,'rect',{x:0,y:0,width:300,height:150,fill:'#1d2b3a'});E(sv,'circle',{cx:150,cy:40,r:20,fill:'#f1c9a0'});E(sv,'rect',{x:120,y:60,width:60,height:70,rx:8,fill:'#fff'});E(sv,'rect',{x:128,y:130,width:18,height:16,fill:'#14202e'});E(sv,'rect',{x:154,y:130,width:18,height:16,fill:'#14202e'});
  N.sh=E(sv,'rect',{x:126,y:20,width:48,height:34,rx:6,fill:'#cfe6f7',opacity:0});N.gl=E(sv,'g',{opacity:0});E(N.gl,'rect',{x:100,y:92,width:20,height:20,rx:5,fill:'#6a7bd6'});E(N.gl,'rect',{x:180,y:92,width:20,height:20,rx:5,fill:'#6a7bd6'});N.ap=E(sv,'rect',{x:126,y:70,width:48,height:46,rx:6,fill:'#8a5a2a',opacity:0});N.sk=E(sv,'rect',{x:126,y:128,width:48,height:20,rx:4,fill:'#3a2a1a',opacity:0});
  art.appendChild(sv);var g=el('div','pbs','');g.style.gridTemplateColumns='1fr 1fr';
  PPE.slice().sort(function(){return Math.random()-.5}).forEach(function(p){var bt=el('button','pbtn',p[0]);bt.type='button';bt.setAttribute('data-ok',p[1]?'1':'0');
   bt.addEventListener('click',function(){if(S.mode!=='l1'||bt.disabled)return;bt.disabled=true;if(p[1]){bt.classList.add('sel');N.ok++;A.beep(650,.06,'triangle');prog(N.ok,4);
     if(p[0].indexOf('شیلد')===0)N.sh.setAttribute('opacity',.8);if(p[0].indexOf('دستکش عایق')===0)N.gl.setAttribute('opacity',1);if(p[0].indexOf('پیش')===0)N.ap.setAttribute('opacity',.9);if(p[0].indexOf('کفش')===0)N.sk.setAttribute('opacity',1);
     if(N.ok>=4){S.mode='none';setTimeout(function(){showResult('<h2>آماده‌ی کار با نیتروژن!</h2><p>تماس نیتروژن مایع با پوست یا چشم سوختگی سرمایی شدید می‌ده. شیلد صورت، دستکش عایق، پیش‌بند و کفش بسته لازمه. محیط هم باید تهویه داشته باشه، چون نیتروژن اکسیژن رو جابه‌جا می‌کنه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},400)}}
    else{mist(p[0]+' محافظ مناسبی نیست.')}});g.appendChild(bt)});body.appendChild(g);prog(0,4);hs.set('','فقط ۴ مورد درست رو انتخاب کن.')}
 /* L2 retrieve */
 var CN=['A','B','C','D'];
 function l2(){clear();S.mode='l2';N.r=0;r2()}
 function r2(){art.textContent='';body.textContent='';N.cane=CN[Math.floor(Math.random()*4)];N.box=1+Math.floor(Math.random()*4);N.up=false;N.tm=0;N.sel=null;
  mission.innerHTML='<b>بازیابی ویال ('+fa(N.r+1)+' از ۳):</b> موجودی می‌گه ویال تو <b>کین '+N.cane+'</b>، <b>جعبهٔ '+fa(N.box)+'</b>ه. اول کین رو بیار بالا (نوار گرم شدن شروع می‌شه)، ویال رو بردار و کین رو زود برگردون. کین اشتباه بیاری یا دیر کنی، نمونه گرم می‌شه.';
  var sv=mksv(300,210);N.sv=sv;sv.setAttribute('data-cane',N.cane);sv.setAttribute('data-box',N.box);E(sv,'rect',{x:0,y:0,width:300,height:210,fill:'#1d2b3a'});E(sv,'rect',{x:20,y:60,width:260,height:140,rx:10,fill:'#c4cbf5',stroke:'#14202e','stroke-width':4});E(sv,'rect',{x:26,y:130,width:248,height:64,fill:'#8e9bea',opacity:.8});
  N.cn={};CN.forEach(function(c,i){var x=60+i*60;var g=E(sv,'g',{'data-c':c,style:'cursor:pointer'});N.cn[c]=g;E(g,'rect',{x:x-3,y:70,width:6,height:112,fill:'#8d99a6',stroke:'#14202e'});for(var b=0;b<4;b++){var bx=E(g,'rect',{x:x-14,y:76+b*26,width:28,height:22,rx:3,fill:'#e8b04a',stroke:'#14202e','stroke-width':2,'data-b':b+1,'data-bc':c});TX(g,x,92+b*26,fa(b+1),10,'#14202e')}TX(sv,x,56,c,14,'#fff');
   g.addEventListener('click',function(ev){var t=ev.target;if(t.getAttribute&&t.getAttribute('data-b')&&N.up&&N.upc===c){pickBox(+t.getAttribute('data-b'))}else if(!N.up){raise(c)}else if(N.upc!==c){mist('یه کین دیگه بالاست! اول اون رو برگردون.')}})});
  N.bar=E(sv,'rect',{x:20,y:20,width:0,height:10,rx:4,fill:'#ff6b5b'});E(sv,'rect',{x:20,y:20,width:260,height:10,rx:4,fill:'none',stroke:'#fff','stroke-width':1.5});TX(sv,150,14,'گرم شدن نمونه',9,'#fff');
  art.appendChild(sv);var bk=el('button','btn go bigb','برگردوندن کین به تانک');bk.id='lnBack';bk.type='button';body.appendChild(bk);N.bk=bk;
  bk.addEventListener('click',function(){if(S.mode!=='l2')return;if(!N.up){toast('کینی بالا نیست.');return}lower(false)});prog(N.r,3);hs.set('','اول کین رو انتخاب کن.')}
 function raise(c){if(S.mode!=='l2')return;N.up=true;N.upc=c;N.tm=0;N.got=false;N.cn[c].setAttribute('transform','translate(0 -40)');A.beep(480,.05,'triangle');if(c!==N.cane){mist('این کین '+c+' ه، نه '+N.cane+'. برگردونش و کین درست رو بیار.')}hs.set('','ویال رو از جعبهٔ درست بردار و کین رو برگردون.')}
 function pickBox(b){if(S.mode!=='l2')return;if(N.upc!==N.cane){mist('کین اشتباهه.');return}if(b!==N.box){mist('این جعبهٔ '+fa(b)+' ه؛ ویال تو جعبهٔ '+fa(N.box)+'ه.');return}N.got=true;A.beep(700,.08,'triangle');hs.set('good','ویال رو برداشتی! کین رو زود برگردون.')}
 function lower(timeout){N.cn[N.upc].setAttribute('transform','translate(0 0)');var ok=N.got&&!timeout;N.up=false;
  if(timeout){mist('دیر کردی و نمونه‌ها گرم شدن!');return}
  if(!N.got){hs.set('','کین برگشت. دوباره امتحان کن.');return}
  N.r++;prog(N.r,3);A.beep(750,.1,'triangle');S.mode='wait';
  if(N.r>=3){setTimeout(function(){showResult('<h2>ویال‌ها سالم دراومدن!</h2><p>موجودی دقیق یعنی کین کمتر بالا بیاد و زمان کمتر بگذره. ویال‌ها همیشه باید زیر ۱۳۰− بمونن تا بلورهای یخ نسازن.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},400)}else{hs.set('good','عالی!');setTimeout(function(){S.mode='l2';r2()},800)}}
 var QZ=[
  ['چرا اتاق نگهداری نیتروژن مایع باید تهویه داشته باشه؟',['نیتروژن تبخیر می‌شه و اکسیژن هوا رو کم می‌کنه؛ خفگی می‌سازه',1],['نیتروژن بوی بد داره',0],['برای سرد شدن اتاق',0],['اصلاً لازم نیست',0]],
  ['ویال منجمد رو برای کشت سلول چطور ذوب می‌کنی؟',['سریع تو ۳۷ درجه تا کمی یخ باقی بمونه، بعد با محیط رقیق',1],['آروم رو یخ یک ساعته',0],['تو آب جوش',0],['رو میز تا خودش ذوب بشه',0]],
  ['چرا ویال‌های فاز مایع ممکنه موقع بیرون آوردن بترکن؟',['نیتروژن توی ویال نفوذ می‌کنه و موقع گرم شدن منبسط می‌شه',1],['ویال خیلی سبکه',0],['در ویال آب‌بندی نیست',0],['چون نور خورده',0]],
  ['سطح نیتروژن تانک رو چطور چک می‌کنی؟',['با چوب سنج یا سنسور و مرتب ثبت می‌کنم',1],['هر چند ماه یه بار حدس می‌زنم',0],['در رو باز می‌کنم و نگاه می‌کنم',0],['نیازی نیست',0]]];
 var Z={n:0};
 function fs(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 var TK=[{s:40,r:8},{s:15,r:6},{s:25,r:7}];
 var D3={r:0,lv:0,o2:20.9,pour:false,ppe:false,fan:false,alarm:false,on:false,t:0};
 function l3(){clear();S.mode='l3';D3.r=0;d3r()}
 function d3r(){art.textContent='';body.textContent='';var T=TK[D3.r];D3.lv=T.s;D3.o2=20.9;D3.pour=false;D3.ppe=false;D3.fan=false;D3.alarm=false;D3.on=true;D3.t=0;
  mission.innerHTML='<b>پر کردن تانک ('+fa(D3.r+1)+' از ۳):</b> اول محافظ صورت و دستکش رو بپوش. دکمهٔ بزرگ رو نگه دار تا نیتروژن بریزه و وقتی سطح تو <b>نوار سبز (۸۰ تا ۹۰٪)</b> بود رها کن و «تموم شد» رو بزن. نیتروژن که تبخیر می‌شه اکسیژن اتاق کم می‌شه؛ اگه اکسیژن زیر ۱۹٫۵٪ رفت، رها کن و فن رو روشن کن.';
  var sv=mksv(300,190);sv.id='lnS3';sv.setAttribute('data-start',T.s);sv.setAttribute('data-rate',T.r);E(sv,'rect',{x:0,y:0,width:300,height:190,fill:'#1d2b3a'});
  E(sv,'rect',{x:100,y:30,width:100,height:140,rx:10,fill:'#e4ebf0',stroke:'#14202e','stroke-width':4});D3.liq=E(sv,'rect',{x:106,y:164,width:88,height:0,fill:'#7fd4f5'});
  E(sv,'rect',{x:100,y:30+140*.1,width:100,height:140*.1,fill:'#3fc46a',opacity:.28});TX(sv,150,45,'۸۰–۹۰٪',9,'#14202e');
  D3.lt=TX(sv,150,22,'',12,'#fff');D3.fog=[];for(var i=0;i<5;i++)D3.fog.push(E(sv,'circle',{cx:112+i*19,cy:26,r:10,fill:'#fff',opacity:0}));
  E(sv,'rect',{x:16,y:30,width:26,height:130,rx:6,fill:'#14202e',stroke:'#c4ccd4','stroke-width':2});D3.o2b=E(sv,'rect',{x:18,y:100,width:22,height:58,rx:4,fill:'#3fc46a'});TX(sv,29,22,'O₂',11,'#9fb2c2');D3.o2t=TX(sv,29,178,'۲۰٫۹',10,'#fff');
  E(sv,'path',{d:'M18 '+(30+130*.07)+'H40',stroke:'#ff5a3a','stroke-width':2});
  D3.fanI=E(sv,'circle',{cx:260,cy:60,r:16,fill:'none',stroke:'#c4ccd4','stroke-width':4});D3.fanB=E(sv,'path',{d:'M260 44v32M244 60h32',stroke:'#c4ccd4','stroke-width':4});
  D3.pp=TX(sv,255,120,'',12,'#ffd84a');art.appendChild(sv);
  D3.st=el('div','','');D3.st.style.cssText='background:#14202e;color:#fff;padding:8px 10px;margin:0 0 8px;font-size:13px;line-height:1.9;border:2px solid #14202e';body.appendChild(D3.st);
  var g=el('div','pbs','');g.style.gridTemplateColumns='1fr 1fr';
  var p1=el('button','pbtn','🛡 محافظ صورت + دستکش: خاموش');p1.id='lnPPE';p1.type='button';p1.style.minHeight='46px';var p2=el('button','pbtn','🌀 فن تهویه: خاموش');p2.id='lnFan';p2.type='button';p2.style.minHeight='46px';g.appendChild(p1);g.appendChild(p2);body.appendChild(g);
  p1.addEventListener('click',function(){if(S.mode!=='l3')return;D3.ppe=!D3.ppe;p1.textContent='🛡 محافظ صورت + دستکش: '+(D3.ppe?'پوشیده':'خاموش');p1.classList.toggle('sel',D3.ppe)});
  p2.addEventListener('click',function(){if(S.mode!=='l3')return;D3.fan=!D3.fan;p2.textContent='🌀 فن تهویه: '+(D3.fan?'روشن':'خاموش');p2.classList.toggle('sel',D3.fan)});
  var pr=el('button','btn go bigb','❄️ نگه دار تا نیتروژن بریزه');pr.id='lnPour';pr.type='button';pr.style.touchAction='none';pr.style.minHeight='64px';body.appendChild(pr);
  var dn=function(e){e.preventDefault();if(S.mode!=='l3'||!D3.on)return;
   if(!D3.ppe){mist('بدون محافظ صورت و دستکش نباید نیتروژن بریزی! پاشیدنش سوختگی سرمایی می‌سازه.');return}
   if(D3.o2<19.5){mist('اکسیژن کمه! رها کن و فن رو روشن کن تا بالا بیاد.');return}
   D3.pour=true};
  var up=function(){D3.pour=false};
  pr.addEventListener('pointerdown',dn);pr.addEventListener('pointerup',up);pr.addEventListener('pointercancel',up);pr.addEventListener('pointerleave',up);
  var dd=el('button','btn bigb','✅ تموم شد');dd.id='lnDone';dd.type='button';dd.style.marginTop='8px';body.appendChild(dd);
  dd.addEventListener('click',function(){if(S.mode!=='l3'||!D3.on)return;
   if(D3.lv<80){mist('هنوز کمه ('+fa(Math.round(D3.lv))+'٪). سطح باید ۸۰ تا ۹۰ باشه.');return}
   if(D3.lv>90){mist('بیش از ۹۰٪ پر کردی؛ جا برای تبخیر نمی‌مونه.');return}
   D3.on=false;D3.pour=false;D3.r++;prog(D3.r,3);A.beep(720,.1,'triangle');
   if(D3.r>=3){setTimeout(function(){finish(['پر کردن تانک رو درست یاد گرفتی!','محافظ، تهویه، پیگیری اکسیژن و سطح ۸۰ تا ۹۰٪، چهار قاعدهٔ پر کردن نیتروژن مایع‌ان.'])},500)}else{hs.set('good','تانک درست پر شد!');setTimeout(function(){if(S.mode==='l3')d3r()},900)}});
  prog(D3.r,3);hs.set('','اول محافظ رو بپوش.')}
 function tk3(dt){if(!D3.on||!D3.liq||!D3.liq.parentNode)return;var T=TK[D3.r];D3.t+=dt;
  if(D3.pour){D3.lv+=T.r*dt;D3.o2-=(D3.fan?.06:.24)*dt;if(D3.lv>=97){D3.pour=false;D3.lv=T.s;mist('سرریز شد! نیتروژن ریخت بیرون؛ تانک رو دوباره پر کن.')}}
  else{D3.o2+=(D3.fan?.5:.12)*dt}
  D3.o2=Math.min(20.9,D3.o2);
  if(D3.o2<19.5&&D3.pour){D3.pour=false;if(!D3.alarm){mist('آلارم اکسیژن! ریختن رو متوقف کن و فن رو روشن کن.')}}
  D3.alarm=D3.o2<19.5;
  var h=D3.lv/100*134;D3.liq.setAttribute('y',164-h);D3.liq.setAttribute('height',Math.max(0,h));
  for(var i=0;i<D3.fog.length;i++)D3.fog[i].setAttribute('opacity',D3.pour?.5+Math.sin(D3.t*5+i)*.25:.08);
  var o=(D3.o2-17)/3.9;D3.o2b.setAttribute('y',30+130-130*o);D3.o2b.setAttribute('height',Math.max(2,130*o-4));D3.o2b.setAttribute('fill',D3.o2<19.5?'#ff5a3a':'#3fc46a');D3.o2t.textContent=fs(D3.o2.toFixed(1));
  D3.lt.textContent=fa(Math.round(D3.lv))+'٪';D3.fanB.setAttribute('transform',D3.fan?'rotate('+(D3.t*400%360)+' 260 60)':'');
  var t='سطح: <b>'+fa(Math.round(D3.lv))+'٪</b> · اکسیژن اتاق: <b>'+fs(D3.o2.toFixed(1))+'٪</b><br>'+(D3.alarm?'⚠️ اکسیژن کمه! رها کن و فن رو روشن کن.':!D3.ppe?'👉 اول محافظ صورت و دستکش رو بپوش.':D3.lv<80?'👉 نگه دار تا بریزه.':D3.lv<=90?'✅ تو محدودهٔ سبزی! رها کن و «تموم شد» رو بزن.':'⚠️ زیادیه؛ سطح باید ۸۰ تا ۹۰٪ باشه.');
  if(D3.last!==t){D3.last=t;D3.st.innerHTML=t}}
 INTRO=[['۱. ایمنی','محافظ‌های درست رو بپوش.',l1],['۲. بازیابی ویال','کین و جعبهٔ درست رو پیدا کن و سریع برگردون.',l2],['۳. پر کردن تانک','نیتروژن بریز، سطح و اکسیژن اتاق رو همزمان زیر نظر داشته باش.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> تانک نیتروژن مایع نمونه‌ها رو تو ۱۹۶ درجهٔ زیر صفر سال‌ها نگه می‌داره. ایمنی رو رعایت کن، ویال رو سریع پیدا کن و درست برگردون.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l3'){tk3(dt)}if(S.mode==='l2'&&N.up&&N.bar&&N.bar.parentNode){N.tm+=dt;N.bar.setAttribute('width',Math.min(260,N.tm/9*260));if(N.tm>=9){lower(true)}}else if(N.bar&&N.bar.parentNode&&!N.up){N.bar.setAttribute('width',0)}}};
}
LD.dev.ln=lntank;

})();
