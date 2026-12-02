import { notFound } from "next/navigation";
import { BlogCard } from "@/components/home/blog-card";
import { MediaGallery } from "@/components/shared/media-gallery";
import { PageIntro } from "@/components/shared/page-frame";
import { articles, getArticle } from "@/config/catalog";

export default async function BlogArticlePage({ params }: Readonly<{ params: Promise<{ slug: string }> }>) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  return <>
    <PageIntro title={article.title} current={article.title} eyebrow={`${article.category} · ${article.readingTime}`}
      ancestors={[{ label: "Journal", href: "/blog" }]} description={article.synopsis} />
    <div className="page-container grid gap-10 pb-16">
      <MediaGallery main={article.image} />
      <article aria-label={article.title} className="mx-auto max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground">
        <p>{article.synopsis}</p><p>{article.preview}</p>
        <p>Build in a little extra time for changes in weather or transport, and keep local contacts and reservation details somewhere you can reach offline.</p>
      </article>
      <section aria-labelledby="related-articles">
        <h2 id="related-articles" className="mb-5 text-3xl font-bold">Related Articles</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{articles.filter((item) => item.id !== article.id).map((item) =>
          <BlogCard key={item.id} {...item} href={`/blog/${item.id}`} />)}</div>
      </section>
    </div>
  </>;
}
