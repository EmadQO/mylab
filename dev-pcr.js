(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function pcr(b){
 head(b,'ترموسایکلر (PCR)');
 A.css('pc','.pcart{padding:8px}.sq{display:inline-grid;place-items:center;width:30px;height:30px;border:3px solid #14202e;font:800 16px Silkscreen,Courier New,monospace;color:#14202e;margin:1px}.sq.a{background:#6ee08f}.sq.t{background:#f59a78}.sq.c{background:#7ab4f5}.sq.g{background:#f5d058}.sq.q{background:#fff;color:#8a97a6}.sqrow{display:flex;justify-content:center;gap:0;direction:ltr;flex-wrap:nowrap;margin:3px 0}.pop{display:block;width:100%;margin:8px 0 0;padding:6px 4px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 12px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.heatb{margin:10px 16px 0;width:calc(100% - 32px);height:64px;font-size:20px;touch-action:none;user-select:none;-webkit-user-select:none}.heatb.on{filter:brightness(1.25);transform:translateY(3px)}.tdots{display:flex;gap:4px;justify-content:center;direction:ltr;margin:4px 0}.tdots i{width:14px;height:14px;border:3px solid #14202e;background:#fff}.tdots i.d{background:#3fbf6c}.tdots i.c{background:#ffd84a}.gelq{padding:6px 14px}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art pcart');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span></span><div class="bar"><i style="background:#3fbf6c"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('pcr.html'));
 var S={lv:0,mist:0,mode:'none'};
 function setHud(){hud.querySelector('.lvn').textContent='مرحلهٔ '+fa(S.lv+1)+' از ۳';hud.querySelector('.bsm').textContent='خطا: '+fa(S.mist)}
 function mist(m){S.mist++;setHud();toast(m);art.classList.remove('hit');void art.offsetWidth;art.classList.add('hit');A.beep(120,.25,'sawtooth')}
 function clear(){art.textContent='';body.textContent='';mtP.hidden=true;S.mode='none'}
 var B='ATCG',CP={A:'T',T:'A',C:'G',G:'C'};
 function sq(ch,cls){var d=el('span','sq '+(cls||ch.toLowerCase()));d.textContent=ch;return d}
 function row(seq,hide){var r=el('div','sqrow');seq.split('').forEach(function(ch){r.appendChild(hide?sq('?','q'):sq(ch))});return r}
 function rnd(n){var s='';for(var i=0;i<n;i++)s+=B[Math.floor(Math.random()*4)];return s}
 function comp(s){return s.split('').map(function(c){return CP[c]}).join('')}
 function mutate(s,k){var a=s.split(''),used={};while(k>0){var i=Math.floor(Math.random()*a.length);if(used[i])continue;used[i]=1;var o;do{o=B[Math.floor(Math.random()*4)]}while(o===a[i]);a[i]=o;k--}return a.join('')}
 /* ---------- L1: primer pairing ---------- */
 var R1={n:0,t:0,ans:'',lock:false,tt:0};
 function l1(){
  clear();S.mode='l1';R1.n=0;mtP.hidden=false;nextRound();
  mission.innerHTML='<b>چسبوندن پرایمر:</b> پرایمر باید با DNA الگو جفت بشه. A همیشه با T و C با G. پرایمر درست رو قبل از تموم شدن زمان بزن.';
 }
 function nextRound(){
  art.textContent='';body.textContent='';
  if(R1.n>=4){S.mode='none';showResult('<h2>پرایمرها چسبیدن!</h2><p>پرایمر باید مکمل DNA الگو باشه: A با T و C با G. اگه یه حرف عوض بشه، پرایمر یا نمی‌چسبه یا جای اشتباه می‌چسبه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}]);return}
  var len=6+R1.n,tpl=rnd(len),right=comp(tpl),opts=[right,mutate(right,1),mutate(right,2)];
  if(R1.n>=2)opts.push(tpl);
  opts=opts.filter(function(o,i){return opts.indexOf(o)===i});
  opts.sort(function(){return Math.random()-.5});
  R1.ans=right;R1.lock=false;R1.tt=Math.max(7,13-R1.n*1.5);R1.t=R1.tt;
  var lab=el('div','mission','');lab.style.margin='4px 0';lab.textContent='DNA الگو (رشتهٔ بالا):';art.appendChild(lab);
  art.appendChild(row(tpl));
  var ll=el('div','mission','');ll.style.margin='6px 0 0';ll.textContent='کدوم پرایمر زیرش جفت می‌شه؟';art.appendChild(ll);
  var slot=row(right,true);slot.id='slot';art.appendChild(slot);
  opts.forEach(function(o){var bt=el('button','pop','');bt.type='button';bt.appendChild(row(o));bt.addEventListener('click',function(){pick(bt,o)});art.appendChild(bt)});
  mtP.querySelector('span').textContent='زمان';mtP.querySelector('b').textContent='';mtP.querySelector('i').style.width='100%';
  hs.set('','دور '+fa(R1.n+1)+' از ۴');
 }
 function pick(bt,o){
  if(R1.lock||S.mode!=='l1')return;
  if(o===R1.ans){R1.lock=true;bt.classList.add('ok');var sl=$('#slot');sl.parentNode.replaceChild(row(R1.ans),sl);A.beep(660,.1,'triangle');hs.set('good','جفت شد!');R1.n++;setTimeout(nextRound,700)}
  else{bt.classList.add('bad');bt.disabled=true;mist('این پرایمر با الگو جفت نمی‌شه. A-T و C-G.');}
 }
 /* ---------- L2: thermal control ---------- */
 var PLAN=[[95,'دناتوره شدن (۹۵°)'],[58,'اتصال پرایمر (۵۸°)'],[72,'بسط با Taq (۷۲°)']];
 var R2=null;
 function l2(){
  clear();S.mode='l2';mtP.hidden=false;
  mission.innerHTML='<b>کنترل دما:</b> دکمهٔ گرما رو نگه دار تا دما بره بالا و ول کن تا خنک بشه. دما باید هر مرحله حدود ۲ ثانیه تو ناحیهٔ سبز بمونه. بالای ۹۹ درجه آنزیم می‌سوزه!';
  art.innerHTML='<svg id="trc" viewBox="0 0 300 150" direction="ltr" shape-rendering="crispEdges" style="width:100%;display:block;background:#1d2b3a;border:4px solid #14202e"><rect id="band" x="0" width="300" height="10" fill="#3fbf6c" opacity=".55"/><rect x="0" y="12" width="300" height="1" fill="#2a3b4d"/><polyline id="ln" fill="none" stroke="#ffd84a" stroke-width="3"/><rect id="mk" x="288" width="8" height="8" fill="#fff"/><text id="tt" x="6" y="20" fill="#fff" font-size="13" font-weight="800" font-family="Vazirmatn,Tahoma,sans-serif"></text></svg><div class="tdots" id="td"></div>';
  var hb=el('button','btn go heatb','گرما');hb.type='button';body.appendChild(hb);
  var eh=el('div','mt','<span>آنزیم Taq</span><div class="bar"><i style="background:#7c5cd6"></i></div><b></b>');body.appendChild(eh);
  R2={T:25,P:0,held:false,i:0,hold:0,hp:100,t:0,hist:[],hb:hb,eh:eh,ln:art.querySelector('#ln'),band:art.querySelector('#band'),mk:art.querySelector('#mk'),tt:art.querySelector('#tt'),td:art.querySelector('#td'),fail:false};
  for(var k=0;k<9;k++)R2.td.appendChild(document.createElement('i'));
  function dn(e){e.preventDefault();R2.held=true;hb.classList.add('on')}function up(){R2.held=false;hb.classList.remove('on')}
  hb.addEventListener('pointerdown',dn);hb.addEventListener('pointerup',up);hb.addEventListener('pointerleave',up);hb.addEventListener('pointercancel',up);
  mtP.querySelector('span').textContent='پیشرفت';
  hs.set('','هدف اول: ۹۵ درجه.');
 }
 function ty(T){return 140-(T-20)/90*130}
 function tick2(dt){
  var r=R2;if(!r||S.mode!=='l2')return;
  r.t+=dt;r.P+=((r.held?1:0)-r.P)*Math.min(1,dt*6);r.T+=(24*r.P-.2*(r.T-25))*dt;
  var tg=PLAN[r.i%3][0],inb=Math.abs(r.T-tg)<=2.5;
  if(inb){r.hold+=dt}else r.hold=Math.max(0,r.hold-dt*1.5);
  if(r.T>99){r.hp-=30*dt;if(!r.warn){r.warn=1;A.beep(200,.2,'sawtooth')}}else r.warn=0;
  r.hist.push([r.t,r.T]);while(r.hist.length&&r.hist[0][0]<r.t-20)r.hist.shift();
  r.ln.setAttribute('points',r.hist.map(function(h){return ((h[0]-(r.t-20))/20*290+5).toFixed(1)+','+ty(Math.min(110,h[1])).toFixed(1)}).join(' '));
  r.band.setAttribute('y',ty(tg+2.5));r.band.setAttribute('height',ty(tg-2.5)-ty(tg+2.5));r.mk.setAttribute('y',ty(Math.min(110,r.T))-4);
  r.tt.textContent=fa(Math.round(r.T))+'° ← هدف '+fa(tg)+'°';
  r.eh.querySelector('i').style.width=Math.max(0,Math.round(r.hp))+'%';
  mtP.querySelector('i').style.width=Math.round((r.i+Math.min(1,r.hold/2))/9*100)+'%';mtP.querySelector('b').textContent=fa(r.i)+'/۹';
  Array.prototype.forEach.call(r.td.children,function(d,k){d.className=k<r.i?'d':(k===r.i?'c':'')});
  if(r.hold>=2){r.i++;r.hold=0;A.beep(520+r.i*40,.1,'triangle');if(r.i>=9){S.mode='none';setTimeout(function(){showResult('<h2>سه سیکل کامل شد!</h2><p>هر سیکل: ۹۵° برای باز شدن DNA، ۵۸° برای چسبیدن پرایمر و ۷۲° برای کار Taq. تو عمل دستگاه این کار رو ۳۰ بار تکرار می‌کنه.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},300);return}hs.set('good','هدف بعدی: '+PLAN[r.i%3][1])}
  if(r.hp<=0||r.t>110){S.mode='none';var why=r.hp<=0?'آنزیم از گرمای زیاد سوخت.':'وقت تموم شد.';mist(why);setTimeout(function(){showResult('<h2>واکنش خراب شد</h2><p>'+why+' دما رو آروم‌تر کنترل کن: دکمه رو کوتاه نگه دار و قبل از رسیدن به هدف ولش کن.</p>',[{t:'دوباره',cls:'go',f:function(){intro(1)}},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])},200)}
 }
 /* ---------- L3: gel reading ---------- */
 var GELS=[
  {q:'تو لولهٔ کنترل منفی (بدون DNA) هم باند دیده می‌شه. مشکل چیه؟',lanes:[0,1,1,1],a:'آلودگی',o:['آلودگی','دمای اتصال کم','آنزیم نداشتیم']},
  {q:'کنترل مثبت باند داره ولی نمونهٔ تو هیچی نداره. مشکل چیه؟',lanes:[0,0,1,0],a:'DNA الگوی نمونه خراب یا کم بوده',o:['آلودگی','DNA الگوی نمونه خراب یا کم بوده','پرایمر برعکس بوده']},
  {q:'همهٔ لاین‌ها باندهای زیاد و لکه‌دارن (smear). علتش چیه؟',lanes:[2,0,2,2],a:'دمای اتصال خیلی پایین بوده',o:['دمای اتصال خیلی پایین بوده','دما رو خیلی بالا بردیم','Taq زیادی بود و الگو نداشت']},
  {q:'هیچ لاینی، حتی کنترل مثبت، باند نداره. بیشتر کدوم رو بررسی می‌کنی؟',lanes:[0,0,0,0],a:'مسترمیکس و آنزیم رو',o:['مسترمیکس و آنزیم رو','فقط لاین نمونه رو','آلودگی کنترل منفی رو']}
 ];
 var R3={n:0,tried:false};
 function gelSvg(l){
  var N=['نردبان','منفی','مثبت','نمونه'],h='<svg viewBox="0 0 300 130" shape-rendering="crispEdges" style="width:100%;display:block;border:4px solid #14202e;background:#1d2b3a">';
  for(var i=0;i<4;i++){var x=14+i*70;h+='<rect x="'+x+'" y="10" width="50" height="8" fill="#0f1a26"/>';
   if(i===0){[34,48,62,78,94].forEach(function(y,k){h+='<rect x="'+x+'" y="'+y+'" width="50" height="4" fill="#9fd4f0" opacity="'+(.9-k*.1)+'"/>'})}
   else if(l[i]===1)h+='<rect x="'+x+'" y="62" width="50" height="5" fill="#9fd4f0"/>';
   else if(l[i]===2){h+='<rect x="'+x+'" y="26" width="50" height="86" fill="#9fd4f0" opacity=".22"/>';[34,52,70,88].forEach(function(y){h+='<rect x="'+x+'" y="'+y+'" width="50" height="3" fill="#9fd4f0" opacity=".6"/>'})}
   h+='<text x="'+(x+25)+'" y="124" text-anchor="middle" font-size="11" fill="#9db3c7" font-family="Vazirmatn,Tahoma,sans-serif">'+N[i]+'</text>'}
  return h+'</svg>'}
 var PK=[['Ta','دمای اتصال پرایمر (°C)',[46,50,54,58,62,66]],['Cy','تعداد چرخه',[15,20,25,30,35,40]],['Mg','منیزیم (mM)',[0.5,1,1.5,2,3,4]],['Tm','DNA الگو (ng)',[0.01,0.1,1,10,100,1000]]];
 var PRE=[[1,3,3,3],[3,3,4,5],[5,1,3,3]];
 var T3={n:0,k:[0,0,0,0],runs:0,res:'',rn:0};
 function pcRes(k){if(k[3]===0||k[0]===5)return 'none';if(k[1]<=1)return 'none';if(k[0]<3||k[2]>=4)return 'multi';if(k[1]===5||k[3]>=4)return 'smear';if(k[2]<=1||k[3]===1||k[1]===2)return 'faint';return 'good'}
 var PH={none:'هیچ باندی نیست. یا پرایمر نمی‌چسبه (دما بالاست) یا چرخه/الگو کمه.',multi:'چند تا باند هست: پرایمر به جاهای اشتباه هم چسبیده؛ دمای اتصال کم یا منیزیم زیاده.',smear:'لکهٔ کشیده روی ژله: الگو یا چرخه زیاد شده.',faint:'باند هست ولی کم‌رنگه: منیزیم، الگو یا چرخه کمه.',good:'یه باند تمیز و پررنگ؛ عالی!'};
 function gel3(r){var h='<svg id="pcS3" data-res="'+r+'" viewBox="0 0 300 130" shape-rendering="crispEdges" style="width:100%;display:block;border:4px solid #14202e;background:#1d2b3a"><rect x="40" y="10" width="50" height="8" fill="#0f1a26"/><rect x="170" y="10" width="50" height="8" fill="#0f1a26"/>';
  [34,48,62,78,94].forEach(function(y,k){h+='<rect x="40" y="'+y+'" width="50" height="4" fill="#9fd4f0" opacity="'+(.9-k*.1)+'"/>'});
  if(r==='good')h+='<rect x="170" y="62" width="50" height="6" fill="#9fd4f0"/>';
  if(r==='faint')h+='<rect x="170" y="62" width="50" height="4" fill="#9fd4f0" opacity=".28"/>';
  if(r==='multi')[40,52,62,84,100].forEach(function(y,i){h+='<rect x="170" y="'+y+'" width="50" height="4" fill="#9fd4f0" opacity="'+(i===2?.8:.5)+'"/>'});
  if(r==='smear')h+='<rect x="170" y="26" width="50" height="86" fill="#9fd4f0" opacity=".3"/><rect x="170" y="62" width="50" height="5" fill="#9fd4f0" opacity=".8"/>';
  if(r==='none')h+='<rect x="170" y="112" width="50" height="3" fill="#9fd4f0" opacity=".35"/>';
  return h+'<text x="65" y="124" text-anchor="middle" font-size="11" fill="#9db3c7" font-family="Vazirmatn,Tahoma,sans-serif">نردبان</text><text x="195" y="124" text-anchor="middle" font-size="11" fill="#9db3c7" font-family="Vazirmatn,Tahoma,sans-serif">نمونه</text></svg>'}
 function l3(){clear();S.mode='l3';T3.n=0;mtP.hidden=false;mtP.querySelector('span').textContent='پیشرفت';mtP.querySelector('i').style.width='0%';mtP.querySelector('b').textContent=fa(0)+'/'+fa(3);pcRound()}
 function pcRound(){art.textContent='';body.textContent='';
  if(T3.n>=3){S.mode='none';finish();return}
  T3.k=PRE[T3.n].slice();T3.runs=0;T3.res='';
  mission.innerHTML='<b>عیب‌یابی '+fa(T3.n+1)+' از ۳:</b> این واکنش PCR جواب نداده. تنظیم‌ها رو عوض کن و «اجرا» بزن تا یه باند تمیز و پررنگ بگیری. سه بار اجرای اول مجانیه، بعدش هر اجرا یه خطا حساب می‌شه.';
  art.innerHTML=gel3('none');T3.rn=0;var out=el('div','mission','اول یه بار اجرا کن و ژل رو ببین.');out.id='pcOut';out.style.margin='8px 0 0';art.appendChild(out);
  PK.forEach(function(p,i){var row=el('div','','');row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:6px;margin:5px 0';
   var lb=el('span','',p[1]);lb.style.flex='1';var m=el('button','pbtn','−');m.id='pc'+p[0]+'M';m.type='button';m.style.cssText='min-width:44px;min-height:44px';var v=el('b','','');v.id='pc'+p[0];v.style.cssText='min-width:52px;text-align:center';var pl=el('button','pbtn','+');pl.id='pc'+p[0]+'P';pl.type='button';pl.style.cssText='min-width:44px;min-height:44px';
   function upd(){v.textContent=fs3(p[2][T3.k[i]]);v.setAttribute('data-i',T3.k[i])}upd();
   m.addEventListener('click',function(){if(S.mode!=='l3')return;T3.k[i]=Math.max(0,T3.k[i]-1);upd()});pl.addEventListener('click',function(){if(S.mode!=='l3')return;T3.k[i]=Math.min(5,T3.k[i]+1);upd()});
   row.appendChild(lb);row.appendChild(m);row.appendChild(v);row.appendChild(pl);body.appendChild(row)});
  var run=el('button','btn go bigb','اجرای PCR');run.id='pcRun';run.type='button';run.addEventListener('click',function(){if(S.mode!=='l3')return;T3.runs++;if(T3.runs>3)mist('اجرای اضافه! قبل از اجرا فکر کن کدوم تنظیم مشکل داره.');
   var r=pcRes(T3.k);art.querySelector('svg').outerHTML=gel3(r);out.textContent=PH[r];
   if(r==='good'){S.mode='wait';A.beep(700,.1,'triangle');T3.n++;mtP.querySelector('i').style.width=Math.round(T3.n/3*100)+'%';mtP.querySelector('b').textContent=fa(T3.n)+'/'+fa(3);setTimeout(function(){S.mode='l3';pcRound()},1300)}});
  body.appendChild(run);hs.set('','عیب‌یابی '+fa(T3.n+1)+' از ۳')}
 function fs3(x){return String(x).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]}).replace('.','٫')}
 function finish(){
  var st=S.mist<=2?3:(S.mist<=5?2:1);save.pc=Math.max(save.pc,st);persist(S.mist);updStars();
  showResult('<h2>PCR با موفقیت اجرا شد!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. پرایمر مکمل، دمای درست برای هر مرحله و کنترل‌ها که نتیجه رو قابل اعتماد می‌کنن، سه تا ستون PCR هستن.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}]);
 }
 var INTRO=[['۱. چسبوندن پرایمر','پرایمر درست رو برای هر DNA الگو انتخاب کن.',l1],['۲. کنترل دما','سه مرحلهٔ دمایی PCR رو با کنترل دستی انجام بده.',l2],['۳. عیب‌یابی واکنش','تنظیم‌های PCR رو طوری درست کن که یه باند تمیز بگیری.',l3]];
 function intro(k){S.lv=k;setHud();S.mode='none';var I=INTRO[k];showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 window.__intro=function(k){intro(k)};
 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> PCR یعنی ساختن میلیاردها کپی از یه تکه DNA. باید پرایمر، دما و نتیجه رو درست مدیریت کنی.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){
  if(S.mode==='l1'&&!R1.lock){R1.t-=dt;mtP.querySelector('i').style.width=Math.max(0,Math.round(R1.t/R1.tt*100))+'%';
   if(R1.t<=0){R1.lock=true;mist('وقت تموم شد!');var sl=$('#slot');if(sl)sl.parentNode.replaceChild(row(R1.ans),sl);R1.n++;setTimeout(nextRound,900)}}
  else if(S.mode==='l2')tick2(dt)}};
}
LD.dev.pc=pcr;

})();
