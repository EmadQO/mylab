(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function autoclave(b){
 head(b,'اتوکلاو');
 A.css('ac','.acart{padding:8px}.itm{margin:6px auto;width:200px;background:#fff;border:4px solid #14202e;box-shadow:0 5px 0 #14202e;text-align:center;padding:10px 6px;font:800 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.itm svg{width:64px;height:64px;display:block;margin:0 auto 6px}.itm.ok{background:#9be3c8}.itm.no{background:#f3b0a6}.dbtn{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 16px 0}.cab{background:#14202e;border:4px solid #14202e;padding:6px;color:#fff;font:700 12px Vazirmatn,Tahoma,sans-serif;text-align:center}.gau{display:flex;gap:10px;justify-content:center;margin:6px 0;direction:ltr}.gau div{background:#14202e;color:#ffd84a;font:800 22px Silkscreen,Courier New,monospace;padding:6px 10px;border:3px solid #8d99a6;min-width:96px;text-align:center}.gau small{display:block;color:#9db3c7;font:700 10px Vazirmatn,Tahoma,sans-serif}.card2{background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;padding:8px 10px;margin:8px 16px 0;font:700 13px Vazirmatn,Tahoma,sans-serif;color:#14202e;cursor:pointer;text-align:right;width:calc(100% - 32px)}.card2.sel{background:#ffe9a8}.card2.bad{background:#f3b0a6}.card2.good{background:#9be3c8}.card2 small{display:block;font-weight:600;color:#46607a}.lk:disabled{filter:grayscale(.7);opacity:.7}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art acart');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#3fbf6c"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('autoclave.html'));
 var S={lv:0,mist:0,mode:'none'};
 function setHud(){hud.querySelector('.lvn').textContent='مرحلهٔ '+fa(S.lv+1)+' از ۳';hud.querySelector('.bsm').textContent='خطا: '+fa(S.mist)}
 function mist(m){S.mist++;setHud();toast(m);art.classList.remove('hit');void art.offsetWidth;art.classList.add('hit');A.beep(120,.25,'sawtooth')}
 function clear(){art.textContent='';body.textContent='';mtP.hidden=true;S.mode='none'}
 function prog(n,t){mtP.hidden=false;mtP.querySelector('i').style.width=Math.round(n/t*100)+'%';mtP.querySelector('b').textContent=fa(n)+'/'+fa(t)}
 var IC={bottle:'<rect x="24" y="4" width="16" height="10" fill="#8d99a6" stroke="#14202e" stroke-width="3"/><rect x="16" y="16" width="32" height="42" fill="#e0a030" stroke="#14202e" stroke-width="3"/>',dish:'<ellipse cx="32" cy="40" rx="26" ry="10" fill="#cfe9f5" stroke="#14202e" stroke-width="3"/><rect x="8" y="26" width="48" height="14" fill="#cfe9f5" stroke="#14202e" stroke-width="3"/>',bag:'<path d="M14 14h36l4 44H10z" fill="#e8805a" stroke="#14202e" stroke-width="3"/><rect x="24" y="26" width="16" height="16" fill="#14202e"/>',tool:'<path d="M12 52L44 12M20 52L52 12" stroke="#14202e" stroke-width="8"/><path d="M12 52L44 12M20 52L52 12" stroke="#c9d3dc" stroke-width="3"/>',flask:'<rect x="26" y="4" width="12" height="16" fill="#fff" stroke="#14202e" stroke-width="3"/><path d="M26 20L8 56h48L38 20z" fill="#7ab4f5" stroke="#14202e" stroke-width="3"/>'};
 function ico(k){return '<svg viewBox="0 0 64 64" shape-rendering="crispEdges">'+IC[k]+'</svg>'}
 /* ---------- L1 ---------- */
 var IT=[['سر پیپت پلی‌پروپیلنی','tool',1,''],['فلاسک شیشه‌ای با درِ شل','flask',1,''],['بطری محیط کشت با درِ شل','bottle',1,''],['کیسهٔ پسماند زیستی (با نوار شاخص)','bag',1,''],['پتری‌دیش شیشه‌ای','dish',1,''],['پنس و قیچی فلزی','tool',1,''],
  ['پتری‌دیش پلی‌استایرنی یک‌بار مصرف','dish',0,'پلی‌استایرن تو ۱۲۱ درجه آب می‌شه.'],['بطری وایتکس','bottle',0,'بخار وایتکس سمی و خورنده‌ست.'],['اتانول یا حلال قابل اشتعال','bottle',0,'حلال‌ها قابل اشتعالن و تو اتوکلاو خطرناکن.'],['محلول آنتی‌بیوتیک','flask',0,'گرما خرابش می‌کنه. با فیلتر ۰٫۲۲ میکرون استریلش کن.'],['شیشهٔ کاملاً دربسته و محکم','bottle',0,'فشار بالا می‌ره و شیشه می‌ترکه. درش باید شل باشه.']];
 var R1={n:0,t:0,T:0,cur:null,lock:false,q:[]};
 function l1(){
  clear();S.mode='l1';R1.n=0;R1.q=IT.slice().sort(function(){return Math.random()-.5}).slice(0,10);
  mission.innerHTML='<b>بارگذاری:</b> هر وسیله که از سمت نوار می‌رسه رو بررسی کن. اگه تو اتوکلاو (بخار ۱۲۱ درجه) سالم می‌مونه «بذار تو اتوکلاو»، وگرنه «نذار».';
  var bt=el('div','dbtn','');var y=el('button','btn go');y.type='button';y.textContent='بذار تو اتوکلاو';var n=el('button','btn alt');n.type='button';n.textContent='نذار';bt.appendChild(y);bt.appendChild(n);body.appendChild(bt);
  y.addEventListener('click',function(){ans(1)});n.addEventListener('click',function(){ans(0)});R1.btn=bt;nextI();
 }
 function nextI(){
  art.textContent='';
  if(R1.n>=10){S.mode='none';body.textContent='';showResult('<h2>بارگذاری درست بود!</h2><p>فقط چیزهایی رو تو اتوکلاو بذار که با بخار داغ آسیب نمی‌بینن. حلال‌ها و مواد خطرناک نه، پلاستیک‌های حساس نه، محلول‌های حساس به گرما هم با فیلتر استریل می‌شن.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}]);return}
  var it=R1.q[R1.n];R1.cur=it;R1.lock=false;R1.T=Math.max(2.4,5-R1.n*.28);R1.t=R1.T;
  var c=el('div','itm',ico(it[1])+'<span></span>');c.querySelector('span').textContent=it[0];art.appendChild(c);R1.card=c;prog(R1.n,10);hs.set('','وسیلهٔ '+fa(R1.n+1)+' از ۱۰');
 }
 function ans(a){
  if(S.mode!=='l1'||R1.lock)return;R1.lock=true;var it=R1.cur;
  if(a===it[2]){R1.card.classList.add('ok');A.beep(600,.08,'triangle');hs.set('good','درسته!')}
  else{R1.card.classList.add('no');mist(it[2]?'این وسیله باید تو اتوکلاو بره.':(it[3]||'این رو نباید اتوکلاو کرد.'));hs.set('bad',it[3]||'این وسیله استریل‌شدنیه.')}
  R1.n++;setTimeout(nextI,800);
 }
 /* ---------- L2 ---------- */
 var R2=null;
 function l2(){
  clear();S.mode='l2';
  mission.innerHTML='<b>چرخهٔ استریل:</b> اول با «شیر خروجی» هوا رو بیرون بده و ببند. بعد «گرما» رو نگه دار تا فشار به ۱۵ برسه. حدود ۱۵ ثانیه تو ناحیهٔ سبز نگهش دار. آخر هم صبر کن فشار صفر بشه و بعد در رو باز کن.';
  art.innerHTML='<div class="gau"><div><small>فشار (psi)</small><span id="gP">۰</span></div><div><small>دما (°C)</small><span id="gT">۲۵</span></div></div><svg id="gb" viewBox="0 0 300 56" direction="ltr" shape-rendering="crispEdges" style="width:100%;display:block;background:#1d2b3a;border:3px solid #14202e"><rect x="208.4" y="0" width="29.2" height="40" fill="#3fbf6c" opacity=".6"/><rect x="222" y="0" width="2" height="40" fill="#fff"/><rect id="gm" x="0" y="8" width="8" height="24" fill="#ffd84a"/><g font-family="Silkscreen,Courier New,monospace" font-size="10" fill="#fff" text-anchor="middle"><text x="4" y="52">0</text><text x="77" y="52">5</text><text x="150" y="52">10</text><text x="223" y="52" fill="#9be3c8">15</text><text x="296" y="52">20</text></g></svg><div class="cab" id="ph"></div>';
  var bt=el('div','dbtn','');
  var vb=el('button','btn alt','شیر خروجی');vb.type='button';var hb=el('button','btn go','گرما');hb.type='button';hb.style.touchAction='none';
  bt.appendChild(vb);bt.appendChild(hb);body.appendChild(bt);
  var bt2=el('div','dbtn','');var ev=el('button','btn alt','تخلیه');ev.type='button';var dr=el('button','btn lk','باز کردن در');dr.type='button';dr.disabled=true;bt2.appendChild(ev);bt2.appendChild(dr);body.appendChild(bt2);
  R2={P:0,ph:0,vo:false,air:100,held:false,hold:0,ctr:0,vb:vb,hb:hb,ev:ev,dr:dr,done:false,flushed:false,cool:false};
  vb.addEventListener('click',function(){if(R2.ph===0){R2.vo=!R2.vo;if(!R2.vo&&R2.air>5){mist('هوا هنوز تو محفظه‌ست! بذار بیشتر خارج بشه.');}else if(!R2.vo)R2.flushed=true;if(!R2.vo&&R2.flushed){R2.ph=1}}});
  function dn(e){e.preventDefault();R2.held=true}function up(){R2.held=false}
  hb.addEventListener('pointerdown',dn);hb.addEventListener('pointerup',up);hb.addEventListener('pointerleave',up);hb.addEventListener('pointercancel',up);
  ev.addEventListener('click',function(){if(R2.ph===2){R2.P=Math.max(0,R2.P-1.4);A.beep(300,.05)}else if(R2.ph===3){R2.cool=true}});
  dr.addEventListener('click',function(){if(R2.P>1){mist('هنوز فشار داره! بخار داغ می‌پاشه تو صورتت.')}else{S.mode='none';showResult('<h2>چرخه کامل شد!</h2><p>اول هوا خارج شد، بعد گرما و فشار، نگه‌داری و در آخر فشار کم شد و در رو باز کردی. همین ترتیب برای ایمنی و استریل شدن لازمه.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])}});
  hs.set('','مرحلهٔ ۱: «شیر خروجی» رو بزن تا هوا بیرون بره.');
 }
 var PH=['۱) هوا رو خارج کن','۲) گرما بده تا فشار ۱۵ بشه','۳) نگه‌داری: فشار تو ناحیهٔ سبز','۴) تخلیه و باز کردن در'];
 function tick2(dt){
  var r=R2;if(!r||S.mode!=='l2')return;
  if(r.ph===0&&r.vo){r.air=Math.max(0,r.air-dt*28);if(r.air<=0&&!r.warn){hs.set('good','هوا خارج شد. شیر رو ببند.');r.warn=1}}
  if(r.ph===0){if(r.held&&r.air>5){mist('اول هوا رو خارج کن!');r.held=false}}
  if(r.ph===1||r.ph===2){
   if(r.held)r.P+=3.2*dt;else r.P-=(r.ph===1?1.2:1.0)*dt;
   if(r.ph===2){r.P+=(Math.random()-.5)*1.6*dt}
   r.P=Math.max(0,r.P);
   if(r.ph===1&&r.P>=14){r.ph=2;r.hold=0;hs.set('good','نگه‌داری شروع شد. فشار رو بین ۱۴ و ۱۶ نگه دار.')}
   if(r.ph===2){var inb=r.P>=14&&r.P<=16;if(inb)r.hold+=dt;else r.hold=Math.max(0,r.hold-dt*.7);
    if(r.P>18){r.P=14.5;mist('فشار بالا رفت و سوپاپ اطمینان پرید!')}
    if(r.hold>=15){r.ph=3;hs.set('','مرحلهٔ ۴: «تخلیه» رو بزن و صبر کن تا فشار به صفر برسه.')}}}
  if(r.ph===3&&r.cool){r.P=Math.max(0,r.P-1.8*dt)}
  r.dr.disabled=!(r.ph===3);
  r.ev.disabled=r.ph<2;
  r.vb.disabled=r.ph!==0;r.hb.disabled=r.ph===0||r.ph===3;
  var T=25+(100-25)*Math.min(1,r.P/2)+Math.min(1,Math.max(0,(r.P-2)/13))*21+ (r.P<=2?0:0);
  T=r.P<=0.2?(r.ph>=3?60:25):(r.P<2?25+r.P*37:100+(r.P-2)*1.6);
  var g=art.querySelector('#gP');if(g){g.textContent=fa(Math.round(r.P));art.querySelector('#gT').textContent=fa(Math.round(T));art.querySelector('#gm').setAttribute('x',Math.min(292,r.P/20*292));art.querySelector('#ph').textContent=PH[r.ph]+(r.ph===2?'  ('+fa(Math.floor(r.hold))+'/۱۵)':(r.ph===0?'  (هوا: '+fa(Math.round(r.air))+'٪)':''))}
  prog(Math.round(Math.min(1,(r.ph*5+(r.ph===2?r.hold/15*5:0))/15)*15),15);
 }
 /* ---------- L3 ---------- */
 var LG=[['۱۲۱°C، ۲۰ دقیقه، هوا خارج شده',1,'استاندارد خوب.'],['۱۰۰°C، ۶۰ دقیقه (جوشاندن)',0,'جوشاندن اسپور باکتری‌ها رو نمی‌کشه. دمای بالای ۱۲۱ لازمه.'],['۱۲۱°C، فقط ۵ دقیقه',0,'زمان کمه. حداقل ۱۵ دقیقه لازمه.'],['۱۳۴°C، ۵ دقیقه',1,'دما بالاتره، پس زمان کوتاه‌تر هم کافیه.'],['۱۲۱°C، ۳۰ دقیقه ولی هوا خارج نشده',0,'هوای مونده جلوی رسیدن بخار رو می‌گیره.'],['۱۲۶°C، ۱۰ دقیقه',1,'دمای بالاتر یعنی زمان کمتر لازمه.']];
 function l3(){
  clear();S.mode='l3';mission.innerHTML='<b>گزارش چرخه‌ها:</b> هر کارت یه چرخهٔ اتوکلاو رو نشون می‌ده. کارت‌هایی که واقعاً استریل شدن رو انتخاب کن و «تأیید» بزن.';
  var sel={},judged=false;
  function mark(c,on){c.querySelector('i').textContent=on?'☑':'☐'}
  LG.slice().sort(function(){return Math.random()-.5}).forEach(function(g){var c=el('button','card2','');c.type='button';c.innerHTML='<i style="font-style:normal;font-size:20px;float:right;margin-left:8px;line-height:1">☐</i><span></span><small></small><em style="display:none;font-style:normal;font-weight:800;margin-top:4px"></em>';c.querySelector('span').textContent=g[0];c.addEventListener('click',function(){if(S.mode!=='l3')return;if(judged){clearJ()}sel[g[0]]=!sel[g[0]];c.classList.toggle('sel',!!sel[g[0]]);mark(c,!!sel[g[0]])});c._g=g;body.appendChild(c)});
  function clearJ(){judged=false;Array.prototype.forEach.call(body.querySelectorAll('.card2'),function(c){c.classList.remove('bad','good');c.classList.toggle('sel',!!sel[c._g[0]]);c.querySelector('small').textContent='';var e=c.querySelector('em');e.style.display='none'})}
  var ok=el('button','btn go','تأیید');ok.type='button';ok.style.margin='12px 16px 0';ok.style.width='calc(100% - 32px)';body.appendChild(ok);
  ok.addEventListener('click',function(){
   if(S.mode!=='l3')return;var wrong=0;judged=true;
   Array.prototype.forEach.call(body.querySelectorAll('.card2'),function(c){var g=c._g,s=!!sel[g[0]],good=(s===!!g[1]);c.classList.remove('bad','good','sel');c.classList.add(good?'good':'bad');if(!good)wrong++;
    var e=c.querySelector('em');e.style.display='block';e.textContent=(good?'✓ درست':'✗ غلط')+' | '+(g[1]?'این چرخه استریل می‌کنه':'این چرخه استریل نمی‌کنه')+(s?' (انتخاب کرده بودی)':' (انتخاب نکرده بودی)');c.querySelector('small').textContent=g[2]});
   if(wrong){mist('بعضی جواب‌ها غلطه. کارت‌های قرمز رو بخون و دوباره انتخاب کن.')}
   else{S.mode='none';setTimeout(finish,900)}});
  hs.set('','چند تا از چرخه‌ها استریل می‌کنن؟');
 }
 function finish(){var st=S.mist<=2?3:(S.mist<=5?2:1);save.ac=Math.max(save.ac,st);persist(S.mist);updStars();
  showResult('<h2>استریل شد!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. بار درست، هوای خارج‌شده و دمای ۱۲۱ درجه به‌مدت کافی، سه تا شرط اصلی استریل شدن با بخارن.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}
 var INTRO=[['۱. بارگذاری','هر وسیله رو بررسی کن که اتوکلاو بشه یا نه.',l1],['۲. چرخهٔ استریل','هوا رو خارج کن، فشار رو بالا ببر، نگه دار و امن تخلیه کن.',l2],['۳. گزارش چرخه‌ها','تشخیص بده کدوم چرخه‌ها واقعاً استریل کردن.',l3]];
 function intro(k){S.lv=k;setHud();S.mode='none';var I=INTRO[k];showResult('<h2>'+I[0]+'</h2><p>'+I[1]+'</p>',[{t:'شروع',cls:'go',f:I[2]},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> اتوکلاو با بخار داغ تحت فشار همهٔ میکروب‌ها و اسپورها رو می‌کشه. باید درست بارگذاری کنی، چرخه رو درست اجرا کنی و نتیجه رو بخونی.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){
  if(S.mode==='l1'&&!R1.lock){R1.t-=dt;mtP.hidden=false;if(R1.t<=0){R1.lock=true;mist('وقت تموم شد!');R1.n++;setTimeout(nextI,700)}}
  else if(S.mode==='l2')tick2(dt)}};
}
LD.dev.ac=autoclave;

})();
