(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function centrifuge(b){
 head(b,'سانتریفیوژ');
 var LV=[
  {t:[14,14],bl:[],tip:'دو تا لولهٔ هم‌وزن رو روبه‌روی هم بذار.'},
  {t:[12,12,12,12],bl:[],tip:'چهار تا لولهٔ برابر داری. هر لوله باید روبه‌روی یه لولهٔ هم‌وزن بیفته.'},
  {t:[14,14,10],bl:[10,12],tip:'یه لوله جفت نداره. از لولهٔ آبی (آب) هم‌وزنش استفاده کن.'},
  {t:[13,13,13],bl:[],tip:'سه تا لولهٔ برابر هم می‌تونه متعادل بشه. فکر کن چطوری.'},
  {t:[15,15,9,12,12],bl:[9,11,15],tip:'چندتا جفت بساز و برای لولهٔ تنها یه لولهٔ آبی هم‌وزن پیدا کن.'}
 ];
 var S={lv:0,placed:[0,0,0,0,0,0],tray:[],sel:-1,mist:0,busy:false};
 var art=el('div','art'),i;
 var svg='<svg viewBox="0 0 300 300" direction="ltr" shape-rendering="crispEdges" aria-hidden="true"><rect x="6" y="6" width="288" height="288" fill="#14202e"/><rect x="12" y="12" width="276" height="276" fill="#dfe6ee"/><rect x="12" y="12" width="276" height="6" fill="#fff"/><rect x="20" y="20" width="6" height="6" fill="#8a97a6"/><rect x="274" y="20" width="6" height="6" fill="#8a97a6"/><rect x="20" y="274" width="6" height="6" fill="#8a97a6"/><rect x="274" y="274" width="6" height="6" fill="#8a97a6"/>'+pxDisc(150,150,126,6,'#14202e')+pxDisc(150,150,120,6,'#2b343d')+'<g id="cfShake"><g id="rotor">'+pxDisc(150,150,108,6,'#14202e')+pxDisc(150,150,102,6,'#aab5c0')+pxDisc(144,144,70,6,'#bcc6cf')+pxDisc(150,150,18,6,'#14202e')+pxDisc(150,150,12,6,'#7d8894');
 for(i=0;i<6;i++){var a=i*Math.PI/3-Math.PI/2,x=Math.round(150+72*Math.cos(a)),y=Math.round(150+72*Math.sin(a));svg+='<g class="slot" data-i="'+i+'" style="cursor:pointer">'+pxDisc(x,y,26,4,'#14202e')+pxDisc(x,y,22,4,'#3a444e')+'<g class="tb" fill="#c4443a" opacity="0">'+pxDisc(x,y,18,4)+'</g><rect x="'+(x-4)+'" y="'+(y-14)+'" width="8" height="4" fill="#fff" opacity=".35"/><text class="tw" x="'+x+'" y="'+(y+6)+'" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" stroke="#14202e" stroke-width="3" paint-order="stroke" font-family="Vazirmatn,Tahoma,sans-serif"></text><rect class="tbadd" x="'+(x-12)+'" y="'+(y-12)+'" width="24" height="24" fill="none" stroke="#9fd0e0" stroke-width="3" stroke-dasharray="4 4"/></g>'}
 svg+='</g></g></svg>';art.innerHTML=svg;b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var bar=el('div','bar','<i id="balI"></i>');b.appendChild(bar);
 b.appendChild(el('div','barlab','<span>میزان تعادل</span><span id="balT"></span>'));
 var hs=hint();b.appendChild(hs.box);
 var tray=el('div','tray');b.appendChild(tray);
 var bt=el('div','btns');var bSp=el('button','btn go');bSp.type='button';bSp.textContent='بچرخان';var bCl=el('button','btn alt');bCl.type='button';bCl.textContent='خالی کردن روتور';bt.appendChild(bSp);bt.appendChild(bCl);b.appendChild(bt);
 b.appendChild(lessonLink('centrifuge.html'));
 var slots=art.querySelectorAll('.slot'),rotor=art.querySelector('#rotor'),shake=art.querySelector('#cfShake');
 var uid=0;
 function load(k){
  S.lv=k;S.placed=[0,0,0,0,0,0];S.sel=-1;S.busy=false;S.tray=[];
  LV[k].t.forEach(function(w){S.tray.push({id:++uid,w:w,k:'s'})});LV[k].bl.forEach(function(w){S.tray.push({id:++uid,w:w,k:'w'})});
  mission.innerHTML='<b>مرحلهٔ '+fa(k+1)+' از '+fa(LV.length)+':</b> لوله‌ها رو تو روتور بچین تا دستگاه <b>متعادل</b> بشه. قرمز یعنی نمونهٔ خون و آبی یعنی لولهٔ آب برای متعادل کردن. '+LV[k].tip;
  render();
 }
 function imb(){var x=0,y=0,n=0;S.placed.forEach(function(t,k){if(t){n++;var a=k*Math.PI/3-Math.PI/2;x+=t.w*Math.cos(a);y+=t.w*Math.sin(a)}});return {v:Math.hypot(x,y),n:n}}
 function render(){
  slots.forEach(function(g,k){var t=S.placed[k];g.querySelector('.tb').setAttribute('opacity',t?1:0);g.querySelector('.tb').setAttribute('fill',t&&t.k==='w'?'#3fa7d6':'#c4443a');g.querySelector('.tw').textContent=t?fa(t.w):'';g.querySelector('.tbadd').setAttribute('opacity',(!t&&S.sel>=0)?1:0)});
  tray.textContent='';
  if(!S.tray.length)tray.appendChild(el('span','empty','همهٔ لوله‌ها تو روتورن'));
  S.tray.forEach(function(t){var x=el('button','tt'+(t.k==='w'?' w':''));x.type='button';x.textContent=fa(t.w);x.setAttribute('aria-pressed',S.sel===t.id?'true':'false');x.setAttribute('aria-label','لوله '+fa(t.w)+' گرم');x.addEventListener('click',function(){if(S.busy)return;S.sel=S.sel===t.id?-1:t.id;render()});tray.appendChild(x)});
  var m=imb(),ok=m.n>=2&&m.v<.6;
  var pct=m.n<2?0:Math.round(clamp(1-m.v/10,0,1)*100);
  var bi=$('#balI');bi.style.width=pct+'%';bi.style.background=ok?'var(--good)':'var(--coral)';$('#balT').textContent=m.n<2?'—':fa(pct)+'٪';
  if(m.n<2)hs.set('','لوله‌ها رو از پایین انتخاب کن و روی یه جای روتور بزن.');
  else if(ok)hs.set('good','متعادله. حالا دستگاه رو بچرخون.');
  else hs.set('warn','عدم تعادل حدود '+fa(Math.round(m.v*10)/10)+' گرمه. وزن‌های روبه‌روی هم باید برابر باشن.');
 }
 slots.forEach(function(g,k){g.addEventListener('click',function(){
  if(S.busy)return;
  if(S.placed[k]){S.tray.push(S.placed[k]);S.placed[k]=0;render();return}
  if(S.sel<0){toast('اول یه لوله از پایین انتخاب کن');return}
  var idx=S.tray.findIndex(function(t){return t.id===S.sel});if(idx<0)return;
  S.placed[k]=S.tray.splice(idx,1)[0];S.sel=-1;render()})});
 bCl.addEventListener('click',function(){if(S.busy)return;S.placed.forEach(function(t,k){if(t){S.tray.push(t);S.placed[k]=0}});S.sel=-1;render()});
 bSp.addEventListener('click',function(){
  if(S.busy)return;var m=imb();if(m.n<2){toast('حداقل دو تا لوله تو روتور بذار');return}
  S.busy=true;var ok=m.v<.6;rotor.classList.add('spin');rotor.style.setProperty('--d','.35s');
  if(!ok){shake.classList.add('shake');setTimeout(function(){rotor.classList.remove('spin');shake.classList.remove('shake');S.mist++;S.busy=false;
   showResult('<h2>دستگاه لرزید و وایساد</h2><p>عدم تعادل حدود <b>'+fa(Math.round(m.v*10)/10)+'</b> گرم بود. تو دستگاه واقعی این می‌تونه به روتور و یاتاقان آسیب بزنه. لوله‌های روبه‌روی هم رو هم‌وزن کن.</p>',[{t:'دوباره امتحان کن',cls:'alt',f:function(){}}])},1100);return}
  spinUp(function(){rotor.classList.remove('spin');S.busy=false;
   if(S.lv<LV.length-1){showResult('<h2>متعادل شد!</h2><p>دستگاه نرم و بدون لرزش چرخید. بریم مرحلهٔ بعد.</p>',[{t:'مرحلهٔ بعد',f:function(){load(S.lv+1)}}])}
   else{var st=S.mist<=1?3:(S.mist<=3?2:1);save.cf=Math.max(save.cf,st);persist();updStars();
    showResult('<h2>همهٔ مرحله‌ها تموم شد!</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>تعداد خطاها: '+fa(S.mist)+'. درست چیدنِ لوله‌ها یکی از مهم‌ترین مهارت‌های کار با سانتریفیوژه.</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;load(0)}},{t:'بازگشت به اتاق',f:closeBench}])}});
 });
 var ramp=null,RS=0;
 A.css('cf','.rt{position:relative;direction:ltr;height:34px;margin:10px 16px 0;border:3px solid #14202e;background:repeating-linear-gradient(90deg,#e8dfc3 0 10px,#d9cfae 10px 12px)}.rt .win{position:absolute;top:0;bottom:0;background:#3fbf6c;border-left:3px solid #14202e;border-right:3px solid #14202e}.rt .nd{position:absolute;top:-6px;bottom:-6px;width:8px;margin-left:-4px;background:#e0503a;border:2px solid #14202e}.rtl{margin:4px 16px 0;display:flex;justify-content:space-between;font-size:12px;font-weight:700;direction:ltr}');
 function spinUp(done){
  var k=S.lv,w=Math.max(.12,.27-.04*k),c=.35+Math.random()*.45;
  ramp={p:0,dir:1,sp:.8+.28*k,a:c-w/2,w:w,done:done,ok:false};
  var rt=el('div','rt','<i class="win"></i><b class="nd"></b>'),lb=el('div','rtl','<span>۰</span><span>سرعت (دور در دقیقه)</span><span>۱۵٬۰۰۰</span>');
  var lk=el('button','btn go');lk.type='button';lk.textContent='قفل کن';var bw=el('div','btns');bw.style.gridTemplateColumns='1fr';bw.appendChild(lk);
  var old=bt.hidden;bt.hidden=true;
  mission.innerHTML='<b>رسیدن به سرعت:</b> سوزن بین صفر و ۱۵٬۰۰۰ دور می‌چرخه. وقتی تو ناحیهٔ <b>سبز</b> بود «قفل کن» رو بزن تا روتور روی سرعت درست بمونه.';
  rt.querySelector('.win').style.left=(ramp.a*100)+'%';rt.querySelector('.win').style.width=(ramp.w*100)+'%';
  b.insertBefore(rt,bt);b.insertBefore(lb,bt);b.insertBefore(bw,bt);ramp.rt=rt;ramp.nd=rt.querySelector('.nd');ramp.bw=bw;ramp.lb=lb;ramp.bt=bt;
  lk.addEventListener('click',function(){
   if(!ramp||ramp.ok)return;
   if(ramp.p>=ramp.a&&ramp.p<=ramp.a+ramp.w){ramp.ok=true;A.beep(784,.12,'triangle');var r=ramp;setTimeout(function(){[r.rt,r.lb,r.bw].forEach(function(n){if(n.parentNode)n.parentNode.removeChild(n)});r.bt.hidden=false;ramp=null;load.keep=1;mission.innerHTML='';r.done()},450)}
   else{S.mist++;A.beep(160,.2,'sawtooth');toast('سرعت نامناسب! دوباره سعی کن.');rt.style.background='#f3b0a6';setTimeout(function(){rt.style.background=''},180)}
  });
 }
 load(0);
 return {tick:function(dt){if(ramp&&!ramp.ok){ramp.p+=ramp.dir*ramp.sp*dt;if(ramp.p>=1){ramp.p=1;ramp.dir=-1}if(ramp.p<=0){ramp.p=0;ramp.dir=1}ramp.nd.style.left=(ramp.p*100)+'%'}}};
}

LD.dev.cf=centrifuge;
})();
