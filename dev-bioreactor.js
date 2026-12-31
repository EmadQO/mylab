(function(){'use strict';
var A=LD.api,$=A.$,clamp=A.clamp,fa=A.fa,NS=A.NS,el=A.el,head=A.head,hint=A.hint,stepRow=A.stepRow,showResult=A.showResult,toast=A.toast,closeBench=A.closeBench,lessonLink=A.lessonLink,save=A.save,persist=A.persist,updStars=A.updStars,tot=A.tot,pxDisc=A.pxDisc,reduce=A.reduce;
function bioreactor(b){
 head(b,'بیوراکتور');
 A.css('br','.airr{margin:10px 16px 0;display:flex;align-items:center;gap:10px;background:var(--card);border:3px solid var(--px);box-shadow:0 4px 0 var(--px);padding:8px 12px;font-weight:700;font-size:13.5px}.airr input{flex:1;accent-color:#2f9e6e;height:28px;min-width:0}.airr b{width:42px;text-align:left;flex:none}.btn:disabled{filter:grayscale(.6)}');
 var DUR=45,nf0=function(x){return fa(Math.round(x))};
 var S={N:8,G:55,O:60,F:0,A:40,t:0,state:'ready',evT:8,evL:0,t0:0,fc:0,ac:0,over:0};
 var art=el('div','art');
 art.innerHTML='<div class="ev" id="ev"></div><svg viewBox="0 0 300 250" direction="ltr" shape-rendering="crispEdges" aria-hidden="true"><defs><clipPath id="vc"><rect x="90" y="60" width="120" height="168"/></clipPath></defs><rect x="60" y="238" width="180" height="6" fill="#0f2a4a" opacity=".25"/><rect x="128" y="0" width="44" height="38" fill="#14202e"/><rect x="132" y="4" width="36" height="30" fill="#4d5a66"/><rect x="132" y="4" width="36" height="4" fill="#6b7a88"/><rect x="144" y="34" width="12" height="26" fill="#14202e"/><rect x="146" y="34" width="8" height="26" fill="#8d99a6"/><rect x="72" y="40" width="156" height="24" fill="#14202e"/><rect x="76" y="44" width="148" height="16" fill="#8d99a6"/><rect x="76" y="44" width="148" height="4" fill="#aab5c0"/><rect x="228" y="72" width="17" height="84" fill="#14202e"/><rect x="232" y="76" width="9" height="76" fill="#8d99a6"/><rect x="82" y="56" width="136" height="176" fill="#14202e"/><rect x="86" y="52" width="128" height="184" fill="#14202e"/><rect x="86" y="60" width="128" height="168" fill="#dff0f8"/><rect x="90" y="56" width="120" height="176" fill="#dff0f8"/><g clip-path="url(#vc)"><rect id="liq" x="86" y="84" width="128" height="150" fill="#e0704a"/><rect x="86" y="204" width="128" height="30" fill="#000" opacity=".12"/><g id="bubs"></g><g id="cells"></g><rect id="foam" x="86" y="84" width="128" height="0" fill="#f4fbff"/><g id="foamd"></g></g><rect x="148" y="60" width="4" height="146" fill="#14202e"/><rect id="b1" x="120" y="202" width="60" height="9" fill="#aab5c0" stroke="#14202e" stroke-width="3"/><rect id="b2" x="126" y="184" width="48" height="8" fill="#aab5c0" stroke="#14202e" stroke-width="3"/><rect x="94" y="66" width="6" height="150" fill="#fff" opacity=".5"/></svg>';
 b.appendChild(art);
 var cells=art.querySelector('#cells'),bubs=art.querySelector('#bubs'),foam=art.querySelector('#foam'),fd=art.querySelector('#foamd'),i,cl=[],bb=[],fdots=[];
 for(i=0;i<30;i++){var c=document.createElementNS(NS,'rect');c.setAttribute('width',4);c.setAttribute('height',4);cells.appendChild(c);cl.push({e:c,x:98+Math.random()*104,y:100+Math.random()*120,p:Math.random()*6})}
 for(i=0;i<14;i++){var u=document.createElementNS(NS,'rect');var bs=4+Math.round(Math.random()*2)*2;u.setAttribute('width',bs);u.setAttribute('height',bs);u.setAttribute('fill','none');u.setAttribute('stroke','#fff');u.setAttribute('stroke-width','2');bubs.appendChild(u);bb.push({e:u,x:110+Math.random()*80,y:230*Math.random()+60,v:30+Math.random()*30})}
 for(i=0;i<16;i++){var q=document.createElementNS(NS,'rect');q.setAttribute('width',6);q.setAttribute('height',6);q.setAttribute('fill','#c9e3f2');fd.appendChild(q);fdots.push(q)}
 var mission=el('div','mission','<b>ماموریت:</b> سلول‌ها رو تو ۴۵ ثانیه از ۸ تا به <b>۸۵ بالا</b> برسون. وقتی بزرگ می‌شن خوراک و هوا بیشتر می‌خوان. اما هوای زیاد کف می‌کنه!');b.appendChild(mission);
 function mt(lbl,col){var r=el('div','mt','<span></span><div class="bar"><i style="background:'+col+'"></i></div><b></b>');r.querySelector('span').textContent=lbl;b.appendChild(r);return {bar:r.querySelector('i'),v:r.querySelector('b'),r:r}}
 var mN=mt('سلول‌ها','#3fbf6c'),mG=mt('گلوکز','#f0a63a'),mO=mt('اکسیژن','#5a9bf0'),mF=mt('کف','#8a97a6');
 var ar=el('div','airr','<span>هوا</span><input id="brA" type="range" min="0" max="100" value="40" aria-label="شدت هوادهی"><b></b>');b.appendChild(ar);
 var sl=ar.querySelector('input'),slv=ar.querySelector('b');
 sl.addEventListener('input',function(){S.A=+sl.value;slv.textContent=nf0(S.A)});slv.textContent=nf0(S.A);
 var bt=el('div','btns');var bF=el('button','btn go');bF.type='button';bF.textContent='خوراک (گلوکز)';var bA=el('button','btn alt');bA.type='button';bA.textContent='ضد کف';bt.appendChild(bF);bt.appendChild(bA);b.appendChild(bt);
 var hs=hint();b.appendChild(hs.box);b.appendChild(lessonLink('bioreactor.html'));
 function banner(t,col){var e=art.querySelector('#ev');e.textContent=t;e.style.background=col||'';e.classList.add('on');S.evL=2.6}
 bF.addEventListener('click',function(){if(S.state!=='run'||S.fc>0)return;S.G=Math.min(100,S.G+8);S.fc=.18;A.beep(660,.05,'triangle')});
 bA.addEventListener('click',function(){if(S.state!=='run'||S.ac>0)return;S.F=Math.max(0,S.F-35);S.ac=.6;A.beep(420,.08,'square')});
 var EV=[['پمپ هوا افتاد! اکسیژن پایین اومد.','O',-25],['شیر محیط کشت گیر کرد! گلوکز افت کرد.','G',-20],['کف ناگهانی بالا اومد!','F',30]];
 function stars(n){return n>=85?3:(n>=65?2:(n>=40?1:0))}
 function fin(win){
  S.state='done';
  var st=win?stars(S.N):0;
  if(st>0){save.br=Math.max(save.br,st);persist(S.mist);updStars();
   showResult('<h2>'+(st===3?'کشت عالی شد!':'کشت قابل قبول بود')+'</h2><div class="stars3">'+'★'.repeat(st)+'☆'.repeat(3-st)+'</div><p>جمعیت نهایی سلول‌ها <b>'+nf0(S.N)+'</b> از ۱۰۰ شد و '+fa(S.over)+' بار کف سرریز کرد. مدیریت خوراک و هوا باهم، قلب کشت دسته‌ای با خوراک‌دهی (fed-batch) هست.</p>',[{t:'دوباره',cls:'alt',f:reset},{t:'بازگشت به اتاق',f:closeBench}])}
  else showResult('<h2>کشت خراب شد</h2><p>جمعیت سلول‌ها به '+nf0(Math.max(0,S.N))+' رسید. نباید گلوکز یا اکسیژن تموم بشه و کف هم نباید سرریز کنه. دوباره امتحان کن.</p>',[{t:'دوباره',cls:'alt',f:reset},{t:'بازگشت به اتاق',f:closeBench}]);
 }
 function reset(){S.N=8;S.G=55;S.O=60;S.F=0;S.t=0;S.evT=8;S.evL=0;S.over=0;S.fc=0;S.ac=0;S.state='run'}
 function intro(){showResult('<h2>خوراک‌دهی دسته‌ای</h2><p>سه تا کنترل داری: <b>خوراک</b> برای گلوکز، <b>اسلایدر هوا</b> برای اکسیژن و <b>ضد کف</b>. هوای بالای ۵۵ کف می‌سازه. گلوکزِ بالای ۸۵ هم باعث می‌شه سلول‌ها بد رشد کنن.</p>',[{t:'شروع',cls:'go',f:reset},{t:'بازگشت به اتاق',cls:'alt',f:closeBench}])}
 function tick(dt){
  var pfac=S.t<6?.25:(S.t<30?1:.45);
  if(S.state==='run'){
   S.t+=dt;S.fc=Math.max(0,S.fc-dt);S.ac=Math.max(0,S.ac-dt);
   var gr=Math.min(clamp(S.G/20,0,1),clamp(S.O/30,0,1));if(S.G>85)gr*=.5;
   S.N+=S.N*.10*pfac*gr*(1-S.N/115)*dt;
   S.G=clamp(S.G-.03*S.N*dt,0,100);
   S.O=clamp(S.O+((S.A/100)*14*(1-S.O/100)-.055*S.N)*dt,0,100);
   S.F=clamp(S.F+(Math.max(0,S.A-55)*.09*(.5+S.N/100)-.6)*dt,0,100);
   if(S.G<=0)S.N-=5*dt;if(S.O<=3)S.N-=5*dt;
   if(S.F>=100){S.N-=25;S.F=40;S.over++;banner('کف سرریز کرد! ۲۵ تا سلول از دست رفت.','#c4443a');A.beep(110,.3,'sawtooth')}
   S.evT-=dt;if(S.evT<=0){var e=EV[Math.floor(Math.random()*EV.length)];S[e[1]]=clamp(S[e[1]]+e[2],0,100);banner(e[0],'#c4443a');A.beep(200,.15,'sawtooth');S.evT=7+Math.random()*3}
   if(S.evL>0){S.evL-=dt;if(S.evL<=0)art.querySelector('#ev').classList.remove('on')}
   S.bt=(S.bt||0)+dt;
   if(S.N<=2)fin(false);else if(S.t>=DUR)fin(true);
   var msg,cls='';
   if(S.G<20){msg='گلوکز داره تموم می‌شه! خوراک بده.';cls='bad'}else if(S.G>85){msg='گلوکز زیادیه و سلول‌ها بد رشد می‌کنن.';cls='warn'}
   else if(S.O<30){msg='اکسیژن کمه! هوا رو بیشتر کن.';cls='bad'}else if(S.F>70){msg='کف داره سرریز می‌کنه! ضد کف بزن یا هوا رو کم کن.';cls='bad'}
   else if(S.A>75){msg='هوا زیاده و کف می‌سازه.';cls='warn'}else{msg=S.t<6?'مرحلهٔ تطبیق: سلول‌ها آروم رشد می‌کنن.':(S.t>30?'فاز ایستایی: رشد کند شده.':'عالیه. دوام بیار.');cls='good'}
   hs.set(cls,msg);
  } else if(S.state==='ready'){S.state='intro';intro();hs.set('','آماده‌ای؟')}
  mN.bar.style.width=Math.round(clamp(S.N,0,100))+'%';mN.v.textContent=nf0(S.N);
  mG.bar.style.width=Math.round(S.G)+'%';mG.v.textContent=nf0(S.G);mG.bar.style.background=(S.G<20||S.G>85)?'#c4443a':'#f0a63a';
  mO.bar.style.width=Math.round(S.O)+'%';mO.v.textContent=nf0(S.O);mO.bar.style.background=S.O<30?'#c4443a':'#5a9bf0';
  mF.bar.style.width=Math.round(S.F)+'%';mF.v.textContent=nf0(S.F);mF.bar.style.background=S.F>70?'#c4443a':'#8a97a6';
  bF.disabled=S.state!=='run'||S.fc>0;bA.disabled=S.state!=='run'||S.ac>0;
  S.t0+=dt;var hp=S.O>=30&&S.G>=20;
  art.querySelector('#liq').setAttribute('fill',hp?'#e0704a':'#9a6a5a');
  var fh=Math.round(S.F/100*24/4)*4;foam.setAttribute('y',84-fh);foam.setAttribute('height',fh);
  fdots.forEach(function(q,k){q.setAttribute('opacity',fh>0?1:0);q.setAttribute('x',88+k*8);q.setAttribute('y',84-fh-((k*7)%3)*4)});
  var sp=.4+S.A/100*1.2;
  var w1=Math.round((16+44*Math.abs(Math.cos(S.t0*9*sp)))/4)*4;art.querySelector('#b1').setAttribute('width',w1);art.querySelector('#b1').setAttribute('x',150-w1/2);
  var w2=Math.round((12+36*Math.abs(Math.sin(S.t0*9*sp)))/4)*4;art.querySelector('#b2').setAttribute('width',w2);art.querySelector('#b2').setAttribute('x',150-w2/2);
  var nc=Math.round(Math.max(3,S.N/100*cl.length));
  cl.forEach(function(c,k){c.p+=dt*2;c.e.setAttribute('opacity',k<nc?'.95':'0');c.e.setAttribute('x',Math.round((c.x+Math.sin(c.p)*6)/2)*2);c.e.setAttribute('y',Math.round((c.y+Math.cos(c.p*1.3)*6)/2)*2);c.e.setAttribute('fill',hp?'#fff6d6':'#8b7a6a')});
  var nb=Math.round(S.A/100*bb.length);
  bb.forEach(function(u,k){if(k<nb){u.y-=u.v*dt;if(u.y<86-(S.F>5?0:0)){u.y=226;u.x=110+Math.random()*80}u.e.setAttribute('x',Math.round(u.x/2)*2);u.e.setAttribute('y',Math.round(u.y/2)*2);u.e.setAttribute('opacity','1')}else u.e.setAttribute('opacity','0')});
 }
 return {tick:tick,dbg:function(){return S}};
}
LD.dev.br=bioreactor;

})();
