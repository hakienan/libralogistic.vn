import PageHero from "@/components/site/PageHero";
import ContactForm from "@/components/site/ContactForm";
import { getSettings } from "@/lib/data";

export const revalidate = 60;

export default async function ContactPage() {
  const { contact, company } = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="Liên hệ"
        title={contact.title}
        subtitle={contact.subtitle}
      />

      <section className="container-x grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        {/* Thông tin liên hệ */}
        <div>
          <h2 className="text-xl font-bold">Thông tin liên hệ</h2>
          <ul className="mt-6 space-y-5">
            <ContactItem label="Địa chỉ" value={company.address} />
            <ContactItem
              label="Hotline"
              value={company.hotline}
              href={`tel:${company.hotline?.replace(/\s/g, "")}`}
            />
            <ContactItem
              label="Điện thoại"
              value={company.phone}
              href={`tel:${company.phone?.replace(/\s/g, "")}`}
            />
            <ContactItem
              label="Email"
              value={company.email}
              href={`mailto:${company.email}`}
            />
            <ContactItem label="Giờ làm việc" value={company.hours} />
          </ul>

          {contact.map_embed &&
            (contact.map_embed.trim().startsWith("<") ? (
              <div
                className="mt-8 overflow-hidden rounded-xl border border-ink/10 [&>iframe]:h-64 [&>iframe]:w-full"
                dangerouslySetInnerHTML={{ __html: contact.map_embed }}
              />
            ) : (
              <div className="mt-8 overflow-hidden rounded-xl border border-ink/10">
                <iframe
                  src={contact.map_embed}
                  className="h-64 w-full"
                  loading="lazy"
                  title="Bản đồ"
                />
              </div>
            ))}
        </div>

        {/* Form */}
        <div className="card p-7 lg:p-8">
          <h2 className="text-xl font-bold">Gửi yêu cầu báo giá</h2>
          <p className="mt-1 text-sm text-steel">
            Điền thông tin, chúng tôi sẽ liên hệ lại nhanh chóng.
          </p>
          <div className="mt-6">
            <ContactForm fallbackEmail={company.email} />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactItem({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="mt-0.5 font-mono text-xs uppercase tracking-wider text-cargo-deep w-24 shrink-0">
        {label}
      </span>
      {href ? (
        <a href={href} className="font-medium text-ink hover:text-cargo-deep">
          {value}
        </a>
      ) : (
        <span className="font-medium text-ink">{value}</span>
      )}
    </li>
  );
}
