import Link from "next/link";
import { getPosts, getSettings, formatDate } from "@/lib/data";

export const revalidate = 60;

export default async function HomePage() {
  const [settings, posts] = await Promise.all([
    getSettings(),
    getPosts(3),
  ]);
  const { home, services, about, company } = settings;

  return (
    <>
      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="animate-fade-up">
            <p className="eyebrow text-cargo">{home.hero_eyebrow}</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              {home.hero_title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              {home.hero_subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/lien-he" className="btn-primary">
                Nhận báo giá miễn phí
              </Link>
              <Link href="/dich-vu" className="btn-ghost border-white/20 bg-white/5 text-white hover:border-white/50">
                Xem dịch vụ
              </Link>
            </div>
          </div>

          {/* Signature: phiếu vận chuyển */}
          <div className="animate-fade-up [animation-delay:120ms]">
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-1 shadow-lift">
              <div className="rounded-lg bg-navy/60 p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-white/50">
                    Phiếu vận chuyển
                  </span>
                  <span className="rotate-[-6deg] rounded border-2 border-cargo px-2 py-0.5 font-mono text-xs font-bold uppercase text-cargo">
                    Đã thông quan
                  </span>
                </div>
                <div className="mt-2">
                  <div className="manifest-row">
                    <span className="text-white/50">Tuyến</span>
                    <span className="font-mono text-white">
                      Cảng Cát Lái → Kho KH
                    </span>
                  </div>
                  <div className="manifest-row">
                    <span className="text-white/50">Loại hàng</span>
                    <span className="text-white">Container 40&apos; HC</span>
                  </div>
                  <div className="manifest-row">
                    <span className="text-white/50">Mã HS</span>
                    <span className="font-mono text-white">8471.30.90</span>
                  </div>
                  <div className="manifest-row">
                    <span className="text-white/50">Luồng</span>
                    <span className="font-mono text-cargo">XANH</span>
                  </div>
                  <div className="manifest-row">
                    <span className="text-white/50">Trạng thái</span>
                    <span className="flex items-center gap-2 text-white">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-cargo" />
                      Đang giao
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dải số liệu */}
        <div className="relative border-t border-white/10 bg-ink/60">
          <div className="container-x grid grid-cols-2 divide-x divide-white/10 lg:grid-cols-4">
            {home.stats.map((s, i) => (
              <div key={i} className="px-4 py-6 text-center">
                <div className="font-mono text-2xl font-bold text-cargo sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== DỊCH VỤ ===================== */}
      <section className="container-x py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Dịch vụ</p>
            <h2 className="mt-2 max-w-lg text-3xl font-bold tracking-tight">
              Giải pháp logistics trọn gói cho hàng XNK
            </h2>
          </div>
          <Link
            href="/dich-vu"
            className="text-sm font-semibold text-cargo-deep hover:underline"
          >
            Tất cả dịch vụ →
          </Link>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((sv, i) => (
            <div
              key={i}
              className="group bg-white p-7 transition-colors hover:bg-paper"
            >
              <span className="font-mono text-sm text-cargo-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-bold text-ink">{sv.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                {sv.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== VÌ SAO CHỌN ===================== */}
      <section className="bg-mist/50">
        <div className="container-x grid gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="eyebrow">Vì sao chọn chúng tôi</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {about.mission}
            </h2>
            <p className="mt-5 leading-relaxed text-steel">{about.intro}</p>
            <Link href="/gioi-thieu" className="btn-dark mt-7">
              Tìm hiểu về công ty
            </Link>
          </div>
          <ul className="space-y-3">
            {about.points.map((p, i) => (
              <li
                key={i}
                className="flex items-start gap-4 rounded-lg border border-ink/8 bg-white p-5 shadow-card"
              >
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-cargo/15 font-mono text-sm font-bold text-cargo-deep">
                  ✓
                </span>
                <span className="text-sm font-medium text-ink">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===================== TIN TỨC ===================== */}
      {posts.length > 0 && (
        <section className="container-x py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Tin tức</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Cập nhật mới nhất
              </h2>
            </div>
            <Link
              href="/tin-tuc"
              className="text-sm font-semibold text-cargo-deep hover:underline"
            >
              Xem tất cả →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/tin-tuc/${post.slug}`}
                className="card group overflow-hidden transition-shadow hover:shadow-lift"
              >
                <div className="aspect-[16/10] overflow-hidden bg-mist">
                  {post.cover_image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.cover_image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="grid h-full place-items-center font-mono text-xs text-steel">
                      {company.short_name}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 font-mono text-xs text-cargo-deep">
                    <span>{post.category}</span>
                    <span className="text-ink/30">•</span>
                    <span className="text-steel">
                      {formatDate(post.created_at)}
                    </span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 font-bold leading-snug text-ink group-hover:text-cargo-deep">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-steel">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ===================== CTA ===================== */}
      <section className="container-x pb-20">
        <div className="overflow-hidden rounded-2xl bg-navy px-8 py-12 text-center text-white sm:px-16 sm:py-16">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Cần thông quan và vận chuyển lô hàng?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Gọi hotline hoặc để lại thông tin — chúng tôi tư vấn và báo giá nhanh
            chóng.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={`tel:${company.hotline?.replace(/\s/g, "")}`} className="btn-primary">
              Gọi {company.hotline}
            </a>
            <Link href="/lien-he" className="btn-ghost border-white/20 bg-white/5 text-white hover:border-white/50">
              Gửi yêu cầu báo giá
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
