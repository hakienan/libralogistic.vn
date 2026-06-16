# Website Công ty — Khai thuê hải quan & Vận chuyển XNK

Website giới thiệu công ty kèm trang quản trị (admin) để tự cập nhật bài viết, hình ảnh và nội dung các trang. Xây dựng bằng **Next.js 15** + **Tailwind CSS** + **Supabase**, triển khai trên **Vercel**.

---

## Tính năng

- **Trang công khai:** Trang chủ, Giới thiệu, Dịch vụ, Tin tức (chi tiết bài viết), Liên hệ (có form nhận yêu cầu báo giá).
- **Trang quản trị `/admin`:**
  - Viết / sửa / xóa bài viết (hỗ trợ Markdown, tải ảnh bìa).
  - Chỉnh sửa nội dung mọi trang: thông tin công ty, hero trang chủ, giới thiệu, dịch vụ, liên hệ.
  - Tùy biến menu điều hướng (tên, đường dẫn, thứ tự, ẩn/hiện).
  - Xem và xử lý yêu cầu liên hệ của khách.
- **Đăng nhập an toàn** bằng Supabase Auth.
- **Hiển thị được ngay** với nội dung mặc định, kể cả khi chưa cấu hình Supabase.

---

## Yêu cầu

- [Node.js](https://nodejs.org/) phiên bản 18.18 trở lên.
- Một tài khoản [Supabase](https://supabase.com) (miễn phí).
- Một tài khoản [Vercel](https://vercel.com) (miễn phí) và [GitHub](https://github.com).

---

## Bước 1 — Tạo dự án Supabase

1. Đăng nhập [supabase.com](https://supabase.com) → **New project**.
2. Đặt tên, chọn mật khẩu database và region (gần Việt Nam, ví dụ *Southeast Asia (Singapore)*).
3. Đợi dự án khởi tạo xong (khoảng 1–2 phút).

### Tạo bảng dữ liệu

1. Vào **SQL Editor** (biểu tượng bên trái) → **New query**.
2. Mở file `supabase/schema.sql` trong dự án này, sao chép **toàn bộ** nội dung.
3. Dán vào SQL Editor → bấm **Run**.
   - Lệnh này tạo các bảng (`posts`, `menu_items`, `site_settings`, `leads`), thiết lập bảo mật (RLS), tạo kho ảnh `media` và thêm dữ liệu mẫu.

### Lấy khóa kết nối

1. Vào **Project Settings → API**.
2. Ghi lại 2 giá trị:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Tạo tài khoản đăng nhập admin

1. Vào **Authentication → Users → Add user → Create new user**.
2. Nhập email + mật khẩu, **bật** “Auto Confirm User”.
3. Đây chính là tài khoản dùng để đăng nhập vào `/admin`.

---

## Bước 2 — Chạy thử trên máy (tùy chọn)

```bash
# 1. Cài thư viện
npm install

# 2. Tạo file .env.local (sao chép từ mẫu)
cp .env.example .env.local
# rồi mở .env.local và điền 2 giá trị URL + anon key ở trên

# 3. Chạy
npm run dev
```

Mở http://localhost:3000 để xem trang công khai, http://localhost:3000/admin để vào quản trị.

---

## Bước 3 — Đưa lên GitHub

```bash
git init
git add .
git commit -m "Khởi tạo website công ty"
git branch -M main
git remote add origin https://github.com/<tài-khoản>/<tên-repo>.git
git push -u origin main
```

---

## Bước 4 — Triển khai trên Vercel

1. Đăng nhập [vercel.com](https://vercel.com) → **Add New → Project**.
2. Chọn repository GitHub vừa đẩy lên → **Import**.
3. Ở mục **Environment Variables**, thêm 2 biến:

   | Tên biến | Giá trị |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | Project URL của Supabase |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon public key |

4. Bấm **Deploy**. Sau khoảng 1–2 phút, website sẽ có địa chỉ dạng `https://ten-du-an.vercel.app`.

> Mỗi lần `git push` lên GitHub, Vercel sẽ tự động cập nhật lại website.

---

## Bước 5 — Cập nhật nội dung công ty

1. Vào `https://ten-du-an.vercel.app/admin` và đăng nhập.
2. Vào **Nội dung trang** để thay tên công ty mẫu (*Tín Phát Logistics*) bằng thông tin thật: tên, hotline, email, địa chỉ, mã số thuế, dịch vụ…
3. Vào **Menu** để tùy chỉnh thanh điều hướng.
4. Vào **Bài viết** để đăng tin tức, kèm hình ảnh.

---

## Cấu trúc thư mục

```
app/(site)/        Các trang công khai
app/admin/         Trang quản trị
app/login/         Trang đăng nhập
components/site/    Giao diện trang công khai
components/admin/   Giao diện trang quản trị
lib/                Kết nối Supabase, kiểu dữ liệu, tiện ích
supabase/schema.sql Tạo CSDL + dữ liệu mẫu
```

---

## Tùy chỉnh giao diện

- **Màu sắc & font:** chỉnh trong `tailwind.config.ts`.
- **Logo / favicon:** thay file `public/favicon.svg`.
- **Nội dung mặc định** (khi chưa có Supabase): chỉnh trong `lib/types.ts`.

---

## Ghi chú

- Form liên hệ: khi đã cấu hình Supabase, yêu cầu của khách lưu vào mục **Yêu cầu liên hệ** trong admin. Khi chưa cấu hình, nút gửi sẽ mở email mặc định.
- Ảnh tải lên được lưu trong kho `media` của Supabase (đã ở chế độ công khai để hiển thị).
