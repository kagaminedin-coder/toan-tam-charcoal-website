# TOÀN TÂM — Website bán than trắng

Phiên bản nguồn: TOÀN TÂM V6.0 Beta (phát triển trên nhánh thử nghiệm v6-beta).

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


## TOÀN TÂM V6.0 Beta — Admin prototype

- Mở trang quản trị thử nghiệm: `/admin.html`.
- Gồm: Tổng quan, Yêu cầu & đơn hàng, Khách hàng, Sản phẩm, Báo cáo & dữ liệu.
- Có thể ghi nhận yêu cầu thủ công, cập nhật trạng thái, tìm kiếm, tổng hợp khách hàng, chỉnh mô tả hai sản phẩm và xuất/khôi phục JSON, CSV.
- Dữ liệu demo lưu trong `localStorage` của trình duyệt hiện tại; không đồng bộ giữa thiết bị.
- Form yêu cầu công khai vẫn chỉ chuẩn bị nội dung để khách tự gửi Zalo/SMS; chưa tự động đưa yêu cầu vào Admin.
- Chưa có xác thực đăng nhập thật, phân quyền, backend hoặc cơ sở dữ liệu trung tâm. Không sử dụng để lưu dữ liệu khách hàng thật trước khi hoàn thiện bảo mật và backend.
- Bản Admin Beta không đặt giá, tồn kho hoặc thông số sản phẩm chưa được xác minh.

## Netlify preview

- Mọi thay đổi thuộc nhánh `v6-beta`; không merge vào `main`.
- Branch deploy / Deploy Preview: 0 credits theo tài liệu Netlify hiện tại. Băng thông và web requests của website vẫn tính theo mức sử dụng.
