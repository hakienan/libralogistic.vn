import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getPostBySlug, getPosts, formatDate } from "@/lib/data";

export const revalidate = 60;

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || !post.published) notFound();

  const html = marked.parse(post.content || "") as string;

  return (
    <article className="container-x py-12 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/tin-tuc"
          className="font-mono text-xs text-cargo-deep hover:underline"
        >
          ← Tất cả tin tức
        </Link>

        <div className="mt-5 flex items-center gap-2 font-mono text-xs text-cargo-deep">
          <span>{post.category}</span>
          <span className="text-ink/30">•</span>
          <span className="text-steel">{formatDate(post.created_at)}</span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
          {post.title}
        </h1>

        {post.excerpt && (
          <p className="mt-4 text-lg leading-relaxed text-steel">
            {post.excerpt}
          </p>
        )}

        {post.cover_image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover_image}
            alt={post.title}
            className="mt-8 w-full rounded-xl"
          />
        )}

        <div
          className="prose-article mt-8"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <div className="hairline mt-12 pt-8">
          <Link href="/lien-he" className="btn-primary">
            Liên hệ tư vấn lô hàng của bạn
          </Link>
        </div>
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}
