# TOÀN TÂM — V6.2 Premium Industrial Heritage Beta

## V6.2 — Anthropic Frontend Design applied
- Áp dụng skill `frontend-design` của Anthropic theo quy trình lập định hướng, phản biện, triển khai và tự đánh giá.
- Bộ nhận diện Premium Industrial Heritage: Kiln Forest, Charcoal, Ash Paper, Eucalyptus và Timber.
- Hero kể câu chuyện bằng ảnh xưởng thật; hai sản phẩm trình bày theo bố cục editorial xen kẽ ảnh và nội dung.
- Giảm nhãn viết hoa, số trang trí và hiệu ứng cuộn lặp lại; giữ chuyển động ở phần mở đầu và tương tác do người dùng kích hoạt.
- Nâng cấp riêng giao diện trang câu chuyện và Admin Studio; giữ nguyên cơ chế lưu trữ Beta.
- Tài liệu thiết kế: `../DESIGN-SYSTEM-V6.2.md`; skill được lưu tại `../.agents/skills/frontend-design/`.

## Hướng nâng cấp
- Phong cách Premium Industrial – Modern Nature, responsive desktop/tablet/mobile.
- Giữ hai dòng than trắng hiện có: bạch đàn và gỗ cà phê; không tự thêm sản phẩm, giá, thông số hoặc chứng nhận chưa xác minh.
- Nâng cấp chuyển động: scroll progress, sticky header, reveal theo cuộn, parallax nhẹ trên desktop, hover chuyển động tinh tế, chuyển cảnh quy trình và storyboard 60 giây.
- Trang câu chuyện thương hiệu `brand-story.html` gồm 6 phân cảnh, lời dẫn tiếng Việt/Anh, gợi ý hình ảnh, chuyển động máy quay và chữ trên màn hình; có thể phát thử dạng slideshow và sao chép lời dẫn.
- Trang quản trị Beta hiện tại được giữ nguyên, hoạt động cục bộ trong trình duyệt; chưa có backend, đăng nhập hoặc đồng bộ dữ liệu.
- Cải thiện SEO metadata, Open Graph, structured data Organization, favicon, accessibility skip link và hỗ trợ reduced-motion.

## Nội dung thương hiệu
TOÀN TÂM là xưởng gia đình tại khu vực Bình Định, giới thiệu than trắng từ gỗ bạch đàn và gỗ cà phê. Thông tin giá, quy cách và khả năng cung ứng cần được xác nhận theo từng lô. Ảnh xưởng do gia đình cung cấp; ảnh tư liệu quá trình được đánh dấu riêng và không đại diện cho hoạt động thực tế của xưởng.

## Triển khai Netlify
- Static HTML/CSS/JavaScript; build command để trống.
- Publish directory: `toan-tam-website` (được cấu hình tại `netlify.toml` ở repository root).
- Dùng nhánh `v6-beta` cho branch deploy và Deploy Preview của PR; không merge vào `main` trước khi chủ sở hữu duyệt. Commit lên `v6-beta` sẽ cập nhật bản xem thử, không thay đổi website chính trên `main`.

## Thông tin liên hệ hiển thị
- Zalo: 0867795377
- Điện thoại/SMS: 0913442436
- Khu vực: Bình Định, Việt Nam

## Giới hạn
- Storyboard 60 giây là bản xem thử kịch bản bằng ảnh tĩnh và chuyển cảnh, không phải video quay thật và chưa có giọng đọc/nhạc.
- Cảnh lò nung/làm nguội dùng ảnh tư liệu tham khảo; cần thay bằng cảnh quay thực tế của xưởng khi sản xuất video.
- Không đưa thông tin về số năm hoạt động, công suất, nhiệt độ, thời gian cháy, chứng nhận hay tiêu chuẩn nếu chưa được xác minh.
- Admin Beta lưu localStorage trên thiết bị/trình duyệt hiện tại; không dùng lưu dữ liệu khách hàng thật.
