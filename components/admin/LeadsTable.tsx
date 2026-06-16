"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleLead, deleteLead } from "@/app/admin/actions";

type Lead = {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  handled: boolean;
  created_at: string;
};

export default function LeadsTable({ leads }: { leads: Lead[] }) {
  const [items, setItems] = useState(leads);
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function onToggle(id: string, handled: boolean) {
    setItems((xs) => xs.map((x) => (x.id === id ? { ...x, handled } : x)));
    startTransition(async () => {
      await toggleLead(id, handled);
      router.refresh();
    });
  }

  function onDelete(id: string) {
    if (!confirm("Xóa yêu cầu liên hệ này?")) return;
    setItems((xs) => xs.filter((x) => x.id !== id));
    startTransition(async () => {
      await deleteLead(id);
      router.refresh();
    });
  }

  if (items.length === 0) {
    return (
      <div className="card grid place-items-center p-12 text-center">
        <p className="text-steel">Chưa có yêu cầu liên hệ nào.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((lead) => (
        <div
          key={lead.id}
          className={`card p-5 transition ${
            lead.handled ? "opacity-60" : ""
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-ink">{lead.name}</span>
                {lead.handled ? (
                  <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                    Đã xử lý
                  </span>
                ) : (
                  <span className="rounded-full bg-cargo/15 px-2 py-0.5 text-xs font-medium text-cargo-deep">
                    Mới
                  </span>
                )}
              </div>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-steel">
                {lead.phone && (
                  <a href={`tel:${lead.phone}`} className="hover:text-cargo-deep">
                    ☎ {lead.phone}
                  </a>
                )}
                {lead.email && (
                  <a href={`mailto:${lead.email}`} className="hover:text-cargo-deep">
                    ✉ {lead.email}
                  </a>
                )}
                <span>{formatDateTime(lead.created_at)}</span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <label className="flex items-center gap-1.5 text-sm text-steel">
                <input
                  type="checkbox"
                  checked={lead.handled}
                  disabled={pending}
                  onChange={(e) => onToggle(lead.id, e.target.checked)}
                  className="h-4 w-4 accent-cargo"
                />
                Đã xử lý
              </label>
              <button
                onClick={() => onDelete(lead.id)}
                className="text-sm text-stamp hover:underline"
              >
                Xóa
              </button>
            </div>
          </div>

          {lead.message && (
            <p className="mt-3 whitespace-pre-wrap border-t border-ink/10 pt-3 text-sm text-ink/80">
              {lead.message}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}
