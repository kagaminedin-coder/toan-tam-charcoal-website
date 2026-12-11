/* TOÀN TÂM V6.8 — product detail / quote-first flow */
'use strict';
(() => {
  const products={
    eucalyptus:{
      number:'01',nameVi:'Than trắng bạch đàn',nameEn:'Eucalyptus white charcoal',
      categoryVi:'THAN TRẮNG · GỖ BẠCH ĐÀN',categoryEn:'WHITE CHARCOAL · EUCALYPTUS WOOD',
      descVi:'Than trắng được làm từ gỗ bạch đàn. Đây là một trong những dòng than gia đình TOÀN TÂM đang giới thiệu và tiếp nhận yêu cầu.',
      descEn:'White charcoal made from eucalyptus wood. This is one of the charcoal lines introduced by the TOÀN TÂM family workshop.',
      paragraph2Vi:'TOÀN TÂM tiếp nhận nhu cầu từ khách hàng cá nhân, nhà hàng, quán nướng, đại lý và đối tác có nhu cầu mua số lượng lớn.',
      paragraph2En:'TOÀN TÂM welcomes enquiries from individuals, restaurants, BBQ venues, dealers and partners looking for larger quantities.',
      paragraph3Vi:'Bạn có thể chọn số lượng dự kiến và gửi yêu cầu. Gia đình TOÀN TÂM sẽ liên hệ để trao đổi quy cách, tình trạng hàng, giá bán và phương án giao nhận trước khi xác nhận.',
      paragraph3En:'Choose an estimated quantity and send an enquiry. The TOÀN TÂM team will contact you to discuss specifications, availability, pricing and delivery before confirming.',
      longVi:'Than trắng TOÀN TÂM được giới thiệu từ nguồn gỗ bạch đàn. Khách hàng có thể trao đổi trực tiếp về hình dạng, quy cách, phân hạng, số lượng và cách đóng gói. Thông tin cụ thể sẽ được xác nhận theo từng lô hàng.',
      longEn:'TOÀN TÂM white charcoal is introduced from eucalyptus wood. Customers can discuss shape, specifications, grade, quantity and packaging directly. Specific details are confirmed for each batch.',
      woodVi:'Gỗ bạch đàn',woodEn:'Eucalyptus wood',categoryTextVi:'Than trắng',categoryTextEn:'White charcoal',tagsVi:'Than trắng bạch đàn, Gỗ bạch đàn',tagsEn:'Eucalyptus white charcoal, Eucalyptus wood',
      images:['assets/workshop/eucalyptus-close.webp','assets/workshop/eucalyptus-rack.webp','assets/workshop/eucalyptus-white-charcoal.webp']
    },
    coffee:{
      number:'02',nameVi:'Than củi cà phê',nameEn:'Coffee wood charcoal',
      categoryVi:'THAN CỦI · GỖ CÀ PHÊ',categoryEn:'WOOD CHARCOAL · COFFEE WOOD',
      descVi:'Than củi được làm từ gỗ cà phê. Đây là dòng than riêng biệt với than trắng bạch đàn của TOÀN TÂM.',
      descEn:'Charcoal made from coffee wood. This is a separate product line from TOÀN TÂM eucalyptus white charcoal.',
      paragraph2Vi:'TOÀN TÂM tiếp nhận nhu cầu từ khách hàng cá nhân, nhà hàng, quán nướng, đại lý và đối tác có nhu cầu mua số lượng lớn.',
      paragraph2En:'TOÀN TÂM welcomes enquiries from individuals, restaurants, BBQ venues, dealers and partners looking for larger quantities.',
      paragraph3Vi:'Bạn có thể chọn số lượng dự kiến và gửi yêu cầu. Gia đình TOÀN TÂM sẽ liên hệ để trao đổi quy cách, tình trạng hàng, giá bán và phương án giao nhận trước khi xác nhận.',
      paragraph3En:'Choose an estimated quantity and send an enquiry. The TOÀN TÂM team will contact you to discuss specifications, availability, pricing and delivery before confirming.',
      longVi:'Than củi cà phê TOÀN TÂM được giới thiệu từ nguồn gỗ cà phê. Khách hàng có thể trao đổi trực tiếp về hình dạng, kích thước, số lượng và quy cách đóng gói. Thông tin cụ thể sẽ được xác nhận theo từng lô hàng.',
      longEn:'TOÀN TÂM coffee wood charcoal is introduced from coffee wood. Customers can discuss shape, size, quantity and packaging directly. Specific details are confirmed for each batch.',
      woodVi:'Gỗ cà phê',woodEn:'Coffee wood',categoryTextVi:'Than củi',categoryTextEn:'Wood charcoal',tagsVi:'Than củi cà phê, Gỗ cà phê',tagsEn:'Coffee wood charcoal, Coffee wood',
      images:['assets/workshop/coffee-box-close.webp','assets/workshop/coffee-sack.webp','assets/workshop/coffee-boxes.webp','assets/workshop/coffee-bag.webp']
    }
  };
  const $=id=>document.getElementById(id);
  const params=new URLSearchParams(location.search);
  const key=params.get('product')==='coffee'?'coffee':'eucalyptus';
  const product=products[key];
  let lang='vi',quantity=1,unit='kg';
  try{lang=localStorage.getItem('toantam-v6-language')==='en'?'en':'vi';}catch{}
  function setCopy(id,vi,en){
    const node=$(id);if(!node)return;
    node.dataset.vi=vi;node.dataset.en=en;node.textContent=lang==='vi'?vi:en;
  }
  function render(){
    const name=lang==='vi'?product.nameVi:product.nameEn;
    setCopy('productName',product.nameVi,product.nameEn);
    setCopy('productDescription',product.descVi,product.descEn);
    setCopy('productDetailParagraph2',product.paragraph2Vi,product.paragraph2En);
    setCopy('productDetailParagraph3',product.paragraph3Vi,product.paragraph3En);
    setCopy('detailLongDescription',product.longVi,product.longEn);
    setCopy('productCategory',product.categoryVi,product.categoryEn);
    setCopy('detailWoodSource',product.woodVi,product.woodEn);
    setCopy('detailLineName',product.nameVi,product.nameEn);
    setCopy('productWoodFeature',product.woodVi.toUpperCase(),product.woodEn.toUpperCase());
    setCopy('detailCategoryText',product.categoryTextVi,product.categoryTextEn);
    setCopy('detailTagsText',product.tagsVi,product.tagsEn);
    $('productNumber').textContent=product.number;
    $('breadcrumbProduct').textContent=name;$('breadcrumbProduct').dataset.vi=product.nameVi;$('breadcrumbProduct').dataset.en=product.nameEn;
    $('productMetaDescription').content=lang==='vi'?product.descVi:product.descEn;
    $('productOgTitle').content=name+' | TOÀN TÂM';document.title=name+' | TOÀN TÂM';
    $('detailMainImage').src=product.images[0];$('detailMainImage').alt=name;
    $('detailThumbnails').innerHTML=product.images.map((src,index)=>'<button class="detail-thumb '+(index===0?'is-active':'')+'" type="button" data-detail-image="'+src+'" aria-label="Xem ảnh '+(index+1)+'"><img src="'+src+'" alt=""></button>').join('');
    $('relatedEucalyptus').hidden=key==='eucalyptus';$('relatedCoffee').hidden=key==='coffee';
  }
  function step(){return unit==='ton'?.001:1;}
  function clampQuantity(value){return Math.max(step(),Number(value)||step());}
  $('quantityMinus').addEventListener('click',()=>{quantity=clampQuantity(quantity-step());$('productQuantity').value=quantity;});
  $('quantityPlus').addEventListener('click',()=>{quantity=clampQuantity(quantity+step());$('productQuantity').value=quantity;});
  $('productQuantity').addEventListener('change',()=>{quantity=clampQuantity($('productQuantity').value);$('productQuantity').value=quantity;});
  $('productUnit').addEventListener('change',()=>{
    const next=$('productUnit').value;
    if(next!==unit){quantity=next==='ton'?Math.max(.001,quantity/1000):Math.max(1,quantity*1000);unit=next;}
    $('productQuantity').step=unit==='ton'?'0.001':'1';$('productQuantity').min=unit==='ton'?'0.001':'1';$('productQuantity').value=quantity;
  });
  $('addToCartButton').addEventListener('click',()=>window.ToanTamCart.add(key,quantity,unit));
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
  $('languageToggle')?.addEventListener('click',()=>{setTimeout(()=>{lang=document.documentElement.lang==='en'?'en':'vi';render();},0);});
  render();
})();