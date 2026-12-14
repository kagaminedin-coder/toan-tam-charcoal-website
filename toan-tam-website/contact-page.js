
'use strict';
(() => {
  const form=document.getElementById('contactForm');
  const result=document.getElementById('contactResult');
  const messageField=document.getElementById('contactMessage');
  const copyButton=document.getElementById('copyContactMessage');
  const smsLink=document.getElementById('contactSmsLink');
  if(!form||!result||!messageField)return;
  const value=(data,key)=>String(data.get(key)||'').trim();
  const productName=(key,english)=>{
    const vi={advice:'Cần tư vấn thêm',eucalyptus:'Than trắng bạch đàn',coffee:'Than củi cà phê',both:'Cả hai dòng sản phẩm'};
    const en={advice:'Need advice',eucalyptus:'Eucalyptus white charcoal',coffee:'Coffee wood charcoal',both:'Both product lines'};
    return (english?en:vi)[key]||key;
  };
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form),english=document.documentElement.lang==='en';
    const name=value(data,'name'),phone=value(data,'phone'),email=value(data,'email');
    const product=value(data,'product'),quantity=value(data,'quantity'),note=value(data,'message');
    const lines=english?[
      'TOÀN TÂM — CONTACT ENQUIRY','Name: '+name,'Phone: '+phone,
      ...(email?['Email: '+email]:[]),'Charcoal type: '+productName(product,true),
      ...(quantity?['Estimated quantity: '+quantity]:[]),
      'Message: '+(note||'I would like to discuss product details and a quotation.')
    ]:[
      'TOÀN TÂM — YÊU CẦU LIÊN HỆ','Họ và tên: '+name,'Số điện thoại: '+phone,
      ...(email?['Email: '+email]:[]),'Loại than quan tâm: '+productName(product,false),
      ...(quantity?['Số lượng dự kiến: '+quantity]:[]),
      'Nội dung: '+(note||'Tôi muốn được tư vấn thêm về sản phẩm và báo giá.')
    ];
    const message=lines.join('\n');
    messageField.value=message;
    smsLink.href='sms:+84913442436?body='+encodeURIComponent(message);
    result.hidden=false;
    result.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
  });
  copyButton?.addEventListener('click',async()=>{
    messageField.focus();messageField.select();
    try{
      if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(messageField.value);
      else document.execCommand('copy');
      copyButton.textContent=document.documentElement.lang==='en'?'Copied':'Đã sao chép';
    }catch{
      try{document.execCommand('copy');copyButton.textContent=document.documentElement.lang==='en'?'Copied':'Đã sao chép';}
      catch{copyButton.textContent=document.documentElement.lang==='en'?'Select and copy':'Hãy chọn và sao chép';}
    }
  });
})();
