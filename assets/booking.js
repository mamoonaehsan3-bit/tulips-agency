(function(){
var root=document.getElementById('bk');
if(!root)return;
// Placeholder availability: Mon-Fri, 9:00-17:00 Eastern, 30-minute calls, 24h notice, 60 days ahead.
var Z='America/New_York',SH=9,EH=17,STEP=30,LEAD=864e5,SPAN=60*864e5,DOW=[1,2,3,4,5];
var TITLE='Free AI strategy call with Tulips';
var localZone='';
try{localZone=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
function parts(ts,zone){
  var f=new Intl.DateTimeFormat('en-US',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}),p={};
  f.formatToParts(new Date(ts)).forEach(function(x){p[x.type]=+x.value});
  return p;
}
function off(ts,zone){var t=Math.floor(ts/1000)*1000,p=parts(t,zone);return Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute,p.second)-t}
function zoned(y,m,d,h,mi){var g=Date.UTC(y,m,d,h,mi),u=g-off(g,Z);return g-off(u,Z)}
function slotsFor(y,m,d){
  var out=[];
  if(DOW.indexOf(new Date(Date.UTC(y,m,d)).getUTCDay())<0)return out;
  var now=Date.now();
  for(var mins=SH*60;mins<EH*60;mins+=STEP){
    var u=zoned(y,m,d,Math.floor(mins/60),mins%60);
    if(u>=now+LEAD&&u<=now+SPAN)out.push(u);
  }
  return out;
}
function tLocal(u){return new Date(u).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})}
function tZone(u){return new Date(u).toLocaleTimeString('en-US',{timeZone:Z,hour:'numeric',minute:'2-digit'})}
function dLocal(u){return new Date(u).toLocaleDateString([], {weekday:'long',month:'long',day:'numeric'})}
function dKey(y,m,d){return y+'-'+m+'-'+d}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
var tp=parts(Date.now(),Z);
var view={y:tp.year,m:tp.month-1},first={y:tp.year,m:tp.month-1};
var sel=null,slot=null,mode='slots';
var calBox=root.querySelector('.bk-cal'),side=root.querySelector('.bk-side');

