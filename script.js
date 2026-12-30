var bv=document.getElementById('bgv');bv.muted=true;
function playBg(){if(bv.paused){var p=bv.play();p&&p.catch(function(){})}}
playBg();['touchstart','click'].forEach(function(ev){document.addEventListener(ev,playBg,{passive:true})});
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
var AL='ABCDEFGHJKMNPQRSTUVWXYZ23456789',IDR=/^AP[A-Z2-9]{5}$/;
function mkId(){var s='AP';for(var i=0;i<5;i++)s+=AL.charAt(Math.floor(Math.random()*AL.length));return s}
function chk(id,n){var h=7;(id+':'+n+':'+today()).split('').forEach(function(c){h=(h*31+c.charCodeAt(0))%9973});return h%100}
function codeFor(id,n){return String(n).padStart(3,'0')+String(chk(id,n)).padStart(2,'0')}
function parseCode(id,c){c=(c||'').replace(/\D/g,'');if(c.length!==5)return null;var n=+c.slice(0,3);return n<=50&&+c.slice(3)===chk(id,n)?n:null}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function clean(s){return String(s||'').replace(/[|<>]/g,'').trim().slice(0,30)}
var li=document.querySelector('.llogo');if(li)$('ll').src=li.src;
/* customer card */
var card=null,cells=[]; /* refresh par card naya ho jata hai */
for(var i=1;i<=50;i++){var sp=document.createElement('span');sp.textContent=i===50?'🎁':i;$('lg').appendChild(sp);cells.push(sp)}
function drawCard(){
  $('cnew').hidden=!!card;$('cview').hidden=!card;if(!card)return;
  $('cid').textContent=card.id;$('cnm').textContent=card.name;
  try{var q=qrcode(0,'M');q.addData('APLC|'+card.id+'|'+card.name);q.make();$('cq').src=q.createDataURL(5,6)}catch(e){$('cq').removeAttribute('src')}
  cells.forEach(function(c,j){c.classList.toggle('on',j<card.days)});
  $('lc').textContent=card.days;$('lp').style.width=card.days*2+'%';
  $('lm').textContent=card.days>=50?'🎉 Congratulations! 50 days complete. Free unlimited pani puri for you!':(50-card.days)+' days left.';
}
$('cb').onclick=function(){var nm=clean($('cn').value);if(!nm){$('xm').textContent='Please enter your name.';return}var mob=$('cmob').value.trim();if(!/^[6-9]\d{9}$/.test(mob)){$('xm').textContent='Please enter a valid 10-digit mobile number.';return}card={id:mkId(),name:nm,mob:mob,days:0};$('xm').textContent='';drawCard()};
$('xb').onclick=function(){var id=$('xi').value.toUpperCase().trim(),n=parseCode(id,$('xk').value);if(!IDR.test(id)){$('xm').textContent='Invalid ID.';return}if(n===null){$('xm').textContent='Invalid or expired code. Ask the shop for the code for today.';return}card={id:id,name:clean($('xn').value)||'Customer',days:n};$('xm').textContent='';drawCard()};
$('ckb').onclick=function(){var n=parseCode(card.id,$('ck').value);if(n===null){$('cm').textContent='Invalid or expired code. Ask the shop for the code for today.';return}card.days=n;$('ck').value='';$('cm').textContent='Days updated: '+n+'/50';drawCard()};
/* message wale link se card kholna */
var lk=/^#card-(AP[A-Z2-9]{5})$/.exec(location.hash);if(lk)card={id:lk[1],name:'Customer',days:0};
drawCard();if(lk)$('loyalty').scrollIntoView();
/* owner ledger */
var led=LS('ap_ledger',{}),dbc=null;
function sync(id,e){if(dbc)dbc.doc(id).set({name:e.name,days:e.days,last:e.last}).catch(function(){})}
(async function(){try{if(!window.claude)return;var db=await claude.use('db');if(!db)return;dbc=db.collection('loyalty');var s=await dbc.get();s.docs.forEach(function(d){var v=d.data()||{},l=led[d.id];if(!l||(+v.days||0)>l.days)led[d.id]={name:clean(v.name)||'Customer',days:+v.days||0,last:String(v.last||'')}});SS('ap_ledger',led);listDraw()}catch(e){}})();
function listDraw(){
  var ids=Object.keys(led).sort(function(a,b){return led[b].days-led[a].days}),box=$('lst');
  $('lt').textContent=ids.length;box.textContent='';
  ids.slice(0,40).forEach(function(id){var e=led[id],d=document.createElement('div');d.className='rev';var b=document.createElement('b');b.textContent='Day '+e.days+'/50 ';d.appendChild(b);d.appendChild(document.createTextNode(e.name+' · '+id+' · '+e.last));box.appendChild(d)});
}
function res(cls,t,d,code){var r=$('res');r.hidden=false;r.className='res '+cls;$('rt').textContent=t;$('rd').textContent=d;$('rcd').textContent=code||'';$('rh').textContent=code?'Give this code to the customer. It works today only.':''}
function stamp(id,name){
  id=String(id||'').toUpperCase().trim();
  if(!IDR.test(id)){res('bad','Invalid ID','Please check the Card ID again.','');return}
  var e=led[id]||{name:name||'Customer',days:0,last:''};if(name)e.name=name;
  if(e.last===today()){res('warn',e.name+' ('+id+')','Today is already counted. Now Day '+e.days+'/50.',codeFor(id,e.days));return}
  if(e.days>=50){res('ok',e.name+' ('+id+')','50 days complete! Reward: free unlimited pani puri.',codeFor(id,50));return}
  e.days++;e.last=today();led[id]=e;SS('ap_ledger',led);sync(id,e);listDraw();
  res('ok',e.name+' ('+id+')','Day '+e.days+'/50 added ✅'+(e.days===50?' 🎉 50 days complete! Free unlimited pani puri.':''),codeFor(id,e.days));
}
function handle(t){var p=String(t).split('|');if(p[0]!=='APLC'||p.length<3)return false;stamp(p[1],clean(p.slice(2).join('')));return true}
var stream=null,raf=0,cv=document.createElement('canvas');
function stopCam(){if(raf)cancelAnimationFrame(raf);raf=0;if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}$('sv').hidden=true}
function decode(src,w,h){cv.width=w;cv.height=h;var x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(src,0,0,w,h);var d=x.getImageData(0,0,w,h);return window.jsQR?jsQR(d.data,w,h):null}
function tick(){var v=$('sv');if(!stream)return;if(v.readyState>=2&&v.videoWidth){var r=decode(v,v.videoWidth,v.videoHeight);if(r&&handle(r.data)){stopCam();return}}raf=requestAnimationFrame(tick)}
/* dukandar password */
function hs(s){var h=5381;for(var i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h}
var PH=2498842746;
function unlock(){if(hs($('pw').value.trim().toUpperCase())!==PH){$('pwm').textContent='Wrong password.';return}$('pw').value='';$('pwm').textContent='';$('lock').hidden=true;$('owner').hidden=false}
$('pwb').onclick=unlock;
$('pw').onkeydown=function(e){if(e.key==='Enter')unlock()};
$('lockb').onclick=function(){stopCam();$('res').hidden=true;$('owner').hidden=true;$('lock').hidden=false};
$('sc').onclick=async function(){
  if(stream){stopCam();return}
  try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});var v=$('sv');v.srcObject=stream;v.hidden=false;await v.play();tick()}
  catch(e){stopCam();res('bad','Camera did not open','Scan from a photo or type the Card ID.','')}
};
$('sf').onchange=function(e){var f=e.target.files[0];if(!f)return;var im=new Image();im.onload=function(){var s=Math.min(1,1000/Math.max(im.width,im.height)),r=decode(im,Math.round(im.width*s),Math.round(im.height*s));URL.revokeObjectURL(im.src);if(!r||!handle(r.data))res('bad','QR not found','Take a clearer photo.','')};im.onerror=function(){res('bad','Could not open the photo','','')};im.src=URL.createObjectURL(f);e.target.value=''};
$('mb').onclick=function(){stamp($('mi').value,'');$('mi').value=''};
$('lcp').onclick=function(){var t=Object.keys(led).map(function(id){var e=led[id];return id+','+e.name+','+e.days+','+e.last}).join('\n');
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText('ID,Name,Days,Last\n'+t).then(function(){$('lcm').textContent='Copied.'},function(){$('lcm').textContent='Copy failed.'})}else{$('lcm').textContent='Copy failed.'}};
listDraw();
})();
$('rs').onclick=function(){
  var nm=$('rn').value.trim()||'Guest',cm=$('rc').value.trim();
  if(!rate){$('rm').textContent='Arre, pehle sitare to de do! ⭐';return}
  var d=document.createElement('div');d.className='rev';
  var b=document.createElement('b');b.textContent='★'.repeat(rate)+' '+mood+' ';
  d.appendChild(b);d.appendChild(document.createTextNode(nm+(cm?': '+cm:'')));
  $('rl').prepend(d);
  var msg='Rating: '+rate+'/5 '+encodeURIComponent(mood)+'%0AName: '+encodeURIComponent(nm)+'%0A'+encodeURIComponent(cm);
  $('rm').innerHTML='Dhanyavaad ji! Aapne to dil khush kar diya. 🥰 <a style="color:var(--g)" target="_blank" rel="noopener" href="https://wa.me/918081177892?text='+msg+'">WhatsApp par bhi bhej do</a>';
  $('rn').value='';$('rc').value='';
};

