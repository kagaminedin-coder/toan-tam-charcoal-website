/* TOÀN TÂM V6.8 — product detail / quote-first flow */
'use strict';
(() => {
  const products={
    eucalyptus:{
      number:'01',nameVi:'Than trắng bạch đàn',nameEn:'Eucalyptus white charcoal',
      categoryVi:'THAN TRẮNG · GỖ BẠCH ĐÀN',categoryEn:'WHITE CHARCOAL · EUCALYPTUS WOOD',
      descVi:"Than trắng bạch đàn TOÀN TÂM mang đến lựa chọn từ gỗ bạch đàn, với dáng thanh tự nhiên và bề mặt xám bạc đặc trưng của dòng than trắng.",
      descEn:"TOÀN TÂM eucalyptus white charcoal features natural wood sticks and the characteristic silver-gray surface of white charcoal.",
      paragraph2Vi:"Phù hợp để tìm hiểu cho nhu cầu nướng BBQ, bếp nhà hàng hoặc kinh doanh than. Khách hàng có thể trao đổi kích thước thanh và cách phân loại theo mục đích sử dụng.",
      paragraph2En:"An option to consider for BBQ, restaurant grills or charcoal trading. Discuss stick size and grading for your intended use.",
      paragraph3Vi:"Từ hình dạng thanh đến cách đóng gói, TOÀN TÂM hướng đến sự rõ ràng trong từng yêu cầu. Chọn số lượng dự kiến để trao đổi báo giá và khả năng cung ứng.",
      paragraph3En:"From stick shape to packaging, we aim for clarity in every enquiry. Choose an estimated quantity to discuss pricing and availability.",
      longVi:"Than trắng bạch đàn là dòng than được sản xuất từ gỗ bạch đàn, có hình dạng thanh gỗ tự nhiên và bề mặt xám bạc. TOÀN TÂM giới thiệu dòng than này cho người mua quan tâm đến quy cách thanh, phân hạng và cách bố trí than trong bếp. Với khách hàng nhà hàng hoặc đại lý, hãy trao đổi kích thước, khối lượng, đóng gói và thông số cần kiểm tra trước khi chốt lô hàng.",
      longEn:"Eucalyptus white charcoal is made from eucalyptus wood, with natural stick shapes and a silver-gray surface. TOÀN TÂM presents this line to buyers who value stick size, grading and grill arrangement. Restaurant and distributor customers can discuss sizes, weight, packaging and required test parameters before confirming a batch.",
      woodVi:'Gỗ bạch đàn',woodEn:'Eucalyptus wood',categoryTextVi:'Than trắng',categoryTextEn:'White charcoal',tagsVi:'Than trắng bạch đàn, Gỗ bạch đàn',tagsEn:'Eucalyptus white charcoal, Eucalyptus wood',
      images:['assets/studio/eucalyptus-1.webp','assets/studio/eucalyptus-2.webp','assets/studio/eucalyptus-3.webp','assets/workshop/eucalyptus-close.webp','assets/workshop/eucalyptus-rack.webp']
    },
    coffee:{
      number:'02',nameVi:'Than củi cà phê',nameEn:'Coffee wood charcoal',
      categoryVi:'THAN CỦI · GỖ CÀ PHÊ',categoryEn:'WOOD CHARCOAL · COFFEE WOOD',
      descVi:"Than củi cà phê TOÀN TÂM được làm từ gỗ cây cà phê, với các đoạn than đen tự nhiên có kích thước và hình dạng đa dạng.",
      descEn:"TOÀN TÂM coffee wood charcoal is made from coffee tree wood, with naturally dark pieces of varying sizes and shapes.",
      paragraph2Vi:"Một lựa chọn dành cho khách hàng tìm mua than từ gỗ cà phê để sử dụng trong bữa nướng, quán ăn hoặc kinh doanh. Quy cách được trao đổi phù hợp với nhu cầu từng khách.",
      paragraph2En:"An option for buyers seeking coffee wood charcoal for barbecues, eateries or trading. Specifications are discussed according to each customer’s needs.",
      paragraph3Vi:"Hình ảnh đóng thùng giúp khách hàng hình dung cách sắp xếp sản phẩm. TOÀN TÂM tiếp nhận yêu cầu theo số lượng và trao đổi quy cách, tình trạng hàng và giá bán trước khi xác nhận.",
      paragraph3En:"Packaging photographs help buyers visualize product arrangement. TOÀN TÂM accepts quantity enquiries and discusses specifications, availability and price before confirmation.",
      longVi:"Than củi cà phê sử dụng gỗ cây cà phê, tạo thành các đoạn than có đặc trưng hình dáng gỗ tự nhiên. Khi chọn mua, khách hàng có thể cân nhắc kích cỡ đoạn than, loại bếp và nhu cầu sử dụng. TOÀN TÂM tiếp nhận yêu cầu từ khách lẻ, nhà hàng và đại lý; quy cách đóng gói, khối lượng và thông số chất lượng được trao đổi riêng cho từng lô.",
      longEn:"Coffee wood charcoal uses coffee tree wood, producing pieces with natural wood shapes. When choosing, buyers can consider piece size, grill type and intended use. TOÀN TÂM welcomes retail, restaurant and distributor enquiries; packaging, weight and quality information are discussed for individual batches.",
      woodVi:'Gỗ cà phê',woodEn:'Coffee wood',categoryTextVi:'Than củi',categoryTextEn:'Wood charcoal',tagsVi:'Than củi cà phê, Gỗ cà phê',tagsEn:'Coffee wood charcoal, Coffee wood',
      images:['assets/studio/coffee-1.webp','assets/studio/coffee-2.webp','assets/studio/coffee-3.webp','assets/workshop/coffee-box-close.webp','assets/workshop/coffee-boxes.webp','assets/workshop/coffee-sack.webp']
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