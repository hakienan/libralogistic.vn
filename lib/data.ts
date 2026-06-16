import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import {
  DEFAULT_MENU,
  DEFAULT_SETTINGS,
  type MenuItem,
  type Post,
  type SiteSettings,
} from "@/lib/types";

// Re-export các hàm tiện ích thuần để các trang server vẫn import từ "@/lib/data" như cũ.
export { slugify, formatDate } from "@/lib/utils";

/** Lấy toàn bộ nội dung cấu hình trang (gộp với mặc định để không thiếu trường). */
export async function getSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) return DEFAULT_SETTINGS;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("site_settings").select("key, value");
    if (!data || data.length === 0) return DEFAULT_SETTINGS;

    const map: Record<string, any> = {};
    for (const row of data) map[row.key] = row.value;

    return {
      company: { ...DEFAULT_SETTINGS.company, ...(map.company || {}) },
      home: { ...DEFAULT_SETTINGS.home, ...(map.home || {}) },
      about: { ...DEFAULT_SETTINGS.about, ...(map.about || {}) },
      services: { ...DEFAULT_SETTINGS.services, ...(map.services || {}) },
      contact: { ...DEFAULT_SETTINGS.contact, ...(map.contact || {}) },
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getMenu(): Promise<MenuItem[]> {
  if (!isSupabaseConfigured()) return DEFAULT_MENU;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("menu_items")
      .select("*")
      .eq("visible", true)
      .order("sort_order", { ascending: true });
    if (!data || data.length === 0) return DEFAULT_MENU;
    return data as MenuItem[];
  } catch {
    return DEFAULT_MENU;
  }
}

export async function getPosts(limit?: number): Promise<Post[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createClient();
    let query = supabase
      .from("posts")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });
    if (limit) query = query.limit(limit);
    const { data } = await query;
    return (data as Post[]) || [];
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("posts")
      .select("*")
      .eq("slug", slug)
      .single();
    return (data as Post) || null;
  } catch {
    return null;
  }
}


