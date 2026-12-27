(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function laminar(b){
 head(b,'هود لامینار');
 A.css('lhx','.SV{width:100%;display:block;background:#1d2b3a;border:4px solid #14202e;touch-action:none}.pop{display:block;width:100%;margin:8px 0 0;padding:10px 6px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;cursor:pointer;font:700 14px Vazirmatn,Tahoma,sans-serif;color:#14202e}.pop.bad{background:#f3b0a6;box-shadow:none;opacity:.6}.pop.ok{background:#9be3c8}.ctl2{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.ctl2 input{flex:1;min-width:0;height:28px;accent-color:#1f7a73}.ctl2 b{width:56px;text-align:left;flex:none}.bigb{margin:12px 16px 0;width:calc(100% - 32px);height:52px;font-size:17px}.pbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 16px 0}.pbs .pbtn{padding:9px 2px;background:#fff;border:3px solid #14202e;box-shadow:0 3px 0 #14202e;font:800 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer;color:#14202e}.pbs .pbtn small{display:block;font-weight:600;font-size:11px}.pbs .pbtn.sel{background:#fde39a;transform:translateY(2px);box-shadow:0 1px 0 #14202e}.pbs .pbtn[disabled]{opacity:.45}');
 var hud=el('div','ichud','<span class="lvn"></span><span class="bsm"></span>');b.appendChild(hud);
 var art=el('div','art');b.appendChild(art);
 var mission=el('div','mission','');b.appendChild(mission);
 var body=el('div','');b.appendChild(body);
 var mtP=el('div','mt','<span>پیشرفت</span><div class="bar"><i style="background:#1f7a73"></i></div><b></b>');b.appendChild(mtP);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('laminar.html'));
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
 function finish(msg){var st=S.mist<=2?3:(S.mist<=5?2:1);save.lh=Math.max(save.lh,st);persist();updStars();
  showResult('<h2>'+msg[0]+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>خطاها: '+fa(S.mist)+'. '+msg[1]+'</p>',[{t:'از اول',cls:'alt',f:function(){S.mist=0;intro(0)}},{t:'بازگشت به اتاق',f:closeBench}])}

 var H={uv:true,fan:false,air:0,stable:0,spots:0,step:0,items:[],sel:null,placed:0,sv:null,g:null};
 function hood(sv,arrows){E(sv,'rect',{x:0,y:0,width:300,height:200,fill:'#1d2b3a'});E(sv,'rect',{x:30,y:10,width:240,height:170,rx:8,fill:'#d4f1ee',stroke:'#14202e','stroke-width':4});
  E(sv,'rect',{x:40,y:16,width:220,height:22,rx:4,fill:'#8ea9b5',stroke:'#14202e','stroke-width':2});TX(sv,150,32,'HEPA',11,'#14202e');
  H.uvE=E(sv,'rect',{x:60,y:44,width:180,height:6,rx:3,fill:'#b58cff',opacity:H.uv?.95:.15});
  H.arr=E(sv,'g',{});E(sv,'rect',{x:30,y:150,width:240,height:24,fill:'#c7d6dd',stroke:'#14202e','stroke-width':3});E(sv,'rect',{x:40,y:154,width:220,height:4,fill:'#8d99a6'});TX(sv,150,170,'گریل جلو',9,'#14202e')}
 function airArrows(){if(!H.arr)return;H.arr.textContent='';var n=Math.round(H.air*5);for(var i=0;i<n;i++){var x=60+i*45;E(H.arr,'path',{d:'M'+x+' 62V140M'+(x-6)+' 130L'+x+' 140L'+(x+6)+' 130',stroke:'#4fb8ae','stroke-width':3,fill:'none',opacity:.35+H.air*.5,'stroke-linecap':'round'})}}
 /* L1 prepare */
 function l1(){clear();S.mode='l1';H.uv=true;H.fan=false;H.air=0;H.stable=0;H.spots=0;H.step=0;
  mission.innerHTML='<b>آماده‌سازی هود:</b> ۱) لامپ UV رو خاموش کن (برای آدم مضره). ۲) فن رو روشن کن و صبر کن جریان هوا ثابت بشه. ۳) سطح کار رو با اتانول ۷۰٪ تمیز کن (۴ نقطه). ۴) بعد وسایل رو بذار.';
  var sv=mksv(300,200);H.sv=sv;hood(sv);art.appendChild(sv);
  for(var i=0;i<4;i++){var sp=E(sv,'circle',{cx:70+i*53,cy:162,r:9,fill:'#e8b04a',opacity:.9,'data-s':'1',style:'cursor:pointer'});sp.addEventListener('click',function(){wipe(this)})}
  H.gt=TX(sv,150,100,'جریان هوا: ۰٪',12,'#14202e');
  var row=el('div','pbs','');row.style.gridTemplateColumns='1fr 1fr';var mk=function(id,t){var b=el('button','pbtn',t);b.id=id;b.type='button';row.appendChild(b);return b};
  var u=mk('lhUV','خاموش کردن UV'),f=mk('lhFan','روشن کردن فن'),w=mk('lhLoad','شروع کار');body.appendChild(row);
  u.addEventListener('click',function(){if(S.mode!=='l1')return;H.uv=!H.uv;H.uvE.setAttribute('opacity',H.uv?.95:.15);u.textContent=H.uv?'خاموش کردن UV':'روشن کردن UV';A.beep(480,.05,'triangle')});
  f.addEventListener('click',function(){if(S.mode!=='l1')return;H.fan=!H.fan;f.textContent=H.fan?'خاموش کردن فن':'روشن کردن فن';A.beep(500,.05,'triangle')});
  w.addEventListener('click',function(){if(S.mode!=='l1')return;
   if(H.uv){mist('UV هنوز روشنه! خطرناکه.');return}if(!H.fan||H.stable<1){mist('فن باید روشن باشه و جریان هوا ثابت بشه.');return}if(H.spots<4){mist('سطح کار هنوز تمیز نشده.');return}
   A.beep(750,.1,'triangle');prog(4,4);S.mode='none';setTimeout(function(){showResult('<h2>هود آماده‌ست!</h2><p>UV برای ضدعفونی وقتی هود خالیه. قبل از کار UV خاموش، فن روشن و ثابت و سطح با اتانول ۷۰٪ تمیز باشه.</p>',[{t:'مرحلهٔ بعد',cls:'go',f:function(){intro(1)}}])},400)});
  prog(0,4);hs.set('','اول UV رو خاموش کن.')}
 function wipe(c){if(S.mode!=='l1'||c.getAttribute('data-done'))return;if(H.uv){mist('اول UV رو خاموش کن.');return}if(!H.fan||H.stable<1){mist('اول فن رو روشن کن و صبر کن جریان ثابت بشه.');return}
  c.setAttribute('data-done','1');c.setAttribute('fill','#fff');c.setAttribute('opacity',.35);H.spots++;A.beep(600,.04,'triangle');prog(H.spots,4)}
 /* L2 layout */
 var IT=[['جعبه سر سمپلر','back'],['محیط کشت','back'],['فلاسک سلول','mid'],['پیپت‌گر','mid'],['ظرف زباله','side']];
 var ZN={back:['ردیف پشت','استریل'],mid:['وسط','محل کار'],side:['کنار','زباله'],front:['جلو (گریل)','ممنوع']};
 function l2(){clear();S.mode='l2';H.sel=null;H.placed=0;
  mission.innerHTML='<b>چیدن وسایل:</b> از تمیز به کثیف: وسایل استریل <b>پشت</b> (نزدیک فیلتر)، کار <b>وسط</b>، زباله <b>کنار</b>. گریل جلو رو هیچ‌وقت نبند.';
  var sv=mksv(300,200);H.sv=sv;E(sv,'rect',{x:0,y:0,width:300,height:200,fill:'#1d2b3a'});E(sv,'rect',{x:20,y:10,width:260,height:180,rx:8,fill:'#d4f1ee',stroke:'#14202e','stroke-width':4});
  var Z={back:[30,20,180,44],mid:[30,74,180,50],side:[216,20,54,104],front:[30,134,240,46]};
  Object.keys(Z).forEach(function(k){var z=Z[k];var r=E(sv,'rect',{x:z[0],y:z[1],width:z[2],height:z[3],rx:6,fill:k==='front'?'rgba(226,88,47,.3)':'rgba(79,184,174,.28)',stroke:'#14202e','stroke-width':2,'data-z':k,style:'cursor:pointer'});r.addEventListener('click',function(){drop(k)});TX(sv,z[0]+z[2]/2,z[1]+16,ZN[k][0],11,'#14202e');TX(sv,z[0]+z[2]/2,z[1]+30,ZN[k][1],9,'#14202e')});
  H.g=E(sv,'g',{});art.appendChild(sv);
  var g=el('div','pbs','');IT.forEach(function(it,i){var bt=el('button','pbtn',it[0]);bt.type='button';bt.setAttribute('data-i',i);bt.setAttribute('data-z',it[1]);bt.addEventListener('click',function(){if(S.mode!=='l2'||bt.disabled)return;H.sel=i;Array.prototype.forEach.call(g.children,function(c){c.classList.remove('sel')});bt.classList.add('sel');A.beep(500,.04,'triangle')});it[2]=bt;g.appendChild(bt)});body.appendChild(g);
  prog(0,5);hs.set('','وسیله رو انتخاب کن و روی ناحیه بزن.')}
 function drop(k){if(S.mode!=='l2')return;if(H.sel===null){mist('اول یه وسیله انتخاب کن.');return}var it=IT[H.sel];
  if(k==='front'){mist('گریل جلو رو نبند! جریان هوا قطع می‌شه.');return}if(it[1]!==k){mist(it[0]+' جاش '+ZN[it[1]][0]+'ه، نه '+ZN[k][0]+'.');return}
  it[2].disabled=true;it[2].classList.remove('sel');H.sel=null;H.placed++;A.beep(650,.06,'triangle');prog(H.placed,5);
  var z={back:[44,36],mid:[44,92],side:[226,52]}[k];E(H.g,'rect',{x:z[0]+(H.placed%3)*40,y:z[1]+(k==='side'?H.placed*8:0),width:30,height:22,rx:3,fill:'#e8b04a',stroke:'#14202e','stroke-width':2});
  if(H.placed>=5){S.mode='none';setTimeout(function(){showResult('<h2>چیدمان از تمیز به کثیف!</h2><p>جریان هوا از پشت به جلو می‌ره. وسایل تمیز بالادست باشن، زباله پایین‌دست و کنار، و گریل‌ها آزاد.</p>',[{t:'مرحلهٔ آخر',cls:'go',f:function(){intro(2)}}])},400)}}
 /* L3 */
 var QZ=[
  ['فرق هود لامینار با کابین ایمنی زیستی چیه؟',['هود لامینار از نمونه محافظت می‌کنه ولی از کاربر نه',1],['هر دو از کاربر در برابر عوامل عفونی محافظت می‌کنن',0],['هود لامینار فقط UV داره',0],['فرقی ندارن',0]],
  ['آستین و دستت رو وقتی ظرف باز تو هود هست چطور حرکت می‌دی؟',['آروم و بدون رد شدن از بالای ظرف باز',1],['تند و از بالای ظرف',0],['از جلوی گریل کار می‌کنم',0],['با حرکت‌های سریع تا زود تموم شه',0]],
  ['چه ضدعفونی‌کننده‌ای برای تمیز کردن سطح هود مناسبه؟',['اتانول ۷۰٪',1],['اتانول ۱۰۰٪',0],['آب ساده',0],['شوینده‌ی ظرف‌شویی',0]],
  ['حرف زدن و عطسه موقع کار تو هود چه خطری داره؟',['ذرات و میکروب دهان وارد کار می‌شن و آلوده می‌کنن',1],['هیچ خطری نداره',0],['فقط هود خراب می‌شه',0],['فقط صدا اذیت می‌کنه',0]]];
 var Z3={n:0};
 function l3(){clear();S.mode='l3';Z3.n=0;q3()}
 function q3(){art.textContent='';body.textContent='';
  if(Z3.n>=QZ.length){S.mode='none';finish(['تو هود حرفه‌ای شدی!','هوا از پشت به جلو می‌ره؛ تمیز بالادست، آروم حرکت کن و خودت هم پاک باش.']);return}
  var q=QZ[Z3.n];var sv=mksv(300,100);hood(sv);H.air=1;airArrows();art.appendChild(sv);
  mission.innerHTML='<b>سؤال '+fa(Z3.n+1)+' از '+fa(QZ.length)+':</b> '+q[0];
  shuf(q.slice(1)).forEach(function(o){var bt=el('button','pop',o[0]);bt.type='button';bt.setAttribute('data-ok',o[1]?'1':'0');
   bt.addEventListener('click',function(){if(S.mode!=='l3')return;if(o[1]){bt.classList.add('ok');A.beep(700,.1,'triangle');Z3.n++;prog(Z3.n,QZ.length);setTimeout(q3,600)}else{bt.classList.add('bad');bt.disabled=true;mist('اشتباهه. دوباره فکر کن.')}});body.appendChild(bt)});
  prog(Z3.n,QZ.length)}
 INTRO=[['۱. آماده‌سازی هود','UV خاموش، فن روشن و سطح تمیز.',l1],['۲. چیدن وسایل','وسایل رو از تمیز به کثیف بچین.',l2],['۳. قواعد کار','موقعیت‌های واقعی کار تو هود.',l3]];

 mtP.hidden=true;setHud();mission.innerHTML='<b>ماموریت:</b> هود لامینار هوای تمیز رو روی کار می‌وزه تا نمونه آلوده نشه. درست آماده‌اش کن، وسایل رو بچین و قواعد کار رو یاد بگیر.';
 hs.set('','برای شروع، دکمهٔ شروع رو بزن.');
 setTimeout(function(){intro(0)},50);
 return {tick:function(dt){if(S.mode==='l1'&&H.sv&&H.gt&&H.gt.parentNode){H.air+=((H.fan?1:0)-H.air)*Math.min(1,dt*.9);if(H.fan&&H.air>.93)H.stable+=dt;else H.stable=0;H.gt.textContent='جریان هوا: '+fa(Math.round(H.air*100))+'٪'+(H.stable>=1?' (ثابت)':'');airArrows()}}};
}
LD.dev.lh=laminar;

})();
