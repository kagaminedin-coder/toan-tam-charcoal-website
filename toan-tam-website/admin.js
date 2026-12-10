'use strict';
(function(){
  const KEY='toantam_admin_beta_v1';
  const $=id=>document.getElementById(id);
  const defaultProducts=[
    {id:'eucalyptus',name:'Than trắng bạch đàn',label:'NGUỒN GỖ / 01',description:'Sản xuất từ gỗ bạch đàn. Quy cách thanh, phân hạng và đóng gói cần xác nhận theo từng lô.',image:'assets/workshop/eucalyptus-rack.webp'},
    {id:'coffee',name:'Than trắng gỗ cà phê',label:'NGUỒN GỖ / 02',description:'Sản xuất từ thân và cành cây cà phê. Quy cách, đóng gói và tình trạng hàng xác nhận theo từng lô.',image:'assets/workshop/coffee-boxes.webp'}
  ];
  let state=loadState(),editingId=null,toastTimer=null;
  const statusClass={'Mới':'new','Đang tư vấn':'working','Chờ xác nhận':'waiting','Đã xác nhận':'confirmed','Đang giao':'delivery','Hoàn tất':'done','Đã hủy':'cancel'};
  function loadState(){
    try{
      const parsed=JSON.parse(localStorage.getItem(KEY)||'{}');
      return {requests:Array.isArray(parsed.requests)?parsed.requests:[],products:Array.isArray(parsed.products)&&parsed.products.length?parsed.products:defaultProducts.map(p=>({...p}))};
    }catch(e){return {requests:[],products:defaultProducts.map(p=>({...p}))};}
  }
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){toast('Không thể lưu dữ liệu. Bộ nhớ trình duyệt có thể đã đầy.');}}
  function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function fmtDate(v){if(!v)return '—';const d=new Date(v);return Number.isNaN(d.getTime())?'—':d.toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'});}
  function dateKey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
  function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600);}
  function statusBadge(s){return '<span class="status status-'+(statusClass[s]||'new')+'">'+esc(s||'Mới')+'</span>';}
  function empty(title,desc){return '<div class="empty-state"><b>'+esc(title)+'</b>'+esc(desc)+'</div>';}
  function productName(id){const p=state.products.find(x=>x.id===id);return p?p.name:(id||'Đang cần tư vấn');}
  function requestRows(items){
    if(!items.length)return empty('Chưa có yêu cầu nào','Khi có khách liên hệ, bạn có thể ghi nhận thủ công bằng nút “Tạo yêu cầu”.');
    return '<div class="table-wrap"><table><thead><tr><th>MÃ YÊU CẦU</th><th>KHÁCH HÀNG</th><th>SẢN PHẨM</th><th>NGÀY TẠO</th><th>TRẠNG THÁI</th><th></th></tr></thead><tbody>'+items.map(r=>'<tr><td><b>'+esc(r.id)+'</b></td><td><div class="person-cell"><b>'+esc(r.name)+'</b><small>'+esc(r.phone)+'</small></div></td><td>'+esc(r.productName||productName(r.product))+'</td><td>'+fmtDate(r.createdAt)+'</td><td>'+statusBadge(r.status)+'</td><td><button class="row-action" data-edit="'+esc(r.id)+'">Chi tiết ↗</button></td></tr>').join('')+'</tbody></table></div>';
  }
  function renderOverview(){
    const list=state.requests,total=list.length,newCount=list.filter(r=>r.status==='Mới').length,working=list.filter(r=>['Đang tư vấn','Chờ xác nhận','Đã xác nhận','Đang giao'].includes(r.status)).length,done=list.filter(r=>r.status==='Hoàn tất').length;
    $('statTotal').textContent=total;$('statNew').textContent=newCount;$('statWorking').textContent=working;$('statDone').textContent=done;$('newCount').textContent=newCount;
    $('recentTable').innerHTML=requestRows(list.slice().sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5));
    const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);const key=dateKey(d);days.push({key,label:d.toLocaleDateString('vi-VN',{weekday:'short'}),value:list.filter(r=>dateKey(new Date(r.createdAt))===key).length});}
    const max=Math.max(1,...days.map(d=>d.value));
    $('activityChart').innerHTML=days.every(d=>d.value===0)?'<div class="chart-empty">Chưa có dữ liệu hoạt động trong 7 ngày qua.</div>':days.map(d=>'<div class="chart-column"><span class="chart-value">'+d.value+'</span><div class="chart-track"><div class="chart-bar" style="height:'+Math.max(3,d.value/max*100)+'%"></div></div><span class="chart-label">'+esc(d.label)+'</span></div>').join('');
  }
  function renderRequests(){
    const q=($('requestSearch').value||'').trim().toLowerCase(),s=$('statusFilter').value;
    const list=state.requests.filter(r=>(!s||r.status===s)&&(!q||[r.id,r.name,r.phone,r.productName,r.delivery].join(' ').toLowerCase().includes(q))).sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
    $('requestTable').innerHTML=requestRows(list);
  }
  function renderCustomers(){
    const map=new Map();
    state.requests.forEach(r=>{const key=(r.phone||'').replace(/\s/g,'')||r.name;if(!map.has(key))map.set(key,{name:r.name,phone:r.phone,type:r.customerType,location:r.delivery,count:0,last:r.createdAt});const c=map.get(key);c.count++;if(new Date(r.createdAt)>new Date(c.last)){c.last=r.createdAt;c.name=r.name;c.type=r.customerType;c.location=r.delivery;}});
    const q=($('customerSearch').value||'').trim().toLowerCase(),list=Array.from(map.values()).filter(c=>(c.name+' '+c.phone+' '+c.location).toLowerCase().includes(q)).sort((a,b)=>new Date(b.last)-new Date(a.last));
    $('customerCount').textContent=map.size+' khách hàng';
    $('customerTable').innerHTML=list.length?'<div class="table-wrap"><table><thead><tr><th>KHÁCH HÀNG</th><th>NHÓM KHÁCH</th><th>NƠI NHẬN GẦN NHẤT</th><th>SỐ YÊU CẦU</th><th>LIÊN HỆ GẦN NHẤT</th></tr></thead><tbody>'+list.map(c=>'<tr><td><div class="person-cell"><b>'+esc(c.name)+'</b><small>'+esc(c.phone)+'</small></div></td><td>'+esc(c.type||'—')+'</td><td>'+esc(c.location||'—')+'</td><td>'+c.count+'</td><td>'+fmtDate(c.last)+'</td></tr>').join('')+'</tbody></table></div>':empty('Chưa có dữ liệu khách hàng','Khách hàng sẽ xuất hiện sau khi bạn ghi nhận yêu cầu đầu tiên.');
  }
  function renderProducts(){
    $('productCards').innerHTML=state.products.map(p=>'<article class="product-admin-card"><img src="'+esc(p.image)+'" alt="'+esc(p.name)+'"><div class="product-admin-info"><div class="eyebrow">'+esc(p.label)+'</div><h2>'+esc(p.name)+'</h2><p>'+esc(p.description)+'</p><button class="button secondary" data-edit-product="'+esc(p.id)+'">Chỉnh mô tả</button></div></article>').join('');
  }
  function renderAll(){renderOverview();renderRequests();renderCustomers();renderProducts();}
  function navigate(name){
    document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+name));
    document.querySelectorAll('.nav-item').forEach(v=>v.classList.toggle('active',v.dataset.view===name));
    const labels={overview:'Tổng quan',requests:'Yêu cầu & đơn hàng',customers:'Khách hàng',products:'Sản phẩm',reports:'Báo cáo & dữ liệu'};
    $('crumb').textContent=labels[name]||'Tổng quan';
    $('sidebar').classList.remove('open');
    window.scrollTo({top:0,behavior:'smooth'});
    if(name==='requests')renderRequests();if(name==='customers')renderCustomers();
  }
  function openNew(){
    editingId=null;$('requestForm').reset();$('formTitle').textContent='Tạo yêu cầu mới';$('fStatus').value='Mới';
    $('requestDialog').showModal();
  }
  function openEdit(id){
    const r=state.requests.find(x=>x.id===id);if(!r)return;
    editingId=id;$('formTitle').textContent='Chi tiết yêu cầu · '+r.id;
    $('fName').value=r.name||'';$('fPhone').value=r.phone||'';$('fCustomerType').value=r.customerType||'Khách cá nhân';
    $('fProduct').value=r.productName||'Đang cần tư vấn';$('fQty').value=r.quantity||'';$('fUnit').value=r.unit||'Chưa xác định';
    $('fDelivery').value=r.delivery||'';$('fStatus').value=r.status||'Mới';$('fSource').value=r.source||'Khác';$('fNotes').value=r.notes||'';
    $('requestDialog').showModal();
  }
  $('requestForm').addEventListener('submit',e=>{
    e.preventDefault();
    const productNameValue=$('fProduct').value;
    const p=state.products.find(x=>x.name===productNameValue);
    const payload={name:$('fName').value.trim(),phone:$('fPhone').value.trim(),customerType:$('fCustomerType').value,product:p?p.id:'consult',productName:productNameValue,quantity:$('fQty').value,unit:$('fUnit').value,delivery:$('fDelivery').value.trim(),status:$('fStatus').value,source:$('fSource').value,notes:$('fNotes').value.trim(),updatedAt:new Date().toISOString()};
    if(!payload.name||!payload.phone){toast('Vui lòng nhập tên và số điện thoại.');return;}
    if(editingId){const i=state.requests.findIndex(x=>x.id===editingId);if(i>=0)state.requests[i]={...state.requests[i],...payload};toast('Đã cập nhật yêu cầu.');}
    else{const now=new Date();const id='TT-'+String(now.getFullYear()).slice(-2)+String(now.getMonth()+1).padStart(2,'0')+String(now.getDate()).padStart(2,'0')+'-'+String(Date.now()).slice(-4);state.requests.push({id,...payload,createdAt:now.toISOString()});toast('Đã ghi nhận yêu cầu mới.');}
    save();$('requestDialog').close();renderAll();
  });
  document.addEventListener('click',e=>{
    const nav=e.target.closest('[data-view]');if(nav){navigate(nav.dataset.view);return;}
    const action=e.target.closest('[data-action]');if(action){const a=action.dataset.action;if(a==='new-request')openNew();if(a==='export-json')exportJSON();if(a==='export-csv')exportCSV();if(a==='clear-data')clearData();return;}
    const edit=e.target.closest('[data-edit]');if(edit){openEdit(edit.dataset.edit);return;}
    const product=e.target.closest('[data-edit-product]');if(product){editProduct(product.dataset.editProduct);return;}
    const close=e.target.closest('[data-close]');if(close){const dlg=$(close.dataset.close);if(dlg)dlg.close();}
  });
  function editProduct(id){
    const p=state.products.find(x=>x.id===id);if(!p)return;
    const text=window.prompt('Chỉnh mô tả cho '+p.name+'. Không nhập giá hoặc thông số chưa xác minh:',p.description);
    if(text===null)return;p.description=text.trim();save();renderProducts();toast('Đã lưu mô tả sản phẩm trên thiết bị này.');
  }
  function download(name,content,type){const blob=new Blob([content],{type:type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);}
  function exportJSON(){download('toan-tam-admin-beta-backup.json',JSON.stringify({version:1,exportedAt:new Date().toISOString(),requests:state.requests,products:state.products},null,2),'application/json');toast('Đã tạo file sao lưu JSON.');}
  function exportCSV(){
    const head=['Mã yêu cầu','Ngày tạo','Tên khách hàng','Số điện thoại','Nhóm khách','Sản phẩm','Số lượng','Đơn vị','Nơi nhận','Trạng thái','Nguồn','Ghi chú'];
    const rows=state.requests.map(r=>[r.id,fmtDate(r.createdAt),r.name,r.phone,r.customerType,r.productName||productName(r.product),r.quantity,r.unit,r.delivery,r.status,r.source,r.notes]);
    const csv=[head,...rows].map(row=>row.map(v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
    download('toan-tam-yeu-cau-beta.csv','\ufeff'+csv,'text/csv;charset=utf-8');toast('Đã xuất danh sách CSV.');
  }
  function clearData(){if(!window.confirm('Bạn có chắc muốn xóa toàn bộ yêu cầu thử nghiệm trên trình duyệt này? Hãy xuất JSON trước nếu cần giữ lại.'))return;state.requests=[];state.products=defaultProducts.map(p=>({...p}));save();renderAll();toast('Đã xóa dữ liệu thử nghiệm trên thiết bị này.');}
  $('importJson').addEventListener('change',async e=>{
    const f=e.target.files&&e.target.files[0];if(!f)return;
    try{const data=JSON.parse(await f.text());if(!data||!Array.isArray(data.requests)||!Array.isArray(data.products))throw new Error('bad');
      if(!window.confirm('Khôi phục bản sao lưu sẽ thay thế dữ liệu đang có. Bạn muốn tiếp tục?')){e.target.value='';return;}
      state={requests:data.requests,products:data.products};save();renderAll();toast('Đã khôi phục dữ liệu từ file JSON.');
    }catch(err){toast('File JSON không đúng định dạng sao lưu TOÀN TÂM.');}
    e.target.value='';
  });
  $('requestSearch').addEventListener('input',renderRequests);$('statusFilter').addEventListener('change',renderRequests);$('customerSearch').addEventListener('input',renderCustomers);
  $('globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){navigate('requests');$('requestSearch').value=e.target.value;$('requestSearch').dispatchEvent(new Event('input'));}});
  $('mobileMenu').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
  $('today').textContent=new Date().toLocaleDateString('vi-VN',{weekday:'long',day:'2-digit',month:'long',year:'numeric'});
  renderAll();
})();