"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { MenuItem, SiteSettings } from "@/lib/types";

export default function SiteHeader({
  menu,
  company,
}: {
  menu: MenuItem[];
  company: SiteSettings["company"];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur">
      {/* Thanh thông tin trên cùng */}
      <div className="hidden bg-ink text-white/80 md:block">
        <div className="container-x flex h-9 items-center justify-between font-mono text-xs">
          <span className="tracking-wide">
            HCM • BÌNH DƯƠNG • ĐỒNG NAI • LONG AN
          </span>
          <div className="flex items-center gap-5">
            <a href={`mailto:${company.email}`} className="hover:text-cargo">
              {company.email}
            </a>
            <span className="text-white/30">|</span>
            <span>{company.hours}</span>
          </div>
        </div>
      </div>

      {/* Thanh điều hướng chính */}
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-navy font-mono text-lg font-bold text-cargo">
            {company.short_name?.[0] || "T"}
          </span>
          <span className="leading-tight">
            <span className="block font-bold tracking-tight text-ink">
              {company.name}
            </span>
            <span className="block text-[11px] text-steel">
              {company.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {menu.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-cargo-deep"
                  : "text-ink/70 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="text-right leading-tight">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-steel">
              Hotline
            </span>
            <a
              href={`tel:${company.hotline?.replace(/\s/g, "")}`}
              className="font-bold text-ink"
            >
              {company.hotline}
            </a>
          </div>
          <Link href="/lien-he" className="btn-primary">
            Nhận báo giá
          </Link>
        </div>

        {/* Nút menu mobile */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-md border border-ink/15 lg:hidden"
          aria-label="Mở menu"
        >
          <span className="text-xl">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="border-t border-ink/10 bg-paper lg:hidden">
          <nav className="container-x flex flex-col py-3">
            {menu.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-3 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-mist text-cargo-deep"
                    : "text-ink/80"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/lien-he"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2"
            >
              Nhận báo giá • {company.hotline}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
