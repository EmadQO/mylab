(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function freezer(b){
 head(b,'فریزر ۸۰-');
 A.css('fzx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#2d78b0}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#2d78b0"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('freezer.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.fz=Math.max(save.fz,st);persist(S.mist);updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 var T={t:-80,load:0,items:[],sel:null,placed:0,warm:false,sv:null,txt:null,rk:[]};
 var RACK={A:['رک A','پلاسما و سرم'],B:['رک B','DNA و RNA'],C:['رک C','سلول‌های منجمد']};
 var ITM=[['پلاسما','A'],['سرم','A'],['DNA','B'],['RNA','B'],['سلول','C'],['سلول T','C']];
 function tempBar(sv){E(sv,'rect',{x:8,y:10,width:22,height:150,fill:'#14202e',rx:4});T.fill=E(sv,'rect',{x:11,y:13,width:16,height:20,fill:'#6fb7e6',rx:3});T.txt=TX(sv,19,176,'-80',11,'#fff')}
 function setT(){var f=clamp((-T.t-40)/45,0,1);T.fill.setAttribute('y',13+(1-f)*144);T.fill.setAttribute('height',Math.max(3,f*144));T.fill.setAttribute('fill',T.t>-65?'#ff6b5b':'#6fb7e6');T.txt.textContent=Math.round(T.t)}
 /* L1: loading */
 function l1(){clear();S.mode='l1';T.t=-80;T.warm=true;T.sel=null;T.placed=0;
  mission.innerHTML='<b>بارگذاری سریع:</b> درِ فریزر باز مونده و دما داره بالا می‌ره! هر نمونه رو سریع بذار تو رک درست: <b>رک A:</b> پلاسما و سرم | <b>رک B:</b> DNA و RNA | <b>رک C:</b> سلول‌ها. اول نمونه رو انتخاب کن، بعد رک.';
  var sv=mksv(300,190);T.sv=sv;E(sv,'rect',{x:0,y:0,width:300,height:190,fill:'#1d2b3a'});tempBar(sv);
  ['A','B','C'].forEach(function(k,i){var x=50+i*83;E(sv,'rect',{x:x,y:20,width:76,height:130,rx:6,fill:'#cfe6f7',stroke:'#14202e','stroke-width':3,'data-r':k,style:'cursor:pointer'});TX(sv,x+38,40,RACK[k][0],12,'#14202e');TX(sv,x+38,56,RACK[k][1],9,'#14202e');
   sv.querySelector('[data-r="'+k+'"]').addEventListener('click',function(){put(k)})});
  T.g=E(sv,'g',{});art.appendChild(sv);
  T.items=ITM.slice().sort(function(){return Math.random()-.5}).slice(0,5).map(function(x){return {n:x[0],r:x[1],done:false}});
  var g=el('div','pbs','');T.items.forEach(function(it,i){var bt=el('button','pbtn',it.n);bt.type='button';bt.setAttribute('data-i',i);bt.setAttribute('data-r',it.r);bt.addEventListener('click',function(){if(S.mode!=='l1'||it.done)return;T.sel=i;Array.prototype.forEach.call(g.children,function(c){c.classList.remove('sel')});bt.classList.add('sel');A.beep(500,.04,'triangle')});it.btn=bt;g.appendChild(bt)});body.appendChild(g);
  prog(0,5);setT();hs.set('','سریع ولی درست!')}
 function put(k){if(S.mode!=='l1')return;if(T.sel===null){mist('اول یه نمونه انتخاب کن.');return}var it=T.items[T.sel];
  if(it.r!==k){mist(it.n+' جاش تو رک '+it.r+' ه، نه رک '+k+'.');return}
  it.done=true;it.btn.disabled=true;it.btn.classList.remove('sel');T.sel=null;T.placed++;A.beep(650,.06,'triangle');prog(T.placed,5);
  var x=56+['A','B','C'].indexOf(k)*83,y=70+(T.placed%3)*22;E(T.g,'rect',{x:x+(T.placed%2)*30,y:y+Math.floor(T.placed/3)*0,width:28,height:18,rx:3,fill:'#e8b04a',stroke:'#14202e','stroke-width':2});
  if(T.placed>=5){T.warm=false;S.mode='none';setTimeout(function(){showResult('<h2>نمونه‌ها سالم جا گرفتن!</h2><p>درِ باز یعنی گرما و رطوبت. نمونه‌ها رو از قبل دسته‌بندی کن، سریع بذار و در رو زود ببند. چیدمان برچسب‌دار هم پیدا کردن رو آسون می‌کنه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},500)}}
 /* L2: defrost */
 var D={step:0,ice:0,tool:null,cool:0};
 function l2(){clear();S.mode='l2';D.step=0;D.ice=0;D.tool='plastic';D.cool=0;T.t=-80;T.warm=false;d2()}
 var DS=['۱. نمونه‌ها رو ببر فریزر پشتیبان','۲. فریزر رو خاموش کن و در رو باز بذار','۳. یخ‌ها رو با تراشندهٔ پلاستیکی بتراش (۶ تا)','۴. فریزر رو روشن کن و صبر کن تا ۸۰− بشه','۵. نمونه‌ها رو برگردون'];
 function d2(){art.textContent='';body.textContent='';
  mission.innerHTML='<b>یخ‌زدایی:</b> مراحل رو به ترتیب انجام بده. یخ‌ها رو فقط با تراشندهٔ پلاستیکی بتراش، چون فلز به دیوارهٔ فریزر آسیب می‌زنه.';
  var sv=mksv(300,190);T.sv=sv;E(sv,'rect',{x:0,y:0,width:300,height:190,fill:'#1d2b3a'});tempBar(sv);E(sv,'rect',{x:60,y:14,width:220,height:150,rx:8,fill:'#cfe6f7',stroke:'#14202e','stroke-width':4});
  D.fr=[];for(var i=0;i<6;i++){var f=E(sv,'circle',{cx:90+(i%3)*70,cy:50+Math.floor(i/3)*60,r:20,fill:'#fff',stroke:'#9ec8e8','stroke-width':3,style:'cursor:pointer','data-f':'1',opacity:.95});(function(f){f.addEventListener('click',function(){frost(f)})})(f);D.fr.push(f)}
  D.msg=TX(sv,170,182,'',11,'#fff');art.appendChild(sv);
  var row=el('div','pbs','');row.style.gridTemplateColumns='1fr 1fr';
  var mk=function(id,t){var b=el('button','pbtn',t);b.id=id;b.type='button';row.appendChild(b);return b};
  var b1=mk('fzMove','انتقال نمونه‌ها'),b2=mk('fzOff','خاموش کردن'),b3=mk('fzOn','روشن کردن'),b4=mk('fzBack','برگردوندن نمونه‌ها'),t1=mk('fzPl','تراشندهٔ پلاستیکی'),t2=mk('fzMt','چاقوی فلزی');
  body.appendChild(row);t1.classList.add('sel');
  t1.addEventListener('click',function(){D.tool='plastic';t1.classList.add('sel');t2.classList.remove('sel')});t2.addEventListener('click',function(){D.tool='metal';t2.classList.add('sel');t1.classList.remove('sel')});
  b1.addEventListener('click',function(){if(S.mode!=='l2')return;if(D.step!==0){mist('این مرحله الان نیست.');return}D.step=1;A.beep(500,.05,'triangle');upd()});
  b2.addEventListener('click',function(){if(S.mode!=='l2')return;if(D.step<1){mist('اول نمونه‌ها رو منتقل کن، وگرنه آب می‌شن!');return}if(D.step!==1)return;D.step=2;T.warm=true;A.beep(420,.05,'triangle');upd()});
  b3.addEventListener('click',function(){if(S.mode!=='l2')return;if(D.step<3){mist(D.step<2?'اول فریزر رو خاموش کن و یخ رو بتراش.':'اول همهٔ یخ‌ها رو بتراش.');return}if(D.step!==3)return;D.step=4;T.warm=false;D.cool=1;A.beep(450,.05,'triangle');upd()});
  b4.addEventListener('click',function(){if(S.mode!=='l2')return;if(D.step<4||T.t>-75){mist('فریزر هنوز به ۸۰− نرسیده. صبر کن.');return}
   D.step=5;prog(5,5);S.mode='none';A.beep(750,.1,'triangle');setTimeout(function(){showResult('<h2>یخ‌زدایی درست بود!</h2><p>اول نمونه‌ها رو جابه‌جا کن، بعد خاموش و تراشیدن با ابزار نرم، و فقط وقتی به ۸۰− رسید نمونه‌ها رو برگردون. یخ‌زدگی اضافه درزگیر رو خراب می‌کنه و برق بیشتر می‌خوره.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},500)});
  prog(0,5);upd();setT()}
 function frost(f){if(S.mode!=='l2')return;if(D.step<2){mist('اول فریزر رو خاموش کن.');return}if(D.step>2||f.getAttribute('data-gone'))return;
  if(D.tool==='metal'){mist('چاقوی فلزی به فریزر آسیب می‌زنه! از تراشندهٔ پلاستیکی استفاده کن.');return}
  f.setAttribute('data-gone','1');f.setAttribute('opacity',0);D.ice++;A.beep(600,.04,'triangle');prog(1+D.ice+(D.ice>=6?0:0),5);if(D.ice>=6){D.step=3;upd()}}
 function upd(){hs.set('',DS[Math.min(D.step,4)]);D.msg.textContent=DS[Math.min(D.step,4)].slice(0,44)}
 /* L3 */
 var QZ=[
  ['درِ فریزر ۸۰− رو بسته‌ای و بلافاصله می‌خوای دوباره باز کنی ولی باز نمی‌شه. دلیلش؟',['خلأ نسبی ایجاد شده؛ چند دقیقه صبر کن و فشار رو یکسان کن',1],['فریزر قفل شده و باید با زور باز بشه',0],['درزگیر یخ زده و با چاقو باز می‌کنم',0],['برق رفته',0]],
  ['یه نمونه رو چند بار ذوب و دوباره منجمد کردی. اشکالش چیه؟',['ذوب و انجماد مکرر مولکول‌ها رو خراب می‌کنه؛ بهتره آلیکوت‌های کوچیک بسازی',1],['مشکلی نیست',0],['فقط رنگش عوض می‌شه',0],['نمونه سنگین‌تر می‌شه',0]],
  ['برای برداشتن نمونه از فریزر ۸۰− چه محافظی لازمه؟',['دستکش عایق سرما و عینک',1],['دستکش لاتکس معمولی',0],['فقط روپوش',0],['هیچی، چون سریعه',0]],
  ['آلارم دمای فریزر شروع به بوق زدن می‌کنه و دما داره بالا می‌ره. اولین کار؟',['در رو ببند، دما رو چک کن و آماده شو نمونه‌ها رو به فریزر پشتیبان ببری',1],['در رو باز می‌کنم تا هوا بیاد',0],['آلارم رو خاموش می‌کنم و ادامه می‌دم',0],['منتظر می‌مونم تا خودش درست بشه',0]]];
 var Z={n:0};
 var FC=[['رده سلولی بیماری','سلول‌های اولیهٔ بیمار؛ دوباره‌گرفتنشون ممکن نیست.'],['آنتی‌بادی مونوکلونال','پروتئین‌ها با ذوب شدن آسیب می‌بینن.'],['آنزیم تخلیص‌شده','فعالیت آنزیم با گرم شدن می‌افته.'],['RNA نمونهٔ بیمار','RNA خیلی ناپایداره و غیرقابل تکراره.'],['سلول‌های بنیادی iPSC','ماه‌ها زمان برای تولیدشون رفته.'],['ناقل ویروسی','تیتر ویروس با ذوب شدن می‌افته.']];
 var FN=[['پلاسمید','DNA پلاسمید حتی تو ۲۰- هم سال‌ها پایداره؛ جاش رو با چیز حساس‌تر پر کن.'],['DNA ژنومی','DNA ژنومی خالص پایداره و اولویتش کمه.'],['محیط کشت منقضی','منقضیه و ارزش نجات نداره.'],['باکس خالی','باکس خالی نمونه‌ای نداره.'],['بافر قدیمی','بافر رو دوباره می‌شه ساخت.'],['لولهٔ دورریختنی','زبالهست.'],['کپی تکراری DNA','نسخهٔ تکراری، نسخهٔ اصلی جای دیگه‌ست.'],['آب مقطر یخ‌زده','آب‌ـه!']];
 var F3={r:0,left:0,cool:0,need:0,t:0,on:false,cap:4,tot:28};
 function l3(){clear();S.mode='l3';F3.r=0;f3r()}
 function f3r(){art.textContent='';body.textContent='';var R=F3.r,nc=R?5:4,nn=R?7:6;F3.cap=nc;F3.need=nc;F3.cool=0;F3.t=0;F3.tot=R?32:28;F3.on=true;
  mission.innerHTML='<b>نجات نمونه‌ها ('+fa(R+1)+' از ۲):</b> کمپرسور فریزر خراب شد و دما داره بالا می‌ره! کولر حمل فقط <b>'+fa(nc)+'</b> جا داره. قبل از اینکه دما بالا بره، فقط <b>نمونه‌های حساس و غیرقابل جایگزین</b> رو بردار و باقی رو ول کن.';
  var sv=mksv(300,100);sv.id='fzS3';E(sv,'rect',{x:0,y:0,width:300,height:100,fill:'#1d2b3a'});E(sv,'rect',{x:12,y:20,width:200,height:14,rx:6,fill:'#14202e',stroke:'#c4ccd4','stroke-width':2});F3.bar=E(sv,'rect',{x:14,y:22,width:2,height:10,rx:4,fill:'#6fc3ee'});F3.tt=TX(sv,112,12,'−80 °C',12,'#fff');
  E(sv,'rect',{x:226,y:16,width:64,height:70,rx:6,fill:'#e9f3f8',stroke:'#14202e','stroke-width':3});TX(sv,258,12,'کولر',10,'#9fb2c2');F3.slots=[];for(var i=0;i<nc;i++){F3.slots.push(E(sv,'rect',{x:232+(i%3)*19,y:24+Math.floor(i/3)*28,width:15,height:22,rx:3,fill:'#c4ccd4',opacity:.5}))}
  F3.msg=TX(sv,112,62,'',11,'#ffd84a');art.appendChild(sv);
  var items=shuf(shuf(FC).slice(0,nc).map(function(x){return [x[0],x[1],1]}).concat(shuf(FN).slice(0,nn).map(function(x){return [x[0],x[1],0]})));
  var g=el('div','pbs','');g.style.gridTemplateColumns='1fr 1fr 1fr';
  items.forEach(function(it,i){var b=el('button','pbtn',it[0]);b.type='button';b.setAttribute('data-c',it[2]);b.style.minHeight='54px';b.style.fontSize='12px';b.style.lineHeight='1.5';
   b.addEventListener('click',function(){if(S.mode!=='l3'||!F3.on||b.disabled)return;
    if(it[2]){b.disabled=true;b.style.opacity=.4;F3.slots[F3.cool].setAttribute('opacity',1);F3.slots[F3.cool].setAttribute('fill','#2d78b0');F3.cool++;A.beep(700,.08,'triangle');toast(it[1]);
     if(F3.cool>=F3.need){F3.on=false;f3ok()}}
    else{b.disabled=true;b.style.opacity=.35;mist(it[1])}});g.appendChild(b)});body.appendChild(g);
  prog(R,2);hs.set('','وقت داری؛ ولی عجله کن!')}
 function f3ok(){F3.r++;prog(F3.r,2);if(F3.r>=2){setTimeout(function(){finish(['نمونه‌های مهم رو نجات دادی!','تو بحران، اول چیزایی که جایگزین ندارن و ناپایدارن رو ببر؛ پلاسمید و DNA پایدار می‌تونن صبر کنن.'])},600)}else{hs.set('good','همه‌ٔ حساس‌ها تو کولرن!');setTimeout(function(){if(S.mode==='l3')f3r()},900)}}
 function tk3(dt){if(!F3.on||!F3.bar||!F3.bar.parentNode)return;F3.t+=dt;var f=Math.min(1,F3.t/F3.tot),T=-80+f*50;F3.bar.setAttribute('width',Math.max(2,196*f));F3.bar.setAttribute('fill',f>.7?'#e2582f':f>.4?'#ffd84a':'#6fc3ee');F3.tt.textContent=fa(Math.round(T))+' °C';
  if(f>=1){F3.on=false;mist('دما بالا رفت و نمونه‌ها آسیب دیدن! از اول.');setTimeout(function(){if(S.mode==='l3')f3r()},700)}}
 INTRO=[['۱. بارگذاری سریع','نمونه‌ها رو قبل از گرم شدن فریزر تو رک درست بذار.',l1],['۲. یخ‌زدایی','فریزر رو با ترتیب درست یخ‌زدایی کن.',l2],['۳. نجات نمونه‌ها','فریزر خراب شده! فقط نمونه‌های حساس رو سریع نجات بده.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> فریزر ۸۰ درجهٔ زیر صفر نمونه‌های حساس رو ماه‌ها سالم نگه می‌داره. باید سریع و مرتب باهاش کار کنی.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l3'){tk3(dt)}if(S.mode==='l1'||S.mode==='l2'||S.mode==='wait'){if(T.warm){T.t=Math.min(-45,T.t+dt*(S.mode==='l1'?1.0:1.6));}else if(T.t>-80){T.t=Math.max(-80,T.t-dt*(D&&D.cool?9:6))}if(T.fill&&T.fill.parentNode)setT();if(S.mode==='l1'&&T.t>-62){T.t=-75;mist('درِ باز موند و دما بالا رفت! سریع‌تر.')}}}};
}
LD.dev.fz=freezer;

})();
