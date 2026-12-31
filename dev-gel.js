(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function gel(b){
 head(b,'الکتروفورز ژل');
 A.css('ge','.geart{padding:8px}.gsv{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:manipulation}.pop{display:block;width:100%;margin:8px 0 0;padding:8px 4px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 13px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.gctl{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.gctl input{flex:1;accent-color:#4a6fd6;min-width:0;height:28px}.gctl b{width:56px;text-align:left;flex:none}.dbtn{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 16px 0}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art geart');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#3fbf6c"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('gel.html'));
 var S={lv:0,mist:0,mode:'none'};
 function setHud(){hud.querySelector('.lvn').textContent='مرحلهٔ '+fa(S.lv+1)+' از ۳';hud.querySelector('.bsm').textContent='خطا: '+fa(S.mist)}
 function mist(m){S.mist++;setHud();toast(m);art.classList.remove('hit');void art.offsetWidth;art.classList.add('hit');A.beep(120,.25,'sawtooth')}
 function clear(){art.textContent='';body.textContent='';mtP.hidden=true;S.mode='none'}
 function prog(n,t){mtP.hidden=false;mtP.querySelector('i').style.width=Math.round(n/t*100)+'%';mtP.querySelector('b').textContent=fa(n)+'/'+fa(t)}
 function R(p,a){var e=document.createElementNS(NS,'rect');for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
 function T(p,a,t){var e=document.createElementNS(NS,'text');for(var k in a)e.setAttribute(k,a[k]);e.setAttribute('font-family','Vazirmatn,Tahoma,sans-serif');e.textContent=t;p.appendChild(e);return e}
 function mk(h){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 300 '+h);s.setAttribute('class','gsv');s.setAttribute('shape-rendering','crispEdges');s.setAttribute('direction','ltr');return s}
 var LAN=[22,78,134,190,246];
 /* ---------- L1: loading ---------- */
 var R1={w:0,t:0,sp:1.2,sv:null,tip:null,fill:null};
 function l1(){
  clear();S.mode='l1';R1.w=0;R1.t=0;
  mission.innerHTML='<b>ریختن نمونه:</b> نوک پیپت میون چاهک‌ها حرکت می‌کنه. وقتی دقیقاً بالای چاهکه «بریز» رو بزن. بیرون از چاهک بریزی، نمونه هدر می‌ره.';
  var sv=mk(150);R1.sv=sv;R(sv,{x:0,y:60,width:300,height:90,fill:'#8fb0f0'});R(sv,{x:0,y:60,width:300,height:6,fill:'#bcd3ff'});
  LAN.forEach(function(x,i){R(sv,{x:x-14,y:80,width:28,height:16,fill:'#0f1a26'});T(sv,{x:x,y:114,'text-anchor':'middle','font-size':11,fill:'#fff'},i?'نمونه '+fa(i):'نردبان')});
  R1.fill=R(sv,{x:0,y:80,width:0,height:16,fill:'#ffd84a',opacity:0});
  R1.tip=R(sv,{x:0,y:20,width:6,height:36,fill:'#e8805a'});R1.cap=R(sv,{x:0,y:10,width:14,height:12,fill:'#14202e'});
  art.appendChild(sv);
  var bt=el('button','btn go','بریز');bt.type='button';bt.style.cssText='margin:12px 16px 0;width:calc(100% - 32px);height:60px;font-size:20px';body.appendChild(bt);R1.bt=bt;
  bt.addEventListener('click',drop);prog(0,5);hs.set('','چاهک ۱ از ۵');
 }
 function tipX(){return 150+130*Math.sin(R1.t*R1.sp)}
 function drop(){
  if(S.mode!=='l1')return;var x=tipX(),cx=LAN[R1.w];
  if(Math.abs(x-cx)<=9){A.beep(660,.08,'triangle');var f=R(R1.sv,{x:cx-14,y:80,width:28,height:16,fill:'#ffd84a'});R1.w++;R1.sp+=.22;prog(R1.w,5);hs.set('good','تو چاهک رفت!');
   if(R1.w>=5){S.mode='none';setTimeout(function(){showResult('<h2>همهٔ چاهک‌ها پر شد!</h2><p>نمونه با ماده‌ای سنگین‌تر (loading buffer) مخلوط می‌شه تا ته چاهک بشینه. دست باید ثابت باشه تا نمونه از چاهک بیرون نپره یا ژل سوراخ نشه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},350)}else hs.set('','چاهک '+fa(R1.w+1)+' از ۵')}
  else mist('نمونه بیرون چاهک ریخت!');
 }
 /* ---------- L2: run ---------- */
 var SZ=[[100,'#9fd4f0'],[200,'#9fd4f0'],[500,'#9fd4f0'],[1000,'#9fd4f0'],[2500,'#9fd4f0']];
 var R2={V:90,t:0,on:false,round:0,agar:1,rd:0};
 function dist(s,tmin,V,ag){return (V*tmin/14000)*(4.6-Math.log10(s))/ag}
 function l2(){
  clear();S.mode='l2';R2.round=0;round2();
 }
 function round2(){
  art.textContent='';body.textContent='';R2.t=0;R2.on=false;R2.agar=R2.round?2:1;R2.V=90;
  mission.innerHTML='<b>اجرای ژل ('+fa(R2.round+1)+' از ۲):</b> غلظت آگارز ژل ' +fa(R2.agar)+'٪ است. ولتاژ رو تنظیم کن و برق رو روشن کن. DNA منفیه و به سمت قطب مثبت (پایین) می‌ره. وقتی کوچک‌ترین باند تو ناحیهٔ سبز بود «قطع» رو بزن. ولتاژ بالای ۱۳۰ ژل رو داغ می‌کنه!';
  var sv=mk(210);R2.sv=sv;R(sv,{x:0,y:0,width:300,height:210,fill:'#14202e'});R(sv,{x:10,y:10,width:280,height:190,fill:'#8fb0f0'});
  R(sv,{x:10,y:150,width:280,height:34,fill:'#3fbf6c',opacity:.25});R(sv,{x:10,y:150,width:280,height:2,fill:'#3fbf6c'});R(sv,{x:10,y:184,width:280,height:2,fill:'#d6453a'});
  T(sv,{x:16,y:166,'font-size':10,fill:'#fff'},'ناحیهٔ هدف');T(sv,{x:290,y:22,'text-anchor':'end','font-size':10,fill:'#fff'},'− (منفی)');T(sv,{x:290,y:198,'text-anchor':'end','font-size':10,fill:'#fff'},'+ (مثبت)');
  R2.bands=[];var lanes=[40,95,150,205,260];
  lanes.forEach(function(x,i){R(sv,{x:x-16,y:22,width:32,height:6,fill:'#0f1a26'});SZ.forEach(function(q,k){if(i===0||(k+i)%2===0||k===0){R2.bands.push({s:q[0],e:R(sv,{x:x-14,y:28,width:28,height:4,fill:q[1]}),x:x})}})});
  art.appendChild(sv);
  var c=el('div','gctl','<span>ولتاژ</span><input id="geV" type="range" min="50" max="150" step="5" value="90"><b></b>');body.appendChild(c);
  var sl=c.querySelector('input'),sb=c.querySelector('b');sb.textContent=fa(90)+' V';sl.addEventListener('input',function(){R2.V=+sl.value;sb.textContent=fa(R2.V)+' V'});
  var bt=el('div','dbtn','');var on=el('button','btn go','روشن');on.type='button';var off=el('button','btn alt','قطع');off.type='button';bt.appendChild(on);bt.appendChild(off);body.appendChild(bt);
  on.addEventListener('click',function(){if(!R2.on){R2.on=true;hs.set('','برق روشنه. کوچک‌ترین باند رو دنبال کن.')}});
  off.addEventListener('click',stop2);R2.on_=on;prog(R2.round,2);hs.set('','ولتاژ رو انتخاب کن و روشن کن.');
 }
 function pos(bd){return 28+dist(bd.s,R2.t,R2.V,R2.agar)*156}
 function stop2(){
  if(S.mode!=='l2'||!R2.on||R2.t<1)return;R2.on=false;
  var y=pos({s:100});var hot=R2.V>130;
  if(y>184){mist('باند‌ها از ژل بیرون رفتن! دیر قطع کردی.');return fail2()}
  if(y<150){mist('هنوز زوده. باندها جدا نشدن.');R2.on=true;return}
  if(hot){mist('ولتاژ زیاد بود و ژل داغ شد. باندها کج و کوله شدن.');return fail2()}
  A.beep(660,.1,'triangle');R2.round++;
  if(R2.round>=2){S.mode='none';setTimeout(function(){showResult('<h2>ژل خوب اجرا شد!</h2><p>تکه‌های کوچک‌تر سریع‌تر می‌رن. ژل غلیظ‌تر حرکت رو کندتر و باندهای کوچک رو بهتر جدا می‌کنه. ولتاژ زیاد ژل رو داغ می‌کنه.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},350)}
  else{prog(R2.round,2);hs.set('good','عالی!');setTimeout(round2,700)}
 }
 function fail2(){setTimeout(round2,900)}
 function tick2(dt){
  if(!R2.on)return;R2.t+=dt*2.5;R2.bands.forEach(function(bd){var y=pos(bd);bd.e.setAttribute('y',Math.min(190,y).toFixed(1));bd.e.setAttribute('opacity',y>186?0:1);if(R2.V>130)bd.e.setAttribute('x',bd.x-14+Math.sin(y)*2)});
  if(pos({s:100})>192){R2.on=false;mist('باند‌ها از ژل بیرون رفتن!');fail2()}
 }
 /* ---------- L3: casting the gel ---------- */
 function fs(s){return String(s).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 var G3={ph:0,pct:1,cm:60,T:95,fill:0,pour:false,set:0,cy:0,on:false,drag:false,ly:0,lt:0};
 function l3(){clear();S.mode='l3';G3.ph=0;g3p(0)}
 function g3p(n){art.textContent='';body.textContent='';G3.ph=n;G3.on=false;var sv=mk(170);sv.id='geS3';sv.style.touchAction='none';art.appendChild(sv);G3.sv=sv;R(sv,{x:0,y:0,width:300,height:170,fill:'#1d2b3a'});
  var st=el('div','','');st.style.cssText='background:#14202e;color:#fff;padding:8px 10px;margin:0 0 8px;font-size:13px;line-height:1.9;border:2px solid #14202e';body.appendChild(st);G3.st=st;
  var bt=function(id,t,fn){var x=el('button','btn go bigb',t);x.id=id;x.type='button';x.style.minHeight='52px';x.addEventListener('click',fn);body.appendChild(x);return x};
  if(n===0){mission.innerHTML='<b>ریختن ژل (۱ از ۴) — غلظت آگارز:</b> باید دو قطعهٔ ۲۰۰ و ۲۵۰ جفت‌باز رو از هم جدا کنی. غلظت آگارز با اسلایدر تنظیم می‌شه؛ هرچه بیشتر باشه حفره‌های ژل ریزتر می‌شن. حفره‌ها نه باید درشت باشن که قطعه‌ها قاطی بشن، نه اونقدر ریز که قطعه‌ها گیر کنن و کند بشن.';
   var c=el('div','ctl2','<span>آگارز</span><input type="range" id="geP" min="0.5" max="4" step="0.1" value="1"><b>۱٪</b>');body.appendChild(c);var ip=c.querySelector('input');G3.pct=1;
   var draw=function(){G3.pct=+ip.value;c.querySelector('b').textContent=fs(G3.pct.toFixed(1))+'٪';sv.querySelectorAll('.pr').forEach(function(e){e.remove()});var gap=Math.round(46/G3.pct*.5+4);for(var y=20;y<150;y+=gap)for(var x=20;x<280;x+=gap){var cc=document.createElementNS(NS,'circle');cc.setAttribute('class','pr');cc.setAttribute('cx',x+((y/gap)%2)*gap/2);cc.setAttribute('cy',y);cc.setAttribute('r',Math.max(1.2,gap*.3));cc.setAttribute('fill','none');cc.setAttribute('stroke','#8fb0f0');cc.setAttribute('stroke-width',1.2);sv.appendChild(cc)}
    T(sv,{x:150,y:164,'text-anchor':'middle','font-size':10,fill:'#fff',class:'pr'},'شبکهٔ حفره‌ها');
    var m=G3.pct<1.5?'حفره‌ها درشتن؛ قطعه‌های ۲۰۰ و ۲۵۰ قاطی می‌شن.':G3.pct>3.2?'ژل خیلی سفته؛ قطعه‌ها گیر می‌کنن و باید ساعت‌ها بدوی.':'حفره‌ها مناسبن؛ ۲۰۰ و ۲۵۰ جدا می‌شن.';st.innerHTML='آگارز <b>'+fs(G3.pct.toFixed(1))+'٪</b><br>'+m};
   ip.addEventListener('input',function(){if(S.mode==='l3')draw()});draw();
   bt('geP0','✅ ثبت غلظت',function(){if(S.mode!=='l3')return;if(G3.pct<1.5){mist('کمه! با این غلظت حفره‌ها درشتن و ۲۰۰ و ۲۵۰ جدا نمی‌شن.');return}if(G3.pct>3.2){mist('زیاده! ژل خیلی سفته و DNA به سختی حرکت می‌کنه.');return}A.beep(700,.1,'triangle');prog(1,4);g3p(1)})}
  if(n===1){mission.innerHTML='<b>ریختن ژل (۲ از ۴) — جای شونه:</b> شونه چاهک‌ها رو می‌سازه. DNA بار منفی داره و به سمت قطب مثبت (آند، سمت راست) می‌ره، پس چاهک‌ها باید نزدیک قطب منفی (کاتد، سمت چپ) باشن و باز هم جا برای حرکت باقی بمونه. شونه رو با اسلایدر جابه‌جا کن.';
   R(sv,{x:30,y:100,width:240,height:46,rx:4,fill:'#c4ccd4',stroke:'#fff','stroke-width':2});T(sv,{x:36,y:162,'font-size':11,fill:'#ff8a7a'},'− کاتد');T(sv,{x:264,y:162,'text-anchor':'end','font-size':11,fill:'#7fd4f5'},'آند +');
   G3.comb=document.createElementNS(NS,'g');sv.appendChild(G3.comb);for(var i=0;i<6;i++)R(G3.comb,{x:i*14,y:60,width:8,height:44,fill:'#e2c04a',stroke:'#14202e','stroke-width':1});R(G3.comb,{x:-4,y:50,width:88,height:12,fill:'#b69a34',stroke:'#14202e','stroke-width':1});
   var c=el('div','ctl2','<span>جای شونه</span><input type="range" id="geCm" min="0" max="100" step="1" value="60"><b></b>');body.appendChild(c);var ip=c.querySelector('input');
   var up=function(){G3.cm=+ip.value;var x=36+G3.cm/100*(240-84-12);G3.comb.setAttribute('transform','translate('+x+' 0)');var ok=G3.cm>=5&&G3.cm<=30;st.innerHTML='فاصلهٔ شونه از کاتد: <b>'+(G3.cm<5?'خیلی نزدیک؛ لبهٔ ژل پاره می‌شه':G3.cm>30?'خیلی دور؛ DNA به آند نزدیکه و باند‌ها بیرون می‌رن':'مناسبه')+'</b>'};
   ip.addEventListener('input',function(){if(S.mode==='l3')up()});up();
   bt('geP1','✅ شونه همینجاست',function(){if(S.mode!=='l3')return;if(G3.cm<5){mist('شونه به لبهٔ ژل چسبیده؛ ژل جدا می‌شه یا پاره.');return}if(G3.cm>30){mist('شونه خیلی دور از کاتده؛ جای کمی برای مهاجرت DNA می‌مونه.');return}A.beep(700,.1,'triangle');prog(2,4);g3p(2)})}
  if(n===2){G3.T=95;G3.fill=0;G3.pour=false;G3.on=true;mission.innerHTML='<b>ریختن ژل (۳ از ۴) — ریختن آگارز:</b> آگارز مذاب ۹۵ درجه‌ست و داره سرد می‌شه. اگه داغ بریزی (بالای ۶۵) سینی تاب برمی‌داره و حباب می‌ده، اگه خیلی سرد بشه (زیر ۴۸) لخته می‌شه. دکمهٔ «بریز» رو وقتی دما تو <b>نوار سبز (۴۸ تا ۶۲)</b> بود نگه دار تا سینی پر بشه.';
   R(sv,{x:30,y:100,width:240,height:46,rx:4,fill:'#c4ccd4',stroke:'#fff','stroke-width':2});G3.liq=R(sv,{x:32,y:144,width:236,height:0,fill:'#e8d9a8',opacity:.9});
   var cg=document.createElementNS(NS,'g');sv.appendChild(cg);var x0=36+G3.cm/100*144;for(var i=0;i<6;i++)R(cg,{x:x0+i*14,y:92,width:8,height:44,fill:'#e2c04a',stroke:'#14202e','stroke-width':1});
   R(sv,{x:276,y:20,width:14,height:110,rx:7,fill:'#fff',stroke:'#14202e','stroke-width':2});R(sv,{x:276,y:20+110*(1-(62-20)/80)+0,width:14,height:110*(14/80),fill:'#3fc46a',opacity:.6});G3.th=R(sv,{x:279,y:30,width:8,height:60,fill:'#e2582f'});G3.tt=T(sv,{x:283,y:14,'text-anchor':'middle','font-size':11,fill:'#fff'},'۹۵°');
   var p=el('button','btn go bigb','🫗 بریز (نگه دار)');p.id='gePour';p.type='button';p.style.width='100%';p.style.touchAction='none';p.style.minHeight='64px';body.appendChild(p);
   var dn=function(e){e.preventDefault();if(S.mode!=='l3'||!G3.on)return;G3.pour=true};var upf=function(){G3.pour=false};
   p.addEventListener('pointerdown',dn);p.addEventListener('pointerup',upf);p.addEventListener('pointercancel',upf);p.addEventListener('pointerleave',upf)}
  if(n===3){G3.set=0;G3.cy=0;G3.on=true;G3.torn=false;G3.tick=0;mission.innerHTML='<b>ریختن ژل (۴ از ۴) — برداشتن شونه:</b> صبر کن ژل کامل ببنده (نوار پایین پر بشه). بعد شونه رو (دستهٔ زرد) <b>آروم</b> به سمت بالا بکش. اگه تند بکشی، چاهک‌ها پاره می‌شن.';
   R(sv,{x:30,y:100,width:240,height:46,rx:4,fill:'#c4ccd4',stroke:'#fff','stroke-width':2});R(sv,{x:32,y:102,width:236,height:42,fill:'#e8d9a8'});
   var x0=36+G3.cm/100*144;G3.comb=document.createElementNS(NS,'g');sv.appendChild(G3.comb);for(var i=0;i<6;i++)R(G3.comb,{x:x0+i*14,y:92,width:8,height:44,fill:'#e2c04a',stroke:'#14202e','stroke-width':1});G3.hd=R(G3.comb,{x:x0-4,y:82,width:88,height:12,rx:4,fill:'#ffd84a',stroke:'#14202e','stroke-width':2,'data-comb':1,style:'cursor:grab'});
   G3.sb=R(sv,{x:30,y:158,width:0,height:6,fill:'#3fc46a'});R(sv,{x:30,y:158,width:240,height:6,fill:'none',stroke:'#fff'});
   var P=function(e){var pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(sv.getScreenCTM().inverse())};
   sv.addEventListener('pointerdown',function(e){if(S.mode!=='l3'||!G3.on||G3.set<1)return;if(e.target!==G3.hd)return;G3.drag=true;G3.ly=P(e).y;G3.lt=performance.now();try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
   sv.addEventListener('pointermove',function(e){if(!G3.drag)return;var y=P(e).y,t=performance.now(),dy=G3.ly-y,dt=Math.max(1,t-G3.lt)/1000;var v=dy/dt;
    if(dy>0&&v>70&&dt>.03){G3.drag=false;G3.cy=0;G3.comb.setAttribute('transform','');mist('خیلی تند کشیدی! چاهک‌ها پاره شدن. آروم‌تر بکش.');return}
    G3.cy=Math.max(0,Math.min(60,G3.cy+dy));G3.ly=y;G3.lt=t;G3.comb.setAttribute('transform','translate(0 '+(-G3.cy)+')');
    if(G3.cy>=58){G3.drag=false;G3.on=false;A.beep(720,.1,'triangle');prog(4,4);S.mode='none';setTimeout(function(){finish()},700)}});
   var upd=function(){G3.drag=false};sv.addEventListener('pointerup',upd);sv.addEventListener('pointercancel',upd)}
  prog(n,4);hs.set('','')}
 function tick3(dt){if(!G3.on)return;
  if(G3.ph===2&&G3.liq&&G3.liq.parentNode){G3.T=25+(G3.T-25)*Math.exp(-.16*dt);if(G3.pour){if(G3.T>65){G3.pour=false;G3.on=false;mist('خیلی داغ بود! سینی تاب برداشت و حباب افتاد. دوباره مذاب کن.');setTimeout(function(){if(S.mode==='l3')g3p(2)},600);return}
    if(G3.T<48){G3.pour=false;G3.on=false;mist('زیادی سرد شد و آگارز لخته شد. دوباره مذاب کن.');setTimeout(function(){if(S.mode==='l3')g3p(2)},600);return}
    G3.fill=Math.min(1,G3.fill+dt*.8);G3.liq.setAttribute('y',144-40*G3.fill);G3.liq.setAttribute('height',40*G3.fill);
    if(G3.fill>=1){G3.on=false;G3.pour=false;A.beep(720,.1,'triangle');prog(3,4);setTimeout(function(){if(S.mode==='l3')g3p(3)},800)}}
   G3.th.setAttribute('y',20+110*(1-(G3.T-20)/80));G3.th.setAttribute('height',110*((G3.T-20)/80));G3.tt.textContent=fa(Math.round(G3.T))+'°';
   var tx='دمای آگارز: <b>'+fa(Math.round(G3.T))+' °C</b> — '+(G3.T>65?'🔥 هنوز داغه؛ صبر کن.':G3.T<48?'🧊 خیلی سرد شد!':'✅ الان بریز!');if(G3.last!==tx){G3.last=tx;G3.st.innerHTML=tx}}
  else if(G3.ph===3&&G3.sb&&G3.sb.parentNode){G3.set=Math.min(1,G3.set+dt/4);G3.sb.setAttribute('width',240*G3.set);var tx=G3.set<1?'⏳ ژل داره می‌بنده…':G3.cy<1?'✅ بسته شد. شونه رو آروم به بالا بکش.':'آروم… ادامه بده.';if(G3.last!==tx){G3.last=tx;G3.st.innerHTML=tx}}}
 function finish(){var st=S.mist<=2?3:(S.mist<=5?2:1);save.ge=Math.max(save.ge,st);persist(S.mist);updStars();
  showResult('<h2>الکتروفورز رو یاد گرفتی!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. ریختن دقیق نمونه، ولتاژ و زمان مناسب و ساختن درست ژل، سه کار اصلی الکتروفورز ژل‌ان.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}
 var INTRO=[['۱. ریختن نمونه','نمونه‌ها رو دقیق تو چاهک‌ها بریز.',l1],['۲. اجرای ژل','ولتاژ رو تنظیم کن و درست قطع کن تا باندها جدا بشن.',l2],['۳. ریختن ژل','غلظت، جای شونه، دمای ریختن و برداشتن آروم شونه رو درست انجام بده.',l3]];
 window.__intro=function(k){intro(k)};
 function intro(k){S.lv=k;setHud();S.mode='none';var I=INTRO[k];showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> الکتروفورز ژل تکه‌های DNA رو بر اساس اندازه جدا می‌کنه. باید نمونه رو بریزی، ژل رو اجرا کنی و باندها رو بخونی.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){
  if(S.mode==='l1'){R1.t+=dt;var x=tipX();R1.tip.setAttribute('x',x-3);R1.cap.setAttribute('x',x-7)}
  else if(S.mode==='l2')tick2(dt);else if(S.mode==='l3')tick3(dt)}};
}
LD.dev.ge=gel;

})();
