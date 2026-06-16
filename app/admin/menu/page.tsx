import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import MenuEditor from "@/components/admin/MenuEditor";
import { DEFAULT_MENU, type MenuItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function MenuAdminPage() {
  let items: MenuItem[] = DEFAULT_MENU;

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("menu_items")
      .select("*")
      .order("sort_order", { ascending: true });
    if (data && data.length > 0) items = data as MenuItem[];
  }

  return (
    <div className="p-6 lg:p-10">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Menu điều hướng</h1>
        <p className="mt-1 text-sm text-steel">
          Chỉnh sửa tên, đường dẫn, thứ tự và trạng thái hiển thị của các mục
          trên thanh menu.
        </p>
      </header>

      {!isSupabaseConfigured() && (
        <div className="mb-6 rounded-md border border-cargo/40 bg-cargo/10 px-4 py-3 text-sm text-cargo-deep">
          Chưa kết nối Supabase — đang hiển thị menu mặc định. Hãy cấu hình
          Supabase để lưu thay đổi.
        </div>
      )}

      <MenuEditor initial={items} />
    </div>
  );
}
