# TOÀN TÂM — Website bán than trắng

Phiên bản nguồn: V5.4.1 (bản sửa nút tạo yêu cầu Zalo/SMS).

## Triển khai trên Netlify

- Loại dự án: website tĩnh HTML/CSS/JavaScript.
- Build command: để trống.
- Publish directory: `.`
- Cấu hình đã có trong `netlify.toml`.
- Kết nối GitHub để tự động deploy mỗi khi có commit mới.

## Cấu trúc

- `index.html` — trang chính.
- `styles.css` — giao diện.
- `script.js` — chức năng sản phẩm, giỏ yêu cầu và gửi qua Zalo/SMS.
- `viewer.js` — phần xem chi tiết/mô hình minh họa.
- `assets/workshop/` — ảnh thật do gia đình cung cấp.
- `assets/documentary/` — ảnh tư liệu có ghi nguồn ở cuối trang.
- `assets/fonts/` — font chữ và giấy phép.

## Lưu ý

- Website hiện tạo nội dung yêu cầu để khách tự gửi qua Zalo cá nhân hoặc SMS; không tự động gửi đơn.
- Zalo cá nhân nhận tin: 0867795377.
- SMS dự phòng: 0913442436.
- Không tự thêm giá bán; giá và quy cách cần xác nhận theo từng lô.
- Không đưa khóa API, mật khẩu hoặc dữ liệu bí mật vào mã nguồn.
- Giữ website V5.2 cũ nguyên trạng cho đến khi bản mới được kiểm thử và người sở hữu duyệt chuyển chính thức.
