"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveSettings } from "@/app/admin/actions";
import type { SiteSettings } from "@/lib/types";

type Section = "company" | "home" | "about" | "services" | "contact";

const TABS: { key: Section; label: string }[] = [
  { key: "company", label: "Thông tin công ty" },
  { key: "home", label: "Trang chủ" },
  { key: "about", label: "Giới thiệu" },
  { key: "services", label: "Dịch vụ" },
  { key: "contact", label: "Liên hệ" },
];

export default function SettingsEditor({
  initial,
}: {
  initial: SiteSettings;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Section>("company");
  const [data, setData] = useState<SiteSettings>(initial);
  const [pending, startTransition] = useTransition();
  const [savedSection, setSavedSection] = useState<Section | null>(null);
  const [error, setError] = useState("");

  function patch<S extends Section>(section: S, value: SiteSettings[S]) {
    setData((d) => ({ ...d, [section]: value }));
  }

  function saveSection(section: Section) {
    setError("");
    setSavedSection(null);
    startTransition(async () => {
      const res = await saveSettings(section, data[section]);
      if (res?.error) {
        setError(res.error);
        return;
      }
      setSavedSection(section);
      router.refresh();
    });
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2 border-b border-ink/10">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => {
              setTab(t.key);
              setSavedSection(null);
              setError("");
            }}
            className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-medium transition ${
              tab === t.key
                ? "border-cargo text-ink"
                : "border-transparent text-steel hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="card p-6">
        {tab === "company" && (
          <CompanyForm
            value={data.company}
            onChange={(v) => patch("company", v)}
          />
        )}
        {tab === "home" && (
          <HomeForm value={data.home} onChange={(v) => patch("home", v)} />
        )}
        {tab === "about" && (
          <AboutForm value={data.about} onChange={(v) => patch("about", v)} />
        )}
        {tab === "services" && (
          <ServicesForm
            value={data.services}
            onChange={(v) => patch("services", v)}
          />
        )}
        {tab === "contact" && (
          <ContactForm
            value={data.contact}
            onChange={(v) => patch("contact", v)}
          />
        )}

        <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
          <button
            onClick={() => saveSection(tab)}
            disabled={pending}
            className="btn-primary disabled:opacity-60"
          >
            {pending ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
          {savedSection === tab && (
            <span className="text-sm font-medium text-green-700">
              ✓ Đã lưu
            </span>
          )}
          {error && <span className="text-sm text-stamp">{error}</span>}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- THÔNG TIN CÔNG TY ----------------------------- */
function CompanyForm({
  value,
  onChange,
}: {
  value: SiteSettings["company"];
  onChange: (v: SiteSettings["company"]) => void;
}) {
  const set = (k: keyof SiteSettings["company"], v: string) =>
    onChange({ ...value, [k]: v });
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Field label="Tên công ty (đầy đủ)">
        <input className={inputCls} value={value.name} onChange={(e) => set("name", e.target.value)} />
      </Field>
      <Field label="Tên rút gọn">
        <input className={inputCls} value={value.short_name} onChange={(e) => set("short_name", e.target.value)} />
      </Field>
      <Field label="Khẩu hiệu (tagline)" full>
        <input className={inputCls} value={value.tagline} onChange={(e) => set("tagline", e.target.value)} />
      </Field>
      <Field label="Hotline">
        <input className={inputCls} value={value.hotline} onChange={(e) => set("hotline", e.target.value)} />
      </Field>
      <Field label="Số điện thoại">
        <input className={inputCls} value={value.phone} onChange={(e) => set("phone", e.target.value)} />
      </Field>
      <Field label="Email">
        <input className={inputCls} value={value.email} onChange={(e) => set("email", e.target.value)} />
      </Field>
      <Field label="Giờ làm việc">
        <input className={inputCls} value={value.hours} onChange={(e) => set("hours", e.target.value)} />
      </Field>
      <Field label="Địa chỉ" full>
        <input className={inputCls} value={value.address} onChange={(e) => set("address", e.target.value)} />
      </Field>
      <Field label="Mã số thuế">
        <input className={inputCls} value={value.tax_code} onChange={(e) => set("tax_code", e.target.value)} />
      </Field>
      <Field label="Facebook (URL)">
        <input className={inputCls} value={value.facebook} onChange={(e) => set("facebook", e.target.value)} placeholder="https://facebook.com/..." />
      </Field>
      <Field label="Zalo (số hoặc link)">
        <input className={inputCls} value={value.zalo} onChange={(e) => set("zalo", e.target.value)} />
      </Field>
    </div>
  );
}

/* ----------------------------- TRANG CHỦ ----------------------------- */
function HomeForm({
  value,
  onChange,
}: {
  value: SiteSettings["home"];
  onChange: (v: SiteSettings["home"]) => void;
}) {
  const setStat = (i: number, k: "value" | "label", v: string) => {
    const stats = value.stats.map((s, idx) => (idx === i ? { ...s, [k]: v } : s));
    onChange({ ...value, stats });
  };
  const addStat = () =>
    onChange({ ...value, stats: [...value.stats, { value: "", label: "" }] });
  const removeStat = (i: number) =>
    onChange({ ...value, stats: value.stats.filter((_, idx) => idx !== i) });

  return (
    <div className="space-y-5">
      <Field label="Dòng nhấn phía trên tiêu đề (eyebrow)">
        <input className={inputCls} value={value.hero_eyebrow} onChange={(e) => onChange({ ...value, hero_eyebrow: e.target.value })} />
      </Field>
      <Field label="Tiêu đề lớn (hero)">
        <textarea rows={2} className={inputCls} value={value.hero_title} onChange={(e) => onChange({ ...value, hero_title: e.target.value })} />
      </Field>
      <Field label="Mô tả phụ (hero)">
        <textarea rows={3} className={inputCls} value={value.hero_subtitle} onChange={(e) => onChange({ ...value, hero_subtitle: e.target.value })} />
      </Field>

      <div>
        <span className="mb-2 block text-sm font-medium text-ink">
          Chỉ số nổi bật
        </span>
        <div className="space-y-2">
          {value.stats.map((s, i) => (
            <div key={i} className="flex gap-2">
              <input className={`${inputCls} w-32`} value={s.value} onChange={(e) => setStat(i, "value", e.target.value)} placeholder="5.000+" />
              <input className={inputCls} value={s.label} onChange={(e) => setStat(i, "label", e.target.value)} placeholder="Tờ khai mỗi năm" />
              <button onClick={() => removeStat(i)} className="shrink-0 px-2 text-sm text-stamp hover:underline">
                Xóa
              </button>
            </div>
          ))}
        </div>
        <button onClick={addStat} className="btn-ghost mt-3">
          + Thêm chỉ số
        </button>
      </div>
    </div>
  );
}

/* ----------------------------- GIỚI THIỆU ----------------------------- */
function AboutForm({
  value,
  onChange,
}: {
  value: SiteSettings["about"];
  onChange: (v: SiteSettings["about"]) => void;
}) {
  const setPoint = (i: number, v: string) =>
    onChange({ ...value, points: value.points.map((p, idx) => (idx === i ? v : p)) });
  const addPoint = () => onChange({ ...value, points: [...value.points, ""] });
  const removePoint = (i: number) =>
    onChange({ ...value, points: value.points.filter((_, idx) => idx !== i) });

  return (
    <div className="space-y-5">
      <Field label="Đoạn giới thiệu">
        <textarea rows={3} className={inputCls} value={value.intro} onChange={(e) => onChange({ ...value, intro: e.target.value })} />
      </Field>
      <Field label="Sứ mệnh">
        <textarea rows={3} className={inputCls} value={value.mission} onChange={(e) => onChange({ ...value, mission: e.target.value })} />
      </Field>
      <div>
        <span className="mb-2 block text-sm font-medium text-ink">
          Điểm nổi bật / cam kết
        </span>
        <div className="space-y-2">
          {value.points.map((p, i) => (
            <div key={i} className="flex gap-2">
              <input className={inputCls} value={p} onChange={(e) => setPoint(i, e.target.value)} />
              <button onClick={() => removePoint(i)} className="shrink-0 px-2 text-sm text-stamp hover:underline">
                Xóa
              </button>
            </div>
          ))}
        </div>
        <button onClick={addPoint} className="btn-ghost mt-3">
          + Thêm điểm
        </button>
      </div>
    </div>
  );
}

/* ----------------------------- DỊCH VỤ ----------------------------- */
function ServicesForm({
  value,
  onChange,
}: {
  value: SiteSettings["services"];
  onChange: (v: SiteSettings["services"]) => void;
}) {
  const setItem = (i: number, k: "title" | "desc", v: string) =>
    onChange({
      ...value,
      items: value.items.map((it, idx) => (idx === i ? { ...it, [k]: v } : it)),
    });
  const addItem = () =>
    onChange({ ...value, items: [...value.items, { title: "", desc: "" }] });
  const removeItem = (i: number) =>
    onChange({ ...value, items: value.items.filter((_, idx) => idx !== i) });

  return (
    <div className="space-y-4">
      {value.items.map((it, i) => (
        <div key={i} className="rounded-md border border-ink/10 bg-mist/30 p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs text-steel">Dịch vụ #{i + 1}</span>
            <button onClick={() => removeItem(i)} className="text-sm text-stamp hover:underline">
              Xóa
            </button>
          </div>
          <input className={`${inputCls} mb-2`} value={it.title} onChange={(e) => setItem(i, "title", e.target.value)} placeholder="Tên dịch vụ" />
          <textarea rows={2} className={inputCls} value={it.desc} onChange={(e) => setItem(i, "desc", e.target.value)} placeholder="Mô tả ngắn" />
        </div>
      ))}
      <button onClick={addItem} className="btn-ghost">
        + Thêm dịch vụ
      </button>
    </div>
  );
}

/* ----------------------------- LIÊN HỆ ----------------------------- */
function ContactForm({
  value,
  onChange,
}: {
  value: SiteSettings["contact"];
  onChange: (v: SiteSettings["contact"]) => void;
}) {
  return (
    <div className="space-y-5">
      <Field label="Tiêu đề khu vực liên hệ">
        <input className={inputCls} value={value.title} onChange={(e) => onChange({ ...value, title: e.target.value })} />
      </Field>
      <Field label="Mô tả phụ">
        <textarea rows={2} className={inputCls} value={value.subtitle} onChange={(e) => onChange({ ...value, subtitle: e.target.value })} />
      </Field>
      <Field label="Mã nhúng bản đồ (iframe Google Maps)">
        <textarea rows={3} className={`${inputCls} font-mono text-xs`} value={value.map_embed} onChange={(e) => onChange({ ...value, map_embed: e.target.value })} placeholder='<iframe src="https://www.google.com/maps/embed?..."></iframe>' />
        <p className="mt-1 text-xs text-steel">
          Mở Google Maps → Chia sẻ → Nhúng bản đồ → sao chép đoạn mã iframe vào
          đây.
        </p>
      </Field>
    </div>
  );
}

/* ----------------------------- DÙNG CHUNG ----------------------------- */
const inputCls =
  "w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-cargo focus:ring-2 focus:ring-cargo/30";

function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      {children}
    </div>
  );
}
