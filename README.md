# locketgoldme

Trang web tải cấu hình **LocketGold💛 - DNS** (`LocketGoldDNS-dinhtunz.mobileconfig`) cho iOS / iPadOS.

## Cấu trúc thư mục

- `LocketGoldDNS-dinhtunz.mobileconfig` — File cấu hình gốc (giữ nguyên tên và toàn bộ nội dung).
- `index.html`, `styles.css`, `app.js`, `favicon.svg` — Giao diện web thuần tĩnh, tối ưu cho iPhone Safari.
- `vercel.json` — Cấu hình header `application/x-apple-aspen-config` cho Vercel.
- `_headers` — Cấu hình header cho Cloudflare Pages và Netlify.
- `.htaccess` — Cấu hình header cho Apache / cPanel.
- `nginx.conf.example` — Cấu hình mẫu cho Nginx VPS.

## Lưu ý triển khai

Để iPhone Safari tự động bật hộp thoại **Cài đặt hồ sơ cấu hình** khi bấm tải, máy chủ web cần trả về đúng header:

- `Content-Type: application/x-apple-aspen-config`
- `Content-Disposition: attachment; filename="LocketGoldDNS-dinhtunz.mobileconfig"`

Chỉ cần upload toàn bộ thư mục này lên **Cloudflare Pages**, **Vercel**, **Netlify** hoặc host tĩnh hỗ trợ các file cấu hình đi kèm là hoạt động ngay.
