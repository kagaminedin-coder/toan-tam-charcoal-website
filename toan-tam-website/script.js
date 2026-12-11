'use strict';
(() => {
  const CONTENT_KEY = 'toantam-v6-content';
  const CART_KEY = 'toantam-v6-cart';
  const phone = { zalo: '0867795377', sms: '0913442436' };
  const products = {
    eucalyptus: {nameVi:'Than trắng bạch đàn',nameEn:'Eucalyptus white charcoal',descVi:'Sản xuất từ gỗ bạch đàn. Quy cách thanh, phân hạng và đóng gói cần xác nhận theo từng lô.',descEn:'Made from eucalyptus wood. Stick size, grade and packaging are confirmed for each batch.',photo:'assets/workshop/eucalyptus-white-charcoal.webp',detailPhoto:'assets/workshop/eucalyptus-white-charcoal.webp',visible:true},
    coffee: {nameVi:'Than củi cà phê',nameEn:'Coffee wood charcoal',descVi:'Than củi làm từ gỗ cà phê. Hình dạng, kích thước và quy cách đóng gói cần xác nhận theo từng lô.',descEn:'Charcoal made from coffee wood. Shape, size and packaging are confirmed for each batch.',photo:'assets/workshop/coffee-wood-charcoal.webp',detailPhoto:'assets/workshop/coffee-wood-charcoal.webp',visible:true}
  };
  const en = {
    navHome:'Home',navAbout:'About TOÀN TÂM',navGallery:'Workshop photos',
    navProducts:'Products',navStory:'Our workshop',navProcess:'Process',navWholesale:'Wholesale',navContact:'Contact',quoteList:'Quote list',
    navExplore:'Explore',navOrdering:'Ordering guide',navSupport:'Customer support',
    productsMenuEyebrow:'TOÀN TÂM PRODUCTS',productsMenuTitle:'Two natural wood sources. Two charcoal lines.',productsMenuText:'Explore each charcoal line and product information confirmed batch by batch.',
    productsEucalyptus:'Eucalyptus white charcoal',productsEucalyptusDesc:'Charcoal made from eucalyptus wood',
    productsCoffee:'Coffee wood charcoal',productsCoffeeDesc:'Charcoal made from coffee wood',
    productsGallery:'Product photographs',productsGalleryDesc:'See workshop and packing photographs',
    productsQuote:'Request a quotation',productsQuoteDesc:'Discuss your actual requirements',
    exploreMenuEyebrow:'EXPLORE',exploreMenuTitle:'Two wood sources. Two white-charcoal lines.',exploreMenuText:'Discover the products, family story and workshop photographs from TOÀN TÂM.',
    exploreEucalyptus:'Eucalyptus white charcoal',exploreEucalyptusDesc:'Charcoal made from eucalyptus wood',exploreCoffee:'Coffee wood charcoal',exploreCoffeeDesc:'Charcoal made from coffee wood',exploreStory:'Our family story',exploreStoryDesc:'Learn about the TOÀN TÂM workshop',exploreGallery:'Workshop photographs',exploreGalleryDesc:'Product and packing photographs',
    orderingMenuEyebrow:'ORDERING',orderingMenuTitle:'Share your needs. Discuss the details directly.',orderingMenuText:'Choose a product, provide your requirements and confirm the details with TOÀN TÂM.',
    orderSteps:'How to send an enquiry',orderStepsDesc:'Three steps to prepare a quotation request',orderWholesale:'Wholesale & partnerships',orderWholesaleDesc:'For restaurants, dealers and business partners',orderProcess:'Reference process',orderProcessDesc:'View reference photographs of selected stages',orderFaq:'Frequently asked questions',orderFaqDesc:'Answers before sending an enquiry',
    supportMenuEyebrow:'CUSTOMER SUPPORT',supportMenuTitle:'TOÀN TÂM is ready to talk.',supportMenuText:'Product, ordering and policy information — presented clearly.',
    supportAbout:'About TOÀN TÂM',supportAboutDesc:'The story of our family workshop',supportContact:'Contact support',supportContactDesc:'Call or message us on Zalo',supportQuality:'Product quality & returns',supportQualityDesc:'Published information and items still to confirm',supportTerms:'Ordering terms',supportTermsDesc:'Price, specifications and delivery per order',supportPrivacy:'Privacy',supportPrivacyDesc:'How the website handles enquiry information',
    searchPlaceholder:'Search products, wood sources...',searchAction:'Search',
    heroOverline:'Family workshop · Wood-based charcoal',heroTitle:'Two charcoal lines<br><em>from natural wood.</em>',heroLead:'TOÀN TÂM introduces eucalyptus white charcoal and coffee wood charcoal for retail, wholesale and business enquiries.',
    exploreProducts:'Choose a charcoal line',requestQuote:'Request a quote',heroFootnote:'Family workshop in Binh Dinh · Retail & wholesale',realWorkshopPhoto:'Real workshop photo',twoWoodSources:'TWO WOOD SOURCES',
    productsKicker:'Featured products',storyKicker:'Our family workshop',galleryKicker:'Workshop photographs',processKicker:'Reference process',wholesaleKicker:'Retail, wholesale & partnerships',faqKicker:'Common questions',contactKicker:'Talk with us',quoteProcessKicker:'How to enquire',
    proofOneTitle:'Family workshop',proofOneText:'Binh Dinh region',proofTwoTitle:'Two charcoal lines',proofTwoText:'Eucalyptus & coffee wood',proofThreeTitle:'Retail & wholesale',proofThreeText:'Batch-based enquiries',proofFourTitle:'Direct quotation',proofFourText:'Confirmed to your needs',
    productsTitle:'Featured<br><em>charcoal lines.</em>',productsIntro:'Two charcoal lines made from coffee wood and eucalyptus wood. Real product photographs; price, specifications and availability are confirmed for each batch.',
    workshopPhoto:'Workshop photo',productPhoto:'REAL PRODUCT PHOTO',eucalyptusBadge:'WHITE CHARCOAL',coffeeBadge:'COFFEE WOOD CHARCOAL',eucalyptusWood:'EUCALYPTUS WOOD',coffeeWood:'COFFEE WOOD',woodSource:'WOOD SOURCE',priceLabel:'Price',contactForPrice:'Contact for a quote',addToQuote:'Add to enquiry',quoteProcessTitle:'A simple 3-step enquiry',quoteStepOne:'Choose a product',quoteStepTwo:'Enter your needs',quoteStepThree:'Confirm directly',
    storyTitle:'A family story.<br><em>Rooted in natural wood.</em>',storyText:'In Binh Dinh, the TOÀN TÂM family introduces two products from familiar wood sources: eucalyptus white charcoal and coffee wood charcoal. We believe a good partnership begins with clarity — from wood source and product information to specifications and each batch.',watchBrandStory:'Discover our family story',
    storyPointOne:'Clear product information',storyPointOneText:'Distinguish the two wood sources and reference images.',storyPointTwo:'Batch-based confirmation',storyPointTwoText:'Price, specifications and availability are discussed directly.',storyPointThree:'Different customer needs',storyPointThreeText:'Individuals, restaurants, dealers and business partners.',talkToUs:'Talk to TOÀN TÂM',
    galleryTitle:'Scenes from the<br><em>family workshop.</em>',galleryIntro:'A selection of product and packing photos supplied by the family. Photos are for reference and do not replace batch-specific specification confirmation.',
    galleryOne:'Eucalyptus white charcoal',galleryTwo:'Product close-up',galleryThree:'Carton arrangement',galleryFour:'Packed cartons',galleryFive:'Coffee wood charcoal',galleryNote:'Workshop photos supplied by the family. Product details, specifications and supply availability must be confirmed directly.',
    processTitle:'From raw material<br><em>to finished charcoal.</em>',processIntro:'Explore selected stages through reference photographs. These images do not verify the operating process or actual production capacity of the TOÀN TÂM workshop.',
    referenceImage:'Reference photograph',processDisclaimer:'Reference photographs are credited at the bottom of this page. Do not use them to infer production capacity, technical specifications or product certifications.',
    wholesaleTitle:'Looking for a suitable<br><em>charcoal source?</em>',wholesaleText:'TOÀN TÂM welcomes enquiries from individual customers, restaurants, BBQ venues, dealers, distributors and trade partners. Prices, specifications, quantities and delivery details are discussed for each request.',
    buyerOne:'Individual customer',buyerTwo:'Restaurant / BBQ',buyerThree:'Dealer / distributor',buyerFour:'Container enquiry',routeRetailTitle:'Retail purchase',routeRetailText:'For individual customers buying by kilogram.',routeWholesaleTitle:'Wholesale / sample enquiry',routeWholesaleText:'For restaurants, dealers and distributors.',routeContainerTitle:'Container enquiry',routeContainerText:'Discuss quantity, packaging and destination port.',buyerRouteNote:'Choose a route to open the enquiry form. The website prepares a message; it does not take payment or confirm an order automatically.',wholesaleCta:'Discuss your requirements',wholesaleNote:'Delivery details are confirmed for each order',
    faqTitle:'A few frequently<br><em>asked questions.</em>',faqIntro:'For more specific information, send an enquiry and TOÀN TÂM will discuss it directly.',
    faqOneQ:'Which charcoal products are available?',faqOneA:'The website currently introduces two products: eucalyptus white charcoal and coffee wood charcoal.',
    faqTwoQ:'How is the product price determined?',faqTwoA:'Prices are not fixed on the website. Please share the product type, quantity and delivery location for a quotation.',
    faqThreeQ:'Do you accept wholesale or container enquiries?',faqThreeA:'TOÀN TÂM accepts wholesale and container enquiries. Quantity, specifications, delivery schedule and shipping conditions must be confirmed directly before an order is finalised.',
    faqFourQ:'Does the website automatically send an order?',faqFourA:'No. The website prepares an enquiry message. You send it yourself through Zalo or SMS so TOÀN TÂM can receive and respond.',
    faqFiveQ:'What is the current quality and returns policy?',faqFiveA:'TOÀN TÂM has not published a general warranty or returns period for every batch. Please confirm product condition, specifications, packaging and how any discrepancy would be handled directly before confirming an order.',
    faqSixQ:'When is an enquiry considered a confirmed order?',faqSixA:'Price, specifications, quantity, availability and delivery are discussed for each enquiry. The website only prepares a message; it does not send or confirm an order automatically.',
    faqSevenQ:'How does the website handle personal information?',faqSevenA:'The product list is stored in the current browser. Your name, phone number and message details are used only to prepare the message on this page; the website does not automatically send them to a server. If you send the message through Zalo or SMS, that service handles the information under its own policies.',
    contactTitle:'Let’s discuss<br><em>what you need.</em>',contactText:'Choose a charcoal type, share an estimated quantity and delivery location. TOÀN TÂM will discuss and confirm the details with you.',
    createRequest:'Prepare a quote request',locationLabel:'Binh Dinh region, Vietnam',photoCredits:'Photo credits & usage notes',
    creditsWorkshop:'Workshop photos supplied by the TOÀN TÂM family: eucalyptus charcoal, coffee wood charcoal and packing examples.',
    creditsDisclaimer:'Reference photographs are illustrative only. They are not evidence of TOÀN TÂM facilities, production capacity, certifications or shipping capability.',
    footerLocation:'Binh Dinh region · Vietnam',familyWorkshop:'FAMILY WORKSHOP',callNow:'Call',quoteDialogTitle:'Request a quotation',
    quoteDialogIntro:'Choose products and enter basic details. The website prepares a message for you to send yourself through Zalo or SMS.',
    yourName:'Your name *',yourPhone:'Phone number *',buyerType:'Customer type',deliveryLocation:'Delivery location',extraNotes:'Additional requirements',
    prepareMessage:'Prepare enquiry message',messageReady:'Your message is ready',messageReadySub:'Review it, then send it to TOÀN TÂM yourself.',copyMessage:'Copy message',openZalo:'Open Zalo ↗',openSms:'SMS ↗',
    manualSendNote:'The website does not send orders automatically or store customer details on a server.',productDetail:'PRODUCT DETAIL',photoMode:'Photograph',
    modelMode:'3D concept model',resetView:'Reset',modelDisclaimer:'The 3D model is a graphic illustration, not a scan or a measured representation of the actual product.',
    processOneTitle:'Wood sources',processOneText:'The two product lines are identified by eucalyptus wood and coffee wood.',
    processTwoTitle:'Wood preparation',processTwoText:'A reference photograph of wood prepared before the kiln stage.',
    processThreeTitle:'Kiln stage',processThreeText:'A documentary image illustrating a charcoal kiln stage; not a record of TOÀN TÂM operations.',
    processFourTitle:'Sorting and packing',processFourText:'A family workshop photo showing an example of charcoal arrangement and carton packing.',
    processTabOne:'Wood sources',processTabTwo:'Preparation',processTabThree:'Kiln',processTabFour:'Packing',
    themeToLight:'Switch to light mode',themeToDark:'Switch to dark mode',
    noSearchResults:'No matching content. Try “eucalyptus” or “coffee wood”.',
    searchResultProducts:'Product information',searchResultStory:'About the workshop',searchResultGallery:'Workshop photographs',searchResultProcess:'Reference process',searchResultWholesale:'Wholesale information',searchResultFaq:'Frequently asked questions',searchResultContact:'Contact TOÀN TÂM'
  };
  const stages = [
    {image:'assets/documentary/forest.webp',alt:'Reference photograph of eucalyptus trees',titleVi:'Nguồn nguyên liệu',titleEn:'Wood sources',descVi:'Hai dòng sản phẩm được giới thiệu theo nguồn gỗ bạch đàn và gỗ cà phê.',descEn:'The two product lines are identified by eucalyptus wood and coffee wood.'},
    {image:'assets/documentary/logs.webp',alt:'Reference photograph of cut eucalyptus logs',titleVi:'Chuẩn bị gỗ',titleEn:'Wood preparation',descVi:'Ảnh tư liệu minh họa gỗ được chuẩn bị trước công đoạn nung.',descEn:'A reference photograph of wood prepared before the kiln stage.'},
    {image:'assets/documentary/kiln.webp',alt:'Reference photograph of a charcoal kiln',titleVi:'Công đoạn lò nung',titleEn:'Kiln stage',descVi:'Ảnh tư liệu minh họa công đoạn ra than, không phải hồ sơ vận hành của TOÀN TÂM.',descEn:'A documentary image illustrating a charcoal kiln stage; not a record of TOÀN TÂM operations.'},
    {image:'assets/workshop/coffee-boxes.webp',alt:'TOÀN TÂM workshop packing photograph',titleVi:'Phân loại và đóng gói',titleEn:'Sorting and packing',descVi:'Ảnh xưởng do gia đình cung cấp, ghi lại ví dụ xếp than và đóng thùng.',descEn:'A family workshop photo showing an example of charcoal arrangement and carton packing.'}
  ];
  const $ = id => document.getElementById(id);
  let lang='vi', cart=loadJSON(CART_KEY,{}), currentDetail='eucalyptus', viewerState={x:-10,y:-28,zoom:1}, toastTimer;
  const originalI18n=new Map(), originalPlaceholders=new Map();
  document.querySelectorAll('[data-i18n]').forEach(el=>originalI18n.set(el,el.innerHTML));
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>originalPlaceholders.set(el,el.getAttribute('placeholder')||''));
  function loadJSON(key,fallback){try{const value=JSON.parse(localStorage.getItem(key));return value&&typeof value==='object'?value:fallback;}catch{return fallback;}}
  function contentSettings(){
    const settings=loadJSON(CONTENT_KEY,{});
    const admin=loadJSON('toantam_admin_beta_v1',{});
    if(Array.isArray(admin.products)){
      settings.products=settings.products||{};
      admin.products.forEach(p=>{
        if((p.id==='eucalyptus'||p.id==='coffee')&&products[p.id]){
          settings.products[p.id]={...(settings.products[p.id]||{}),nameVi:p.name||products[p.id].nameVi,descVi:p.description||products[p.id].descVi};
        }
      });
    }
    return settings;
  }
  function getProduct(key){const settings=contentSettings(),saved={...(settings.products&&settings.products[key]?settings.products[key]:{})};if(key==='coffee'&&saved.nameVi==='Than trắng gỗ cà phê')saved.nameVi='Than củi cà phê';if(key==='coffee'&&saved.nameEn==='Coffee wood white charcoal')saved.nameEn='Coffee wood charcoal';return {...products[key],...saved};}
  function showToast(message){const node=$('toast');if(!node)return;node.textContent=message;node.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('show'),2300);}
  function setLanguage(next){
    lang=next;document.documentElement.lang=lang;
    document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(lang==='en'&&en[key])el.innerHTML=en[key];else el.innerHTML=originalI18n.get(el)||el.innerHTML;});
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{const key=el.dataset.i18nPlaceholder;el.placeholder=lang==='en'&&en[key]?en[key]:(originalPlaceholders.get(el)||'');});
    $('languageToggle').innerHTML=lang==='vi'?'VI <span>/</span> EN':'EN <span>/</span> VI';
    document.title=lang==='vi'?'TOÀN TÂM | Than trắng bạch đàn & than củi cà phê':'TOÀN TÂM | Eucalyptus white charcoal & coffee wood charcoal';
    applyTheme(document.documentElement.dataset.theme||'light',false);
    renderProducts();renderCart();renderProcess();
    if($('siteSearchInput')?.value.trim())renderSearchResults($('siteSearchInput').value);
  }
  function applyContent(){
    const settings=contentSettings();
    Object.keys(products).forEach(key=>{
      const card=document.querySelector('[data-product-card="'+key+'"]');if(!card)return;
      const item=getProduct(key);card.hidden=item.visible===false;
      const name=card.querySelector('[data-product-name]'),desc=card.querySelector('[data-product-description]');
      if(name)name.textContent=lang==='en'?(item.nameEn||products[key].nameEn):(item.nameVi||products[key].nameVi);
      if(desc)desc.textContent=lang==='en'?(item.descEn||products[key].descEn):(item.descVi||products[key].descVi);
    });
    const contact=settings.contact||{},channels=document.querySelectorAll('.contact-channels strong');
    if(channels[0])channels[0].textContent=contact.zalo||phone.zalo;
    if(channels[1])channels[1].textContent=contact.sms||phone.sms;
    if($('openZalo'))$('openZalo').href='https://zalo.me/'+(contact.zalo||phone.zalo).replace(/\D/g,'');
    document.querySelectorAll('a[href^="tel:"]').forEach(a=>a.href='tel:+84'+(contact.sms||phone.sms).replace(/^0/,'').replace(/\D/g,''));
  }
  function renderProducts(){applyContent();}
  function saveCart(){localStorage.setItem(CART_KEY,JSON.stringify(cart));renderCart();}
  function updateCartCount(){const count=Object.values(cart).reduce((sum,item)=>sum+(Number(item.qty)>0?Number(item.qty):0),0);$('cartCount').textContent=count;$('mobileCartCount').textContent=count;}
  function renderCart(){
    const host=$('quoteItems');if(!host)return;host.replaceChildren();
    const keys=Object.keys(cart).filter(key=>products[key]);
    if(!keys.length){const empty=document.createElement('div');empty.className='quote-empty';empty.textContent=lang==='vi'?'Danh sách đang trống. Hãy chọn một loại than để bắt đầu.':'Your list is empty. Choose a charcoal type to begin.';host.append(empty);}
    keys.forEach(key=>{
      const item=getProduct(key),row=document.createElement('div');row.className='quote-item';
      const img=document.createElement('img');img.src=products[key].photo;img.alt=lang==='vi'?item.nameVi:item.nameEn;
      const text=document.createElement('div'),title=document.createElement('strong'),note=document.createElement('small');
      title.textContent=lang==='vi'?item.nameVi:item.nameEn;note.textContent=lang==='vi'?'Số lượng dự kiến':'Estimated quantity';text.append(title,note);
      const controls=document.createElement('div');controls.className='quote-item-controls';
      const qty=document.createElement('input');qty.type='number';qty.min='1';qty.step='1';qty.value=cart[key].qty||1;qty.setAttribute('aria-label',lang==='vi'?'Số lượng':'Quantity');
      qty.addEventListener('change',()=>{cart[key].qty=Math.max(1,Number(qty.value)||1);saveCart();});
      const unit=document.createElement('select');unit.setAttribute('aria-label',lang==='vi'?'Đơn vị':'Unit');
      [['kg','kg'],['ton',lang==='vi'?'tấn':'tonnes']].forEach(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;unit.append(option);});
      unit.value=cart[key].unit||'kg';unit.addEventListener('change',()=>{cart[key].unit=unit.value;localStorage.setItem(CART_KEY,JSON.stringify(cart));});
      const remove=document.createElement('button');remove.type='button';remove.className='quote-remove';remove.textContent='×';remove.setAttribute('aria-label',lang==='vi'?'Xóa sản phẩm':'Remove product');
      remove.addEventListener('click',()=>{delete cart[key];saveCart();$('sendPanel').hidden=true;});
      controls.append(qty,unit,remove);row.append(img,text,controls);host.append(row);
    });
    updateCartCount();
  }
  function openDialog(id){const dialog=$(id);if(dialog&&!dialog.open)dialog.showModal();}
  function closeDialog(id){const dialog=$(id);if(dialog&&dialog.open)dialog.close();}
  function addToCart(key){if(!products[key])return;if(!cart[key])cart[key]={qty:1,unit:'kg'};saveCart();showToast(lang==='vi'?'Đã thêm sản phẩm vào danh sách yêu cầu.':'Product added to your enquiry list.');}
  function openQuote(){closeDialog('detailDialog');renderCart();$('sendPanel').hidden=true;updateBuyerGuidance();openDialog('quoteDialog');}
  function openDetail(key){
    if(!products[key])return;currentDetail=key;const item=getProduct(key);
    $('detailTitle').textContent=lang==='vi'?item.nameVi:item.nameEn;$('detailDescription').textContent=lang==='vi'?item.descVi:item.descEn;renderDetailFacts(key);
    $('detailPhoto').src=products[key].detailPhoto;$('detailPhoto').alt=lang==='vi'?item.nameVi:item.nameEn;
    $('productModel').dataset.product=key;$('productModel').hidden=true;$('detailPhoto').hidden=false;$('viewerControls').hidden=true;
    $('photoMode').classList.add('active');$('modelMode').classList.remove('active');viewerState={x:-10,y:-28,zoom:1};
    $('detailImageCaption').textContent=lang==='vi'?'Ảnh sản phẩm thực tế':'Actual product photograph';openDialog('detailDialog');
  }
  function renderProcess(){
    const index=Number(document.querySelector('.process-tab.active')?.dataset.stage||0),stage=stages[index];if(!stage)return;
    $('processImage').src=stage.image;$('processImage').alt=stage.alt;$('processCounter').textContent=String(index+1).padStart(2,'0')+' / 04';
    $('processHeading').textContent=lang==='vi'?stage.titleVi:stage.titleEn;$('processDescription').textContent=lang==='vi'?stage.descVi:stage.descEn;
  }
  function selectProcessStage(index){
    const feature=document.querySelector('.process-feature');
    if(feature)feature.classList.add('is-changing');
    document.querySelectorAll('.process-tab').forEach(tab=>tab.classList.toggle('active',Number(tab.dataset.stage)===index));
    renderProcess();
    if(feature)requestAnimationFrame(()=>requestAnimationFrame(()=>feature.classList.remove('is-changing')));
  }
  function buyerLabel(value){
    const labels=lang==='vi'?{retail:'Khách hàng cá nhân',restaurant:'Nhà hàng / quán nướng',dealer:'Đại lý / nhà phân phối',container:'Nhu cầu container'}:{retail:'Individual customer',restaurant:'Restaurant / BBQ',dealer:'Dealer / distributor',container:'Container enquiry'};
    return labels[value]||labels.retail;
  }
  function updateBuyerGuidance(){const buyer=$('buyerType').value,company=$('businessNameField'),port=$('destinationPortField'),guide=$('buyerGuidance');if(company)company.hidden=buyer==='retail';if(port)port.hidden=buyer!=='container';if(guide){const text={retail:'Nhập loại than, số lượng dự kiến và nơi nhận hàng.',restaurant:'Cho biết nhu cầu của nhà hàng và lượng dự kiến.',dealer:'Có thể ghi tên đơn vị, khu vực phân phối và nhu cầu hỏi mẫu.',container:'Nếu đã biết, ghi cảng đến, quy cách đóng gói và lượng dự kiến.'};guide.textContent=text[buyer]||text.retail;}}
  function renderDetailFacts(key){const host=$('detailFacts');if(!host)return;host.replaceChildren();const coffee=key==='coffee';const facts=coffee?[['Nguồn nguyên liệu','Gỗ cà phê'],['Loại sản phẩm','Than củi cà phê'],['Quy cách','Xác nhận theo từng lô']]:[['Nguồn nguyên liệu','Gỗ bạch đàn'],['Loại sản phẩm','Than trắng bạch đàn'],['Quy cách','Xác nhận theo từng lô']];facts.forEach(([label,value])=>{const row=document.createElement('div');row.className='detail-fact';const a=document.createElement('span');a.textContent=label;const b=document.createElement('strong');b.textContent=value;row.append(a,b);host.append(row);});}
  function prepareMessage(event){
    event.preventDefault();const keys=Object.keys(cart).filter(key=>products[key]);
    if(!keys.length){showToast(lang==='vi'?'Bạn hãy chọn ít nhất một sản phẩm trước nhé.':'Please choose at least one product first.');return;}
    const name=$('customerName').value.trim(),phoneNumber=$('customerPhone').value.trim();if(!name||!phoneNumber)return;
    const lines=keys.map(key=>{const item=getProduct(key),qty=cart[key].qty||1,unit=cart[key].unit==='ton'?(lang==='vi'?'tấn':'tonnes'):'kg';return '- '+(lang==='vi'?item.nameVi:item.nameEn)+': '+qty+' '+unit;});
    const location=$('deliveryLocation').value.trim(),notes=$('extraNotes').value.trim(),company=$('businessName').value.trim(),port=$('destinationPort').value.trim();
    const message=lang==='vi'?['TOÀN TÂM - YÊU CẦU BÁO GIÁ','Họ tên: '+name,'Số điện thoại: '+phoneNumber,'Nhóm khách hàng: '+buyerLabel($('buyerType').value),...(company?['Đơn vị: '+company]:[]),...(port?['Cảng đến: '+port]:[]),'Sản phẩm:',...lines,'Địa điểm nhận hàng: '+(location||'Chưa cung cấp'),'Yêu cầu thêm: '+(notes||'Không có'),'Nhờ TOÀN TÂM tư vấn giá, quy cách và tình trạng hàng.'].join('\n'):['TOÀN TÂM - QUOTATION REQUEST','Name: '+name,'Phone: '+phoneNumber,'Customer type: '+buyerLabel($('buyerType').value),...(company?['Company: '+company]:[]),...(port?['Destination port: '+port]:[]),'Products:',...lines,'Delivery location: '+(location||'Not provided'),'Additional requirements: '+(notes||'None'),'Please advise price, specifications and availability.'].join('\n');
    $('preparedMessage').value=message;const contact=contentSettings().contact||{},smsNumber=(contact.sms||phone.sms).replace(/\D/g,'');
    $('openSms').href='sms:+84'+smsNumber.replace(/^0/,'')+'?body='+encodeURIComponent(message);
    $('sendPanel').hidden=false;$('sendPanel').scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  async function copyMessage(){
    const text=$('preparedMessage').value;
    try{await navigator.clipboard.writeText(text);showToast(lang==='vi'?'Đã sao chép nội dung yêu cầu.':'Enquiry message copied.');}
    catch{$('preparedMessage').focus();$('preparedMessage').select();const copied=document.execCommand('copy');showToast(copied?(lang==='vi'?'Đã sao chép nội dung yêu cầu.':'Enquiry message copied.'):(lang==='vi'?'Hãy chọn và sao chép nội dung.':'Please select and copy the message.'));}
  }
  function setModelMode(enabled){
    $('detailPhoto').hidden=enabled;$('productModel').hidden=!enabled;$('viewerControls').hidden=!enabled;
    $('photoMode').classList.toggle('active',!enabled);$('modelMode').classList.toggle('active',enabled);
    if(enabled){$('productModel').dataset.product=currentDetail;requestAnimationFrame(()=>$('productModel').dispatchEvent(new CustomEvent('viewerchange',{detail:viewerState})));$('detailImageCaption').textContent=lang==='vi'?'Mô hình 3D minh họa':'3D concept model';}
    else $('detailImageCaption').textContent=lang==='vi'?'Ảnh sản phẩm thực tế':'Actual product photograph';
  }
  function changeView(action){
    if(action==='left')viewerState.y-=12;if(action==='right')viewerState.y+=12;
    if(action==='in')viewerState.zoom=Math.min(1.7,viewerState.zoom+.1);if(action==='out')viewerState.zoom=Math.max(.65,viewerState.zoom-.1);
    if(action==='reset')viewerState={x:-10,y:-28,zoom:1};
    $('productModel').dispatchEvent(new CustomEvent('viewerchange',{detail:viewerState}));
  }
  $('year').textContent=new Date().getFullYear();
  $('languageToggle').addEventListener('click',()=>setLanguage(lang==='vi'?'en':'vi'));

  function applyTheme(next,save=true){
    const theme=next==='dark'?'dark':'light';
    document.documentElement.dataset.theme=theme;
    const button=$('themeToggle'),isDark=theme==='dark';
    if(button){
      button.textContent=isDark?'☀':'☾';
      button.setAttribute('aria-pressed',String(isDark));
      button.setAttribute('aria-label',lang==='vi'?(isDark?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối'):(isDark?'Switch to light mode':'Switch to dark mode'));
      button.title=button.getAttribute('aria-label');
    }
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content=isDark?'#14291f':'#f0eee6';
    if(save){try{localStorage.setItem('toantam-v6-theme',theme);}catch(e){}}
  }
  $('themeToggle').addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
  applyTheme(document.documentElement.dataset.theme||'light',false);

  const dropdowns=[...document.querySelectorAll('.nav-dropdown')];
  const dropdownCloseTimers=new WeakMap();
  const hoverCapable=()=>window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function clearDropdownClose(dropdown){
    const timer=dropdownCloseTimers.get(dropdown);
    if(timer){window.clearTimeout(timer);dropdownCloseTimers.delete(dropdown);}
  }
  function setDropdown(dropdown,open){
    if(!dropdown)return;
    clearDropdownClose(dropdown);
    dropdown.classList.toggle('is-open',open);
    const trigger=dropdown.querySelector('[data-menu-trigger]'),panel=dropdown.querySelector('.mega-panel');
    if(trigger)trigger.setAttribute('aria-expanded',String(open));
    if(panel)panel.setAttribute('aria-hidden',String(!open));
  }
  function isDropdownSurface(dropdown,target){
    if(!(target instanceof Node))return false;
    const panel=dropdown.querySelector('.mega-panel');
    return dropdown.contains(target)||Boolean(panel&&panel.contains(target));
  }
  function scheduleDropdownClose(dropdown){
    clearDropdownClose(dropdown);
    const timer=window.setTimeout(()=>{
      dropdownCloseTimers.delete(dropdown);
      const panel=dropdown.querySelector('.mega-panel');
      const pointerStillInside=dropdown.matches(':hover')||Boolean(panel&&panel.matches(':hover'));
      if(!pointerStillInside&&!dropdown.contains(document.activeElement))setDropdown(dropdown,false);
    },260);
    dropdownCloseTimers.set(dropdown,timer);
  }
  function handleDropdownPointerLeave(dropdown,event){
    if(!hoverCapable())return;
    if(isDropdownSurface(dropdown,event.relatedTarget)){clearDropdownClose(dropdown);return;}
    if(!dropdown.contains(document.activeElement))scheduleDropdownClose(dropdown);
  }
  function closeDropdowns(except=null){
    dropdowns.forEach(dropdown=>{
      if(dropdown!==except){clearDropdownClose(dropdown);setDropdown(dropdown,false);}
    });
  }
  dropdowns.forEach(dropdown=>{
    const trigger=dropdown.querySelector('[data-menu-trigger]');
    const panel=dropdown.querySelector('.mega-panel');
    trigger.addEventListener('click',event=>{
      event.stopPropagation();
      const open=!dropdown.classList.contains('is-open');
      closeDropdowns(dropdown);setDropdown(dropdown,open);
    });
    dropdown.addEventListener('pointerenter',()=>{
      if(hoverCapable()){
        clearDropdownClose(dropdown);
        closeDropdowns(dropdown);setDropdown(dropdown,true);
      }
    });
    dropdown.addEventListener('pointerleave',event=>handleDropdownPointerLeave(dropdown,event));
    if(panel){
      panel.addEventListener('pointerenter',()=>clearDropdownClose(dropdown));
      panel.addEventListener('pointerleave',event=>handleDropdownPointerLeave(dropdown,event));
    }
    trigger.addEventListener('keydown',event=>{
      if(event.key==='ArrowDown'){event.preventDefault();setDropdown(dropdown,true);dropdown.querySelector('.mega-link')?.focus();}
    });
  });

  const searchEntries=[
    {titleVi:'Than trắng bạch đàn',titleEn:'Eucalyptus white charcoal',descVi:'Sản phẩm từ gỗ bạch đàn',descEn:'Product made from eucalyptus wood',target:'#product-eucalyptus',keywords:'than trắng bạch đàn eucalyptus charcoal gỗ bạch đàn'},
    {titleVi:'Than củi cà phê',titleEn:'Coffee wood charcoal',descVi:'Than củi làm từ gỗ cà phê',descEn:'Charcoal made from coffee wood',target:'#product-coffee',keywords:'than củi cà phê coffee wood charcoal'},
    {titleVi:'Câu chuyện gia đình TOÀN TÂM',titleEn:'The TOÀN TÂM family story',descVi:'Tìm hiểu về xưởng gia đình',descEn:'Learn about the family workshop',target:'#story',keywords:'về chúng tôi câu chuyện gia đình xưởng'},
    {titleVi:'Hình ảnh xưởng',titleEn:'Workshop photographs',descVi:'Ảnh sản phẩm và đóng gói',descEn:'Product and packing photographs',target:'#gallery',keywords:'hình ảnh ảnh chụp than đóng gói thùng'},
    {titleVi:'Quy trình tham khảo',titleEn:'Reference process',descVi:'Các công đoạn trong hình ảnh tư liệu',descEn:'Stages shown in reference photographs',target:'#process',keywords:'quy trình lò nung nguyên liệu thành phẩm'},
    {titleVi:'Bán sỉ và hợp tác',titleEn:'Wholesale and partnerships',descVi:'Nhu cầu nhà hàng, đại lý và đối tác',descEn:'For restaurants, dealers and business partners',target:'#wholesale',keywords:'bán sỉ đại lý nhà phân phối nhà hàng container hợp tác'},
    {titleVi:'Câu hỏi thường gặp',titleEn:'Frequently asked questions',descVi:'Thông tin đặt hàng và sản phẩm',descEn:'Product and ordering information',target:'#faq',keywords:'faq câu hỏi giá số lượng vận chuyển'},
    {titleVi:'Chính sách chất lượng & đổi trả',titleEn:'Product quality & returns',descVi:'Thông tin hiện có về chất lượng và đổi trả',descEn:'Current information about product quality and returns',target:'#faq-quality',keywords:'bảo hành đổi trả hư hỏng sai lệch chất lượng'},
    {titleVi:'Điều khoản đặt hàng',titleEn:'Ordering terms',descVi:'Giá, quy cách, số lượng và giao nhận',descEn:'Price, specifications, quantity and delivery',target:'#faq-terms',keywords:'điều khoản mua hàng đơn hàng giao nhận vận chuyển'},
    {titleVi:'Quyền riêng tư',titleEn:'Privacy',descVi:'Cách website xử lý thông tin yêu cầu',descEn:'How the website handles enquiry information',target:'#faq-privacy',keywords:'quyền riêng tư dữ liệu cá nhân thông tin khách hàng'},
    {titleVi:'Liên hệ TOÀN TÂM',titleEn:'Contact TOÀN TÂM',descVi:'Gọi điện hoặc liên hệ qua Zalo',descEn:'Call or contact us on Zalo',target:'#contact',keywords:'liên hệ hỗ trợ số điện thoại zalo'}
  ];
  function normalizeSearchText(value){return String(value||'').toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim();}
  function renderSearchResults(query){
    const panel=$('searchResults'),input=$('siteSearchInput');
    if(!panel||!input)return [];
    panel.replaceChildren();
    const normalized=normalizeSearchText(query);
    if(!normalized){panel.hidden=true;input.setAttribute('aria-expanded','false');return [];}
    const words=normalized.split(/\s+/).filter(Boolean);
    const results=searchEntries.map(item=>{
      const searchable=normalizeSearchText([item.titleVi,item.titleEn,item.descVi,item.descEn,item.keywords].join(' '));
      const score=words.reduce((sum,word)=>sum+(searchable.includes(word)?1:0),0);
      return {item,score};
    }).filter(result=>result.score>0).sort((a,b)=>b.score-a.score).slice(0,6);
    if(!results.length){
      const empty=document.createElement('div');empty.className='search-empty';
      empty.textContent=lang==='vi'?'Chưa tìm thấy nội dung phù hợp. Thử “bạch đàn” hoặc “gỗ cà phê”.':en.noSearchResults;
      panel.append(empty);
    }else{
      results.forEach(({item})=>{
        const link=document.createElement('a');link.className='search-result';link.href=item.target;link.setAttribute('role','option');
        const icon=document.createElement('span');icon.className='search-result-icon';icon.textContent='⌕';
        const copy=document.createElement('span');copy.className='search-result-copy';
        const title=document.createElement('strong'),description=document.createElement('small');
        title.textContent=lang==='vi'?item.titleVi:item.titleEn;description.textContent=lang==='vi'?item.descVi:item.descEn;
        copy.append(title,description);
        const arrow=document.createElement('span');arrow.className='search-result-arrow';arrow.textContent='↗';
        link.append(icon,copy,arrow);
        link.addEventListener('click',event=>{event.preventDefault();navigateToSearchResult(item.target);});
        panel.append(link);
      });
    }
    panel.hidden=false;input.setAttribute('aria-expanded','true');
    return results.map(result=>result.item);
  }
  function navigateToSearchResult(target){
    const section=document.querySelector(target);
    $('searchResults').hidden=true;$('siteSearchInput').setAttribute('aria-expanded','false');$('siteSearch').classList.remove('is-open');
    closeDropdowns();$('mainNav').classList.remove('open');$('navToggle').setAttribute('aria-expanded','false');$('navToggle').textContent='☰';
    if(section){if(section instanceof HTMLDetailsElement)section.open=true;history.replaceState(null,'',target);section.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}
  }
  $('siteSearchInput').addEventListener('input',event=>renderSearchResults(event.target.value));
  $('siteSearchInput').addEventListener('focus',event=>{if(event.target.value.trim())renderSearchResults(event.target.value);});
  $('siteSearch').addEventListener('submit',event=>{
    event.preventDefault();const results=renderSearchResults($('siteSearchInput').value);
    if(results.length)navigateToSearchResult(results[0].target);
    else if($('siteSearchInput').value.trim())showToast(lang==='vi'?'Chưa tìm thấy nội dung phù hợp.':'No matching content found.');
  });
  $('mobileSearchToggle').addEventListener('click',()=>{
    const form=$('siteSearch'),open=!form.classList.contains('is-open');
    form.classList.toggle('is-open',open);
    if(open){$('mainNav').classList.remove('open');$('navToggle').setAttribute('aria-expanded','false');$('navToggle').textContent='☰';closeDropdowns();$('siteSearchInput').focus();}
    else{$('searchResults').hidden=true;$('siteSearchInput').setAttribute('aria-expanded','false');}
  });
  document.addEventListener('click',event=>{
    if(!document.querySelector('.site-header').contains(event.target)){
      closeDropdowns();
      if(window.matchMedia('(max-width: 920px)').matches){
        $('mainNav').classList.remove('open');$('navToggle').setAttribute('aria-expanded','false');$('navToggle').textContent='☰';
      }
    }
    if(!$('siteSearch').contains(event.target)&&!$('mobileSearchToggle').contains(event.target)){
      $('searchResults').hidden=true;$('siteSearchInput').setAttribute('aria-expanded','false');
      if(window.matchMedia('(max-width: 920px)').matches)$('siteSearch').classList.remove('is-open');
    }
  });
  document.addEventListener('keydown',event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){
      event.preventDefault();$('siteSearch').classList.add('is-open');$('mainNav').classList.remove('open');$('navToggle').setAttribute('aria-expanded','false');$('navToggle').textContent='☰';$('siteSearchInput').focus();
    }
    if(event.key==='Escape'){
      closeDropdowns();$('searchResults').hidden=true;$('siteSearchInput').setAttribute('aria-expanded','false');$('siteSearch').classList.remove('is-open');
      if(window.matchMedia('(max-width: 920px)').matches){$('mainNav').classList.remove('open');$('navToggle').setAttribute('aria-expanded','false');$('navToggle').textContent='☰';}
    }
  });

  $('navToggle').addEventListener('click',()=>{const open=$('mainNav').classList.toggle('open');$('navToggle').setAttribute('aria-expanded',String(open));$('navToggle').textContent=open?'×':'☰';if(open){$('siteSearch').classList.remove('is-open');$('searchResults').hidden=true;}else closeDropdowns();});
  document.querySelectorAll('#mainNav a').forEach(link=>link.addEventListener('click',()=>{
    const target=document.querySelector(link.getAttribute('href'));
    if(target instanceof HTMLDetailsElement)target.open=true;
    $('mainNav').classList.remove('open');$('navToggle').setAttribute('aria-expanded','false');$('navToggle').textContent='☰';closeDropdowns();
  }));
  document.querySelectorAll('.header-support .mega-link').forEach(link=>link.addEventListener('click',()=>closeDropdowns()));
  $('openQuote').addEventListener('click',openQuote);$('mobileQuote').addEventListener('click',openQuote);$('contactQuote').addEventListener('click',openQuote);
  $('detailAdd').addEventListener('click',()=>{addToCart(currentDetail);openQuote();});
  document.querySelectorAll('[data-add]').forEach(button=>button.addEventListener('click',()=>{addToCart(button.dataset.add);openQuote();}));
  document.querySelectorAll('[data-detail]').forEach(button=>button.addEventListener('click',()=>openDetail(button.dataset.detail)));
  document.querySelectorAll('[data-buyer]').forEach(button=>button.addEventListener('click',()=>{$('buyerType').value=button.dataset.buyer;openQuote();}));
  document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>closeDialog(button.dataset.close)));
  document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}}));
  document.querySelectorAll('.process-tab').forEach(tab=>tab.addEventListener('click',()=>selectProcessStage(Number(tab.dataset.stage))));
  $('buyerType').addEventListener('change',updateBuyerGuidance);
  $('quoteForm').addEventListener('submit',prepareMessage);$('copyMessage').addEventListener('click',copyMessage);
  $('photoMode').addEventListener('click',()=>setModelMode(false));$('modelMode').addEventListener('click',()=>setModelMode(true));
  document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>changeView(button.dataset.view)));
  const canvas=$('charcoalCanvas');let dragging=false,lastX=0,lastY=0;
  canvas.addEventListener('pointerdown',event=>{if($('productModel').hidden)return;dragging=true;lastX=event.clientX;lastY=event.clientY;canvas.setPointerCapture(event.pointerId);});
  canvas.addEventListener('pointermove',event=>{if(!dragging)return;viewerState.y+=(event.clientX-lastX)*.65;viewerState.x+=(event.clientY-lastY)*.65;lastX=event.clientX;lastY=event.clientY;$('productModel').dispatchEvent(new CustomEvent('viewerchange',{detail:viewerState}));});
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,()=>dragging=false));
  applyContent();renderCart();renderProcess();updateBuyerGuidance();
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // V6.2: one intentional hero entrance; keep motion tied to user actions instead of repeated scroll reveals.
  const header=document.querySelector('.site-header'),progress=$('scrollProgressBar');
  let scrollFrame=0;
  function updateScrollDecor(){
    const top=window.scrollY||document.documentElement.scrollTop;
    const max=document.documentElement.scrollHeight-window.innerHeight;
    if(header)header.classList.toggle('is-scrolled',top>12);
    if(progress)progress.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,top/max)):0)+')';
    scrollFrame=0;
  }
  window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScrollDecor);},{passive:true});
  updateScrollDecor();
  const heroVisual=document.querySelector('.hero-visual');
  if(heroVisual&&!reducedMotion&&window.matchMedia('(pointer:fine)').matches){
    heroVisual.addEventListener('pointermove',event=>{
      const rect=heroVisual.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;
      heroVisual.style.setProperty('--hero-tilt-x',(x*2.2).toFixed(2)+'deg');
      heroVisual.style.setProperty('--hero-tilt-y',(-y*1.6).toFixed(2)+'deg');
    });
    heroVisual.addEventListener('pointerleave',()=>{heroVisual.style.setProperty('--hero-tilt-x','0deg');heroVisual.style.setProperty('--hero-tilt-y','0deg');});
  }
  const sectionObserver='IntersectionObserver'in window?new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){
      const id=entry.target.id;
      document.querySelectorAll('.main-nav [data-nav-section]').forEach(item=>{
        if(item.dataset.navSection===id)item.setAttribute('aria-current','location');
        else item.removeAttribute('aria-current');
      });
    }
  }),{rootMargin:'-28% 0px -62% 0px'}):null;
  if(sectionObserver)document.querySelectorAll('main section[id]').forEach(section=>sectionObserver.observe(section));
  window.addEventListener('storage',event=>{if(event.key===CONTENT_KEY||event.key==='toantam_admin_beta_v1'){applyContent();renderCart();}});
})();