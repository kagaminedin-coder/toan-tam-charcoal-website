'use strict';
(() => {
  const $=id=>document.getElementById(id);
  const scenes=[
    {duration:8,image:'assets/workshop/eucalyptus-rack.webp',kind:{vi:'ẢNH XƯỞNG GIA ĐÌNH',en:'FAMILY WORKSHOP PHOTO'},kicker:{vi:'CHƯƠNG 01 · KHỞI ĐẦU',en:'CHAPTER 01 · THE BEGINNING'},title:{vi:'Nơi câu chuyện bắt đầu',en:'Where the story begins'},overlay:{vi:'Bình Định · Xưởng gia đình TOÀN TÂM',en:'Binh Dinh · TOÀN TÂM family workshop'},voice:{vi:'Ở Bình Định, câu chuyện TOÀN TÂM bắt đầu từ những nguồn gỗ quen thuộc.',en:'In Binh Dinh, the TOÀN TÂM story begins with familiar sources of wood.'},visual:{vi:'Mở bằng toàn cảnh xưởng và những hình ảnh thật do gia đình cung cấp.',en:'Open with a wide view of the workshop and real photographs supplied by the family.'},camera:{vi:'Máy quay tiến chậm, ánh sáng tự nhiên, chuyển động ổn định.',en:'Slow camera push-in, natural light and a steady movement.'},overlayText:{vi:'TOÀN TÂM · BÌNH ĐỊNH',en:'TOÀN TÂM · BINH DINH'},label:{vi:'Ảnh thực tế từ xưởng',en:'Actual workshop photo'}},
    {duration:10,image:'assets/workshop/eucalyptus-close.webp',kind:{vi:'ẢNH SẢN PHẨM TẠI XƯỞNG',en:'WORKSHOP PRODUCT PHOTO'},kicker:{vi:'CHƯƠNG 02 · NGUỒN GỖ',en:'CHAPTER 02 · WOOD SOURCES'},title:{vi:'Hai nguồn gỗ, hai dòng than trắng',en:'Two wood sources, two white-charcoal lines'},overlay:{vi:'Gỗ bạch đàn · Gỗ cà phê',en:'Eucalyptus wood · Coffee wood'},voice:{vi:'Từ gỗ bạch đàn đến thân và cành cây cà phê, chúng tôi phát triển hai dòng than trắng riêng biệt.',en:'From eucalyptus wood to coffee tree trunks and branches, we introduce two distinct white-charcoal lines.'},visual:{vi:'Cắt nối cận cảnh than bạch đàn và ảnh than gỗ cà phê, giữ đúng hình dạng sản phẩm thật.',en:'Cut between close-ups of eucalyptus charcoal and coffee-wood charcoal, preserving the real product appearance.'},camera:{vi:'Dùng match cut theo đường nét thanh than; chuyển cảnh chậm, không giật.',en:'Use match cuts along the charcoal shapes; keep transitions slow and fluid.'},overlayText:{vi:'BẠCH ĐÀN  /  GỖ CÀ PHÊ',en:'EUCALYPTUS  /  COFFEE WOOD'},label:{vi:'Ảnh thực tế từ xưởng',en:'Actual workshop photo'}},
    {duration:12,image:'assets/documentary/kiln.webp',kind:{vi:'ẢNH TƯ LIỆU THAM KHẢO',en:'REFERENCE PHOTOGRAPH'},kicker:{vi:'CHƯƠNG 03 · HÀNH TRÌNH TẠO THAN',en:'CHAPTER 03 · THE CHARCOAL-MAKING JOURNEY'},title:{vi:'Hành trình tạo nên than trắng',en:'The journey of making white charcoal'},overlay:{vi:'Từng công đoạn cần sự cẩn trọng',en:'Care at every stage'},voice:{vi:'Trên hành trình tạo nên than trắng, mỗi công đoạn đều cần sự cẩn trọng. Chúng tôi luôn hướng đến sự chỉn chu trong từng sản phẩm.',en:'The journey of making white charcoal calls for care at every stage. We strive to bring thoughtfulness to every product.'},visual:{vi:'Minh họa công đoạn nung bằng ảnh tư liệu. Khi quay video chính thức, thay bằng cảnh quay thật tại xưởng TOÀN TÂM.',en:'Illustrate the kiln stage with a reference image. Replace it with real footage from the TOÀN TÂM workshop in the final film.'},camera:{vi:'Dolly-in nhẹ, ánh sáng ấm, giữ màu lửa tự nhiên; tránh hiệu ứng lửa giả quá mạnh.',en:'Use a gentle dolly-in and warm natural light; avoid exaggerated artificial fire effects.'},overlayText:{vi:'CHĂM CHÚT TỪNG CÔNG ĐOẠN',en:'CARE IN EVERY STAGE'},label:{vi:'Ảnh tư liệu — cần thay bằng cảnh quay thật',en:'Reference image — replace with real footage'}},
    {duration:10,image:'assets/documentary/cooling.webp',kind:{vi:'ẢNH TƯ LIỆU THAM KHẢO',en:'REFERENCE PHOTOGRAPH'},kicker:{vi:'CHƯƠNG 04 · SỰ CHỈN CHU',en:'CHAPTER 04 · ATTENTION TO DETAIL'},title:{vi:'Sự chỉn chu trong từng công đoạn',en:'Attention to detail at every stage'},overlay:{vi:'Tôn trọng chất liệu · Trân trọng thành phẩm',en:'Respect the material · Value the finished product'},voice:{vi:'Với chúng tôi, làm ra sản phẩm không chỉ là hoàn thành một công đoạn, mà còn là giữ sự cẩn trọng từ nguyên liệu đến thành phẩm.',en:'For us, making a product is more than completing a process; it means caring for the journey from raw material to finished charcoal.'},visual:{vi:'Dùng cảnh kiểm tra, sắp xếp và thao tác thực tế của gia đình. Ảnh hiện tại chỉ là tư liệu minh họa.',en:'Show real inspection, arranging and handling by the family. The current image is reference material only.'},camera:{vi:'Cận cảnh bàn tay và bề mặt sản phẩm; chuyển nét từ thao tác sang thành phẩm.',en:'Close-ups of hands and charcoal texture; rack focus from the work to the finished product.'},overlayText:{vi:'TỪ NGUYÊN LIỆU ĐẾN THÀNH PHẨM',en:'FROM RAW MATERIAL TO FINISHED PRODUCT'},label:{vi:'Ảnh tư liệu — cần thay bằng cảnh quay thật',en:'Reference image — replace with real footage'}},
    {duration:10,image:'assets/workshop/coffee-boxes.webp',kind:{vi:'ẢNH ĐÓNG GÓI TẠI XƯỞNG',en:'WORKSHOP PACKING PHOTO'},kicker:{vi:'CHƯƠNG 05 · THÀNH PHẨM',en:'CHAPTER 05 · FINISHED PRODUCT'},title:{vi:'Thành phẩm đến tay khách hàng',en:'Ready to meet our customers'},overlay:{vi:'Thông tin rõ ràng · Trao đổi theo từng lô',en:'Clear information · Batch-by-batch discussion'},voice:{vi:'Khi hoàn thiện, sản phẩm được đóng gói; quy cách và số lượng được trao đổi rõ ràng theo từng lô.',en:'Once ready, products are packed, while specifications and quantities are discussed clearly for each batch.'},visual:{vi:'Dùng ảnh xưởng thật về thùng hàng, bao than và cận cảnh sản phẩm.',en:'Use real workshop photographs of cartons, charcoal sacks and product close-ups.'},camera:{vi:'Máy quay lia ngang chậm theo dãy thùng, kết bằng cận cảnh nhãn hoặc sản phẩm nếu có.',en:'Slow lateral pan across the cartons, ending on a product or label close-up if available.'},overlayText:{vi:'BÁN LẺ · BÁN SỈ · ĐỐI TÁC',en:'RETAIL · WHOLESALE · PARTNERS'},label:{vi:'Ảnh thực tế từ xưởng',en:'Actual workshop photo'}},
    {duration:10,image:'assets/workshop/coffee-sack.webp',kind:{vi:'ẢNH SẢN PHẨM TẠI XƯỞNG',en:'WORKSHOP PRODUCT PHOTO'},kicker:{vi:'CHƯƠNG 06 · KẾT NỐI',en:'CHAPTER 06 · CONNECT WITH US'},title:{vi:'Câu chuyện tiếp tục cùng bạn',en:'The story continues with you'},overlay:{vi:'TOÀN TÂM · Than trắng từ gỗ tự nhiên',en:'TOÀN TÂM · White charcoal from natural wood'},voice:{vi:'Dù bạn là khách hàng cá nhân, nhà hàng, đại lý hay đối tác thương mại, TOÀN TÂM luôn sẵn sàng lắng nghe nhu cầu. TOÀN TÂM — than trắng từ gỗ bạch đàn và gỗ cà phê.',en:'Whether you are an individual customer, restaurant, dealer or trade partner, TOÀN TÂM is ready to hear what you need. TOÀN TÂM — white charcoal from eucalyptus and coffee wood.'},visual:{vi:'Kết bằng hai dòng sản phẩm, logo TOÀN TÂM, số liên hệ và lời mời gửi yêu cầu báo giá.',en:'Close with both product lines, the TOÀN TÂM logo, contact details and an invitation to request a quote.'},camera:{vi:'Fade-out chậm, logo hiện lên trên nền xanh rừng sâu; giữ khung kết ít nhất 2 giây.',en:'Slow fade-out; reveal the logo on a deep forest-green background and hold the end frame for at least two seconds.'},overlayText:{vi:'TOÀN TÂM · KẾT NỐI ĐỂ ĐƯỢC TƯ VẤN',en:'TOÀN TÂM · CONTACT US FOR A QUOTE'},label:{vi:'Ảnh thực tế từ xưởng',en:'Actual workshop photo'}}
  ];
  const total=scenes.reduce((sum,s)=>sum+s.duration,0);
  const copy={
    vi:{navProducts:'Sản phẩm',navWorkshop:'Về xưởng',navContact:'Liên hệ',headerCta:'Kết nối với chúng tôi',eyebrow:'CÂU CHUYỆN THƯƠNG HIỆU · BÌNH ĐỊNH',heroTitle:'Từ nguồn gỗ<br><em>đến câu chuyện gia đình.</em>',heroLead:'Một hành trình của xưởng gia đình TOÀN TÂM, với hai dòng than trắng từ gỗ bạch đàn và gỗ cà phê.',startStory:'Xem câu chuyện 60 giây',previewLabel:'BẢN XEM THỬ KỊCH BẢN',visualLabel:'HÌNH ẢNH GỢI Ý',cameraLabel:'CHUYỂN ĐỘNG MÁY QUAY',overlayLabel:'CHỮ TRÊN MÀN HÌNH',photoLabel:'LOẠI HÌNH ẢNH',voicePreviewLabel:'LỜI DẪN PHÂN CẢNH',realWorkshop:'Ảnh thực tế từ xưởng gia đình',filmKicker:'THE BRAND FILM · 60 SECONDS',filmTitle:'Một hành trình.<br><em>Hai nguồn gỗ.</em>',filmIntro:'Bản xem thử kịch bản bằng hình ảnh, lời dẫn và chuyển cảnh. Đây chưa phải video quay thực tế, chưa có giọng đọc hoặc nhạc nền.',play:'Phát câu chuyện',pause:'Tạm dừng',copyVoiceover:'Sao chép lời dẫn',boardKicker:'STORYBOARD · KỊCH BẢN CHI TIẾT',boardTitle:'Sáu phân cảnh.<br><em>Một câu chuyện.</em>',boardIntro:'Mỗi cảnh gồm hình ảnh gợi ý, chuyển động máy quay, lời dẫn và chữ xuất hiện trên màn hình. Các ảnh tư liệu được đánh dấu riêng để tránh nhầm với ảnh xưởng thật.',voiceKicker:'VOICE OVER · LỜI DẪN',voiceTitle:'Lời kể từ<br><em>gia đình TOÀN TÂM.</em>',voiceIntro:'Đây là bản lời dẫn hoàn chỉnh cho video thương hiệu 60 giây. Có thể dùng để thu âm hoặc làm nền cho video AI sau khi thay ảnh tư liệu bằng cảnh quay thực tế phù hợp.',productionKicker:'PRODUCTION NOTES',productionTitle:'Khi đưa vào<br><em>sản xuất video thật.</em>',noteOneTitle:'Ưu tiên cảnh quay xưởng thật',noteOneText:'Quay người thân, khu vực làm việc, sản phẩm thật và đóng gói tại xưởng TOÀN TÂM. Không dùng ảnh tư liệu để giả làm nhà máy của gia đình.',noteTwoTitle:'Giữ chuyển động liền mạch',noteTwoText:'Dùng chuyển động máy quay chậm, match cut theo hướng chuyển động và nối cảnh từ nguyên liệu đến thành phẩm.',noteThreeTitle:'Âm thanh chân thực',noteThreeText:'Thu tiếng môi trường tại xưởng, tiếng xếp than và đóng thùng; dùng nhạc nền có bản quyền phù hợp khi phát hành.',noteFourTitle:'Không thêm thông tin chưa xác minh',noteFourText:'Không tự đưa vào video số năm hoạt động, công suất, nhiệt độ lò, thời gian cháy, chứng nhận hay tiêu chuẩn nếu chưa có dữ liệu xác nhận.',endTitle:'Từ gỗ tự nhiên.<br><em>Với sự tận tâm của gia đình.</em>',viewProducts:'Khám phá sản phẩm',footerLocation:'Bình Định, Việt Nam',creditsLink:'Nguồn ảnh & ghi chú'},
    en:{navProducts:'Products',navWorkshop:'Our workshop',navContact:'Contact',headerCta:'Get in touch',eyebrow:'OUR BRAND STORY · BINH DINH',heroTitle:'From natural wood<br><em>to a family story.</em>',heroLead:'The story of the TOÀN TÂM family workshop and two white-charcoal lines made from eucalyptus and coffee wood.',startStory:'Watch the 60-second story',previewLabel:'STORYBOARD PREVIEW',visualLabel:'SUGGESTED VISUALS',cameraLabel:'CAMERA MOVEMENT',overlayLabel:'ON-SCREEN TEXT',photoLabel:'IMAGE TYPE',voicePreviewLabel:'SCENE NARRATION',realWorkshop:'Actual family workshop photo',filmKicker:'THE BRAND FILM · 60 SECONDS',filmTitle:'One journey.<br><em>Two wood sources.</em>',filmIntro:'A storyboard preview with photographs, narration and transitions. This is not a finished live-action video and has no recorded voice-over or soundtrack.',play:'Play the story',pause:'Pause',copyVoiceover:'Copy voice-over',boardKicker:'STORYBOARD · DETAILED SCRIPT',boardTitle:'Six scenes.<br><em>One story.</em>',boardIntro:'Each scene includes suggested visuals, camera movement, narration and on-screen text. Reference images are clearly labelled so they are not mistaken for real workshop footage.',voiceKicker:'VOICE OVER · NARRATION',voiceTitle:'A story told by<br><em>the TOÀN TÂM family.</em>',voiceIntro:'This is the complete narration draft for a 60-second brand film. It can be recorded or used as a base for an AI video after reference images are replaced with suitable real footage.',productionKicker:'PRODUCTION NOTES',productionTitle:'When moving to<br><em>real video production.</em>',noteOneTitle:'Prioritise real workshop footage',noteOneText:'Film family members, the working area, actual products and packing at the TOÀN TÂM workshop. Do not present reference images as the family factory.',noteTwoTitle:'Keep movements seamless',noteTwoText:'Use slow camera movements, match cuts with consistent direction and transitions from raw materials to finished products.',noteThreeTitle:'Use authentic sound',noteThreeText:'Record workshop ambience, charcoal handling and packing. Use properly licensed music for publication.',noteFourTitle:'Avoid unverified claims',noteFourText:'Do not add years in business, capacity, kiln temperatures, burn time, certificates or standards without verified information.',endTitle:'From natural wood.<br><em>With a family’s dedication.</em>',viewProducts:'Explore products',footerLocation:'Binh Dinh, Vietnam',creditsLink:'Photo credits & notes'}
  };
  let lang='vi',current=0,elapsed=0,timer=null,lastStamp=0;
  const durationBefore=index=>scenes.slice(0,index).reduce((sum,s)=>sum+s.duration,0);
  const formatTime=seconds=>{const n=Math.max(0,Math.floor(seconds));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');};
  function updateProgress(){
    const totalElapsed=Math.min(total,elapsed),sceneStart=durationBefore(current),sceneElapsed=Math.max(0,totalElapsed-sceneStart);
    $('filmClock').textContent=formatTime(totalElapsed);$('overallProgress').style.width=(totalElapsed/total*100)+'%';
    $('sceneTime').textContent=formatTime(sceneStart)+' — '+formatTime(sceneStart+scenes[current].duration);
    document.querySelectorAll('.scene-progress button').forEach((button,index)=>{
      const fill=button.querySelector('span');
      const progress=index<current?100:index===current?Math.min(100,sceneElapsed/scenes[index].duration*100):0;
      fill.style.width=progress+'%';button.classList.toggle('active',index===current);
    });
  }
  function renderScene(index){
    current=Math.max(0,Math.min(scenes.length-1,index));const scene=scenes[current],data=scene[lang];
    const image=$('sceneImage');image.classList.add('is-changing');
    const preload=new Image();preload.onload=()=>{image.src=scene.image;image.alt=lang==='vi'?data.title:data.title;requestAnimationFrame(()=>image.classList.remove('is-changing'));};
    preload.onerror=()=>{image.src=scene.image;image.classList.remove('is-changing');};preload.src=scene.image;
    $('sceneNumber').textContent=String(current+1).padStart(2,'0')+' / 06';
    $('scenePhotoKind').textContent=scene.kind[lang];$('sceneKicker').textContent=data.kicker;
    $('sceneTitle').textContent=data.title;$('sceneOverlay').textContent=data.overlay;
    document.querySelectorAll('.scene-card').forEach((button,i)=>{
      button.classList.toggle('active',i===current);
      const cardTitle=button.querySelector('strong'),cardNote=button.querySelector('em');
      if(cardTitle)cardTitle.textContent=scenes[i][lang].title;
      if(cardNote)cardNote.textContent=scenes[i][lang].overlay;
    });
    $('sceneVoice').textContent=data.voice;$('sceneVisual').textContent=data.visual;$('sceneCamera').textContent=data.camera;$('sceneOverlayText').textContent=data.overlayText;$('scenePhotoLabel').textContent=scene.label[lang];
    updateProgress();
  }
  function updatePlayState(){
    $('playIcon').textContent=timer?'Ⅱ':'▶';$('toggleIcon').textContent=timer?'Ⅱ':'▶';
    $('playLabel').textContent=copy[lang][timer?'pause':'play'];
  }
  function stop(){if(timer){clearInterval(timer);timer=null;}updatePlayState();}
  function tick(){
    elapsed=Math.min(total,elapsed+.1);
    const next=scenes.findIndex((scene,index)=>elapsed<durationBefore(index)+scene.duration);
    if(next>=0&&next!==current)renderScene(next);
    updateProgress();
    if(elapsed>=total){stop();elapsed=total;updateProgress();}
  }
  function play(){
    if(timer){stop();return;}
    if(elapsed>=total){elapsed=0;renderScene(0);}
    lastStamp=performance.now();timer=setInterval(()=>{const now=performance.now(),delta=Math.min(.3,(now-lastStamp)/1000);lastStamp=now;elapsed=Math.min(total,elapsed+delta);const next=scenes.findIndex((scene,index)=>elapsed<durationBefore(index)+scene.duration);if(next>=0&&next!==current)renderScene(next);updateProgress();if(elapsed>=total){stop();elapsed=total;updateProgress();}},100);
    updatePlayState();
  }
  function jump(index){elapsed=durationBefore(index);renderScene(index);if(timer){lastStamp=performance.now();}}
  function setLanguage(next){
    lang=next;document.documentElement.lang=lang;
    document.querySelectorAll('[data-copy]').forEach(node=>{const key=node.dataset.copy;if(copy[lang][key])node.textContent=copy[lang][key];});
    document.querySelectorAll('[data-copy-html]').forEach(node=>{const key=node.dataset.copyHtml;if(copy[lang][key])node.innerHTML=copy[lang][key];});
    $('storyLanguage').textContent=lang==='vi'?'VI / EN':'EN / VI';
    $('storyYear').textContent=new Date().getFullYear();renderScene(current);updatePlayState();
    $('fullVoiceover').innerHTML=scenes.map(scene=>'<p>'+scene[lang].voice+'</p>').join('');
  }
  async function copyVoiceover(){
    const text=scenes.map(scene=>scene.vi.voice).join('\n\n');
    try{await navigator.clipboard.writeText(text);$('copyFeedback').textContent=lang==='vi'?'Đã sao chép lời dẫn tiếng Việt.':'English voice-over copied.';}
    catch{const area=document.createElement('textarea');area.value=text;document.body.append(area);area.select();const ok=document.execCommand('copy');area.remove();$('copyFeedback').textContent=ok?(lang==='vi'?'Đã sao chép lời dẫn tiếng Việt.':'Vietnamese voice-over copied.'):(lang==='vi'?'Hãy chọn và sao chép lời dẫn.':'Please select and copy the voice-over.');}
  }
  function buildProgress(){
    const host=$('sceneProgress');host.replaceChildren();
    scenes.forEach((scene,index)=>{const button=document.createElement('button');button.type='button';button.setAttribute('aria-label','Scene '+(index+1));const fill=document.createElement('span');button.append(fill);button.addEventListener('click',()=>jump(index));host.append(button);});
  }
  $('storyLanguage').addEventListener('click',()=>setLanguage(lang==='vi'?'en':'vi'));
  $('playPause').addEventListener('click',play);$('togglePlayback').addEventListener('click',play);
  $('startStory').addEventListener('click',()=>{stop();jump(0);play();$('filmPlayer').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});
  $('previousScene').addEventListener('click',()=>jump(Math.max(0,current-1)));
  $('nextScene').addEventListener('click',()=>jump(Math.min(scenes.length-1,current+1)));
  document.querySelectorAll('.scene-card').forEach(button=>button.addEventListener('click',()=>jump(Number(button.dataset.scene))));
  $('copyVoiceover').addEventListener('click',copyVoiceover);
  $('storyYear').textContent=new Date().getFullYear();buildProgress();renderScene(0);updatePlayState();
  if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.12});
    document.querySelectorAll('.film-section,.scene-card,.voiceover-section,.production-notes article').forEach((node,index)=>{node.classList.add('story-reveal');node.style.setProperty('--delay',(index%5)*55+'ms');observer.observe(node);});
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)stop();});
})();