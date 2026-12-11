'use strict';
(() => {
  const $ = (selector,root=document) => root.querySelector(selector);
  const $$ = (selector,root=document) => [...root.querySelectorAll(selector)];
  const dropdowns=$$('.nav-dropdown');
  const closeTimers=new WeakMap();
  const canHover=()=>window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function clearClose(dropdown){const timer=closeTimers.get(dropdown);if(timer){clearTimeout(timer);closeTimers.delete(dropdown);}}
  function setDropdown(dropdown,open){
    if(!dropdown)return;clearClose(dropdown);dropdown.classList.toggle('is-open',open);
    const trigger=$('[data-menu-trigger]',dropdown),panel=$('.mega-panel',dropdown);
    if(trigger)trigger.setAttribute('aria-expanded',String(open));
    if(panel)panel.setAttribute('aria-hidden',String(!open));
  }
  function insideSurface(dropdown,target){
    if(!(target instanceof Node))return false;
    const panel=$('.mega-panel',dropdown);
    return dropdown.contains(target)||Boolean(panel&&panel.contains(target));
  }
  function scheduleClose(dropdown){
    clearClose(dropdown);
    closeTimers.set(dropdown,setTimeout(()=>{
      closeTimers.delete(dropdown);
      const panel=$('.mega-panel',dropdown);
      const hovered=dropdown.matches(':hover')||Boolean(panel&&panel.matches(':hover'));
      if(!hovered&&!dropdown.contains(document.activeElement))setDropdown(dropdown,false);
    },260));
  }
  dropdowns.forEach(dropdown=>{
    const trigger=$('[data-menu-trigger]',dropdown),panel=$('.mega-panel',dropdown);
    if(trigger)trigger.addEventListener('click',event=>{
      event.stopPropagation();const open=!dropdown.classList.contains('is-open');
      dropdowns.forEach(other=>{if(other!==dropdown)setDropdown(other,false);});setDropdown(dropdown,open);
    });
    dropdown.addEventListener('pointerenter',()=>{
      if(canHover()){dropdowns.forEach(other=>{if(other!==dropdown)setDropdown(other,false);});setDropdown(dropdown,true);}
    });
    dropdown.addEventListener('pointerleave',event=>{
      if(!canHover()||insideSurface(dropdown,event.relatedTarget))return;
      if(!dropdown.contains(document.activeElement))scheduleClose(dropdown);
    });
    if(panel){
      panel.addEventListener('pointerenter',()=>clearClose(dropdown));
      panel.addEventListener('pointerleave',event=>{
        if(!canHover()||insideSurface(dropdown,event.relatedTarget))return;
        if(!dropdown.contains(document.activeElement))scheduleClose(dropdown);
      });
    }
  });
  document.addEventListener('click',event=>{
    if(!$('.site-header').contains(event.target))dropdowns.forEach(dropdown=>setDropdown(dropdown,false));
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape')dropdowns.forEach(dropdown=>setDropdown(dropdown,false));
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){
      event.preventDefault();$('#catalogSearch')?.focus();
    }
  });
  $('#navToggle')?.addEventListener('click',()=>{
    const nav=$('#mainNav'),open=nav.classList.toggle('open');
    $('#navToggle').setAttribute('aria-expanded',String(open));$('#navToggle').textContent=open?'×':'☰';
    if(!open)dropdowns.forEach(dropdown=>setDropdown(dropdown,false));
  });
  $$('#mainNav a').forEach(link=>link.addEventListener('click',()=>{
    $('#mainNav').classList.remove('open');
    $('#navToggle')?.setAttribute('aria-expanded','false');
    if($('#navToggle'))$('#navToggle').textContent='☰';
    dropdowns.forEach(dropdown=>setDropdown(dropdown,false));
  }));
  $('#catalogSearchToggle')?.addEventListener('click',()=>$('#catalogSearch')?.focus());

  let theme='light';
  try{theme=localStorage.getItem('toantam-v6-theme')==='dark'?'dark':'light';}catch(e){}
  function applyTheme(next,save=true){
    document.documentElement.dataset.theme=next;
    const dark=next==='dark',button=$('#themeToggle');
    if(button){button.textContent=dark?'☀':'☾';button.setAttribute('aria-pressed',String(dark));button.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');}
    const meta=$('meta[name="theme-color"]');if(meta)meta.content=dark?'#14251b':'#f6f7f2';
    if(save){try{localStorage.setItem('toantam-v6-theme',next);}catch(e){}}
  }
  $('#themeToggle')?.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
  applyTheme(theme,false);

  let lang='vi';
  try{lang=localStorage.getItem('toantam-v6-language')==='en'?'en':'vi';}catch(e){}
  function applyLanguage(next,save=true){
    lang=next;document.documentElement.lang=lang;
    $$('[data-vi][data-en]').forEach(node=>{node.innerHTML=lang==='vi'?node.dataset.vi:node.dataset.en;});
    $$('[data-placeholder-vi][data-placeholder-en]').forEach(node=>{node.placeholder=lang==='vi'?node.dataset.placeholderVi:node.dataset.placeholderEn;});
    const button=$('#languageToggle');if(button)button.innerHTML=lang==='vi'?'VI <span>/</span> EN':'EN <span>/</span> VI';
    const search=$('#catalogSearch');if(search)search.setAttribute('aria-label',lang==='vi'?'Tìm tên sản phẩm':'Search products');
    if(save){try{localStorage.setItem('toantam-v6-language',lang);}catch(e){}}
    updateCatalog();
  }
  $('#languageToggle')?.addEventListener('click',()=>applyLanguage(lang==='vi'?'en':'vi'));
  
  const cards=$$('.catalog-product-card');
  const grid=$('#catalogProductGrid');
  const search=$('#catalogSearch');
  const sort=$('#catalogSort');
  let activeFilter='all';
  function normalize(value){return String(value||'').toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim();}
  function updateCatalog(){
    const query=normalize(search?.value||'');
    let visible=0;
    cards.forEach(card=>{
      const categoryMatch=activeFilter==='all'||card.dataset.category===activeFilter;
      const searchMatch=!query||normalize(card.dataset.name+' '+card.textContent).includes(query);
      const show=categoryMatch&&searchMatch;
      card.hidden=!show;if(show)visible++;
    });
    if(sort&&grid){
      const ordered=[...cards].sort((a,b)=>{
        if(sort.value==='az')return a.dataset.name.localeCompare(b.dataset.name,'vi');
        if(sort.value==='za')return b.dataset.name.localeCompare(a.dataset.name,'vi');
        return Number(a.dataset.productCard==='eucalyptus'?'1':'2')-Number(b.dataset.productCard==='eucalyptus'?'1':'2');
      });
      ordered.forEach(card=>grid.append(card));
    }
    const count=$('#catalogCount');
    if(count)count.textContent=lang==='vi'?String(visible).padStart(2,'0')+' sản phẩm':String(visible).padStart(2,'0')+' products';
    const empty=$('#catalogEmpty');if(empty)empty.hidden=visible!==0;
  }
  $$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    activeFilter=button.dataset.filter;
    $$('[data-filter]').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
    updateCatalog();
  }));
  search?.addEventListener('input',updateCatalog);
  sort?.addEventListener('change',updateCatalog);
  $('#resetCatalog')?.addEventListener('click',()=>{
    activeFilter='all';if(search)search.value='';if(sort)sort.value='default';
    $$('[data-filter]').forEach(button=>{const active=button.dataset.filter==='all';button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
    updateCatalog();search?.focus();
  });
  const year=$('#year');if(year)year.textContent=String(new Date().getFullYear());
  const progress=$('#scrollProgressBar');
  const updateProgress=()=>{
    if(!progress)return;
    const max=document.documentElement.scrollHeight-window.innerHeight;
    progress.style.width=(max>0?window.scrollY/max*100:0)+'%';
  };
  window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
  applyLanguage(lang,false);
  updateCatalog();
})();