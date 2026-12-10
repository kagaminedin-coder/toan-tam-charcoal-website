'use strict';
const $=id=>document.getElementById(id);
const data={
 eucalyptus:{vi:'Than trắng bạch đàn',en:'Eucalyptus white charcoal',descVi:'Từ gỗ bạch đàn. Quy cách thanh, phân hạng và thông số được xác nhận theo từng lô.',descEn:'Made from eucalyptus wood. Stick sizes, grades and specifications are confirmed by batch.'},
 coffee:{vi:'Than trắng gỗ cà phê',en:'Coffee wood white charcoal',descVi:'Từ thân và cành cây cà phê, không phải hạt hay bã cà phê. Quy cách theo từng lô.',descEn:'Made from coffee tree trunks and branches, not coffee beans or grounds. Specifications confirmed by batch.'}
};
const productPhotoSrc={
 eucalyptus:'assets/workshop/eucalyptus-rack.webp',
 coffee:'assets/workshop/coffee-boxes.webp'
};
const detailPhotoSrc={
 eucalyptus:'assets/workshop/eucalyptus-close.webp',
 coffee:'assets/workshop/coffee-sack.webp'
};
const stages=[
 ['forest','Rừng bạch đàn','Eucalyptus plantation','Nguồn gỗ bạch đàn được lựa chọn riêng.','Eucalyptus is selected separately.'],
 ['coffee-farm','Vườn cà phê','Coffee plantation','Nguyên liệu sử dụng là gỗ thân và cành cây cà phê.','The raw material is coffee tree trunks and branches.'],
 ['logs','Tập kết và sơ chế','Wood preparation','Gỗ được cắt và tập kết trước khi vào lò. Ảnh tư liệu chụp tại Scotland.','Wood is cut and stacked before firing. Reference photograph taken in Scotland.'],
 ['kiln','Nung và ra than','Firing and unloading','Khi mẻ nung hoàn tất, thợ đưa than nóng ra khỏi lò.','At the end of firing, workers draw the hot charcoal from the kiln.'],
 ['cooling','Nung hoàn thiện & làm nguội','Finishing & cooling','Than nóng được làm nguội bằng hỗn hợp tro/cát.','Hot charcoal is cooled with an ash/sand mixture.'],
 ['packing','Phân loại và đóng gói','Sorting & packing','Than nguội được phân loại, kiểm tra và đóng gói.','Cooled charcoal is sorted, checked and packed.'],
 ['truck','Chuẩn bị vận chuyển','Transport planning','Bao bì và phương án giao nhận xác nhận theo từng đơn hàng.','Packaging and delivery arrangements are confirmed by order.']
];
const productPhotoLabels = {
 eucalyptus: ['Than trắng bạch đàn · ảnh xưởng cung cấp','Eucalyptus white charcoal · workshop photo'],
 coffee: ['Than trắng gỗ cà phê · ảnh xưởng cung cấp','Coffee wood white charcoal · workshop photo']
};
const stagePhotoLabels = {
 forest: ['Rừng bạch đàn tại Việt Nam','Eucalyptus plantation in Vietnam'],
 'coffee-farm': ['Vườn cà phê gần Đà Lạt','Coffee plantation near Da Lat'],
 logs: ['Gỗ bạch đàn đã cắt tại Scotland','Cut eucalyptus logs in Scotland'],
 kiln: ['Thợ ra than tại Vietnam Binchotan','Charcoal being drawn from a kiln at Vietnam Binchotan'],
 cooling: ['Dùng cát làm nguội than tại Vietnam Binchotan','Cooling hot charcoal with sand at Vietnam Binchotan'],
 packing: ['Than gỗ cà phê được xếp vào thùng · ảnh xưởng cung cấp','Coffee-wood charcoal packed into boxes · workshop photo'],
 truck: ['Tàu container tại cảng Hải Phòng','Container ship in Hai Phong']
};
let lang='vi', stage=0, detailKey='eucalyptus', isModel=false, cart={}, toastTimer;
const tr=(vi,en)=>lang==='vi'?vi:en;
const transNodes=[...document.querySelectorAll('[data-en]')]; transNodes.forEach(el=>el.dataset.vi=el.innerHTML);
function updateLang(){document.documentElement.lang=lang;transNodes.forEach(el=>el.innerHTML=lang==='vi'?el.dataset.vi:el.dataset.en);$('lang').textContent=lang==='vi'?'VI / EN':'EN / VI';document.title=tr('TOÀN TÂM | Than trắng từ gỗ tự nhiên','TOÀN TÂM | White charcoal from natural wood');renderStages();renderCart();updateDetail();$('request').hidden=true;}
$('lang').onclick=()=>{lang=lang==='vi'?'en':'vi';updateLang()};
$('menu').onclick=()=>{$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',String($('nav').classList.contains('open')))};
$('nav').querySelectorAll('a').forEach(a=>a.onclick=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')});
$('year').textContent=new Date().getFullYear();
function renderStages(){ $('steps').replaceChildren();stages.forEach((s,i)=>{let b=document.createElement('button');b.className='step'+(i===stage?' active':'');b.setAttribute('aria-pressed',String(i===stage));let n=document.createElement('b');n.textContent=String(i+1).padStart(2,'0');let t=document.createElement('span');t.textContent=tr(s[1],s[2]);b.append(n,t);b.onclick=()=>{stage=i;renderStages();$('steps').children[i].focus()};$('steps').append(b)});let s=stages[stage];$('stageImg').src=s[0]==='packing'?'assets/workshop/coffee-boxes.webp':'assets/documentary/'+s[0]+'.webp';$('stageImg').alt=tr(...stagePhotoLabels[s[0]]);$('stageNote').textContent=s[0]==='packing'?tr('Ảnh thực tế từ xưởng','Workshop photo'):tr('Ảnh tư liệu','Documentary photograph');$('stageNo').textContent=String(stage+1).padStart(2,'0')+' / 07';$('stageTitle').textContent=tr(s[1],s[2]);$('stageDesc').textContent=tr(s[3],s[4]);}
function show(id){const dialog=$(id);if(!dialog.open)dialog.showModal()}
function close(id){$(id).close()}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>close(b.dataset.close));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
function announce(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2300)}
function add(key){if(!cart[key])cart[key]={qty:1,unit:'kg'};renderCart();$('request').hidden=true;announce(tr('Đã thêm vào danh sách mua','Added to quote list'))}
function openCart(){close('detail');renderCart();show('cart')}
document.querySelectorAll('[data-open-cart]').forEach(b=>b.onclick=openCart);
document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{add(b.dataset.add);openCart()});
document.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>{$('customer').value=b.dataset.type;openCart()});
$('detailAdd').onclick=()=>{add(detailKey);openCart()};
document.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>{detailKey=b.dataset.detail;isModel=false;updateDetail();show('detail')});
function updateDetail(){let p=data[detailKey];$('detailTitle').textContent=p[lang];$('detailImg').src=detailPhotoSrc[detailKey];$('detailImg').alt=tr(...productPhotoLabels[detailKey]);$('detailDesc').textContent=tr(p.descVi,p.descEn);$('productModel').dataset.product=detailKey;$('detailImg').hidden=isModel;$('productModel').hidden=!isModel;$('viewerControls').hidden=!isModel;$('photoTab').classList.toggle('active',!isModel);$('modelTab').classList.toggle('active',isModel);$('detailNote').textContent=isModel?tr('Mô hình minh họa 3D','3D concept illustration'):tr(...productPhotoLabels[detailKey]);}
$('photoTab').onclick=()=>{isModel=false;updateDetail()};$('modelTab').onclick=()=>{isModel=true;updateDetail();sendView()};
let x=-10,y=-28,z=1, drag=null;
function sendView(){$('productModel').dispatchEvent(new CustomEvent('viewerchange',{detail:{x,y,zoom:z}}))}
function view(action){if(action==='left')y-=18;else if(action==='right')y+=18;else if(action==='in')z=Math.min(1.5,z+.12);else if(action==='out')z=Math.max(.7,z-.12);else{x=-10;y=-28;z=1}sendView()}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>view(b.dataset.view));
$('productModel').addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)});
$('productModel').addEventListener('pointermove',e=>{if(!drag)return;y+=(e.clientX-drag.x)*.65;x=Math.max(-35,Math.min(35,x+(e.clientY-drag.y)*.45));drag={x:e.clientX,y:e.clientY};sendView()});
['pointerup','pointercancel','lostpointercapture'].forEach(e=>$('productModel').addEventListener(e,()=>drag=null));
$('productModel').onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();view({ArrowLeft:'left',ArrowRight:'right',ArrowUp:'in',ArrowDown:'out'}[e.key])}};
function renderCart(){const items=$('cartItems');items.replaceChildren();let keys=Object.keys(cart);$('count').textContent=keys.length;
 if(!keys.length){let empty=document.createElement('div');empty.className='empty';empty.textContent=tr('Chưa chọn sản phẩm. Bạn vẫn có thể gửi yêu cầu tư vấn chung.','No product selected. You can still request general advice.');let a=document.createElement('button');a.type='button';a.className='btn outline dark full';a.textContent=tr('Xem và chọn sản phẩm','Explore products');a.onclick=()=>{close('cart');location.hash='products'};items.append(empty,a);return}
 keys.forEach(key=>{let p=data[key], row=document.createElement('div');row.className='cart-row';let im=document.createElement('img');im.src=productPhotoSrc[key];im.alt=tr(...productPhotoLabels[key]);let mid=document.createElement('div'),name=document.createElement('b');name.textContent=p[lang];let qty=document.createElement('div');qty.className='qty';let input=document.createElement('input');input.type='number';input.min='0.01';input.step='any';input.max='1000000';input.value=cart[key].qty;input.setAttribute('aria-label',tr('Số lượng','Quantity')+' '+p[lang]);input.onchange=()=>{let v=Number(input.value);cart[key].qty=Number.isFinite(v)&&v>0?Math.min(1000000,v):1;input.value=cart[key].qty;$('request').hidden=true};let unit=document.createElement('select');unit.setAttribute('aria-label',tr('Đơn vị','Unit'));[['kg','kg','kg'],['ton','tấn','tonnes'],['container','container','containers']].forEach(([v,vi,en])=>{let o=new Option(tr(vi,en),v);unit.add(o)});unit.value=cart[key].unit;unit.onchange=()=>{cart[key].unit=unit.value;$('request').hidden=true};qty.append(input,unit);mid.append(name,qty);let remove=document.createElement('button');remove.className='remove';remove.type='button';remove.textContent='×';remove.setAttribute('aria-label',tr('Xóa ','Remove ')+p[lang]);remove.onclick=()=>{delete cart[key];renderCart();$('request').hidden=true};row.append(im,mid,remove);items.append(row)});let more=document.createElement('button');more.type='button';more.className='btn outline dark full';more.textContent=tr('＋ Chọn thêm sản phẩm','＋ Choose more products');more.onclick=()=>{close('cart');location.hash='products'};items.append(more)
}
$('quoteForm').addEventListener('input',()=>{$('request').hidden=true;if($('formFeedback'))$('formFeedback').textContent='';});
const appleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const smsSeparator = appleMobile ? '&' : '?';
$('quoteForm').addEventListener('submit',e=>{
 e.preventDefault();
 const items=Object.keys(cart).map(k=>'• '+data[k][lang]+': '+cart[k].qty+' '+(cart[k].unit==='ton'?tr('tấn','tonnes'):cart[k].unit==='container'?'container':'kg'));
 const f=[
  tr('YÊU CẦU BÁO GIÁ — TOÀN TÂM','QUOTE REQUEST — TOÀN TÂM'),
  tr('Họ tên: ','Name: ')+$('name').value.trim(),
  tr('SĐT: ','Phone: ')+$('phone').value.trim(),
  tr('Khách hàng: ','Customer: ')+$('customer').selectedOptions[0].textContent,
  tr('Sản phẩm:','Products:'),
  ...(items.length?items:[tr('Cần tư vấn loại than và số lượng','Please advise on charcoal type and quantity')]),
  tr('Nơi nhận: ','Delivery location: ')+($('delivery').value.trim()||'—'),
  tr('Ghi chú: ','Notes: ')+($('notes').value.trim()||'—'),
  '',
  tr('Vui lòng xác nhận giá, quy cách và khả năng cung ứng.','Please confirm price, specifications and availability.')
 ];
 $('message').value=f.join('\n');
 $('sms').href='sms:+84913442436'+smsSeparator+'body='+encodeURIComponent($('message').value);
 $('zaloOpen').href='https://zalo.me/0867795377';
 $('request').hidden=false;
 $('status').textContent='';
 $('zaloStatus').textContent='';
 $('formFeedback').textContent=tr('Đã tạo nội dung đơn hàng. Kéo xuống bên dưới để sao chép và gửi qua Zalo, hoặc mở SMS.','Your order message is ready. Scroll down to copy it for Zalo or open SMS.');
 $('request').scrollIntoView({block:'start',behavior:'smooth'});
 $('request').focus({preventScroll:true});
});
async function copyOrder(target){
 const message=$('message');
 try{
  if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(message.value);return true;}
  throw new Error('Clipboard API unavailable');
 }catch{
  message.focus();message.select();
  try{if(document.execCommand('copy'))return true;}catch{}
  target.textContent=tr('Nội dung đã được chọn. Nhấn Ctrl+C để sao chép.','Message selected. Press Ctrl+C to copy.');
  return false;
 }
}
$('zaloCopy').onclick=async()=>{const ok=await copyOrder($('zaloStatus'));$('zaloStatus').textContent=ok?tr('Đã sao chép! Bấm “Mở Zalo”, chọn cuộc trò chuyện với 086 779 5377, dán nội dung và tự bấm Gửi.','Copied! Next, choose “Open Zalo”, open the conversation with 086 779 5377, paste the message and press Send.'):tr('Nội dung đã được chọn bên trên. Nhấn Ctrl+C hoặc Sao chép, sau đó mở Zalo và dán vào cuộc trò chuyện với 086 779 5377.','The message is selected above. Press Ctrl+C or Copy, then open Zalo and paste it into the conversation with 086 779 5377.');};
$('copy').onclick=async()=>{const ok=await copyOrder($('status'));if(ok)$('status').textContent=tr('Đã sao chép nội dung. Bạn có thể dán vào Zalo hoặc ứng dụng Tin nhắn.','Copied. Paste it into Zalo or your messaging app.');else $('status').textContent=tr('Nội dung đã được chọn. Nhấn Ctrl+C để sao chép.','Message selected. Press Ctrl+C to copy.');};
updateLang();

// Subtle entry motion, never hides content if scripts are unavailable.
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');io.unobserve(e.target)}}),{threshold:.15});
 document.querySelectorAll('.product,.process-stage,.wholesale-image,.wholesale-copy').forEach(e=>io.observe(e));
}
