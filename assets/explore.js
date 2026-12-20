(function(){
const q=s=>document.querySelector(s),qa=s=>Array.from(document.querySelectorAll(s));
// service finder
const fd=q('.fd');
if(fd){
  const os=qa('.fd .o'),rs=qa('.fd .rp');
  os.forEach((o,i)=>o.addEventListener('click',()=>{
    os.forEach((x,j)=>x.setAttribute('aria-pressed',String(j===i)));
    rs.forEach((r,j)=>{r.hidden=j!==i});
  }));
}
// industry explorer
const ix=q('.ix');
if(ix){
  ix.classList.add('js');
  const tabs=qa('.tabs a'),pans=qa('.pn2');
  const show=function(id,focus){
    const p=pans.find(function(x){return x.id===id})||pans[0];
    pans.forEach(function(x){x.hidden=x!==p});
    tabs.forEach(function(t){
      const on=t.getAttribute('href')==='#'+p.id;
      t.setAttribute('aria-selected',String(on));
      t.tabIndex=on?0:-1;
      if(on&&focus)t.focus();
    });
    return p;
  };
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(e){
      e.preventDefault();
      const id=t.getAttribute('href').slice(1);
      show(id);
      try{history.replaceState(null,'','#'+id)}catch(err){}
    });
    t.addEventListener('keydown',function(e){
      let n=-1;
      if(e.key==='ArrowDown'||e.key==='ArrowRight')n=(i+1)%tabs.length;
      if(e.key==='ArrowUp'||e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;
      if(n<0)return;
      e.preventDefault();
      show(tabs[n].getAttribute('href').slice(1),true);
    });
  });
  const h=location.hash.slice(1);
  const hit=pans.some(function(x){return x.id===h});
  show(h);
  if(hit)setTimeout(function(){ix.scrollIntoView()},60);
  addEventListener('hashchange',function(){
    const id=location.hash.slice(1);
    if(pans.some(function(x){return x.id===id}))show(id);
  });
}
})();
