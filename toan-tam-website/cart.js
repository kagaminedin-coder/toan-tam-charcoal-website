/* TOÀN TÂM V6.8 — quote request cart (no public prices) */
'use strict';
(() => {
  const KEY='toantam-v6-cart',PHONE='0913442436';
  const products={
    eucalyptus:{name:'Than trắng bạch đàn',photo:'assets/workshop/eucalyptus-rack.webp'},
    coffee:{name:'Than củi cà phê',photo:'assets/workshop/coffee-boxes.webp'}
  };
  const $=(s,r=document)=>r.querySelector(s);
  const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return v&&typeof v==='object'?v:{};}catch{return {};}};
  let cart=load(),toastTimer;
  const markup=`
    <div class="tt-cart-backdrop" id="ttCartBackdrop" hidden></div>
    <aside class="tt-cart-drawer" id="ttCartDrawer" aria-hidden="true" aria-label="Danh sách yêu cầu báo giá">
      <div class="tt-cart-head"><div><small>TOÀN TÂM · QUOTATION</small><h2>Yêu cầu báo giá <span id="ttCartHeadingCount">(0)</span></h2></div><button class="tt-cart-close" type="button" data-tt-cart-close aria-label="Đóng">×</button></div>
      <div class="tt-cart-body">
        <div id="ttCartItems"></div>
        <div class="tt-cart-empty" id="ttCartEmpty" hidden>Danh sách đang trống.<br>Hãy chọn sản phẩm và số lượng bạn quan tâm.</div>
        <div class="tt-cart-summary"><span>Số dòng sản phẩm</span><strong id="ttCartLineCount">0</strong></div>
        <p class="tt-cart-disclaimer">TOÀN TÂM chưa niêm yết giá trên website. Sau khi nhận yêu cầu, chúng tôi sẽ liên hệ để tư vấn, xác nhận quy cách, tình trạng hàng và gửi báo giá theo nhu cầu.</p>
        <button class="tt-cart-checkout" id="ttCartCheckout" type="button">GỬI YÊU CẦU BÁO GIÁ</button>
        <form class="tt-cart-form" id="ttCartForm" hidden>
          <h3>Thông tin liên hệ & nhận hàng</h3>
          <label>Họ và tên *<input name="name" id="ttCustomerName" autocomplete="name" required></label>
          <label>Số điện thoại *<input name="phone" id="ttCustomerPhone" type="tel" autocomplete="tel" required></label>
          <label>Địa chỉ nhận hàng *<input name="address" id="ttCustomerAddress" autocomplete="street-address" required placeholder="Phường/xã, quận/huyện, tỉnh/thành"></label>
          <label>Ghi chú thêm<textarea name="note" id="ttCustomerNote" rows="2" placeholder="Loại khách hàng, nhu cầu sử dụng, thời gian mong muốn..."></textarea></label>
          <button type="submit">TẠO YÊU CẦU BÁO GIÁ</button>
          <p class="tt-cart-note">Sau khi tạo yêu cầu, bạn kiểm tra nội dung và gửi cho TOÀN TÂM qua Zalo hoặc SMS. TOÀN TÂM sẽ liên hệ lại để tư vấn và báo giá.</p>
        </form>
        <div class="tt-cart-ready" id="ttCartReady" hidden>
          <strong class="tt-cart-ready-title">Yêu cầu đã được chuẩn bị</strong>
          <textarea id="ttCartMessage" rows="9" readonly aria-label="Nội dung yêu cầu báo giá"></textarea>
          <div class="tt-cart-ready-actions"><button type="button" id="ttCopyMessage">Sao chép nội dung</button><a href="https://zalo.me/0867795377" target="_blank" rel="noopener">Mở Zalo ↗</a><a id="ttSmsLink" href="#">SMS ↗</a></div>
          <p class="tt-cart-note">Lưu ý: website chưa tự gửi yêu cầu lên hệ thống. Bạn cần nhấn Zalo hoặc SMS và gửi nội dung đã chuẩn bị. Yêu cầu chỉ được xác nhận sau khi TOÀN TÂM phản hồi.</p>
        </div>
      </div>
    </aside>
    <div class="tt-cart-toast" id="ttCartToast" role="status" aria-live="polite"></div>`;
  if(!$('#ttCartDrawer'))document.body.insertAdjacentHTML('beforeend',markup);
  const backdrop=$('#ttCartBackdrop'),drawer=$('#ttCartDrawer'),itemsHost=$('#ttCartItems');
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(cart));}catch{}render();}
  function entries(){return Object.entries(cart).filter(([id,item])=>products[id]&&Number(item.qty)>0);}
  function render(){
    const rows=entries();
    document.querySelectorAll('[data-cart-count]').forEach(node=>node.textContent=String(rows.length));
    const heading=$('#ttCartHeadingCount');if(heading)heading.textContent='('+rows.length+')';
    const count=$('#ttCartLineCount');if(count)count.textContent=String(rows.length);
    const empty=$('#ttCartEmpty');if(empty)empty.hidden=rows.length!==0;
    if(itemsHost)itemsHost.innerHTML=rows.map(([id,item])=>{
      const p=products[id],unit=item.unit==='ton'?'ton':'kg',qty=Number(item.qty)||1;
      return `<div class="tt-cart-row" data-cart-row="${id}">
        <img src="${p.photo}" alt="">
        <div class="tt-cart-row-main"><strong>${p.name}</strong><small>Báo giá theo yêu cầu</small>
          <div class="tt-cart-row-controls"><input type="number" min="${unit==='ton'?'0.001':'1'}" step="${unit==='ton'?'0.001':'1'}" value="${qty}" data-cart-qty="${id}" aria-label="Số lượng">
          <select data-cart-unit="${id}" aria-label="Đơn vị"><option value="kg" ${unit==='kg'?'selected':''}>kg</option><option value="ton" ${unit==='ton'?'selected':''}>tấn</option></select></div>
        </div>
        <button class="tt-cart-remove" type="button" data-cart-remove="${id}" aria-label="Xóa sản phẩm">×</button>
      </div>`;
    }).join('');
    const checkout=$('#ttCartCheckout');if(checkout)checkout.disabled=rows.length===0;
  }
  function toast(message){const node=$('#ttCartToast');if(!node)return;node.textContent=message;node.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('is-visible'),2200);}
  function open(options={}){
    backdrop.hidden=false;drawer.hidden=false;
    requestAnimationFrame(()=>{backdrop.classList.add('is-open');drawer.classList.add('is-open');drawer.setAttribute('aria-hidden','false');});
    document.body.classList.add('tt-cart-open');
    if(options.checkout){$('#ttCartForm').hidden=false;$('#ttCartReady').hidden=true;setTimeout(()=>$('#ttCartForm')?.scrollIntoView({behavior:'smooth',block:'nearest'}),120);}
    render();
  }
  function close(){
    backdrop.classList.remove('is-open');drawer.classList.remove('is-open');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('tt-cart-open');
    setTimeout(()=>{backdrop.hidden=true;drawer.hidden=true;},260);
  }
  function add(id,qty=1,unit='kg'){
    if(!products[id])return;
    const step=unit==='ton'?.001:1,amount=Math.max(step,Number(qty)||step),existing=cart[id];
    if(existing){
      if((existing.unit||'kg')===unit)existing.qty=(Number(existing.qty)||0)+amount;
      else{
        const currentKg=(Number(existing.qty)||0)*((existing.unit||'kg')==='ton'?1000:1);
        const addedKg=amount*(unit==='ton'?1000:1);
        cart[id]={qty:currentKg+addedKg,unit:'kg'};
      }
    }else cart[id]={qty:amount,unit};
    persist();toast('Đã thêm '+products[id].name+' vào danh sách báo giá.');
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
      if(field){field.focus();field.select();if(navigator.clipboard?.writeText)navigator.clipboard.writeText(field.value).then(()=>toast('Đã sao chép nội dung yêu cầu.')).catch(()=>{document.execCommand('copy');toast('Đã sao chép nội dung yêu cầu.');});else{document.execCommand('copy');toast('Đã sao chép nội dung yêu cầu.');}}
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
    const lines=entries().map(([id,item])=>'- '+products[id].name+': '+(Number(item.qty)||0)+' '+(item.unit==='ton'?'tấn':'kg'));
    const message=['TOÀN TÂM — YÊU CẦU BÁO GIÁ','Họ tên: '+name,'Số điện thoại: '+phone,'Địa chỉ nhận hàng: '+address,'Sản phẩm:',...lines,'Nội dung: Tôi muốn được tư vấn và nhận báo giá theo số lượng, quy cách và địa điểm nhận hàng.','Ghi chú: '+(note||'Không có')].join('\n');
    $('#ttCartMessage').value=message;$('#ttCartReady').hidden=false;$('#ttCartReady').scrollIntoView({behavior:'smooth',block:'nearest'});
    $('#ttSmsLink').href='sms:+84'+PHONE.replace(/^0/,'')+'?body='+encodeURIComponent(message);
  });
  window.addEventListener('storage',()=>{cart=load();render();});
  window.ToanTamCart={add,open,close,render,getCart:()=>({...cart})};
  render();
})();