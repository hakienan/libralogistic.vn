import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import LeadsTable from "@/components/admin/LeadsTable";

export const dynamic = "force-dynamic";

export default async function LeadsAdminPage() {
  let leads: any[] = [];

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    leads = data || [];
  }

  const unhandled = leads.filter((l) => !l.handled).length;

  return (
    <div className="p-6 lg:p-10">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Yêu cầu liên hệ</h1>
        <p className="mt-1 text-sm text-steel">
          Danh sách khách hàng để lại thông tin từ trang liên hệ.
          {unhandled > 0 && (
            <span className="ml-1 font-medium text-cargo-deep">
              {unhandled} yêu cầu chưa xử lý.
            </span>
          )}
        </p>
      </header>

      {!isSupabaseConfigured() ? (
        <div className="rounded-md border border-cargo/40 bg-cargo/10 px-4 py-3 text-sm text-cargo-deep">
          Chưa kết nối Supabase — chưa thể nhận yêu cầu liên hệ. Hãy cấu hình
          Supabase để bật tính năng này.
        </div>
      ) : (
        <LeadsTable leads={leads} />
      )}
    </div>
  );
}