function monthHasAny(y,m){
  var n=new Date(Date.UTC(y,m+1,0)).getUTCDate();
  for(var d=1;d<=n;d++)if(slotsFor(y,m,d).length)return true;
  return false;
}
function firstAvailable(){
  var y=view.y,m=view.m;
  for(var k=0;k<4;k++){
    var n=new Date(Date.UTC(y,m+1,0)).getUTCDate();
    for(var d=1;d<=n;d++)if(slotsFor(y,m,d).length)return {y:y,m:m,d:d};
    m++;if(m>11){m=0;y++}
  }
  return null;
}
function drawCal(focusSel){
  calBox.textContent='';
  var h=el('div','bk-h'),prev=el('button','bk-nav','‹'),next=el('button','bk-nav','›');
  prev.type='button';next.type='button';
  prev.setAttribute('aria-label','Previous month');next.setAttribute('aria-label','Next month');
  prev.disabled=(view.y===first.y&&view.m===first.m);
  next.disabled=!monthHasAny(view.m===11?view.y+1:view.y,(view.m+1)%12);
  prev.onclick=function(){view.m--;if(view.m<0){view.m=11;view.y--}drawCal()};
  next.onclick=function(){view.m++;if(view.m>11){view.m=0;view.y++}drawCal()};
  var title=el('b','bk-t',new Date(Date.UTC(view.y,view.m,1)).toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'}));
  title.setAttribute('aria-live','polite');
  h.appendChild(prev);h.appendChild(title);h.appendChild(next);calBox.appendChild(h);
  var w=el('div','bk-w');
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(function(x){var s=el('span',null,x);s.setAttribute('aria-hidden','true');w.appendChild(s)});
  calBox.appendChild(w);
  var g=el('div','bk-g'),lead=new Date(Date.UTC(view.y,view.m,1)).getUTCDay(),n=new Date(Date.UTC(view.y,view.m+1,0)).getUTCDate();
  for(var i=0;i<lead;i++)g.appendChild(el('span','bk-e'));
  for(var d=1;d<=n;d++){
    (function(d){
      var b=el('button','bk-d',String(d)),ok=slotsFor(view.y,view.m,d).length>0;
      b.type='button';b.disabled=!ok;
      b.setAttribute('aria-label',new Date(Date.UTC(view.y,view.m,d)).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'})+(ok?'':', unavailable'));
      if(sel&&sel.y===view.y&&sel.m===view.m&&sel.d===d){b.classList.add('on');b.setAttribute('aria-pressed','true');b.dataset.sel='1'}
      if(ok)b.onclick=function(){sel={y:view.y,m:view.m,d:d};slot=null;mode='slots';drawCal(true);drawSide()};
      g.appendChild(b);
    })(d);
  }
  calBox.appendChild(g);
  var tz=el('p','bk-tz','Times shown in your time zone'+(localZone?' ('+localZone+')':'')+'. Available weekdays, 9:00 AM to 5:00 PM Eastern.');
  calBox.appendChild(tz);
  if(focusSel){var s=calBox.querySelector('[data-sel]');if(s)s.focus()}
}
function drawSide(){
  side.textContent='';
  if(!sel){side.appendChild(el('p','bk-hint','No times are open right now. Please use the contact form and we will reply.'));return}
  if(mode==='slots'){
    var ss=slotsFor(sel.y,sel.m,sel.d);
    side.appendChild(el('div','eyebrow','Step 1 of 2'));
    side.appendChild(el('h3','bk-sh',new Date(Date.UTC(sel.y,sel.m,sel.d)).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'})));
    side.appendChild(el('p','bk-hint','Choose a time for your '+STEP+'-minute call.'));
    var L=el('div','bk-sl');
    ss.forEach(function(u){
      var nd=new Date(u).getDate()!==sel.d,b=el('button','bk-s',tLocal(u)+(nd?' · '+new Date(u).toLocaleDateString([], {weekday:'short'}):''));b.type='button';
      if(slot===u)b.classList.add('on');
      b.onclick=function(){slot=u;mode='form';drawSide()};
      L.appendChild(b);
    });
    side.appendChild(L);
  }else if(mode==='form'){
    side.appendChild(el('div','eyebrow','Step 2 of 2'));
    var back=el('button','bk-back','← Change time');back.type='button';back.onclick=function(){mode='slots';drawSide()};
    side.appendChild(back);
    side.appendChild(el('h3','bk-sh',dLocal(slot)));
    side.appendChild(el('p','bk-hint',tLocal(slot)+' your time ('+tZone(slot)+' Eastern), '+STEP+' minutes'));
    var f=document.createElement('form');f.className='bk-f';
    function field(id,label,type,req,auto){
      var w=el('div','bk-fl'),l=el('label',null,label);l.htmlFor=id;
      var i=document.createElement(type==='area'?'textarea':'input');i.id=id;if(type!=='area')i.type=type;else i.rows=3;
      if(req)i.required=true;if(auto)i.autocomplete=auto;i.maxLength=type==='area'?500:120;
      w.appendChild(l);w.appendChild(i);f.appendChild(w);return i;
    }
    var n=field('bk-name','Name','text',true,'name'),e=field('bk-email','Business email','email',true,'email'),b=field('bk-biz','Business name','text',false,'organization'),t=field('bk-note','What would you like help with?','area',false);
    var go=el('button','btn p','Request this time');go.type='submit';f.appendChild(go);
    f.onsubmit=function(ev){ev.preventDefault();done({name:n.value.trim(),email:e.value.trim(),biz:b.value.trim(),note:t.value.trim()})};
    side.appendChild(f);
    n.focus();
  }
}
function z2(n){return n<10?'0'+n:''+n}
function iso(u){var d=new Date(u);return d.getUTCFullYear()+z2(d.getUTCMonth()+1)+z2(d.getUTCDate())+'T'+z2(d.getUTCHours())+z2(d.getUTCMinutes())+'00Z'}
function done(info){
  mode='done';side.textContent='';
  side.appendChild(el('div','eyebrow','Request ready'));
  side.appendChild(el('h3','bk-sh',dLocal(slot)+', '+tLocal(slot)));
  side.appendChild(el('p','bk-hint',info.name+', your requested time is '+tZone(slot)+' Eastern, '+STEP+' minutes.'));
  var note=el('p','bk-demo','Preview: this request is not sent anywhere yet. Once the Tulips backend is live, it will save to your private database and you will confirm by email.');
  side.appendChild(note);
  var row=el('div','ctas');
  var a=el('a','btn p','Add to Google Calendar');
  a.href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(TITLE)+'&dates='+iso(slot)+'/'+iso(slot+STEP*60000)+'&details='+encodeURIComponent('Free AI strategy call with Tulips AI Consultancy.');
  a.target='_blank';a.rel='noopener';row.appendChild(a);
  var c=el('button','btn','Copy details');c.type='button';
  c.onclick=function(){
    var txt=TITLE+'\n'+dLocal(slot)+', '+tLocal(slot)+' ('+(localZone||'your time')+')\n'+tZone(slot)+' Eastern';
    try{navigator.clipboard.writeText(txt).then(function(){c.textContent='Copied'},function(){c.textContent='Copy not available'})}catch(e){c.textContent='Copy not available'}
  };
  row.appendChild(c);
  var r=el('button','btn','Pick another time');r.type='button';r.onclick=function(){slot=null;mode='slots';drawSide()};row.appendChild(r);
  side.appendChild(row);
}
var fa=firstAvailable();
if(fa){sel=fa;view.y=fa.y;view.m=fa.m}
drawCal();drawSide();
})();
