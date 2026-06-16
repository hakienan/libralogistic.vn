"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle"
  );
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setStatus("sending");

    const configured =
      !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
      !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!configured) {
      // Chưa kết nối Supabase: chuyển sang gửi email
      const body = `Tên: ${form.name}%0AĐiện thoại: ${form.phone}%0AEmail: ${form.email}%0ANội dung: ${form.message}`;
      window.location.href = `mailto:${fallbackEmail}?subject=Yêu cầu báo giá&body=${body}`;
      setStatus("ok");
      return;
    }

    try {
      const supabase = createClient();
      const { error } = await supabase.from("leads").insert({
        name: form.name,
        phone: form.phone,
        email: form.email,
        message: form.message,
      });
      if (error) throw error;
      setStatus("ok");
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-xl border border-cargo/30 bg-cargo/10 p-8 text-center">
        <div className="text-2xl">✓</div>
        <h3 className="mt-2 font-bold text-ink">Đã gửi yêu cầu!</h3>
        <p className="mt-1 text-sm text-steel">
          Chúng tôi sẽ liên hệ lại với bạn trong thời gian sớm nhất.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Họ và tên *"
          value={form.name}
          onChange={(v) => update("name", v)}
          required
        />
        <Field
          label="Số điện thoại *"
          value={form.phone}
          onChange={(v) => update("phone", v)}
          required
        />
      </div>
      <Field
        label="Email"
        type="email"
        value={form.email}
        onChange={(v) => update("email", v)}
      />
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink">
          Thông tin lô hàng / nội dung cần tư vấn
        </label>
        <textarea
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          rows={4}
          className="w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-cargo focus:ring-2 focus:ring-cargo/30"
          placeholder="Loại hàng, tuyến vận chuyển, số lượng container..."
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-stamp">
          Có lỗi khi gửi. Vui lòng gọi hotline hoặc thử lại.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full disabled:opacity-60"
      >
        {status === "sending" ? "Đang gửi..." : "Gửi yêu cầu báo giá"}
      </button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-cargo focus:ring-2 focus:ring-cargo/30"
      />
    </div>
  );
}
