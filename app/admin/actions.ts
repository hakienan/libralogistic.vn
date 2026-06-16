"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function requireAuth() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Chưa đăng nhập");
  return supabase;
}

/* ---------------------------- BÀI VIẾT ---------------------------- */
export type PostInput = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  category: string;
  published: boolean;
};

export async function savePost(input: PostInput) {
  const supabase = await requireAuth();
  const payload = {
    title: input.title,
    slug: input.slug,
    excerpt: input.excerpt,
    content: input.content,
    cover_image: input.cover_image,
    category: input.category,
    published: input.published,
    updated_at: new Date().toISOString(),
  };

  if (input.id) {
    const { error } = await supabase
      .from("posts")
      .update(payload)
      .eq("id", input.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from("posts").insert(payload);
    if (error) return { error: error.message };
  }

  revalidatePath("/tin-tuc");
  revalidatePath("/");
  revalidatePath("/admin/bai-viet");
  return { ok: true };
}

export async function deletePost(id: string) {
  const supabase = await requireAuth();
  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/tin-tuc");
  revalidatePath("/admin/bai-viet");
  return { ok: true };
}

/* ---------------------------- NỘI DUNG TRANG ---------------------------- */
export async function saveSettings(key: string, value: any) {
  const supabase = await requireAuth();
  const { error } = await supabase
    .from("site_settings")
    .upsert({ key, value, updated_at: new Date().toISOString() });
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  return { ok: true };
}

/* ---------------------------- MENU ---------------------------- */
export type MenuInput = {
  id?: string;
  label: string;
  href: string;
  sort_order: number;
  visible: boolean;
};

export async function saveMenu(items: MenuInput[], deletedIds: string[]) {
  const supabase = await requireAuth();

  if (deletedIds.length > 0) {
    await supabase.from("menu_items").delete().in("id", deletedIds);
  }

  for (const item of items) {
    const payload = {
      label: item.label,
      href: item.href,
      sort_order: item.sort_order,
      visible: item.visible,
    };
    if (item.id && !item.id.startsWith("new-")) {
      await supabase.from("menu_items").update(payload).eq("id", item.id);
    } else {
      await supabase.from("menu_items").insert(payload);
    }
  }

  revalidatePath("/", "layout");
  revalidatePath("/admin/menu");
  return { ok: true };
}

/* ---------------------------- YÊU CẦU LIÊN HỆ ---------------------------- */
export async function toggleLead(id: string, handled: boolean) {
  const supabase = await requireAuth();
  await supabase.from("leads").update({ handled }).eq("id", id);
  revalidatePath("/admin/lien-he");
  return { ok: true };
}

export async function deleteLead(id: string) {
  const supabase = await requireAuth();
  await supabase.from("leads").delete().eq("id", id);
  revalidatePath("/admin/lien-he");
  return { ok: true };
}
