"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { savePost } from "@/app/admin/actions";
import { slugify } from "@/lib/utils";
import type { Post } from "@/lib/types";

export default function PostForm({ post }: { post?: Post }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [slugEdited, setSlugEdited] = useState(!!post);

  const [form, setForm] = useState({
    title: post?.title || "",
    slug: post?.slug || "",
    category: post?.category || "Tin tức",
    excerpt: post?.excerpt || "",
    content: post?.content || "",
    cover_image: post?.cover_image || "",
    published: post?.published ?? true,
  });

  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));

  function onTitleChange(v: string) {
    set("title", v);
    if (!slugEdited) set("slug", slugify(v));
  }

  async function uploadImage(file: File) {
    setError("");
    setUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop();
      const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("media")
        .upload(name, file, { upsert: false });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from("media").getPublicUrl(name);
      set("cover_image", data.publicUrl);
    } catch (e: any) {
      setError("Tải ảnh thất bại: " + (e?.message || "lỗi không xác định"));
    } finally {
      setUploading(false);
    }
  }

  function handleSave() {
    setError("");
    if (!form.title.trim() || !form.slug.trim()) {
      setError("Vui lòng nhập tiêu đề và đường dẫn (slug).");
      return;
    }
    startTransition(async () => {
      const res = await savePost({ id: post?.id, ...form });
      if (res?.error) {
        setError(res.error.includes("duplicate") ? "Đường dẫn (slug) đã tồn tại, hãy đổi sang giá trị khác." : res.error);
        return;
      }
      router.push("/admin/bai-viet");
      router.refresh();
    });
  }

  return (
    <div className="p-6 lg:p-10">
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/bai-viet"
            className="font-mono text-xs text-cargo-deep hover:underline"
          >
            ← Danh sách bài viết
          </Link>
          <h1 className="mt-1 text-2xl font-bold">
            {post ? "Sửa bài viết" : "Viết bài mới"}
          </h1>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Cột chính */}
        <div className="space-y-5">
          <Field label="Tiêu đề">
            <input
              value={form.title}
              onChange={(e) => onTitleChange(e.target.value)}
              className={inputCls}
              placeholder="Ví dụ: Cập nhật chính sách thông quan 2025"
            />
          </Field>

          <Field label="Đường dẫn (slug)">
            <input
              value={form.slug}
              onChange={(e) => {
                setSlugEdited(true);
                set("slug", slugify(e.target.value));
              }}
              className={`${inputCls} font-mono`}
            />
            <p className="mt-1 text-xs text-steel">
              URL: /tin-tuc/{form.slug || "..."}
            </p>
          </Field>

          <Field label="Tóm tắt (hiển thị ở danh sách)">
            <textarea
              value={form.excerpt}
              onChange={(e) => set("excerpt", e.target.value)}
              rows={2}
              className={inputCls}
            />
          </Field>

          <Field label="Nội dung (hỗ trợ Markdown)">
            <textarea
              value={form.content}
              onChange={(e) => set("content", e.target.value)}
              rows={16}
              className={`${inputCls} font-mono text-[13px] leading-relaxed`}
              placeholder={"## Tiêu đề mục\n\nNội dung đoạn văn...\n\n- Gạch đầu dòng 1\n- Gạch đầu dòng 2"}
            />
            <p className="mt-1 text-xs text-steel">
              Mẹo: ## tạo tiêu đề, **chữ** in đậm, - tạo danh sách.
            </p>
          </Field>
        </div>

        {/* Cột phụ */}
        <aside className="space-y-5">
          <div className="card p-5">
            <button
              onClick={handleSave}
              disabled={pending}
              className="btn-primary w-full disabled:opacity-60"
            >
              {pending ? "Đang lưu..." : post ? "Cập nhật" : "Đăng bài"}
            </button>
            {error && <p className="mt-3 text-sm text-stamp">{error}</p>}

            <label className="mt-4 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => set("published", e.target.checked)}
                className="h-4 w-4 accent-cargo"
              />
              Hiển thị công khai
            </label>
          </div>

          <div className="card p-5">
            <Field label="Danh mục">
              <select
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
                className={inputCls}
              >
                <option>Tin tức</option>
                <option>Hướng dẫn</option>
                <option>Tư vấn</option>
                <option>Thông báo</option>
                <option>Chính sách</option>
              </select>
            </Field>
          </div>

          <div className="card p-5">
            <span className="mb-2 block text-sm font-medium text-ink">
              Ảnh đại diện
            </span>
            {form.cover_image ? (
              <div className="space-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={form.cover_image}
                  alt="Ảnh bìa"
                  className="aspect-video w-full rounded-md object-cover"
                />
                <button
                  onClick={() => set("cover_image", "")}
                  className="text-xs text-stamp hover:underline"
                >
                  Xóa ảnh
                </button>
              </div>
            ) : (
              <label className="grid aspect-video cursor-pointer place-items-center rounded-md border-2 border-dashed border-ink/20 text-center text-sm text-steel hover:border-cargo">
                {uploading ? (
                  "Đang tải..."
                ) : (
                  <span>
                    + Chọn ảnh
                    <br />
                    <span className="text-xs">JPG, PNG, WEBP</span>
                  </span>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) uploadImage(file);
                  }}
                />
              </label>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-cargo focus:ring-2 focus:ring-cargo/30";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
