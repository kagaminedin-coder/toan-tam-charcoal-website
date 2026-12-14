'use strict';
const base = 'https://pzxhzkkranghncdacvfo.supabase.co';
const publishableKey = "sb_publishable_3D-wj9bFReheD-L3KFxL8g_W1ez7ijP";
const ownerIdentity = "admin@toantam-charcoal.example.com";
const el = id => document.getElementById(id);
const states = {new: 'Mới', processing: 'Đang xử lý', closed: 'Hoàn tất'};
let token;
async function api(path, options = {}) {
  const response = await fetch(base + path, {
    ...options,
    headers: {apikey: publishableKey, 'Content-Type': 'application/json',
      ...(token ? {Authorization: 'Bearer ' + token} : {}), ...options.headers}
  });
  if (!response.ok) throw new Error('Request unsuccessful');
  return response.status === 204 ? null : response.json();
}
async function list() {
  const rows = await api('/rest/v1/enquiries?select=*&order=created_at.desc&limit=100');
  el('items').replaceChildren();
  if (!rows.length) el('items').textContent = 'Chưa có yêu cầu báo giá.';
  for (const row of rows) {
    const item = document.createElement('article');
    const heading = document.createElement('strong');
    heading.textContent = row.customer_name + ' · ' + row.phone;
    const detail = document.createElement('p');
    detail.textContent = [row.product, row.quantity, row.note].filter(Boolean).join(' · ');
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Trạng thái yêu cầu');
    for (const [value, text] of Object.entries(states)) select.add(new Option(text, value));
    select.value = row.status;
    select.onchange = async () => {
      select.disabled = true;
      try {
        const result = await api('/rest/v1/enquiries?id=eq.' + encodeURIComponent(row.id), {
          method: 'PATCH', headers:{Prefer:'return=representation'}, body:JSON.stringify({status:select.value})
        });
        if (result.length !== 1) throw new Error('Update unavailable');
        row.status = result[0].status;
        el('status').textContent = 'Đã cập nhật trạng thái.';
      } catch { select.value = row.status; el('status').textContent = 'Chưa lưu được trạng thái. Hãy đăng nhập lại nếu phiên đã hết.'; }
      finally { select.disabled = false; }
    };
    item.append(heading, detail, select);
    el('items').append(item);
  }
}
el('login').onsubmit = async event => {
  event.preventDefault();
  if (el('name').value.trim().toUpperCase() !== 'ADMIN') {
    el('status').textContent = 'Tên đăng nhập hoặc mật khẩu chưa đúng.';
    return;
  }
  const button = event.submitter;
  button.disabled = true;
  try {
    const session = await api('/auth/v1/token?grant_type=password', {
      method:'POST', body:JSON.stringify({email:ownerIdentity,password:el('pw').value})
    });
    token = session.access_token;
    await list();
    el('login').reset();
    el('login').hidden = true;
    el('inbox').hidden = false;
    el('status').textContent = '';
  } catch { token = undefined; el('status').textContent = 'Chưa đăng nhập được. Kiểm tra mật khẩu hoặc trạng thái kích hoạt tài khoản.'; }
  finally { button.disabled = false; }
};
el('reload').onclick = () => list().catch(() => {el('status').textContent = 'Không tải được yêu cầu. Hãy đăng nhập lại.';});
el('logout').onclick = async () => {
  try { await api('/auth/v1/logout', {method:'POST'}); } catch {}
  token = undefined;
  el('items').replaceChildren();
  el('inbox').hidden = true;
  el('login').hidden = false;
  el('status').textContent = 'Đã đăng xuất.';
};