import Link from "next/link";
import type { MenuItem, SiteSettings } from "@/lib/types";

export default function SiteFooter({
  menu,
  company,
}: {
  menu: MenuItem[];
  company: SiteSettings["company"];
}) {
  return (
    <footer className="mt-20 bg-ink text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-navy font-mono text-lg font-bold text-cargo">
              {company.short_name?.[0] || "T"}
            </span>
            <span className="text-lg font-bold text-white">{company.name}</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed">
            {company.tagline}. Đối tác tin cậy của doanh nghiệp xuất nhập khẩu
            tại TP. Hồ Chí Minh và khu vực phía Nam.
          </p>
          <p className="mt-4 font-mono text-xs text-white/40">
            MST: {company.tax_code}
          </p>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-wider text-cargo">
            Liên kết
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {menu.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-wider text-cargo">
            Liên hệ
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>{company.address}</li>
            <li>
              Hotline:{" "}
              <a
                href={`tel:${company.hotline?.replace(/\s/g, "")}`}
                className="font-semibold text-white"
              >
                {company.hotline}
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </li>
            <li>{company.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/40 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {company.name}. Bảo lưu mọi quyền.
          </span>
          <Link href="/admin" className="font-mono hover:text-cargo">
            Quản trị
          </Link>
        </div>
      </div>
    </footer>
  );
}