/* order */
(function(){
var g=function(i){return document.getElementById(i)},items=[],dlg=g('odlg');
document.querySelectorAll('#sl .item').forEach(function(m){
  var it={name:m.querySelector('h3').textContent,q:0,price:+(m.querySelector('.price').textContent.match(/\d+/)||[0])[0]},row=document.createElement('div'),pic=document.createElement('i'),nm=document.createElement('b'),sm=document.createElement('small'),info=document.createElement('div'),num=document.createElement('span');
  row.className='orow';pic.textContent=m.querySelector('.ph').textContent;nm.textContent=it.name;sm.textContent='₹'+it.price+' / plate';info.appendChild(nm);info.appendChild(sm);num.textContent='0';it.num=num;
  function btn(t,d){var b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',it.name+(d>0?' increase':' decrease'));b.onclick=function(){it.q=Math.max(0,Math.min(99,it.q+d));num.textContent=it.q;tot()};return b}
  [pic,info,btn('−',-1),num,btn('+',1)].forEach(function(e){row.appendChild(e)});g('ol').appendChild(row);items.push(it);
});
var UPI='paytmqr72non5@ptys';
function pm(){return document.querySelector('input[name=pm]:checked').value}
function payUI(){
  var u=pm()==='upi',t=sum();g('upib').hidden=!u;if(!u)return;
  g('upia').hidden=g('upg').hidden=t<200;if(t<200)return;
  var url='upi://pay?pa='+UPI+'&pn='+encodeURIComponent('Ayush Gupta')+'&am='+t+'&cu=INR&tn='+encodeURIComponent('Order payment');
  var qs=url.split('?')[1];g('upia').textContent='Other UPI app (₹'+t+')';g('upia').href=url;g('upp').href='phonepe://pay?'+qs;g('upgp').href='gpay://upi/pay?'+qs;g('upt').href='paytmmp://pay?'+qs;
}
document.querySelectorAll('input[name=pm]').forEach(function(r){r.onchange=payUI});
  g('osc').onchange=function(){var f=this.files[0],p=g('osp');if(p.dataset.u){URL.revokeObjectURL(p.dataset.u);p.dataset.u=''}if(f&&/^image\//.test(f.type)){p.dataset.u=URL.createObjectURL(f);p.src=p.dataset.u;p.hidden=false}else{p.hidden=true;p.removeAttribute('src')}};
window.apAdd=function(name){items.forEach(function(it){if(it.name===name){it.q=Math.min(99,it.q+1);it.num.textContent=it.q}});tot();dlg.showModal();setTimeout(initMap,50)};
function sum(){return items.reduce(function(a,i){return a+i.q*i.price},0)}
function tot(){var t=sum();g('ot').textContent='Total: ₹'+t+(t>0&&t<200?'  (minimum order ₹200, add ₹'+(200-t)+' more)':'');payUI()}
var C=[25.3917131,82.9010692],loc=null,km=0,map=null,pin=null,ring=null;
function dist(a,b){var r=Math.PI/180,x=Math.sin((b[0]-a[0])*r/2),y=Math.sin((b[1]-a[1])*r/2);return 12742*Math.asin(Math.sqrt(x*x+Math.cos(a[0]*r)*Math.cos(b[0]*r)*y*y))}
function setLoc(p){
  loc=p;km=dist(C,p);
  g('od').textContent=km<=5?'✅ '+km.toFixed(1)+' km: delivery available.':'❌ '+km.toFixed(1)+' km: outside 5 km, no delivery.';
  if(map){if(pin)pin.setLatLng(p);else pin=L.circleMarker(p,{radius:9,color:'#c0392b',fillOpacity:1}).addTo(map)}
}
function initMap(){
  if(!window.L||!g('map'))return;
  if(map){map.invalidateSize();return}
  map=L.map('map',{scrollWheelZoom:false}).setView(C,12);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(map);
  ring=L.circle(C,{radius:5000,color:'#3f5a1e',fillOpacity:.08,interactive:false}).addTo(map);map.fitBounds(ring.getBounds());
  map.on('click',function(e){setLoc([e.latlng.lat,e.latlng.lng])});
}
function val(i){return g(i).value.trim()}
function addr(){return [val('oa'),val('oc'),val('odi'),val('os'),val('op')].filter(Boolean).join(', ')}
function open_(u){window.open(u,'_blank','noopener')}
[g('oopen')].concat([].slice.call(document.querySelectorAll('.onow'))).forEach(function(b){b.onclick=function(){dlg.showModal();setTimeout(initMap,50)}});
g('ocl').onclick=function(){dlg.close()};
g('osm').onclick=function(){if(!val('oa')){g('oe').textContent='Please enter your address first.';return}open_('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(addr()))};
g('ogd').onclick=function(){if(!val('oa')){g('oe').textContent='Please enter your address first.';return}open_('https://www.google.com/maps/dir/?api=1&origin=Harhua+Chauraha+Varanasi&destination='+encodeURIComponent(loc?loc.join(','):addr()))};
g('og').onclick=function(){
  var no=function(){g('od').textContent=window.L?'Location not found. Tap on the map.':'Location not found.'};
  if(!navigator.geolocation){no();return}
  navigator.geolocation.getCurrentPosition(function(p){var q=[p.coords.latitude,p.coords.longitude];setLoc(q);if(map)map.setView(q,15)},no,{enableHighAccuracy:true,timeout:15000});
};
['oa','oc','odi','op'].forEach(function(i){g(i).addEventListener('change',function(){var m=g('gm');if(!m||!val('oa'))return;m.src='https://maps.google.com/maps?q='+encodeURIComponent(addr())+'&z=15&output=embed';m.hidden=false})});
g('ob').onclick=function(){
  var list=items.filter(function(i){return i.q>0}),bad=[];
  if(!list.length)bad.push('item (at least 1 plate)');
  if(!val('on'))bad.push('name');
  if(!/^(\+?91)?[6-9]\d{9}$/.test(val('om').replace(/\s/g,'')))bad.push('mobile number');
  if(!val('oa'))bad.push('address');
  if(!val('oc'))bad.push('city');
  if(!val('odi'))bad.push('district');
  if(!/^\d{6}$/.test(val('op')))bad.push('pincode');
  if((window.L&&!loc)||(loc&&km>5))bad.push('location (within 5 km)');
  if(list.length&&sum()<200){g('oe').textContent='Minimum order is ₹200. Please add items worth ₹'+(200-sum())+' more.';return}
    if(pm()==='upi'&&!g('opd').checked)bad.push('payment (tick "I have paid")');
  if(pm()==='upi'){var sf=g('osc').files[0];if(!sf)bad.push('payment screenshot (zaroori)');else if(!/^image\//.test(sf.type)||sf.size>10*1024*1024)bad.push('screenshot (sirf photo, 10 MB tak)')}
  if(bad.length){g('oe').textContent='Please check: '+bad.join(', ');return}
  var msg='*New Order*\n'+list.map(function(i){return '- '+i.name+' x '+i.q+' plate = ₹'+i.q*i.price}).join('\n')+'\n*Total: ₹'+list.reduce(function(a,i){return a+i.q*i.price},0)+'*'+'\n\n*Customer*\nName: '+val('on')+'\nMobile: '+val('om')+(val('oem')?'\nEmail: '+val('oem'):'')+'\n\n*Address*\n'+addr()+'\nAddress map: https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(addr())+(loc?'\nDistance: '+km.toFixed(1)+' km\nMap: https://www.google.com/maps?q='+loc[0].toFixed(6)+','+loc[1].toFixed(6):'\nDistance: not confirmed (check 5 km)')+'\n\n*Payment:* '+(pm()==='upi'?'UPI, paid ₹'+sum()+' (screenshot will be sent)':'Cash on delivery')+(val('ox')?'\n\nNote: '+val('ox'):'');
  var u='https://wa.me/918081177892?text='+encodeURIComponent(msg);
  g('oe').innerHTML='Press <b>Send</b> in WhatsApp. If it did not open, <a target="_blank" rel="noopener" href="'+u+'">tap here</a>.';
  open_(u);
    if(pm()==='upi'){var sf2=g('osc').files[0],b2=document.createElement('button');b2.type='button';b2.className='btn';b2.textContent='📤 Ab screenshot bhi bhejein';b2.onclick=function(){if(navigator.canShare&&navigator.canShare({files:[sf2]})){navigator.share({files:[sf2],title:'Payment screenshot'}).catch(function(){})}else{g('oe').textContent='WhatsApp chat mein 📎 dabakar apna payment screenshot bhejein.'}};g('oe').appendChild(document.createElement('br'));g('oe').appendChild(b2);g('oe').appendChild(document.createElement('br'));g('oe').appendChild(document.createTextNode('Order message ke baad WhatsApp mein screenshot bhi zaroor bhejein.'))}
};
})();

/* dark / light theme */
(function(){
var root=document.documentElement,b=document.getElementById('th'),t=null;
try{t=localStorage.getItem('ap_theme')}catch(e){}
function dark(){var a=root.getAttribute('data-theme');return a?a==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches}
function show(){b.textContent=dark()?'☀️':'🌙';b.setAttribute('aria-label',dark()?'Switch to light theme':'Switch to dark theme')}
if(t)root.setAttribute('data-theme',t);
b.onclick=function(){var n=dark()?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('ap_theme',n)}catch(e){}show()};
show();
})();

/* menu photos: file name = dish name, e.g. dahi-puri.jpg */
(function(){
document.querySelectorAll('#sl .item').forEach(function(m){
  var name=m.querySelector('h3').textContent,slug=name.toLowerCase().replace(/ /g,'-'),src=(window.PHOTOS?window.PHOTOS[slug]:slug+'.jpg'),test=new Image();
  if(!src)return;
  function put(box){if(!box)return;var i=new Image();i.src=src;i.alt=name;i.className='dish';box.textContent='';box.appendChild(i)}
  test.onload=function(){
    put(m.querySelector('.ph'));
    document.querySelectorAll('.circ div').forEach(function(d){if(name.indexOf(d.lastChild.textContent)===0)put(d.querySelector('i'))});
    document.querySelectorAll('#ol .orow').forEach(function(r){if(r.querySelector('b').textContent===name)put(r.querySelector('i'))});
  };
  test.src=src;
});
})();

/* quick add buttons, scroll reveal */
(function(){
document.querySelectorAll('#sl .item').forEach(function(m){
  var b=document.createElement('button');b.type='button';b.className='btn addb';b.textContent='+ Add to Order';
  b.onclick=function(){window.apAdd&&window.apAdd(m.querySelector('h3').textContent)};m.appendChild(b);
});
var secs=document.querySelectorAll('main>section');
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
  secs.forEach(function(s){if(s.getBoundingClientRect().top>innerHeight*.9){s.classList.add('rv');io.observe(s)}});
}
})();
