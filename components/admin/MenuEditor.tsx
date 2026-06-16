"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveMenu, type MenuInput } from "@/app/admin/actions";
import type { MenuItem } from "@/lib/types";

type Row = MenuInput & { id: string };

export default function MenuEditor({ initial }: { initial: MenuItem[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [deletedIds, setDeletedIds] = useState<string[]>([]);

  const [rows, setRows] = useState<Row[]>(
    initial.map((m) => ({
      id: m.id,
      label: m.label,
      href: m.href,
      sort_order: m.sort_order,
      visible: m.visible,
    }))
  );

  const update = (i: number, k: keyof Row, v: any) =>
    setRows((rs) => rs.map((r, idx) => (idx === i ? { ...r, [k]: v } : r)));

  function addRow() {
    const nextOrder =
      rows.length > 0 ? Math.max(...rows.map((r) => r.sort_order)) + 1 : 1;
    setRows((rs) => [
      ...rs,
      {
        id: `new-${Date.now()}`,
        label: "",
        href: "/",
        sort_order: nextOrder,
        visible: true,
      },
    ]);
  }

  function removeRow(i: number) {
    const row = rows[i];
    if (row.id && !row.id.startsWith("new-")) {
      setDeletedIds((d) => [...d, row.id]);
    }
    setRows((rs) => rs.filter((_, idx) => idx !== i));
  }

  function move(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= rows.length) return;
    setRows((rs) => {
      const copy = [...rs];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy.map((r, idx) => ({ ...r, sort_order: idx + 1 }));
    });
  }

  function handleSave() {
    setError("");
    setSaved(false);
    if (rows.some((r) => !r.label.trim() || !r.href.trim())) {
      setError("Mỗi mục menu cần có tên và đường dẫn.");
      return;
    }
    const ordered = rows.map((r, idx) => ({ ...r, sort_order: idx + 1 }));
    startTransition(async () => {
      const res = await saveMenu(ordered, deletedIds);
      if (res?.error) {
        setError(res.error);
        return;
      }
      setDeletedIds([]);
      setSaved(true);
      router.refresh();
    });
  }

  return (
    <div className="space-y-5">
      <div className="card overflow-hidden">
        <div className="hidden border-b border-ink/10 bg-mist/60 px-4 py-2.5 text-xs font-medium uppercase tracking-wide text-steel md:grid md:grid-cols-[40px_1fr_1fr_90px_90px] md:gap-3">
          <span>STT</span>
          <span>Tên hiển thị</span>
          <span>Đường dẫn</span>
          <span className="text-center">Hiển thị</span>
          <span className="text-center">Thao tác</span>
        </div>

        <div className="divide-y divide-ink/10">
          {rows.map((row, i) => (
            <div
              key={row.id}
              className="grid grid-cols-1 gap-3 px-4 py-3 md:grid-cols-[40px_1fr_1fr_90px_90px] md:items-center"
            >
              <div className="flex items-center gap-1">
                <div className="flex flex-col">
                  <button
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    className="text-steel hover:text-cargo-deep disabled:opacity-30"
                    aria-label="Lên"
                  >
                    ▲
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={i === rows.length - 1}
                    className="text-steel hover:text-cargo-deep disabled:opacity-30"
                    aria-label="Xuống"
                  >
                    ▼
                  </button>
                </div>
                <span className="font-mono text-xs text-steel md:hidden">
                  Mục #{i + 1}
                </span>
              </div>

              <input
                value={row.label}
                onChange={(e) => update(i, "label", e.target.value)}
                placeholder="Tên menu"
                className={inputCls}
              />
              <input
                value={row.href}
                onChange={(e) => update(i, "href", e.target.value)}
                placeholder="/duong-dan"
                className={`${inputCls} font-mono text-[13px]`}
              />

              <label className="flex items-center justify-start gap-2 md:justify-center">
                <input
                  type="checkbox"
                  checked={row.visible}
                  onChange={(e) => update(i, "visible", e.target.checked)}
                  className="h-4 w-4 accent-cargo"
                />
                <span className="text-sm text-steel md:hidden">Hiển thị</span>
              </label>

              <div className="flex justify-start md:justify-center">
                <button
                  onClick={() => removeRow(i)}
                  className="text-sm text-stamp hover:underline"
                >
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>

        {rows.length === 0 && (
          <p className="px-4 py-6 text-center text-sm text-steel">
            Chưa có mục menu nào. Bấm “Thêm mục” để bắt đầu.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button onClick={addRow} className="btn-ghost">
          + Thêm mục
        </button>
        <button
          onClick={handleSave}
          disabled={pending}
          className="btn-primary disabled:opacity-60"
        >
          {pending ? "Đang lưu..." : "Lưu menu"}
        </button>
        {saved && (
          <span className="text-sm font-medium text-green-700">
            ✓ Đã lưu thay đổi
          </span>
        )}
        {error && <span className="text-sm text-stamp">{error}</span>}
      </div>

      <p className="text-xs text-steel">
        Mẹo: dùng đường dẫn nội bộ như <code className="font-mono">/gioi-thieu</code>,{" "}
        <code className="font-mono">/dich-vu</code> hoặc liên kết ngoài bắt đầu
        bằng <code className="font-mono">https://</code>.
      </p>
    </div>
  );
}

const inputCls =
  "w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-cargo focus:ring-2 focus:ring-cargo/30";
