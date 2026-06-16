import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export default async function ServicesPage() {
  const { services, company } = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="Dịch vụ"
        title="Dịch vụ khai thuê hải quan & vận chuyển XNK"
        subtitle="Trọn gói từ khai báo hải quan, vận chuyển container đến giao nhận nội địa khu vực phía Nam."
      />

      <section className="container-x py-16 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((sv, i) => (
            <div
              key={i}
              className="card flex flex-col p-7 transition-shadow hover:shadow-lift"
            >
              <span className="font-mono text-sm text-cargo-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-3 text-lg font-bold text-ink">{sv.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-steel">
                {sv.desc}
              </p>
              <Link
                href="/lien-he"
                className="mt-5 text-sm font-semibold text-cargo-deep hover:underline"
              >
                Yêu cầu báo giá →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="rounded-2xl bg-navy px-8 py-12 text-center text-white sm:py-16">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Không chắc cần dịch vụ nào?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Mô tả lô hàng của bạn, chúng tôi sẽ tư vấn phương án phù hợp và tối
            ưu chi phí.
          </p>
          <a
            href={`tel:${company.hotline?.replace(/\s/g, "")}`}
            className="btn-primary mt-7"
          >
            Gọi tư vấn {company.hotline}
          </a>
        </div>
      </section>
    </>
  );
}
