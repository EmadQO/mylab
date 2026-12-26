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
 /* ---------- L3: size reading ---------- */
 var LD2=[100,200,300,500,1000,2000],R3={n:0};
 function ypos(s){return 30+(4.6-Math.log10(s))*(150/2.6)*.78}
 function l3(){clear();S.mode='l3';R3.n=0;mission.innerHTML='<b>خوندن اندازه:</b> لاین چپ نردبانه (اندازه‌ها مشخصه). از روی جای باند نمونه، اندازهٔ تقریبی قطعه رو پیدا کن.';q3()}
 function q3(){
  art.textContent='';body.textContent='';
  if(R3.n>=4){S.mode='none';finish();return}
  var ss=[150,250,400,700,1500],s=ss[Math.floor(Math.random()*ss.length)];
  var sv=mk(210);R(sv,{x:0,y:0,width:300,height:210,fill:'#14202e'});R(sv,{x:10,y:10,width:280,height:190,fill:'#8fb0f0',opacity:.9});
  R(sv,{x:50,y:16,width:50,height:6,fill:'#0f1a26'});R(sv,{x:180,y:16,width:50,height:6,fill:'#0f1a26'});
  LD2.forEach(function(z){var y=ypos(z);R(sv,{x:50,y:y,width:50,height:4,fill:'#fff'});T(sv,{x:42,y:y+5,'text-anchor':'end','font-size':10,fill:'#fff'},fa(z))});
  R(sv,{x:180,y:ypos(s),width:50,height:5,fill:'#ffd84a'});T(sv,{x:75,y:206,'text-anchor':'middle','font-size':10,fill:'#fff'},'نردبان');T(sv,{x:205,y:206,'text-anchor':'middle','font-size':10,fill:'#fff'},'نمونه');
  art.appendChild(sv);
  var opts=[s,Math.round(s*2.2/50)*50,Math.max(50,Math.round(s/2.2/50)*50)];opts=opts.filter(function(o,i){return opts.indexOf(o)===i});while(opts.length<3)opts.push(s+100*opts.length);
  opts.sort(function(){return Math.random()-.5}).forEach(function(o){var bt=el('button','pop','حدود '+fa(o)+' جفت‌باز');bt.type='button';bt.addEventListener('click',function(){
   if(o===s){bt.classList.add('ok');A.beep(660,.1,'triangle');R3.n++;prog(R3.n,4);setTimeout(q3,600)}else{bt.classList.add('bad');bt.disabled=true;mist('اشتباهه. باند رو با نردبان مقایسه کن.')}});body.appendChild(bt)});
  prog(R3.n,4);hs.set('','سؤال '+fa(R3.n+1)+' از ۴. هرچه باند پایین‌تر، قطعه کوچک‌تر.');
 }
 function finish(){var st=S.mist<=2?3:(S.mist<=5?2:1);save.ge=Math.max(save.ge,st);persist();updStars();
  showResult('<h2>ژل خونده شد!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. ریختن دقیق نمونه، ولتاژ و زمان مناسب و مقایسه با نردبان، سه کار اصلی الکتروفورز ژل‌ان.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}
 var INTRO=[['۱. ریختن نمونه','نمونه‌ها رو دقیق تو چاهک‌ها بریز.',l1],['۲. اجرای ژل','ولتاژ رو تنظیم کن و درست قطع کن تا باندها جدا بشن.',l2],['۳. خوندن اندازه','از روی نردبان اندازهٔ باندها رو تعیین کن.',l3]];
 function intro(k){S.lv=k;setHud();S.mode='none';var I=INTRO[k];showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> الکتروفورز ژل تکه‌های DNA رو بر اساس اندازه جدا می‌کنه. باید نمونه رو بریزی، ژل رو اجرا کنی و باندها رو بخونی.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){
  if(S.mode==='l1'){R1.t+=dt;var x=tipX();R1.tip.setAttribute('x',x-3);R1.cap.setAttribute('x',x-7)}
  else if(S.mode==='l2')tick2(dt)}};
}
LD.dev.ge=gel;

})();
