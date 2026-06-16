import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [{ count: postCount }, { count: leadCount }, { count: newLeads }] =
    await Promise.all([
      supabase.from("posts").select("*", { count: "exact", head: true }),
      supabase.from("leads").select("*", { count: "exact", head: true }),
      supabase
        .from("leads")
        .select("*", { count: "exact", head: true })
        .eq("handled", false),
    ]);

  const cards = [
    { label: "Bài viết", value: postCount ?? 0, href: "/admin/bai-viet" },
    {
      label: "Yêu cầu liên hệ",
      value: leadCount ?? 0,
      href: "/admin/lien-he",
    },
    {
      label: "Chưa xử lý",
      value: newLeads ?? 0,
      href: "/admin/lien-he",
      accent: true,
    },
  ];

  return (
    <div className="p-6 lg:p-10">
      <header className="mb-8">
        <p className="eyebrow">Tổng quan</p>
        <h1 className="mt-1 text-2xl font-bold">Bảng điều khiển</h1>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className={`card p-6 transition-shadow hover:shadow-lift ${
              c.accent ? "border-cargo/40 bg-cargo/5" : ""
            }`}
          >
            <div className="font-mono text-3xl font-bold text-navy">
              {c.value}
            </div>
            <div className="mt-1 text-sm text-steel">{c.label}</div>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-lg font-bold">Thao tác nhanh</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <QuickAction
          href="/admin/bai-viet/new"
          title="Viết bài mới"
          desc="Đăng tin tức, thông báo"
        />
        <QuickAction
          href="/admin/noi-dung"
          title="Sửa nội dung trang"
          desc="Thông tin công ty, dịch vụ"
        />
        <QuickAction
          href="/admin/menu"
          title="Chỉnh menu"
          desc="Thêm, sửa, ẩn mục menu"
        />
        <QuickAction
          href="/admin/lien-he"
          title="Xem liên hệ"
          desc="Yêu cầu báo giá từ khách"
        />
      </div>
    </div>
  );
}

function QuickAction({
  href,
  title,
  desc,
}: {
  href: string;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-xl border border-ink/10 bg-white p-5 transition-colors hover:border-cargo"
    >
      <h3 className="font-semibold text-ink group-hover:text-cargo-deep">
        {title}
      </h3>
      <p className="mt-1 text-sm text-steel">{desc}</p>
    </Link>
  );
}
