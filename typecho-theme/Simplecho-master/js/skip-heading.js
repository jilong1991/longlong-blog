(function(){
  function vis(el){
    if(!el) return false;
    if(el.getAttribute('aria-hidden')==='true') return false;
    if(el.hasAttribute('disabled')) return false;
    if(el.classList && el.classList.contains('sr-only')) return false;
    return el.offsetParent !== null;
  }
  function isPost(){ return !!document.querySelector('.post-body, .post-content'); }
  function titleEl(){
    var t=document.querySelector('article.post-page h1')||document.querySelector('h1.post-title')||document.querySelector('.post-title')||document.querySelector('h1');
    return (t&&vis(t))?t:null;
  }
  function bodyEl(){
    var b=document.querySelector('.post-body, .post-content');
    return (b&&vis(b))?b:null;
  }
  function commentEl(){
    var sels=['#cbody','#textarea','#comment-form textarea','section#comments textarea','.respond textarea','.cmt-form textarea'];
    for(var i=0;i<sels.length;i++){
      var el=document.querySelector(sels[i]);
      if(el&&vis(el)) return el;
    }
    return null;
  }
  function commentBlockEl(){
    var sels=['.cmt-list','ol.comment-list','#pllb','.comment-content','section#comments','#comments'];
    for(var i=0;i<sels.length;i++){
      var el=document.querySelector(sels[i]);
      if(el&&vis(el)) return el;
    }
    return null;
  }
  function navEls(){
    var groups=[document.querySelectorAll('.nav-menu a[href]'),document.querySelectorAll('nav.navbar .navbar-nav a[href]')];
    for(var g=0;g<groups.length;g++){
      var list=groups[g],out=[];
      for(var i=0;i<list.length;i++){
        var a=list[i];
        if(vis(a)&&out.indexOf(a)===-1) out.push(a);
      }
      if(out.length>=2) return out;
    }
    return [];
  }
  function listX(){
    var out=[],i;
    if(isPost()){
      var t=titleEl(),b=bodyEl(),cb=commentBlockEl();
      if(t) out.push(t);
      if(b) out.push(b);
      if(cb) out.push(cb);
      return out;
    }
    var ts=document.querySelectorAll('.post-list-container .post-title');
    for(i=0;i<ts.length;i++){
      var el=ts[i].closest?ts[i].closest('a'):null;
      if(!el) el=ts[i];
      if(vis(el)&&out.indexOf(el)===-1) out.push(el);
    }
    return out;
  }
  function listZ(){
    var c=commentEl();
    if(isPost()){
      var out=[],nav=navEls();
      if(nav.length){
        out.push(nav[0]);
        if(c) out.push(c);
        return out;
      }
      var t=titleEl();
      if(t) out.push(t);
      if(c) out.push(c);
      return out;
    }
    return navEls();
  }
  function go(list,step,start){
    if(!list||!list.length) return;
    var cur=document.activeElement,idx=list.indexOf(cur),next;
    if(idx===-1){ next = step>0 ? (start>=0?start:list.length-1) : 0; }
    else{
      next=idx+step;
      if(next>=list.length) next=0;
      if(next<0) next=list.length-1;
    }
    var el=list[next];
    if(!el.matches('a[href],button,input,select,textarea,[tabindex]')) el.setAttribute('tabindex','-1');
    try{ el.focus({preventScroll:true}); }catch(err){ el.focus(); }
    var r=el.getBoundingClientRect(),vh=window.innerHeight||document.documentElement.clientHeight;
    if(r.top<80||r.bottom>vh-40){
      try{ el.scrollIntoView({block:'center'}); }catch(err2){ el.scrollIntoView(); }
    }
  }
  document.addEventListener('keydown',function(e){
    if(!e.altKey||e.ctrlKey||e.metaKey) return;
    var k=(e.key||'').toLowerCase();
    if(k!=='x'&&k!=='z') return;
    e.preventDefault();
    var step=e.shiftKey?-1:1;
    if(k==='x') go(listX(),step,isPost()?1:-1);
    else go(listZ(),step,isPost()?-1:0);
  },true);
})();
