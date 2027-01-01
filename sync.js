(function(){
function ls(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function lw(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var TK='labdoor-token-v1',UK='labdoor-user-v1',last='';
function api(m,p,b){if(!window.LD_API)return Promise.reject(new Error('سرور وصل نشده'));var h={'content-type':'application/json'},t=localStorage.getItem(TK);if(t)h.authorization='Bearer '+t;
 var ac=window.AbortController?new AbortController():null,tm=ac?setTimeout(function(){ac.abort()},25000):0;return fetch(window.LD_API+p,{method:m,headers:h,body:b?JSON.stringify(b):undefined,signal:ac?ac.signal:undefined}).then(function(r){clearTimeout(tm);return r},function(e){clearTimeout(tm);throw e}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||'خطا');return j})},function(){throw new Error('به سرور وصل نشد')})}
function collect(){return {save:ls('labdoor-game-v1',{}),log:ls('labdoor-log-v1',[]),rescue:ls('labdoor-rescue-v1',{}),proto:ls('labdoor-proto-v1',{}),notes:ls('labdoor-notes-v1',{}),name:localStorage.getItem('labdoor-name-v1')?ls('labdoor-name-v1',''):'',char:ls('labdoor-char-v2',null)}}
function mx(a,b){var o={},k;a=a||{};b=b||{};for(k in a)o[k]=a[k];for(k in b)o[k]=Math.max(+o[k]||0,+b[k]||0);return o}
function merge(a,b){b=b||{};var seen={},L=[];(a.log||[]).concat(b.log||[]).forEach(function(l){var k=l.t+'|'+l.d;if(!seen[k]){seen[k]=1;L.push(l)}});L.sort(function(x,y){return x.t-y.t});
 var n={};for(var k in (b.notes||{}))n[k]=b.notes[k];for(k in (a.notes||{}))if(a.notes[k])n[k]=a.notes[k];
 return {save:mx(a.save,b.save),log:L.slice(-400),rescue:mx(a.rescue,b.rescue),proto:mx(a.proto,b.proto),notes:n,name:a.name||b.name||'',char:a.char||b.char||null}}
function apply(m){lw('labdoor-game-v1',m.save);lw('labdoor-log-v1',m.log);lw('labdoor-rescue-v1',m.rescue);lw('labdoor-proto-v1',m.proto||{});lw('labdoor-notes-v1',m.notes);if(m.name)lw('labdoor-name-v1',m.name);if(m.char&&!localStorage.getItem('labdoor-char-v2'))lw('labdoor-char-v2',m.char)}
function sync(){if(!localStorage.getItem(TK))return Promise.resolve();
 return api('GET','/progress').catch(function(){return new Promise(function(r){setTimeout(r,1500)}).then(function(){return api('GET','/progress')})}).then(function(r){var l=collect(),m=merge(l,r.data),changed=JSON.stringify(m.save)!==JSON.stringify(l.save);apply(m);last=JSON.stringify(m);
  var p=api('PUT','/progress',{data:m});
  if(changed&&/game\.html/.test(location.pathname)&&!sessionStorage.getItem('ld-rl')){try{sessionStorage.setItem('ld-rl','1')}catch(e){}p.then(function(){location.reload()})}
  return p}).then(function(){})}
function push(){if(!localStorage.getItem(TK)||!window.LD_API)return;var s=JSON.stringify(collect());if(s===last)return;last=s;api('PUT','/progress',{data:collect()}).catch(function(){last=''})}
window.LDSync={api:api,sync:sync,user:function(){return localStorage.getItem(TK)?ls(UK,{username:'?'}):null},
 auth:function(p,b){return api('POST',p,b).then(function(r){localStorage.setItem(TK,r.token);lw(UK,r.user);window.LDSync.syncErr=false;return sync().catch(function(){window.LDSync.syncErr=true})})},
 logout:function(){localStorage.removeItem(TK);localStorage.removeItem(UK)}};
function badge(){var u=window.LDSync.user(),a=document.getElementById('acct'),t=document.getElementById('acctT');if(a&&t){if(u){t.textContent=u.name||u.username;a.className=(a.className.replace(/\\bon\\b/g,'')+' on').trim()}else{t.textContent='ورود یا ثبت‌نام';a.className=a.className.replace(/\\bon\\b/g,'').trim()}}}
window.LDSync.badge=badge;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',badge);else badge();
if(window.LD_API&&localStorage.getItem(TK)){sync().catch(function(){});setInterval(push,20000);window.addEventListener('pagehide',push);document.addEventListener('visibilitychange',function(){if(document.hidden)push()})}
})();
