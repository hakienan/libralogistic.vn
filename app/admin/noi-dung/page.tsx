import { getSettings } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import SettingsEditor from "@/components/admin/SettingsEditor";

export const dynamic = "force-dynamic";

export default async function ContentAdminPage() {
  const settings = await getSettings();

  return (
    <div className="p-6 lg:p-10">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Nội dung trang</h1>
        <p className="mt-1 text-sm text-steel">
          Cập nhật thông tin công ty và nội dung hiển thị trên các trang. Chọn
          từng mục, chỉnh sửa rồi bấm “Lưu thay đổi”.
        </p>
      </header>

      {!isSupabaseConfigured() && (
        <div className="mb-6 rounded-md border border-cargo/40 bg-cargo/10 px-4 py-3 text-sm text-cargo-deep">
          Chưa kết nối Supabase — đang hiển thị nội dung mặc định. Hãy cấu hình
          Supabase để lưu thay đổi.
        </div>
      )}

      <SettingsEditor initial={settings} />
    </div>
  );
}
