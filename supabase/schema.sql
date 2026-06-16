-- ============================================================
--  CƠ SỞ DỮ LIỆU WEBSITE CÔNG TY KHAI THUÊ HẢI QUAN
--  Chạy toàn bộ file này trong: Supabase Dashboard -> SQL Editor -> New query -> Run
-- ============================================================

-- 1) BẢNG BÀI VIẾT / TIN TỨC -------------------------------------------------
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  excerpt     text default '',
  content     text default '',
  cover_image text default '',
  category    text default 'Tin tức',
  published   boolean default true,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- 2) BẢNG MENU (chỉnh sửa nhãn / liên kết / thứ tự) --------------------------
create table if not exists public.menu_items (
  id         uuid primary key default gen_random_uuid(),
  label      text not null,
  href       text not null,
  sort_order int  default 0,
  visible    boolean default true
);

-- 3) BẢNG NỘI DUNG TRANG (key -> giá trị JSON) -------------------------------
create table if not exists public.site_settings (
  key        text primary key,
  value      jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- 4) BẢNG YÊU CẦU LIÊN HỆ / BÁO GIÁ -----------------------------------------
create table if not exists public.leads (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  phone      text not null,
  email      text default '',
  message    text default '',
  handled    boolean default false,
  created_at timestamptz default now()
);

-- ============================================================
--  BẢO MẬT (Row Level Security)
--  - Ai cũng ĐỌC được nội dung công khai
--  - Chỉ tài khoản đã ĐĂNG NHẬP mới được thêm/sửa/xóa
-- ============================================================
alter table public.posts         enable row level security;
alter table public.menu_items    enable row level security;
alter table public.site_settings enable row level security;
alter table public.leads         enable row level security;

-- Đọc công khai
drop policy if exists "read posts"    on public.posts;
drop policy if exists "read menu"     on public.menu_items;
drop policy if exists "read settings" on public.site_settings;
create policy "read posts"    on public.posts         for select using (true);
create policy "read menu"     on public.menu_items    for select using (true);
create policy "read settings" on public.site_settings for select using (true);

-- Leads: KHÁCH gửi được (insert), chỉ ADMIN xem/sửa
drop policy if exists "insert leads" on public.leads;
drop policy if exists "manage leads" on public.leads;
create policy "insert leads"  on public.leads for insert with check (true);
create policy "manage leads"  on public.leads for select using (auth.role() = 'authenticated');
create policy "update leads"  on public.leads for update using (auth.role() = 'authenticated');
create policy "delete leads"  on public.leads for delete using (auth.role() = 'authenticated');

-- Ghi: chỉ người đã đăng nhập
drop policy if exists "write posts"    on public.posts;
drop policy if exists "write menu"     on public.menu_items;
drop policy if exists "write settings" on public.site_settings;
create policy "write posts"    on public.posts         for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "write menu"     on public.menu_items    for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "write settings" on public.site_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- ============================================================
--  KHO LƯU TRỮ HÌNH ẢNH (Storage bucket "media")
-- ============================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media public read"  on storage.objects;
drop policy if exists "media auth write"    on storage.objects;
drop policy if exists "media auth update"   on storage.objects;
drop policy if exists "media auth delete"   on storage.objects;
create policy "media public read"  on storage.objects for select using (bucket_id = 'media');
create policy "media auth write"   on storage.objects for insert with check (bucket_id = 'media' and auth.role() = 'authenticated');
create policy "media auth update"  on storage.objects for update using (bucket_id = 'media' and auth.role() = 'authenticated');
create policy "media auth delete"  on storage.objects for delete using (bucket_id = 'media' and auth.role() = 'authenticated');

-- ============================================================
--  DỮ LIỆU MẪU (chỉ chèn nếu bảng đang trống)
-- ============================================================

-- Menu mặc định
insert into public.menu_items (label, href, sort_order, visible)
select * from (values
  ('Trang chủ',  '/',           1, true),
  ('Giới thiệu', '/gioi-thieu', 2, true),
  ('Dịch vụ',    '/dich-vu',    3, true),
  ('Tin tức',    '/tin-tuc',    4, true),
  ('Liên hệ',    '/lien-he',    5, true)
) as v(label, href, sort_order, visible)
where not exists (select 1 from public.menu_items);

