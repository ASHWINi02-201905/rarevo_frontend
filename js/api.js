/* RAREVO storefront <-> backend. Loads the catalogue from the API, then starts the store (main.js). */
(function(){
  const API=window.RV_API||'';
  const TK='rv_token';
  const tok=()=>{try{return localStorage.getItem(TK)||''}catch(e){return ''}};
  window.RV={
    api:API,
    token:tok,
    setToken(t){try{t?localStorage.setItem(TK,t):localStorage.removeItem(TK)}catch(e){}},
    async call(path,opt){
      opt=opt||{};
      const h={};if(opt.body)h['Content-Type']='application/json';
      if(tok())h.Authorization='Bearer '+tok();
      let r;
      try{r=await fetch(API+'/api'+path,{method:opt.method||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined})}
      catch(e){throw new Error('Cannot reach the store server. Please try again.')}
      let j={};try{j=await r.json()}catch(e){}
      if(!r.ok){const er=new Error(j.error||'Something went wrong');er.status=r.status;throw er}
      return j;
    }
  };
  const img=p=>/^https?:/.test(p)?p:API+p;
  const boot=()=>{const l=document.querySelector('a[href="/admin/"]');if(l&&window.RV_ADMIN_URL)l.href=window.RV_ADMIN_URL;const s=document.createElement('script');s.src='js/main.js';document.body.appendChild(s)};
  RV.call('/categories').then(c=>{window.RV_CATS=c.categories}).catch(()=>{}).then(()=>RV.call('/payments/config')).then(c=>{window.RV_PAY=c.methods}).catch(()=>{window.RV_PAY=['Cash on delivery']}).then(()=>RV.call('/products')).then(r=>{
    /* same shape the storefront has always used: h handle, t title, c category, p price, m mrp, a available, i images, r aspect, d description, n new */
    window.RV_PRODUCTS=r.products.map(x=>({sid:x.id,h:x.handle,t:x.name,c:x.category,p:x.price,m:x.mrp,a:x.available?1:0,i:x.images.map(img),r:x.aspect||1,d:x.description,n:x.isNew?1:0,st:x.stock,bs:x.bestSeller?1:0,tr:x.trending?1:0}));
  }).catch(e=>{window.RV_PRODUCTS=[];window.RV_ERR=e.message}).then(boot);
})();
