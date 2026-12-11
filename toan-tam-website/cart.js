/* TOÀN TÂM V6.7 — cart shared with the existing V6 enquiry list */
'use strict';
(() => {
  const KEY='toantam-v6-cart';
  const PHONE='0913442436';
  const ZALO='0867795377';
  const PRICE_PER_KG=12000;
  const products={
    eucalyptus:{name:'Than trắng bạch đàn',photo:'assets/workshop/eucalyptus-white-charcoal.webp'},
    coffee:{name:'Than củi cà phê',photo:'assets/workshop/coffee-wood-charcoal.webp'}
  };
  const $=(s,r=document)=>r.querySelector(s);
  const money=value=>new Intl.NumberFormat('vi-VN').format(Math.round(value))+'đ';
  const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return v&&typeof v==='object'?v:{};}catch{return {};}};
  let cart=load(),toastTimer;
  const drawerMarkup=`
    <div class="tt-cart-backdrop" id="ttCartBackdrop" hidden></div>
    <aside class="tt-cart-drawer" id="ttCartDrawer" aria-hidden="true" aria-label="Giỏ hàng">
      <div class="tt-cart-head"><div><small>TOÀN TÂM · ORDER</small><h2>Giỏ hàng <span id="ttCartHeadingCount">(0)</span></h2></div><button class="tt-cart-close" type="button" data-tt-cart-close aria-label="Đóng">×</button></div>
      <div class="tt-cart-body">
        <div id="ttCartItems"></div>
        <div class="tt-cart-empty" id="ttCartEmpty" hidden>Giỏ hàng đang trống.<br>Hãy chọn sản phẩm để bắt đầu.</div>
        <div class="tt-cart-summary"><span>Tạm tính</span><strong id="ttCartSubtotal">0đ</strong></div>
        <p class="tt-cart-disclaimer">Giá tham khảo 12.000đ/kg. Tạm tính chưa gồm vận chuyển; giá, tình trạng hàng và thời gian giao sẽ được TOÀN TÂM xác nhận trước khi chốt.</p>
        <button class="tt-cart-checkout" id="ttCartCheckout" type="button">TIẾN HÀNH ĐẶT HÀNG</button>
        <form class="tt-cart-form" id="ttCartForm" hidden>
          <h3>Thông tin nhận hàng</h3>
          <label>Họ và tên *<input name="name" id="ttCustomerName" autocomplete="name" required></label>
          <label>Số điện thoại *<input name="phone" id="ttCustomerPhone" type="tel" autocomplete="tel" required></label>
          <label>Địa chỉ nhận hàng *<input name="address" id="ttCustomerAddress" autocomplete="street-address" required placeholder="Phường/xã, quận/huyện, tỉnh/thành"></label>
          <label>Ghi chú thêm<textarea name="note" id="ttCustomerNote" rows="2" placeholder="Thời gian mong muốn, yêu cầu giao nhanh..."></textarea></label>
          <button type="submit">TẠO YÊU CẦU ĐẶT HÀNG</button>
          <p class="tt-cart-note">Website chưa nhận thanh toán trực tuyến. Bạn sẽ kiểm tra nội dung và tự gửi cho TOÀN TÂM qua Zalo hoặc SMS.</p>
        </form>
        <div class="tt-cart-ready" id="ttCartReady" hidden>
          <textarea id="ttCartMessage" rows="8" readonly aria-label="Nội dung yêu cầu đặt hàng"></textarea>
          <div class="tt-cart-ready-actions"><button type="button" id="ttCopyMessage">Sao chép</button><a href="https://zalo.me/0867795377" target="_blank" rel="noopener">Mở Zalo ↗</a><a id="ttSmsLink" href="#">SMS ↗</a></div>
          <p class="tt-cart-note">Bạn dán nội dung đã sao chép vào cuộc trò chuyện Zalo để gửi yêu cầu. Đơn hàng chỉ được xác nhận sau khi TOÀN TÂM phản hồi.</p>
        </div>
      </div>
    </aside>
    <div class="tt-cart-toast" id="ttCartToast" role="status" aria-live="polite"></div>`;
  if(!$('#ttCartDrawer'))document.body.insertAdjacentHTML('beforeend',drawerMarkup);
  const backdrop=$('#ttCartBackdrop'),drawer=$('#ttCartDrawer'),itemsHost=$('#ttCartItems');
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(cart));}catch{}render();}
  function totalCount(){return Object.values(cart).reduce((n,item)=>n+Math.max(0,Number(item.qty)||0),0);}
  function itemTotal(item){return PRICE_PER_KG*(Number(item.qty)||0)*(item.unit==='ton'?1000:1);}
  function subtotal(){return Object.entries(cart).reduce((sum,[id,item])=>products[id]?sum+itemTotal(item):sum,0);}
  function render(){
    const entries=Object.entries(cart).filter(([id,item])=>products[id]&&Number(item.qty)>0);
    document.querySelectorAll('[data-cart-count]').forEach(node=>node.textContent=String(totalCount()));
    const heading=$('#ttCartHeadingCount');if(heading)heading.textContent='('+totalCount()+')';
    const empty=$('#ttCartEmpty');if(empty)empty.hidden=entries.length!==0;
    if(itemsHost)itemsHost.innerHTML=entries.map(([id,item])=>{
      const p=products[id],unit=item.unit==='ton'?'ton':'kg',qty=Number(item.qty)||1;
      return `<div class="tt-cart-row" data-cart-row="${id}">
        <img src="${p.photo}" alt="">
        <div class="tt-cart-row-main"><strong>${p.name}</strong><small>12.000đ / kg</small>
          <div class="tt-cart-row-controls"><input type="number" min="${unit==='ton'?'0.001':'1'}" step="${unit==='ton'?'0.001':'1'}" value="${qty}" data-cart-qty="${id}" aria-label="Số lượng">
          <select data-cart-unit="${id}" aria-label="Đơn vị"><option value="kg" ${unit==='kg'?'selected':''}>kg</option><option value="ton" ${unit==='ton'?'selected':''}>tấn</option></select></div>
        </div>
        <button class="tt-cart-remove" type="button" data-cart-remove="${id}" aria-label="Xóa sản phẩm">×</button>
      </div>`;
    }).join('');
    const sum=$('#ttCartSubtotal');if(sum)sum.textContent=money(subtotal());
    const checkout=$('#ttCartCheckout');if(checkout)checkout.disabled=entries.length===0;
  }
  function toast(message){const node=$('#ttCartToast');if(!node)return;node.textContent=message;node.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('is-visible'),2200);}
  function open(options={}){
    if(!backdrop||!drawer)return;
    backdrop.hidden=false;drawer.hidden=false;
    requestAnimationFrame(()=>{backdrop.classList.add('is-open');drawer.classList.add('is-open');drawer.setAttribute('aria-hidden','false');});
    document.body.classList.add('tt-cart-open');
    if(options.checkout){$('#ttCartForm').hidden=false;$('#ttCartReady').hidden=true;setTimeout(()=>$('#ttCartForm')?.scrollIntoView({behavior:'smooth',block:'nearest'}),120);}
    render();
  }
  function close(){
    if(!backdrop||!drawer)return;
    backdrop.classList.remove('is-open');drawer.classList.remove('is-open');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('tt-cart-open');
    setTimeout(()=>{backdrop.hidden=true;drawer.hidden=true;},260);
  }
  function add(id,qty=1,unit='kg'){
    if(!products[id])return;
    const amount=Math.max(unit==='ton'?.001:1,Number(qty)||1),existing=cart[id];
    if(existing){
      if((existing.unit||'kg')===unit)existing.qty=(Number(existing.qty)||0)+amount;
      else{
        const currentKg=(Number(existing.qty)||0)*((existing.unit||'kg')==='ton'?1000:1);
        const addedKg=amount*(unit==='ton'?1000:1);
        cart[id]={qty:currentKg+addedKg,unit:'kg'};
      }
    }else cart[id]={qty:amount,unit};
    persist();toast('Đã thêm '+products[id].name+' vào giỏ hàng.');
  }
  document.addEventListener('click',event=>{
    if(event.target.closest('[data-cart-open]')){event.preventDefault();open();return;}
    if(event.target.closest('[data-tt-cart-close]')||event.target===backdrop){close();return;}
    const remove=event.target.closest('[data-cart-remove]');
    if(remove){delete cart[remove.dataset.cartRemove];persist();$('#ttCartForm').hidden=true;$('#ttCartReady').hidden=true;return;}
    const checkout=event.target.closest('#ttCartCheckout');
    if(checkout&&!checkout.disabled){$('#ttCartForm').hidden=false;$('#ttCartReady').hidden=true;$('#ttCartForm').scrollIntoView({behavior:'smooth',block:'nearest'});}
    if(event.target.closest('#ttCopyMessage')){
      const field=$('#ttCartMessage');
      if(field){field.focus();field.select();if(navigator.clipboard?.writeText)navigator.clipboard.writeText(field.value).then(()=>toast('Đã sao chép nội dung đặt hàng.')).catch(()=>{document.execCommand('copy');toast('Đã sao chép nội dung đặt hàng.');});else{document.execCommand('copy');toast('Đã sao chép nội dung đặt hàng.');}}
    }
  });
  drawer.addEventListener('change',event=>{
    const qty=event.target.closest('[data-cart-qty]');
    if(qty){const id=qty.dataset.cartQty;if(cart[id])cart[id].qty=Math.max(cart[id].unit==='ton'?.001:1,Number(qty.value)||1);persist();return;}
    const unit=event.target.closest('[data-cart-unit]');
    if(unit){const id=unit.dataset.cartUnit;if(cart[id]){const old=cart[id].unit||'kg',next=unit.value;if(old!==next){const kg=(Number(cart[id].qty)||1)*(old==='ton'?1000:1);cart[id]={qty:kg/(next==='ton'?1000:1),unit:next};}}persist();}
  });
  $('#ttCartForm').addEventListener('submit',event=>{
    event.preventDefault();
    const name=$('#ttCustomerName').value.trim(),phone=$('#ttCustomerPhone').value.trim(),address=$('#ttCustomerAddress').value.trim(),note=$('#ttCustomerNote').value.trim();
    if(!name||!phone||!address)return;
    const lines=Object.entries(cart).filter(([id,item])=>products[id]&&Number(item.qty)>0).map(([id,item])=>{
      const qty=Number(item.qty)||0,unit=item.unit==='ton'?'tấn':'kg',lineTotal=itemTotal(item);
      return '- '+products[id].name+': '+qty+' '+unit+' — '+money(lineTotal);
    });
    const message=['TOÀN TÂM — YÊU CẦU ĐẶT HÀNG','Họ tên: '+name,'Số điện thoại: '+phone,'Địa chỉ nhận hàng: '+address,'Sản phẩm:',...lines,'Đơn giá tham khảo: 12.000đ/kg','Tạm tính: '+money(subtotal()),'Ghi chú: '+(note||'Không có'),'Lưu ý: Tạm tính chưa gồm vận chuyển. Nhờ TOÀN TÂM xác nhận tình trạng hàng, phí và khả năng giao nhanh trước khi chốt đơn.'].join('\n');
    $('#ttCartMessage').value=message;$('#ttCartReady').hidden=false;$('#ttCartReady').scrollIntoView({behavior:'smooth',block:'nearest'});
    $('#ttSmsLink').href='sms:+84'+PHONE.replace(/^0/,'')+'?body='+encodeURIComponent(message);
  });
  window.addEventListener('storage',()=>{cart=load();render();});
  window.ToanTamCart={add,open,close,render,getCart:()=>({...cart})};
  render();
})();