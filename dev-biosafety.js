(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function biosafety(b){
 head(b,'کابین ایمنی زیستی');
 A.css('bs','.bsart{padding:8px}.bsc{position:relative;width:100%;direction:ltr;border:4px solid #14202e;background:#cfe9f5;box-shadow:0 4px 0 #14202e;overflow:hidden;user-select:none;-webkit-user-select:none}.bsh{display:flex;align-items:center;gap:8px;background:#1d2b3a;color:#cfe9f5;font:700 11px Vazirmatn,Tahoma,sans-serif;padding:4px 8px;direction:rtl}.bsh .lamp{width:10px;height:10px;background:#4fd39b;border:2px solid #0a1620}.bsz{display:flex;height:150px}.z{position:relative;flex:1;border-left:3px dashed rgba(20,32,46,.35);overflow:hidden;background:rgba(255,255,255,.35)}.z:first-child{border-left:0}.z.clean{background:rgba(79,211,155,.28)}.z.work{background:rgba(255,255,255,.45)}.z.dirty{background:rgba(232,128,90,.28)}.z em{position:absolute;top:4px;left:0;right:0;text-align:center;font:800 12px Vazirmatn,Tahoma,sans-serif;font-style:normal;color:#14202e}.zi{position:absolute;left:0;right:0;bottom:6px;display:flex;flex-wrap:wrap;justify-content:center;gap:4px}.zi svg{width:30px;height:30px}.bsg{height:26px;background:repeating-linear-gradient(90deg,#14202e 0 4px,#8d99a6 4px 10px);display:grid;place-items:center;direction:rtl}.bsg span{background:#14202e;color:#fff;font:700 11px Vazirmatn,Tahoma,sans-serif;padding:1px 8px}.af{position:absolute;top:22px;left:0;right:0;height:100px;display:flex;justify-content:space-around;pointer-events:none;overflow:hidden}.af i{width:6px;height:6px;background:#2f9e6e;opacity:.6;animation:bsaf 1.2s steps(8) infinite}.af i:nth-child(2){animation-delay:-.4s}.af i:nth-child(3){animation-delay:-.8s}.af i:nth-child(4){animation-delay:-.2s}@keyframes bsaf{from{transform:translateY(-8px)}to{transform:translateY(100px)}}.turb .af i{background:#e8805a;animation:bsaj .28s steps(2) infinite}@keyframes bsaj{0%{transform:translate(-8px,10px)}100%{transform:translate(8px,60px)}}.bsban{position:absolute;left:0;right:0;top:34px;text-align:center;direction:rtl;background:#c4443a;color:#fff;font:800 14px Vazirmatn,Tahoma,sans-serif;padding:8px;border:3px solid #14202e;margin:0 14px}.bsgerm{position:absolute;inset:30px 0 26px;pointer-events:none}.bsgerm i{position:absolute;width:10px;height:10px;background:#9bd12f;border:2px solid #14202e;animation:bsg .4s steps(2) infinite}@keyframes bsg{50%{transform:translateY(-6px)}}.spot{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border:3px solid #14202e;background:#ffd84a;cursor:pointer;padding:0;box-shadow:0 3px 0 #14202e;animation:bsp .6s steps(2) infinite}.spot.ok{background:#3fbf6c}.spot.wait{background:#f0a63a}.spot.frz{background:#c4443a}@keyframes bsp{50%{transform:scale(1.12)}}.bstray{margin:10px 16px 0;min-height:84px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;background:rgba(255,255,255,.55);border:3px solid #14202e;padding:8px}.bi{position:relative;width:64px;text-align:center;font:700 11px Vazirmatn,Tahoma,sans-serif;color:#14202e;touch-action:none;cursor:grab;background:#fff;border:3px solid #14202e;padding:3px 2px;box-shadow:0 3px 0 #14202e}.bi svg{width:34px;height:34px;display:block;margin:0 auto}.bi.sp{background:#c9f3dd}.bi.sp::after{content:"✓";position:absolute;top:-8px;right:-8px;background:#3fbf6c;color:#fff;border:2px solid #14202e;width:18px;height:18px;line-height:14px;font-size:12px}.bi.ghost{position:fixed;z-index:60;pointer-events:none;opacity:.9;transform:scale(1.1)}.bi.sprayfx{animation:bssp .4s steps(3)}@keyframes bssp{50%{background:#9be3c8}}.bsm{font-weight:800}');
 var ITEMS=[['flask','فلاسک سلول','work'],['plate','پلیت کشت','work'],['media','محیط کشت','clean'],['pip','پیپت استریل','clean'],['tips','جعبهٔ نوک','clean'],['waste','ظرف پسماند','dirty']];
 var ICO={
  flask:'<rect x="12" y="3" width="8" height="6" fill="#fff" stroke="#14202e" stroke-width="2"/><rect x="6" y="11" width="20" height="17" fill="#e0704a" stroke="#14202e" stroke-width="2"/>',
  plate:'<rect x="3" y="9" width="26" height="16" fill="#dff0f8" stroke="#14202e" stroke-width="2"/><rect x="8" y="14" width="4" height="4" fill="#e0704a"/><rect x="16" y="14" width="4" height="4" fill="#e0704a"/><rect x="12" y="19" width="4" height="4" fill="#e0704a"/>',
  media:'<rect x="11" y="3" width="10" height="5" fill="#2f9e6e" stroke="#14202e" stroke-width="2"/><rect x="7" y="9" width="18" height="19" fill="#f0a63a" stroke="#14202e" stroke-width="2"/>',
  pip:'<rect x="13" y="2" width="6" height="18" fill="#5a9bf0" stroke="#14202e" stroke-width="2"/><rect x="15" y="20" width="2" height="9" fill="#14202e"/><rect x="11" y="6" width="10" height="4" fill="#fff" stroke="#14202e" stroke-width="2"/>',
  tips:'<rect x="4" y="12" width="24" height="14" fill="#8fd3f4" stroke="#14202e" stroke-width="2"/><rect x="8" y="5" width="2" height="8" fill="#14202e"/><rect x="14" y="5" width="2" height="8" fill="#14202e"/><rect x="20" y="5" width="2" height="8" fill="#14202e"/>',
  waste:'<rect x="6" y="8" width="20" height="20" fill="#e8805a" stroke="#14202e" stroke-width="2"/><rect x="4" y="5" width="24" height="4" fill="#c4443a" stroke="#14202e" stroke-width="2"/><rect x="14" y="14" width="4" height="8" fill="#14202e"/>'};
 function ico(k){return '<svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">'+ICO[k]+'</svg>'}
 var ZN={clean:'تمیز',work:'کار',dirty:'کثیف'};
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art bsart');
 art.innerHTML='<div class="bsc" id="bsc"><div class="bsh"><i class="lamp"></i><span>پنجره در ارتفاع درست · فن روشن</span></div><div class="bsz"><div class="z clean" data-z="clean"><em>تمیز</em><div class="af"><i></i><i></i><i></i><i></i></div><div class="zs"></div><div class="zi"></div></div><div class="z work" data-z="work"><em>کار</em><div class="af"><i></i><i></i><i></i><i></i></div><div class="zs"></div><div class="zi"></div></div><div class="z dirty" data-z="dirty"><em>کثیف</em><div class="af"><i></i><i></i><i></i><i></i></div><div class="zs"></div><div class="zi"></div></div></div><div class="bsg"><span>دریچهٔ جلو · نبند</span></div><div class="bsban" hidden></div><div class="bsgerm" hidden><i style="left:20%;top:30%"></i><i style="left:45%;top:55%"></i><i style="left:70%;top:25%"></i><i style="left:60%;top:70%"></i></div></div>';
 b.appendChild(art);
 var cab=art.querySelector('#bsc'),zones={},zs={};art.querySelectorAll('.z').forEach(function(z){zones[z.dataset.z]=z;zs[z.dataset.z]=z.querySelector('.zs')});
 var ban=art.querySelector('.bsban'),germ=art.querySelector('.bsgerm'),grille=art.querySelector('.bsg');
 var mission=el('div','mission','');b.appendChild(mission);
 var tray=el('div','bstray');b.appendChild(tray);
 var mtT=el('div','mt','<span>آشفتگی هوا</span><div class="bar"><i style="background:#e8805a"></i></div><b></b>');b.appendChild(mtT);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#3fbf6c"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('biosafety.html'));
 var S={lv:0,mist:0,mode:'none',left:0,turb:0,since:9,step:0,N:6,lock:0,frz:0,nfz:5,first:true,th:1};
 var spot=el('button','spot');spot.type='button';spot.setAttribute('aria-label','هدف بعدی');
 function setHud(){hud.querySelector('.lvn').textContent='مرحلهٔ '+fa(S.lv+1)+' از ۳';hud.querySelector('.bsm').textContent='خطا: '+fa(S.mist)}
 function mist(msg){S.mist++;setHud();toast(msg);art.classList.remove('hit');void art.offsetWidth;art.classList.add('hit');A.beep(120,.25,'sawtooth')}
 function cleanUp(){tray.textContent='';Object.keys(zs).forEach(function(k){zs[k].textContent='';zones[k].querySelector('.zi').textContent=''});germ.hidden=true;ban.hidden=true;cab.classList.remove('turb');if(spot.parentNode)spot.parentNode.removeChild(spot)}
 /* ---- level 1: setup ---- */
 function startL1(){
  S.mode='l1';cleanUp();tray.hidden=false;mtT.hidden=true;mtP.hidden=false;S.left=ITEMS.length;setHud();
  mission.innerHTML='<b>چیدن:</b> هر وسیله رو اول <b>یه بار بزن</b> تا با اتانول ۷۰٪ اسپری بشه (تیک سبز). بعد بکشش تو کابین: <b>تمیز</b> چپ، <b>کار</b> وسط، <b>کثیف</b> راست. جلوی دریچهٔ پایین رو نگیر!';
  mtP.querySelector('b').textContent='۰/'+fa(ITEMS.length);mtP.querySelector('i').style.width='0%';
  hs.set('','بزن تا اسپری بشه، بعد بکش.');
  ITEMS.forEach(function(it){var n=el('div','bi',ico(it[0])+'<span></span>');n.querySelector('span').textContent=it[1];n.dataset.k=it[0];n.dataset.z=it[2];n.setAttribute('role','button');n.setAttribute('aria-label',it[1]);bind(n);tray.appendChild(n)});
 }
 function inR(r,x,y){return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom}
 function bind(n){
  var gh=null,sx=0,sy=0,mv=false,on=false;
  function clean(){on=false;if(gh&&gh.parentNode)gh.parentNode.removeChild(gh);gh=null;n.style.opacity=''}
  n.addEventListener('pointerdown',function(e){if(S.mode!=='l1')return;e.preventDefault();sx=e.clientX;sy=e.clientY;mv=false;on=true;try{n.setPointerCapture(e.pointerId)}catch(_){}});
  n.addEventListener('pointermove',function(e){if(!on)return;if(!mv&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){mv=true;gh=n.cloneNode(true);gh.className='bi ghost'+(n.classList.contains('sp')?' sp':'');$('#game').appendChild(gh);n.style.opacity='.35'}
   if(gh){gh.style.left=(e.clientX-32)+'px';gh.style.top=(e.clientY-32)+'px'}});
  n.addEventListener('pointercancel',clean);
  n.addEventListener('pointerup',function(e){
   if(!on)return;var moved=mv;clean();
   if(!moved){if(!n.classList.contains('sp')){n.classList.add('sp','sprayfx');A.beep(740,.08,'triangle');hs.set('good','اسپری شد. حالا بکشش تو کابین.')}return}
   drop(n,e.clientX,e.clientY)});
 }
 function drop(n,x,y){
  if(!inR(cab.getBoundingClientRect(),x,y))return;
  if(inR(grille.getBoundingClientRect(),x,y)){mist('دریچهٔ جلو رو نگیر! هوا باید از اون برگرده.');hs.set('bad','روی دریچهٔ جلو چیزی نذار.');return}
  var zk=null;Object.keys(zones).forEach(function(k){if(inR(zones[k].getBoundingClientRect(),x,y))zk=k});
  if(!zk)return;
  if(!n.classList.contains('sp')){mist('اول باید با اتانول ۷۰٪ اسپری بشه.');hs.set('bad','اول وسیله رو یه بار بزن تا اسپری بشه.');return}
  if(zk!==n.dataset.z){mist('اینجا جاش نیست. تمیز چپ، کار وسط، کثیف راست.');hs.set('bad',n.querySelector('span').textContent+' باید تو بخش «'+ZN[n.dataset.z]+'» باشه.');return}
  var d=el('div','',ico(n.dataset.k));zones[zk].querySelector('.zi').appendChild(d.firstChild);n.parentNode.removeChild(n);S.left--;A.beep(520,.08,'triangle');
  var done=ITEMS.length-S.left;mtP.querySelector('b').textContent=fa(done)+'/'+fa(ITEMS.length);mtP.querySelector('i').style.width=Math.round(done/ITEMS.length*100)+'%';
  hs.set('good','درسته!');
  if(S.left<=0){S.mode='none';setTimeout(function(){showResult('<h2>چیدمان تمیز شد!</h2><p>وسایل تمیز، کار و کثیف جدا از هم چیده شدن تا آلودگی از یه بخش به بخش دیگه نره. حالا وقت کار کردنه، ولی آروم.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},350)}
 }
 /* ---- level 2/3: calm work ---- */
 var STEPS=[['باز کردن درِ فلاسک','work'],['برداشتن پیپت استریل','clean'],['برداشتن محیط کشت','clean'],['ریختن محیط روی پلیت','work'],['تکون دادن آروم پلیت','work'],['انداختن نوک تو پسماند','dirty'],['بستن درِ فلاسک','work'],['بردن ظرف پسماند کنار','dirty']];
 function startPlay(lv){
  S.mode='play';cleanUp();tray.hidden=true;mtT.hidden=false;mtP.hidden=false;S.lv=lv;S.N=lv===1?6:8;S.step=0;S.turb=0;S.since=9;S.first=true;S.lock=0;S.frz=0;S.nfz=lv===2?4+Math.random()*2:999;S.th=lv===1?1:1.1;setHud();
  mission.innerHTML=lv===1?'<b>کار آروم:</b> هر وقت هدف زرد روشن شد بزنش. اگه پشت سر هم تند بزنی هوا <b>آشفته</b> می‌شه و پردهٔ هوا می‌شکنه. صبر کن تا هدف <b>سبز</b> بشه.':'<b>شیفت کامل:</b> هدف رنگ نمی‌ده، خودت حدود ۱ ثانیه صبر کن. هر از چندگاهی کسی کنار کابین رد می‌شه. اون موقع <b>دستت رو نگه دار</b> و هیچی نزن!';
  showStep();
 }
 function showStep(){
  var st=STEPS[S.step];var z=zs[st[1]];z.appendChild(spot);
  var x=22+((S.step*37)%56),y=34+((S.step*23)%46);spot.style.left=x+'%';spot.style.top=y+'%';
  hs.set('',(S.step+1)+'/'+S.N+' · '+st[0]);hs.set('',st[0]+' ('+fa(S.step+1)+' از '+fa(S.N)+')');
  mtP.querySelector('b').textContent=fa(S.step)+'/'+fa(S.N);mtP.querySelector('i').style.width=Math.round(S.step/S.N*100)+'%';
 }
 spot.addEventListener('click',function(){
  if(S.mode!=='play'||S.lock>0)return;
  if(S.frz>0){mist('کسی رد می‌شد! باید دستت رو نگه می‌داشتی.');S.turb=Math.min(90,S.turb+25);return}
  var d=S.since;S.since=0;
  if(S.first)S.first=false;else if(d<S.th){S.turb+=18+(S.th-d)/S.th*42;A.beep(180,.06,'square')}else A.beep(500+S.step*50,.07,'triangle');
  if(S.turb>=100){S.lock=1.4;germ.hidden=false;S.turb=30;mist('پردهٔ هوا شکست و میکروب رفت تو کابین!');return}
  S.step++;
  if(S.step>=S.N){S.mode='none';spot.parentNode&&spot.parentNode.removeChild(spot);cab.classList.remove('turb');
   if(S.lv===1){showResult('<h2>کار آروم تموم شد</h2><p>حرکت‌های آروم و پشت‌سرهم جریان لایه‌ای هوا رو نگه می‌دارن. حرکت تند باعث چرخش هوا و ورود آلودگی می‌شه.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])}
   else finish();
  }else showStep();
 });
 function banner(t){ban.textContent=t;ban.hidden=false}
 function tick(dt){
  if(S.mode!=='play')return;
  S.since+=dt;S.turb=Math.max(0,S.turb-(S.frz>0?6:16)*dt);
  if(S.lock>0){S.lock-=dt;if(S.lock<=0)germ.hidden=true}
  if(S.lv===2){
   if(S.frz>0){S.frz-=dt;if(S.frz<=0){ban.hidden=true;S.nfz=6+Math.random()*3;spot.classList.remove('frz')}}
   else{S.nfz-=dt;if(S.nfz<=0&&S.step<S.N-1){S.frz=1.7;banner('کسی رد شد: دستت رو نگه دار!');A.beep(300,.2,'square')}}
  }
  cab.classList.toggle('turb',S.turb>55);
  mtT.querySelector('i').style.width=Math.round(Math.min(100,S.turb))+'%';mtT.querySelector('b').textContent=fa(Math.round(Math.min(100,S.turb)));
  spot.className='spot'+(S.frz>0?' frz':(S.lv===1?(S.since>=S.th||S.first?' ok':' wait'):''));
 }
 function finish(){
  S.mode='none';var st=S.mist<=2?3:(S.mist<=5?2:1);save.bs=Math.max(save.bs,st);persist(S.mist);updStars();
  showResult('<h2>شیفت تموم شد!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. تو کابین ایمنی، آرام و منظم کار کردن همون‌قدر مهمه که فیلتر هپا. با هر حرکت تند، پردهٔ هوا ضعیف می‌شه.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}]);
 }
 var INTRO=[['۱. چیدن','وسایل رو اسپری کن و تو سه بخش درست بذار.',startL1],['۲. کار آروم','حرکت‌هات رو یکنواخت و آروم نگه دار.',function(){startPlay(1)}],['۳. شیفت کامل','همون کار، ولی با رد شدن آدم‌ها و بدون راهنما.',function(){startPlay(2)}]];
 function intro(k){S.lv=k;setHud();var I=INTRO[k];S.mode='none';showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 S.mist=0;tray.hidden=true;mtT.hidden=true;mtP.hidden=true;setHud();
 mission.innerHTML='<b>ماموریت:</b> تو کابین ایمنی زیستی کار می‌کنی. هوای تمیز باید از بالا به پایین بره و پردهٔ هوا جلوی دریچه سالم بمونه. چیدن درست و حرکت آروم، دو کلید این کاره.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:tick};
}
LD.dev.bs=biosafety;

})();
