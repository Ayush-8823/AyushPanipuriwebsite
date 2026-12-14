var bv=document.getElementById('bgv');bv.muted=true;bv.play&&bv.play().catch(function(){});
var $=function(i){return document.getElementById(i)};
$('bg').onclick=function(){$('nv').classList.toggle('open')};
document.querySelectorAll('nav a').forEach(function(a){a.onclick=function(){$('nv').classList.remove('open')}});
var sl=$('sl'),n=sl.children.length,dt=$('dt');
for(var i=0;i<n;i++){dt.appendChild(document.createElement('b'))}
function upd(){var w=sl.children[0].offsetWidth+16,k=Math.round(sl.scrollLeft/w);[].forEach.call(dt.children,function(d,j){d.className=j===k?'on':''})}
sl.addEventListener('scroll',upd);upd();
var rate=0,mood='',S=$('st').children;
[].forEach.call($('sm').children,function(m){m.onclick=function(){mood=m.textContent;[].forEach.call($('sm').children,function(x){x.className=x===m?'on':''})}});
[].forEach.call(S,function(s,i){s.onclick=function(){rate=i+1;[].forEach.call(S,function(x,j){x.className=j<rate?'on':''})}});
(function(){
var LS=function(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},SS=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
var AL='ABCDEFGHJKMNPQRSTUVWXYZ23456789',IDR=/^[A-Z]{2,8}[0-9]{4}$/;
function mkId(name,mob){var w=String(name||'').trim().split(/\s+/)[0].toUpperCase().replace(/[^A-Z]/g,'').slice(0,6);if(w.length<2)w='CUST';return w+mob.slice(-4)}
function chk(id,n){var h=7;(id+':'+n).split('').forEach(function(c){h=(h*31+c.charCodeAt(0))%9973});return h%100}
function codeFor(id,n){return String(n).padStart(3,'0')+String(chk(id,n)).padStart(2,'0')}
function parseCode(id,c){c=(c||'').replace(/\D/g,'');if(c.length!==5)return null;var n=+c.slice(0,3);return n<=50&&+c.slice(3)===chk(id,n)?n:null}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function clean(s){return String(s||'').replace(/[|<>]/g,'').trim().slice(0,30)}
var li=document.querySelector('.llogo');if(li)$('ll').src=li.src;
/* customer card */
var card=LS('ap_card',null),cells=[];
for(var i=1;i<=50;i++){var sp=document.createElement('span');sp.textContent=i===50?'🎁':i;$('lg').appendChild(sp);cells.push(sp)}
function drawCard(){
  $('cnew').hidden=!!card;$('cview').hidden=!card;if(!card)return;
  $('cid').textContent=card.id;$('cnm').textContent=card.name;
  $('cs').hidden=!card.mob;
  if(card.mob){var msg='Namaste '+card.name+'! Ayush Panipuri and Chaat Corner loyalty card mein aapka swagat hai.\nAapki Card ID: '+card.id+'\nHar din dukan par apna QR dikhayein. 50 din ke baad free unlimited pani puri!';
    $('cwa').href='https://wa.me/91'+card.mob+'?text='+encodeURIComponent(msg);
    $('csm').href='sms:+91'+card.mob+'?body='+encodeURIComponent(msg);
    $('cshop').href='https://wa.me/918081177892?text='+encodeURIComponent('Namaste, mera naam '+card.name+' hai. Mobile: '+card.mob+'. Meri loyalty Card ID: '+card.id)}
  try{var q=qrcode(0,'M');q.addData('APLC|'+card.id+'|'+card.name+'|'+(card.mob||''));q.make();$('cq').src=q.createDataURL(5,6)}catch(e){$('cq').removeAttribute('src')}
  cells.forEach(function(c,j){c.classList.toggle('on',j<card.days)});
  $('lc').textContent=card.days;$('lp').style.width=card.days*2+'%';
  $('lm').textContent=card.days>=50?'🎉 Badhai ho! 50 din poore hue. Ab free unlimited pani puri aapke liye!':'Abhi '+(50-card.days)+' din baaki.';
}
$('cb').onclick=function(){var nm=clean($('cn').value),mob=$('cp').value.replace(/\D/g,'');if(!nm){$('xm').textContent='Pehle apna naam likhein.';return}if(!/^[6-9][0-9]{9}$/.test(mob)){$('xm').textContent='10 ank ka sahi mobile number daalein.';return}card={id:mkId(nm,mob),name:nm,mob:mob,days:0};SS('ap_card',card);$('xm').textContent='';drawCard()};
$('xb').onclick=function(){var id=$('xi').value.toUpperCase().trim(),n=parseCode(id,$('xk').value);if(!IDR.test(id)){$('xm').textContent='ID galat hai.';return}if(n===null){$('xm').textContent='Code galat hai. Dukandar se code lein.';return}card={id:id,name:clean($('xn').value)||'Customer',days:n};SS('ap_card',card);$('xm').textContent='';drawCard()};
$('ckb').onclick=function(){var n=parseCode(card.id,$('ck').value);if(n===null){$('cm').textContent='Code galat hai.';return}card.days=n;SS('ap_card',card);$('ck').value='';$('cm').textContent='Din update ho gaya: '+n+'/50';drawCard()};
drawCard();
/* owner ledger */
var led=LS('ap_ledger',{}),dbc=null;
function sync(id,e){if(dbc)dbc.doc(id).set({name:e.name,days:e.days,last:e.last,mob:e.mob||''}).catch(function(){})}
(async function(){try{if(!window.claude)return;var db=await claude.use('db');if(!db)return;dbc=db.collection('loyalty');var s=await dbc.get();s.docs.forEach(function(d){var v=d.data()||{},l=led[d.id];if(!l||(+v.days||0)>l.days)led[d.id]={name:clean(v.name)||'Customer',days:+v.days||0,last:String(v.last||''),mob:String(v.mob||'')}});SS('ap_ledger',led);listDraw()}catch(e){}})();
function listDraw(){
  var ids=Object.keys(led).sort(function(a,b){return led[b].days-led[a].days}),box=$('lst');
  $('lt').textContent=ids.length;box.textContent='';
  ids.slice(0,40).forEach(function(id){var e=led[id],d=document.createElement('div');d.className='rev';var b=document.createElement('b');b.textContent='Din '+e.days+'/50 ';d.appendChild(b);d.appendChild(document.createTextNode(e.name+' · '+id+' · '+(e.mob?e.mob+' · ':'')+e.last));box.appendChild(d)});
}
function res(cls,t,d,code){var r=$('res');r.hidden=false;r.className='res '+cls;$('rt').textContent=t;$('rd').textContent=d;$('rcd').textContent=code||'';$('rh').textContent=code?'Customer ko ye code dein (uske card mein daalne ke liye)':''}
function stamp(id,name,mob){
  id=String(id||'').toUpperCase().trim();
  if(!IDR.test(id)){res('bad','ID galat hai','Card ID dobara check karein.','');return}
  var e=led[id]||{name:name||'Customer',days:0,last:''};if(name)e.name=name;if(mob)e.mob=mob;
  if(e.last===today()){res('warn',e.name+' ('+id+')','Aaj ka din pehle hi lag chuka hai. Abhi Din '+e.days+'/50.',codeFor(id,e.days));return}
  if(e.days>=50){res('ok',e.name+' ('+id+')','50 din poore ho chuke hain! Reward: free unlimited pani puri.',codeFor(id,50));return}
  e.days++;e.last=today();led[id]=e;SS('ap_ledger',led);sync(id,e);listDraw();
  res('ok',e.name+' ('+id+')','Din '+e.days+'/50 lag gaya ✅'+(e.days===50?' 🎉 50 din poore! Ab free unlimited pani puri.':''),codeFor(id,e.days));
}
function handle(t){var p=String(t).split('|');if(p[0]!=='APLC'||p.length<3)return false;stamp(p[1],clean(p[2]),clean(p[3]).replace(/\D/g,'').slice(-10));return true}
var stream=null,raf=0,cv=document.createElement('canvas');
function stopCam(){if(raf)cancelAnimationFrame(raf);raf=0;if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}$('sv').hidden=true}
function decode(src,w,h){cv.width=w;cv.height=h;var x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(src,0,0,w,h);var d=x.getImageData(0,0,w,h);return window.jsQR?jsQR(d.data,w,h):null}
function tick(){var v=$('sv');if(!stream)return;if(v.readyState>=2&&v.videoWidth){var r=decode(v,v.videoWidth,v.videoHeight);if(r&&handle(r.data)){stopCam();return}}raf=requestAnimationFrame(tick)}
$('sc').onclick=async function(){
  if(stream){stopCam();return}
  try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});var v=$('sv');v.srcObject=stream;v.hidden=false;await v.play();tick()}
  catch(e){stopCam();res('bad','Camera nahi khuli','Photo se scan karein ya Card ID haath se daalein.','')}
};
$('sf').onchange=function(e){var f=e.target.files[0];if(!f)return;var im=new Image();im.onload=function(){var s=Math.min(1,1000/Math.max(im.width,im.height)),r=decode(im,Math.round(im.width*s),Math.round(im.height*s));URL.revokeObjectURL(im.src);if(!r||!handle(r.data))res('bad','QR nahi mila','Saaf photo dobara lein.','')};im.onerror=function(){res('bad','Photo khul nahi payi','','')};im.src=URL.createObjectURL(f);e.target.value=''};
$('mb').onclick=function(){stamp($('mi').value,'');$('mi').value=''};
$('lcp').onclick=function(){var t=Object.keys(led).map(function(id){var e=led[id];return id+','+e.name+','+(e.mob||'')+','+e.days+','+e.last}).join('\n');
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText('ID,Naam,Mobile,Din,Last\n'+t).then(function(){$('lcm').textContent='Copy ho gaya.'},function(){$('lcm').textContent='Copy nahi hua.'})}else{$('lcm').textContent='Copy nahi hua.'}};
/* owner lock */
var PH='8e657cff04fe07a413022c19fb91c65819154ef6ea03f4fbdf9a62d9d4f27537',SALT='ayush-panipuri-chaat-corner',tries=0,until=0;
function hex(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')}
async function hashPw(pw){var k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);var b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(SALT),iterations:200000,hash:'SHA-256'},k,256);return hex(b)}
function setLock(open){$('slock').hidden=open;$('sbody').hidden=!open;if(!open){stopCam();$('res').hidden=true}}
$('sgo').onclick=async function(){
  var now=Date.now();
  if(now<until){$('smsg').textContent='Thoda ruk kar dobara koshish karein ('+Math.ceil((until-now)/1000)+' sec).';return}
  try{
    if(!(window.crypto&&crypto.subtle))throw new Error('nosubtle');
    var h=await hashPw($('spw').value);
    if(h===PH){tries=0;$('spw').value='';$('smsg').textContent='';try{sessionStorage.setItem('ap_owner','1')}catch(e){}setLock(true)}
    else{tries++;$('smsg').textContent='Password galat hai.';if(tries>=3)until=Date.now()+15000*(tries-2)}
  }catch(e){$('smsg').textContent='Ye link secure nahi hai. https link par kholein.'}
};
$('spw').onkeydown=function(e){if(e.key==='Enter')$('sgo').click()};
$('slk').onclick=function(){try{sessionStorage.removeItem('ap_owner')}catch(e){}setLock(false)};
try{if(sessionStorage.getItem('ap_owner')==='1')setLock(true)}catch(e){}
listDraw();
})();
$('rs').onclick=function(){
  var nm=$('rn').value.trim()||'Guest',cm=$('rc').value.trim();
  if(!rate){$('rm').textContent='Pehle stars chunein.';return}
  var d=document.createElement('div');d.className='rev';
  var b=document.createElement('b');b.textContent='★'.repeat(rate)+' '+mood+' ';
  d.appendChild(b);d.appendChild(document.createTextNode(nm+(cm?': '+cm:'')));
  $('rl').prepend(d);
  var msg='Rating: '+rate+'/5 '+encodeURIComponent(mood)+'%0AName: '+encodeURIComponent(nm)+'%0A'+encodeURIComponent(cm);
  $('rm').innerHTML='Shukriya! <a style="color:var(--g)" target="_blank" rel="noopener" href="https://wa.me/918081177892?text='+msg+'">Ise WhatsApp par bhi bhejein</a>';
  $('rn').value='';$('rc').value='';
};
