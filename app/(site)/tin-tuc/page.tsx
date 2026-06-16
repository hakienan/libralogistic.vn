import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import { getPosts, formatDate } from "@/lib/data";

export const revalidate = 60;

export default async function NewsPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHero
        eyebrow="Tin tức"
        title="Tin tức & cập nhật"
        subtitle="Chính sách hải quan, hướng dẫn thủ tục và thông tin hữu ích cho doanh nghiệp xuất nhập khẩu."
      />

      <section className="container-x py-16 lg:py-20">
        {posts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-ink/20 bg-mist/30 py-20 text-center">
            <p className="font-mono text-sm text-steel">
              Chưa có bài viết nào.
            </p>
            <p className="mt-2 text-sm text-steel">
              Đăng nhập trang quản trị để thêm bài viết mới.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/tin-tuc/${post.slug}`}
                className="card group flex flex-col overflow-hidden transition-shadow hover:shadow-lift"
              >
                <div className="aspect-[16/10] overflow-hidden bg-mist">
                  {post.cover_image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.cover_image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="grid h-full place-items-center font-mono text-xs text-steel">
                      Tín Phát
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 font-mono text-xs text-cargo-deep">
                    <span>{post.category}</span>
                    <span className="text-ink/30">•</span>
                    <span className="text-steel">
                      {formatDate(post.created_at)}
                    </span>
                  </div>
                  <h2 className="mt-2 line-clamp-2 font-bold leading-snug text-ink group-hover:text-cargo-deep">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-steel">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-cargo-deep">
                    Đọc tiếp →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
