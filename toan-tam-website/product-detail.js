/* TOÀN TÂM V6.7 — product detail interactions */
'use strict';
(() => {
  const products={
    eucalyptus:{
      number:'01',nameVi:'Than trắng bạch đàn',nameEn:'Eucalyptus white charcoal',
      categoryVi:'THAN TRẮNG · GỖ BẠCH ĐÀN',categoryEn:'WHITE CHARCOAL · EUCALYPTUS WOOD',
      descVi:'Than trắng làm từ gỗ bạch đàn. Quy cách thanh, phân hạng và đóng gói được xác nhận theo từng lô.',
      descEn:'White charcoal made from eucalyptus wood. Stick size, grade and packaging are confirmed batch by batch.',
      longVi:'Than trắng TOÀN TÂM được giới thiệu từ nguồn gỗ bạch đàn. Khách hàng có thể trao đổi về hình dạng, quy cách, phân hạng, số lượng và cách đóng gói. Các thông tin cụ thể sẽ được xác nhận theo từng lô hàng.',
      longEn:'TOÀN TÂM white charcoal is introduced from eucalyptus wood. Customers can discuss shape, specifications, grade, quantity and packaging. Specific details are confirmed for each batch.',
      woodVi:'Gỗ bạch đàn',woodEn:'Eucalyptus wood',
      images:['assets/workshop/eucalyptus-white-charcoal.webp','assets/workshop/eucalyptus-close.webp','assets/workshop/eucalyptus-rack.webp']
    },
    coffee:{
      number:'02',nameVi:'Than củi cà phê',nameEn:'Coffee wood charcoal',
      categoryVi:'THAN CỦI · GỖ CÀ PHÊ',categoryEn:'WOOD CHARCOAL · COFFEE WOOD',
      descVi:'Than củi làm từ gỗ cà phê. Hình dạng, kích thước và quy cách đóng gói được xác nhận theo từng lô.',
      descEn:'Charcoal made from coffee wood. Shape, size and packaging are confirmed batch by batch.',
      longVi:'Than củi cà phê TOÀN TÂM được giới thiệu từ nguồn gỗ cà phê. Khách hàng có thể trao đổi về hình dạng, kích thước, số lượng và quy cách đóng gói. Các thông tin cụ thể sẽ được xác nhận theo từng lô hàng.',
      longEn:'TOÀN TÂM coffee wood charcoal is introduced from coffee wood. Customers can discuss shape, size, quantity and packaging. Specific details are confirmed for each batch.',
      woodVi:'Gỗ cà phê',woodEn:'Coffee wood',
      images:['assets/workshop/coffee-wood-charcoal.webp','assets/workshop/coffee-bag.webp','assets/workshop/coffee-boxes.webp','assets/workshop/coffee-sack.webp']
    }
  };
  const $=id=>document.getElementById(id);
  const params=new URLSearchParams(location.search);
  const key=params.get('product')==='coffee'?'coffee':'eucalyptus';
  const product=products[key];
  let lang='vi',quantity=1,unit='kg',toastTimer;
  try{lang=localStorage.getItem('toantam-v6-language')==='en'?'en':'vi';}catch{}
  const money=value=>new Intl.NumberFormat('vi-VN').format(Math.round(value))+'đ';
  function setCopy(id,vi,en,html=false){
    const node=$(id);if(!node)return;
    node.dataset.vi=vi;node.dataset.en=en;
    if(html)node.innerHTML=lang==='vi'?vi:en;else node.textContent=lang==='vi'?vi:en;
  }
  function render(){
    const name=lang==='vi'?product.nameVi:product.nameEn;
    setCopy('productName',product.nameVi,product.nameEn);
    setCopy('productDescription',product.descVi,product.descEn);
    setCopy('detailLongDescription',product.longVi,product.longEn);
    setCopy('productCategory',product.categoryVi,product.categoryEn);
    setCopy('detailWoodSource',product.woodVi,product.woodEn);
    setCopy('detailLineName',product.nameVi,product.nameEn);
    $('productNumber').textContent=product.number;
    $('breadcrumbProduct').textContent=name;
    $('breadcrumbProduct').dataset.vi=product.nameVi;$('breadcrumbProduct').dataset.en=product.nameEn;
    $('productMetaDescription').content=lang==='vi'?product.descVi:product.descEn;
    $('productOgTitle').content=name+' | TOÀN TÂM';
    document.title=name+' | TOÀN TÂM';
    $('detailMainImage').src=product.images[0];$('detailMainImage').alt=name;
    const thumbs=$('detailThumbnails');
    thumbs.innerHTML=product.images.map((src,index)=>'<button class="detail-thumb '+(index===0?'is-active':'')+'" type="button" data-detail-image="'+src+'" aria-label="Xem ảnh '+(index+1)+'"><img src="'+src+'" alt=""></button>').join('');
    $('relatedEucalyptus').hidden=key==='eucalyptus';$('relatedCoffee').hidden=key==='coffee';
    updateLineTotal();
  }
  function updateLineTotal(){
    const kg=quantity*(unit==='ton'?1000:1);
    $('detailLineTotal').textContent=money(12000*kg);
  }
  function showToast(message){const node=$('detailToast');node.textContent=message;node.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('is-visible'),2100);}
  $('quantityMinus').addEventListener('click',()=>{quantity=Math.max(unit==='ton'?.001:1,quantity-(unit==='ton'?.001:1));$('productQuantity').value=quantity;updateLineTotal();});
  $('quantityPlus').addEventListener('click',()=>{quantity+=unit==='ton'?.001:1;$('productQuantity').value=quantity;updateLineTotal();});
  $('productQuantity').addEventListener('change',()=>{quantity=Math.max(unit==='ton'?.001:1,Number($('productQuantity').value)||1);$('productQuantity').value=quantity;updateLineTotal();});
  $('productUnit').addEventListener('change',()=>{unit=$('productUnit').value;quantity=unit==='ton'?Math.max(.001,quantity/1000):Math.max(1,quantity*1000);$('productQuantity').step=unit==='ton'?'0.001':'1';$('productQuantity').min=unit==='ton'?'0.001':'1';$('productQuantity').value=quantity;updateLineTotal();});
  $('addToCartButton').addEventListener('click',()=>{window.ToanTamCart.add(key,quantity,unit);});
  $('buyNowButton').addEventListener('click',()=>{window.ToanTamCart.add(key,quantity,unit);window.ToanTamCart.open({checkout:true});});
  $('detailThumbnails').addEventListener('click',event=>{
    const button=event.target.closest('[data-detail-image]');if(!button)return;
    $('detailMainImage').src=button.dataset.detailImage;
    $('detailThumbnails').querySelectorAll('.detail-thumb').forEach(node=>node.classList.toggle('is-active',node===button));
  });
  $('detailImageExpand').addEventListener('click',()=>{$('detailLightboxImage').src=$('detailMainImage').src;$('detailImageLightbox').hidden=false;});
  $('closeDetailLightbox').addEventListener('click',()=>$('detailImageLightbox').hidden=true);
  $('detailImageLightbox').addEventListener('click',event=>{if(event.target===$('detailImageLightbox'))$('detailImageLightbox').hidden=true;});
  document.querySelectorAll('[data-detail-tab]').forEach(button=>button.addEventListener('click',()=>{
    const tab=button.dataset.detailTab;
    document.querySelectorAll('[data-detail-tab]').forEach(node=>{const active=node===button;node.classList.toggle('is-active',active);node.setAttribute('aria-selected',String(active));});
    document.querySelectorAll('[data-detail-panel]').forEach(panel=>{panel.hidden=panel.dataset.detailPanel!==tab;panel.classList.toggle('is-active',panel.dataset.detailPanel===tab);});
  }));
  $('languageToggle').addEventListener('click',()=>{setTimeout(()=>{lang=document.documentElement.lang==='en'?'en':'vi';render();},0);});
  render();
})();