-- Nội dung trang mặc định
insert into public.site_settings (key, value) values
('company', '{
  "name": "TÍN PHÁT LOGISTICS",
  "short_name": "Tín Phát",
  "tagline": "Khai thuê hải quan & vận chuyển hàng hóa XNK",
  "hotline": "1900 0000",
  "phone": "0900 000 000",
  "email": "info@tinphat-logistics.vn",
  "address": "Khu vực cảng Cát Lái, TP. Thủ Đức, TP. Hồ Chí Minh",
  "hours": "T2 - T7: 08:00 - 17:30",
  "tax_code": "0312XXXXXX",
  "facebook": "",
  "zalo": ""
}'::jsonb),
('home', '{
  "hero_eyebrow": "Thông quan nhanh — Giao hàng đúng hẹn",
  "hero_title": "Khai thuê hải quan & vận chuyển hàng hóa xuất nhập khẩu",
  "hero_subtitle": "Đối tác logistics tại TP. Hồ Chí Minh và các tỉnh lân cận. Chúng tôi lo trọn gói thủ tục hải quan, vận chuyển container và giao nhận nội địa cho doanh nghiệp của bạn.",
  "stats": [
    {"value": "5.000+", "label": "Tờ khai mỗi năm"},
    {"value": "12 giờ", "label": "Thông quan trung bình"},
    {"value": "99,2%", "label": "Giao đúng hẹn"},
    {"value": "10+", "label": "Năm kinh nghiệm"}
  ]
}'::jsonb),
('about', '{
  "intro": "Chúng tôi là đơn vị chuyên cung cấp dịch vụ khai thuê hải quan và vận chuyển hàng hóa xuất nhập khẩu, trụ sở đặt tại TP. Hồ Chí Minh — đầu mối giao thương lớn nhất cả nước.",
  "mission": "Giúp doanh nghiệp thông quan nhanh, đúng quy định và tối ưu chi phí, để bạn yên tâm tập trung vào hoạt động kinh doanh cốt lõi.",
  "points": [
    "Đội ngũ khai báo am hiểu HS code và chính sách mặt hàng",
    "Mạng lưới xe container, xe tải phủ khắp khu vực phía Nam",
    "Báo giá minh bạch, cập nhật tiến độ theo thời gian thực",
    "Hỗ trợ chứng từ C/O, kiểm tra chuyên ngành, hoàn thuế"
  ]
}'::jsonb),
('services', '{
  "items": [
    {"title": "Khai thuê hải quan", "desc": "Khai báo điện tử, áp mã HS, xử lý luồng vàng/đỏ, làm thủ tục thông quan xuất - nhập khẩu trọn gói."},
    {"title": "Vận chuyển container", "desc": "Kéo container từ cảng Cát Lái, Cái Mép, ICD về kho doanh nghiệp tại HCM, Bình Dương, Đồng Nai, Long An."},
    {"title": "Giao nhận nội địa", "desc": "Vận chuyển hàng lẻ, hàng nguyên xe nội địa khu vực phía Nam, giao tận nơi đúng tiến độ."},
    {"title": "Chứng từ & chuyên ngành", "desc": "Xin C/O, công bố hợp quy, kiểm dịch, kiểm tra chất lượng và các thủ tục chuyên ngành liên quan."},
    {"title": "Tư vấn thuế XNK", "desc": "Tư vấn biểu thuế, ưu đãi theo FTA, thủ tục hoàn thuế và tối ưu chi phí cho lô hàng."},
    {"title": "Cho thuê kho bãi", "desc": "Lưu kho, gom hàng, đóng rút container tại khu vực gần cảng, an toàn và linh hoạt."}
  ]
}'::jsonb),
('contact', '{
  "title": "Liên hệ nhận báo giá",
  "subtitle": "Để lại thông tin lô hàng, chúng tôi sẽ tư vấn và báo giá trong thời gian sớm nhất.",
  "map_embed": ""
}'::jsonb)
on conflict (key) do nothing;

-- Một vài bài viết mẫu
insert into public.posts (title, slug, excerpt, content, category, published)
select * from (values
  (
    'Cập nhật chính sách thông quan hàng nhập khẩu 2025',
    'cap-nhat-chinh-sach-thong-quan-2025',
    'Những thay đổi mới về thủ tục hải quan điện tử mà doanh nghiệp xuất nhập khẩu cần lưu ý trong năm nay.',
    E'Trong năm 2025, cơ quan hải quan tiếp tục đẩy mạnh số hóa quy trình khai báo. Doanh nghiệp cần lưu ý một số điểm sau:\n\n## Khai báo điện tử\n\nHệ thống VNACCS/VCIS tiếp tục là kênh khai báo chính. Doanh nghiệp nên chuẩn bị bộ chứng từ đầy đủ trước khi mở tờ khai.\n\n## Phân luồng\n\n- **Luồng xanh**: thông quan ngay\n- **Luồng vàng**: kiểm tra hồ sơ\n- **Luồng đỏ**: kiểm tra thực tế hàng hóa\n\nLiên hệ chúng tôi để được tư vấn chi tiết cho từng mặt hàng.',
    'Tin tức',
    true
  ),
  (
    'Quy trình kéo container từ cảng Cát Lái về kho',
    'quy-trinh-keo-container-cat-lai',
    'Hướng dẫn các bước cơ bản để đưa container từ cảng về kho doanh nghiệp nhanh và an toàn.',
    E'Việc kéo container từ cảng về kho gồm các bước chính:\n\n1. Lấy lệnh giao hàng (D/O)\n2. Thanh toán phí nâng hạ, lưu container\n3. Điều xe đầu kéo phù hợp\n4. Giám sát hành trình và giao tại kho\n\nChúng tôi có đội xe sẵn sàng phục vụ 24/7 khu vực phía Nam.',
    'Hướng dẫn',
    true
  ),
  (
    'Lưu ý khi xin C/O ưu đãi theo các hiệp định FTA',
    'luu-y-xin-co-uu-dai-fta',
    'Tận dụng ưu đãi thuế quan từ các hiệp định thương mại tự do giúp doanh nghiệp tiết kiệm chi phí đáng kể.',
    E'Các hiệp định FTA như EVFTA, CPTPP, RCEP mang lại ưu đãi thuế lớn nếu chứng minh được xuất xứ hàng hóa.\n\nĐể được hưởng ưu đãi, doanh nghiệp cần:\n\n- Xác định đúng tiêu chí xuất xứ\n- Chuẩn bị hồ sơ chứng minh\n- Nộp C/O hợp lệ đúng thời hạn\n\nĐội ngũ của chúng tôi hỗ trợ xin C/O nhanh chóng, đúng quy định.',
    'Tư vấn',
    true
  )
) as v(title, slug, excerpt, content, category, published)
where not exists (select 1 from public.posts);
