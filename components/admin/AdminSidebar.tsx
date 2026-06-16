"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const NAV = [
  { href: "/admin", label: "Tổng quan", icon: "▣" },
  { href: "/admin/bai-viet", label: "Bài viết", icon: "✎" },
  { href: "/admin/noi-dung", label: "Nội dung trang", icon: "⊞" },
  { href: "/admin/menu", label: "Menu", icon: "≡" },
  { href: "/admin/lien-he", label: "Yêu cầu liên hệ", icon: "✉" },
];

export default function AdminSidebar({ email }: { email: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <aside className="flex w-full shrink-0 flex-col border-r border-ink/10 bg-ink text-white lg:h-screen lg:w-64 lg:sticky lg:top-0">
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
        <span className="grid h-9 w-9 place-items-center rounded-md bg-navy font-mono font-bold text-cargo">
          T
        </span>
        <div className="leading-tight">
          <div className="text-sm font-bold">Quản trị</div>
          <div className="font-mono text-[10px] text-white/40">Tín Phát</div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
              isActive(item.href)
                ? "bg-cargo text-ink font-semibold"
                : "text-white/70 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span className="w-4 text-center font-mono">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <Link
          href="/"
          target="_blank"
          className="mb-1 flex items-center gap-3 rounded-md px-3 py-2 text-sm text-white/60 hover:text-white"
        >
          <span className="w-4 text-center">↗</span> Xem website
        </Link>
        <div className="truncate px-3 py-1 font-mono text-[11px] text-white/40">
          {email}
        </div>
        <button
          onClick={logout}
          className="mt-1 flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-white/70 hover:bg-stamp/20 hover:text-white"
        >
          <span className="w-4 text-center">⏻</span> Đăng xuất
        </button>
      </div>
    </aside>
  );
}
