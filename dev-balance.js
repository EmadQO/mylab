(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function balance(b){
 head(b,'ترازو');
 A.css('bax','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#5f7a8a}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#5f7a8a"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('balance.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.ba=Math.max(save.ba,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 var N3=function(v){return fa(v.toFixed(3).replace('.','٫'))};
 var B={x:20,y:75,door:false,boat:false,tared:false,step:0,m:0,hold:false,tgt:0,tol:0,r:0,settle:0,shake:0,pour:false};
 function disp(sv){var g=E(sv,'g',{});B.d=TX(sv,150,58,'0.000',24,'#6ce0a0');B.d.setAttribute('font-family','Silkscreen,monospace');B.d.setAttribute('font-weight','800');B.g0=TX(sv,258,58,'g',12,'#9fb2c2')}
 function bal(sv){E(sv,'rect',{x:20,y:20,width:260,height:60,rx:8,fill:'#14202e'});disp(sv);
  E(sv,'rect',{x:30,y:90,width:240,height:80,rx:6,fill:'#dfe6ec',stroke:'#14202e','stroke-width':3});B.dr=E(sv,'rect',{x:36,y:96,width:228,height:68,fill:'#bfe6f5',opacity:.7,stroke:'#14202e','stroke-width':2});
  E(sv,'rect',{x:100,y:150,width:100,height:7,fill:'#8d99a6',stroke:'#14202e','stroke-width':2});
  B.boatE=E(sv,'path',{d:'M120 148h60l-6 -10h-48z',fill:'#fff',stroke:'#14202e','stroke-width':2,opacity:0});B.pw=E(sv,'path',{d:'M130 138q20-14 40 0z',fill:'#e8b04a',opacity:0});
  E(sv,'rect',{x:20,y:170,width:260,height:12,rx:4,fill:'#8d99a6',stroke:'#14202e','stroke-width':2})}
 function showD(){B.dr.setAttribute('opacity',B.door?.18:.75);B.dr.setAttribute('fill',B.door?'#fff':'#bfe6f5');B.boatE.setAttribute('opacity',B.boat?1:0)}
 /* L1: level + tare */
 function l1(){H.on=false;clear();S.mode='l1';B.x=20;B.y=78;B.door=false;B.boat=false;B.tared=false;B.step=0;B.m=0;
  mission.innerHTML='<b>آماده‌سازی ترازو:</b> ۱) با دو پیچ پایه حباب تراز رو بیار وسط. ۲) قایق وزن‌کشی رو بذار. ۳) در شیشه‌ای رو ببند. ۴) دکمهٔ Tare رو بزن تا صفر بشه.';
  var sv=mksv(300,200);bal(sv);art.appendChild(sv);
  var lv=mksv(300,120);E(lv,'rect',{x:0,y:0,width:300,height:120,fill:'#1d2b3a'});E(lv,'circle',{cx:150,cy:60,r:44,fill:'#cfe8dd',stroke:'#14202e','stroke-width':4});E(lv,'circle',{cx:150,cy:60,r:12,fill:'none',stroke:'#14202e','stroke-width':2});
  B.bub=E(lv,'circle',{cx:150,cy:60,r:9,fill:'#7fe3a0',stroke:'#14202e','stroke-width':2});TX(lv,40,64,'تراز',11);art.appendChild(lv);
  var c1=el('div','ctl2','<span>پیچ جلو</span><input id="baX" type="range" min="0" max="100" value="20"><b>۲۰</b>'),c2=el('div','ctl2','<span>پیچ عقب</span><input id="baY" type="range" min="0" max="100" value="78"><b>۷۸</b>');body.appendChild(c1);body.appendChild(c2);
  var ix=c1.querySelector('input'),iy=c2.querySelector('input');
  function bub(){B.x=+ix.value;B.y=+iy.value;c1.querySelector('b').textContent=fa(B.x);c2.querySelector('b').textContent=fa(B.y);B.bub.setAttribute('cx',150+(B.x-50)*.7);B.bub.setAttribute('cy',60+(B.y-50)*.7);
   if(B.step===0&&Math.abs(B.x-50)<=4&&Math.abs(B.y-50)<=4){B.step=1;A.beep(700,.08,'triangle');hs.set('good','تراز شد! حالا قایق رو بذار.');prog(1,4);ix.disabled=iy.disabled=true}}
  ix.addEventListener('input',bub);iy.addEventListener('input',bub);
  var row=el('div','pbs','');row.style.gridTemplateColumns='1fr 1fr 1fr';
  var b1=el('button','pbtn','قایق');b1.id='baBoat';var b2=el('button','pbtn','در');b2.id='baDoor';var b3=el('button','pbtn','Tare');b3.id='baTare';[b1,b2,b3].forEach(function(b){b.type='button';row.appendChild(b)});body.appendChild(row);
  b1.addEventListener('click',function(){if(S.mode!=='l1')return;if(B.step<1){mist('اول ترازو رو تراز کن.');return}if(B.boat)return;B.boat=true;B.m=1.243;showD();A.beep(500,.05,'triangle');if(B.step===1)B.step=2;prog(2,4)});
  b2.addEventListener('click',function(){if(S.mode!=='l1')return;if(B.step<2){mist('اول قایق رو بذار.');return}B.door=!B.door;showD();A.beep(450,.05,'triangle');b2.textContent=B.door?'باز کردن در':'در';if(B.door&&B.step===2){B.step=3;prog(3,4)}});
  b3.addEventListener('click',function(){if(S.mode!=='l1')return;if(!B.boat){mist('قایقی روی کفه نیست.');return}if(!B.door){mist('در باز بود! جریان هوا عدد رو به‌هم می‌زنه. اول در رو ببند.');return}
   B.m=0;B.tared=true;prog(4,4);A.beep(800,.1,'triangle');S.mode='none';setTimeout(function(){showResult('<h2>ترازو صفره!</h2><p>ترازوی تراز، در بسته و Tare با قایق، شروع هر وزن‌کشی درسته. حالا فقط وزن ماده رو نشون می‌ده.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},500)});
  showD();bub();prog(0,4);hs.set('','دو پیچ رو تا حباب وسط دایره بیاد حرکت بده.')}
 /* L2: weigh exactly */
 var TG=[[.5,.01,'۰٫۵۰ گرم','۰٫۰۱'],[1.5,.02,'۱٫۵۰ گرم','۰٫۰۲']];
 function l2(){H.on=false;clear();S.mode='l2';B.r=0;w2()}
 function w2(){art.textContent='';body.textContent='';B.m=0;B.door=false;B.boat=true;B.tgt=TG[B.r][0];B.tol=TG[B.r][1];B.settle=0;B.pour=false;
  mission.innerHTML='<b>وزن کردن ('+fa(B.r+1)+' از ۲):</b> ماده رو با در <b>باز</b> بریز تا نزدیک '+TG[B.r][2]+' (±'+TG[B.r][3]+')، بعد در رو <b>ببند</b>، صبر کن عدد ثابت بشه و ثبت کن.';
  var sv=mksv(300,200);bal(sv);art.appendChild(sv);showD();
  var CS='background:#fff8e8;border:2px solid #14202e;padding:8px 10px;margin:0 0 8px;box-shadow:3px 3px 0 #14202e';
  var st=el('div','','');st.style.cssText=CS+';background:#14202e;color:#fff;font-size:13px;line-height:1.9';body.appendChild(st);
  var G=function(t,sub){var d=el('div','','');d.style.cssText=CS;var h=el('div','','');h.style.cssText='font-weight:800;font-size:14px;margin-bottom:4px';h.textContent=t;d.appendChild(h);if(sub){var p=el('div','','');p.style.cssText='font-size:12px;opacity:.75;margin-bottom:6px;line-height:1.7';p.textContent=sub;d.appendChild(p)}var r=el('div','','');r.style.cssText='display:grid;gap:8px;grid-template-columns:1fr 1fr';d.appendChild(r);body.appendChild(d);return r};
  var mk=function(id,t,par,wide){var b=el('button','pbtn',t);b.id=id;b.type='button';b.style.minHeight='46px';b.style.fontSize='14px';b.style.fontWeight='800';if(wide)b.style.gridColumn='1 / -1';par.appendChild(b);return b};
  var g1=G('۱) ماده بریز روی قایق','در باید باز باشه. دکمهٔ بزرگ رو نگه دار تا ماده بریزه؛ وقتی نزدیک هدف شدی با دو دکمهٔ ریز، دقیق تنظیمش کن.');
  var A1=mk('baA','🥄 نگه دار تا بریزه',g1,true),Bq=mk('baB','+ ۰٫۰۲ کمی اضافه کن',g1),Rr=mk('baR','− ۰٫۰۲ کمی بردار',g1);
  var g2=G('۲) در رو ببند','بدون در بسته، هوا عدد رو می‌لرزونه و ثبت نمی‌شه.');
  var Dd=mk('baD','🚪 بستن در',g2,true);
  var g3=G('۳) وزن رو ثبت کن','وقتی در بسته‌ست و عدد ثابت شد، ثبتش کن.');
  var Oo=mk('baOK','✅ ثبت وزن',g3,true);
  B.upd=function(){if(S.mode!=='l2')return;var tg=TG[B.r],lo=B.m<tg[0]-tg[1],hi=B.m>tg[0]+tg[1],msg;
   if(!B.door){msg=lo?'هنوز کمه؛ نگه دار تا ماده بریزه.':hi?'زیاده! «کمی بردار» رو بزن.':'داخل محدوده‌ای! حالا در رو ببند.'}
   else if(B.settle>0)msg='صبر کن عدد ثابت بشه…';else msg=(lo||hi)?'عدد خارج از محدوده‌ست؛ در رو باز کن و اصلاحش کن.':'ثابته و درسته. ثبتش کن!';
   var t='هدف: '+tg[2]+' (±'+tg[3]+')<br>در: <b>'+(B.door?'بسته':'باز')+'</b> · عدد: <b>'+(B.door?(B.settle>0?'در حال نوسان':'ثابت'):'نوسان‌دار')+'</b><br>👉 '+msg;
   if(B.ut!==t){B.ut=t;st.innerHTML=t}
   var op=function(b,on){b.style.opacity=on?'1':'.45'};op(A1,!B.door);op(Bq,!B.door);op(Rr,!B.door);op(Dd,true);op(Oo,B.door&&B.settle<=0)};B.ut='';
  function canAdd(){if(B.door){toast('اول در رو باز کن.');return false}return true}
  var on=function(){if(S.mode==='l2'&&canAdd())B.pour=true},off=function(){B.pour=false};
  A1.addEventListener('pointerdown',on);A1.addEventListener('pointerup',off);A1.addEventListener('pointerleave',off);A1.addEventListener('pointercancel',off);
  Bq.addEventListener('click',function(){if(S.mode==='l2'&&canAdd()){B.m+=.02;A.beep(600,.03,'triangle')}});
  Rr.addEventListener('click',function(){if(S.mode==='l2'&&canAdd()){B.m=Math.max(0,B.m-.02);A.beep(400,.03,'triangle')}});
  Dd.addEventListener('click',function(){if(S.mode!=='l2')return;B.door=!B.door;B.settle=B.door?1.2:0;showD();Dd.textContent=B.door?'🚪 باز کردن در (برای اصلاح)':'🚪 بستن در'});
  Oo.addEventListener('click',function(){if(S.mode!=='l2')return;if(!B.door){mist('در باز بود و عدد ثابت نیست. اول در رو ببند.');return}if(B.settle>0){mist('هنوز عدد ثابت نشده، صبر کن.');return}
   if(Math.abs(B.m-B.tgt)>B.tol+1e-6){mist('وزن '+N3(B.m)+' گرمه، خارج از محدودهٔ '+TG[B.r][2]+'. باز کن و اصلاح کن.');return}
   A.beep(750,.1,'triangle');B.r++;prog(B.r,2);S.mode='wait';
   if(B.r>=2){setTimeout(function(){showResult('<h2>وزن‌ها دقیق بود!</h2><p>برای ماده، اول زیاد نریز: با نگه‌داشتن نزدیک شو و آخرش با پاشیدن کم تنظیم کن. عدد فقط با در بسته معتبره.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},400)}else{hs.set('good','عالی!');setTimeout(function(){S.mode='l2';w2()},800)}});
  prog(B.r,2);hs.set('','بریز، بعد در رو ببند، صبر کن و ثبت کن.')}
 /* L3 */
 var QZ=[
  ['عدد روی ترازو مدام بالا و پایین می‌شه (drift). مهم‌ترین دلیل ساده‌ش چیه؟',['در شیشه‌ای باز و جریان هوا',1],['پودر زیادی ریختی',0],['ترازو روشن بوده',0],['قایق سفیده',0]],
  ['یه بوته رو تازه از کوره درآوردی و داغه. می‌خوای وزنش کنی. چی کار می‌کنی؟',['می‌ذارم تو دسیکاتور تا هم‌دما بشه، بعد وزن می‌کنم',1],['همون لحظه می‌ذارم روی ترازو',0],['با فن خنکش می‌کنم رو کفه',0],['با دست می‌گیرم و می‌ذارم',0]],
  ['وزنه‌های کالیبراسیون رو چطور برمی‌داری؟',['با پنس یا دستکش، نه دست لخت',1],['با دست لخت',0],['با اسپاتول فلزی',0],['با انگشت دستکش‌دار مرطوب',0]],
  ['محل مناسب ترازوی تحلیلی کجاست؟',['میز ثابت، دور از لرزش، باد و آفتاب',1],['کنار هود و تهویه',0],['روی میز کنار سانتریفیوژ',0],['کنار پنجره آفتابی',0]]];
 var Z={n:0};
 var H={on:false,t:0,fx:0,ok:0,hold:0};
 var HZ=[['vent','کولر/دریچهٔ هوا',1,'جریان هوا کفه رو تکون می‌داد. دریچه رو دور کن.'],['sun','پنجرهٔ آفتابی',1,'گرما و جریان هوای گرم عدد رو جابه‌جا می‌کنه. پرده رو بکش.'],['vib','دستگاه لرزان',1,'لرزش میز عدد رو می‌پرونه. دستگاه رو از میز ترازو دور کن.'],['hot','بوتهٔ داغ',1,'جسم داغ جریان هوای بالارونده می‌سازه و سبک‌تر وزن می‌شه. بذار تو دسیکاتور خنک شه.'],['dirt','گردوغبار و اثر انگشت',1,'آلودگی روی کفه وزن اضافه می‌کنه. با برس تمیز کن.'],['door','در نیمه‌باز',1,'در شیشه‌ای باید کامل بسته باشه.'],['lev','حباب تراز',1,'ترازو کج بود. پایه‌ها رو تنظیم کن.'],['note','دفتر یادداشت',0,'دفتر کنار ترازو اثری روی عدد نداره.'],['plant','گلدون',0,'گلدون دور از ترازوئه و تأثیری نداره.'],['pen','خودکار',0,'خودکار روی میزه و وزنش به ترازو نمی‌رسه.']];
 function l3(){clear();S.mode='l3';H.on=true;H.t=0;H.fx={};H.ok=0;H.hold=0;
  mission.innerHTML='<b>شکار خطا:</b> عدد ترازو می‌لرزه! دور و بر ترازو رو نگاه کن و فقط چیزایی رو که واقعاً روی دقت اثر دارن درست کن. هر چیز بی‌ربط که لمس کنی خطاست.';
  var sv=mksv(300,200);sv.setAttribute('id','baScene');bal(sv);B.door=false;showD();B.m=0;art.appendChild(sv);H.sv=sv;
  var G=function(id,fn){var g=E(sv,'g',{'data-h':id,'data-real':HZ.filter(function(h){return h[0]===id})[0][2],style:'cursor:pointer'});fn(g);return g};
  var hit=function(g,x,y,w,h){E(g,'rect',{x:x,y:y,width:w,height:h,fill:'#fff',opacity:.01})};
  H.g={};
  H.g.vent=G('vent',function(g){E(g,'rect',{x:4,y:4,width:62,height:16,rx:3,fill:'#8d99a6',stroke:'#14202e','stroke-width':2});H.ventA=E(g,'path',{d:'M16 22l12 22M34 22l12 24M52 22l8 20',stroke:'#7fd4f5','stroke-width':3,'stroke-linecap':'round'});TX(g,35,15,'تهویه',8,'#14202e');hit(g,0,0,70,48)});
  H.g.sun=G('sun',function(g){H.win=E(g,'rect',{x:236,y:4,width:60,height:46,rx:3,fill:'#ffe27a',stroke:'#14202e','stroke-width':3});E(g,'path',{d:'M266 4v46M236 27h60',stroke:'#14202e','stroke-width':2});H.blind=E(g,'rect',{x:238,y:6,width:56,height:42,fill:'#8d99a6',opacity:0});hit(g,232,0,68,54)});
  H.g.plant=G('plant',function(g){E(g,'rect',{x:6,y:44,width:18,height:16,rx:2,fill:'#b8742f',stroke:'#14202e','stroke-width':2});E(g,'path',{d:'M15 44q-8-14 -3-22M15 44q6-12 4-24M15 44q10-8 12-16',stroke:'#2f9d57','stroke-width':4,fill:'none','stroke-linecap':'round'});hit(g,2,18,30,44)});
  H.g.vib=G('vib',function(g){H.vb=E(g,'g',{});E(H.vb,'rect',{x:2,y:104,width:24,height:50,rx:3,fill:'#c4ccd4',stroke:'#14202e','stroke-width':2});E(H.vb,'circle',{cx:14,cy:124,r:7,fill:'#14202e'});TX(H.vb,14,148,'~',12,'#14202e');hit(g,0,100,30,58)});
  H.g.hot=G('hot',function(g){H.hc=E(g,'g',{});E(H.hc,'path',{d:'M128 148h44l-4-20h-36z',fill:'#e2582f',stroke:'#14202e','stroke-width':2});E(H.hc,'path',{d:'M140 120q-3-6 0-10M150 120q-3-6 0-12M160 120q-3-6 0-10',stroke:'#ff9a3a','stroke-width':2,fill:'none'});hit(g,122,108,56,44)});
  H.g.dirt=G('dirt',function(g){H.dc=E(g,'g',{});[[108,152],[116,148],[104,148],[184,152],[192,148]].forEach(function(p){E(H.dc,'circle',{cx:p[0],cy:p[1],r:3,fill:'#8a6a3a',opacity:.8})});hit(g,98,142,100,18)});
  H.g.door=G('door',function(g){H.dd=E(g,'rect',{x:262,y:96,width:8,height:68,fill:'#e2582f',opacity:.8});hit(g,258,92,16,76)});
  H.g.lev=G('lev',function(g){E(g,'rect',{x:30,y:172,width:60,height:10,rx:3,fill:'#dfe6ec',stroke:'#14202e','stroke-width':2});H.lb=E(g,'circle',{cx:50,cy:177,r:3,fill:'#7fe3a0',stroke:'#14202e','stroke-width':1});hit(g,26,168,70,18)});
  H.g.note=G('note',function(g){E(g,'rect',{x:238,y:116,width:52,height:34,rx:3,fill:'#fff8e8',stroke:'#14202e','stroke-width':2});E(g,'path',{d:'M244 126h38M244 134h38M244 142h24',stroke:'#c4ccd4','stroke-width':2});hit(g,234,112,60,42)});
  H.g.pen=G('pen',function(g){E(g,'rect',{x:238,y:158,width:44,height:5,rx:2,fill:'#3a6fd9',stroke:'#14202e','stroke-width':1});hit(g,234,154,52,14)});
  Object.keys(H.g).forEach(function(k){H.g[k].addEventListener('click',function(){tapH(k)})});
  prog(0,7);hs.set('','هر چی ممکنه عدد رو بلرزونه رو پیدا کن.')}
 function tapH(k){if(S.mode!=='l3'||H.fx[k])return;var h=HZ.filter(function(x){return x[0]===k})[0];
  if(!h[2]){mist(h[3]);return}
  H.fx[k]=1;H.ok++;prog(H.ok,7);A.beep(680,.08,'triangle');toast(h[3]);
  if(k==='vent')H.ventA.setAttribute('opacity',0);if(k==='sun')H.blind.setAttribute('opacity',.95);if(k==='vib')H.vb.setAttribute('opacity',.15);if(k==='hot')H.hc.setAttribute('opacity',0);if(k==='dirt')H.dc.setAttribute('opacity',0);if(k==='door')H.dd.setAttribute('opacity',0);if(k==='lev')H.lb.setAttribute('cx',60)}
 H.tk=function(dt){H.t+=dt;var amp=(7-H.ok)*.012;if(H.ok<7){H.hold=0;B.d.textContent=(Math.sin(H.t*37)*amp+Math.random()*amp*.6).toFixed(3);hs.set('',H.ok?'عدد هنوز می‌لرزه؛ '+fa(7-H.ok)+' عامل خطا مونده.':'')}
  else{B.d.textContent='0.000';H.hold+=dt;hs.set('good','عدد ثابت شد…');if(H.hold>1.5&&S.mode==='l3'){S.mode='none';finish(['ترازو رو حرفه‌ای شناختی!','دما، جریان هوا، لرزش، آلودگی، در باز و تراز نبودن، دشمنان دقت ترازوی تحلیلی‌ان.'])}}
  if(H.ok<7&&H.ventA&&!H.fx.vent)H.ventA.setAttribute('opacity',.5+Math.sin(H.t*8)*.4);if(!H.fx.vib&&H.vb)H.vb.setAttribute('transform','translate('+(Math.sin(H.t*60)*1.2)+' 0)')};
 INTRO=[['۱. آماده‌سازی ترازو','ترازو رو تراز کن، قایق بذار، در رو ببند و صفر کن.',l1],['۲. وزن کردن دقیق','ماده رو تا وزن هدف بریز و با در بسته ثبت کن.',l2],['۳. شکار خطا','هر چیزی که عدد ترازو رو می‌لرزونه پیدا و درست کن.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> ترازوی تحلیلی خیلی حساسه. تراز کن، صفر کن، دقیق وزن کن و آداب درست کار باهاش رو یاد بگیر.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(!B.d)return;if(H.on){H.tk(dt);return}if(B.upd)B.upd();var wob=0;if(S.mode==='l2'){if(B.pour&&!B.door)B.m+=dt*.4;if(B.settle>0)B.settle=Math.max(0,B.settle-dt);if(!B.door)wob=(Math.random()-.5)*.03;else if(B.settle>0)wob=(Math.random()-.5)*.02}else if(S.mode==='l1'&&B.boat&&!B.door&&B.step>=2)wob=(Math.random()-.5)*.02;if(B.d&&B.d.parentNode)B.d.textContent=(Math.max(0,B.m+wob)).toFixed(3);}};
}
LD.dev.ba=balance;

})();
