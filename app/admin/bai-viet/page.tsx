import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/data";
import DeletePostButton from "@/components/admin/DeletePostButton";
import type { Post } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });
  const posts = (data as Post[]) || [];

  return (
    <div className="p-6 lg:p-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Quản lý</p>
          <h1 className="mt-1 text-2xl font-bold">Bài viết</h1>
        </div>
        <Link href="/admin/bai-viet/new" className="btn-primary">
          + Viết bài mới
        </Link>
      </header>

      {posts.length === 0 ? (
        <div className="card grid place-items-center py-20 text-center">
          <p className="text-steel">Chưa có bài viết nào.</p>
          <Link href="/admin/bai-viet/new" className="btn-dark mt-4">
            Tạo bài viết đầu tiên
          </Link>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-ink/10 bg-mist/40 text-left font-mono text-xs uppercase tracking-wider text-steel">
              <tr>
                <th className="px-5 py-3">Tiêu đề</th>
                <th className="hidden px-5 py-3 sm:table-cell">Danh mục</th>
                <th className="hidden px-5 py-3 md:table-cell">Ngày</th>
                <th className="px-5 py-3">Trạng thái</th>
                <th className="px-5 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/8">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-paper">
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/bai-viet/${post.id}`}
                      className="font-medium text-ink hover:text-cargo-deep"
                    >
                      {post.title}
                    </Link>
                    <div className="font-mono text-xs text-steel">
                      /{post.slug}
                    </div>
                  </td>
                  <td className="hidden px-5 py-4 text-steel sm:table-cell">
                    {post.category}
                  </td>
                  <td className="hidden px-5 py-4 text-steel md:table-cell">
                    {formatDate(post.created_at)}
                  </td>
                  <td className="px-5 py-4">
                    {post.published ? (
                      <span className="rounded-full bg-cargo/15 px-2 py-1 text-xs font-medium text-cargo-deep">
                        Hiển thị
                      </span>
                    ) : (
                      <span className="rounded-full bg-ink/10 px-2 py-1 text-xs font-medium text-steel">
                        Nháp
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-3">
                      <Link
                        href={`/admin/bai-viet/${post.id}`}
                        className="text-xs font-medium text-navy hover:underline"
                      >
                        Sửa
                      </Link>
                      <DeletePostButton id={post.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
