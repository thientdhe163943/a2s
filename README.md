# Trang web Asia Accounting Service (A2S)

Trang tĩnh, không có backend, database hay thư viện ngoài. Các trang HTML được tạo từ thư mục `_src`.

## Yêu cầu

- Node.js 22 trở lên. Không cần cài thêm gói nào.

## Sửa nội dung

| Muốn sửa | Mở file |
|---|---|
| Điện thoại, email, địa chỉ, mã số thuế, đội ngũ, đánh giá | `_src/config.mjs` |
| Các trang dịch vụ | `_src/dichvu.mjs` |
| Bài viết, chuyên mục | `_src/tintuc.mjs` |
| Lịch thuế | `_src/lichthue.mjs` |
| Trang chủ, giới thiệu, liên hệ, menu, chân trang | `_src/build.mjs` |
| Màu sắc, bố cục | `assets/css/style.css` |

Sửa xong, chạy lệnh sau trong thư mục này để tạo lại các trang:

```powershell
node _src/build.mjs
```

Không sửa trực tiếp các file `.html`, vì lần tạo sau sẽ ghi đè.

## Xem thử

Mở `index.html` bằng trình duyệt. Trang không cần máy chủ hay cổng riêng.

## Trước khi đăng

1. Điền thông tin còn trống trong `_src/config.mjs`. Ô trống tự ẩn trên trang; đổi `hienCho` thành `true` để hiện nhãn `[CẦN BỔ SUNG]` khi rà soát.
2. Chạy lại lệnh tạo trang, rồi mở thử trang chủ, một trang dịch vụ và trang liên hệ.
3. Nhờ kế toán đọc lại các mốc hạn và quy định thuế.

Trang chạy trên Vercel. `vercel.json` chứa chuyển hướng từ địa chỉ cũ, `.vercelignore` liệt kê những file không đưa lên.
