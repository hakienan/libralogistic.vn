import PageHero from "@/components/site/PageHero";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export default async function AboutPage() {
  const { about, company, home } = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="Giới thiệu"
        title={company.name}
        subtitle={company.tagline}
      />

      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_0.8fr] lg:py-20">
        <div>
          <p className="text-lg leading-relaxed text-ink">{about.intro}</p>
          <p className="mt-6 leading-relaxed text-steel">{about.mission}</p>

          <h2 className="mt-10 text-xl font-bold">Cam kết của chúng tôi</h2>
          <ul className="mt-5 space-y-3">
            {about.points.map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded bg-cargo/15 font-mono text-xs font-bold text-cargo-deep">
                  ✓
                </span>
                <span className="text-steel">{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-xl border border-ink/10 bg-mist/40 p-7">
          <h3 className="font-mono text-xs uppercase tracking-wider text-cargo-deep">
            Thông tin công ty
          </h3>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="text-steel">Tên công ty</dt>
              <dd className="font-semibold text-ink">{company.name}</dd>
            </div>
            <div>
              <dt className="text-steel">Mã số thuế</dt>
              <dd className="font-mono font-semibold text-ink">
                {company.tax_code}
              </dd>
            </div>
            <div>
              <dt className="text-steel">Địa chỉ</dt>
              <dd className="font-semibold text-ink">{company.address}</dd>
            </div>
            <div>
              <dt className="text-steel">Hotline</dt>
              <dd className="font-semibold text-ink">{company.hotline}</dd>
            </div>
            <div>
              <dt className="text-steel">Email</dt>
              <dd className="font-semibold text-ink">{company.email}</dd>
            </div>
            <div>
              <dt className="text-steel">Giờ làm việc</dt>
              <dd className="font-semibold text-ink">{company.hours}</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="bg-mist/50">
        <div className="container-x grid grid-cols-2 gap-px overflow-hidden rounded-xl py-16 lg:grid-cols-4">
          {home.stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-mono text-3xl font-bold text-navy">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-steel">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
