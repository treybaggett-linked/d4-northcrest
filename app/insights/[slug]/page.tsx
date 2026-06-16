import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { INSIGHTS } from "@/lib/site-content";
import { ArrowRight } from "lucide-react";

export async function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);

  if (!article) notFound();

  return (
    <div className="flex flex-col">
      {/* Header image band */}
      <section className="relative overflow-hidden bg-gray-950 pt-32 pb-0">
        <img
          src={article.imageSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/80 to-gray-950" />

        <div className="relative mx-auto max-w-4xl px-6 pb-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li>
                <Link href="/" className="hover:text-white/80 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="select-none">/</li>
              <li>
                <Link href="/insights" className="hover:text-white/80 transition-colors">
                  Insights
                </Link>
              </li>
              <li aria-hidden="true" className="select-none">/</li>
              <li className="text-white/80 line-clamp-1">{article.title}</li>
            </ol>
          </nav>

          <Badge variant="outline" className="mb-4 border-white/20 text-white/70">
            {article.category}
          </Badge>

          <h1 className="font-heading text-4xl font-normal leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            {article.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-white/50">
            <span>{article.author}</span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={article.date}>{article.date}</time>
            <span aria-hidden="true">&middot;</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </section>

      {/* Hero image (full-width below header) */}
      <div className="w-full overflow-hidden bg-gray-950">
        <img
          src={article.imageSrc}
          alt={article.title}
          className="mx-auto aspect-[21/9] max-h-[480px] w-full max-w-7xl object-cover"
        />
      </div>

      {/* Article body */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <article className="prose prose-lg prose-gray dark:prose-invert max-w-none">
            {article.body.map((paragraph, i) => (
              <p
                key={i}
                className="mb-6 text-lg leading-relaxed text-gray-600 dark:text-gray-400 sm:text-xl"
              >
                {paragraph}
              </p>
            ))}
          </article>

          {/* Back link */}
          <div className="mt-12 border-t border-gray-100 pt-8 dark:border-white/10">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors dark:text-gray-400 dark:hover:text-white"
            >
              &larr; Back to Insights
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-gray-950 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-heading mb-4 text-4xl font-normal tracking-tight text-white sm:text-5xl">
            Questions about your situation?
          </h2>
          <p className="mb-8 text-xl text-white/60">
            Book a free 30-minute consultation. We&apos;ll review your position and
            give you a clear picture of how we can help.
          </p>
          <Button
            size="lg"
            className="bg-white text-gray-900 hover:bg-white/90"
            asChild
          >
            <Link href="/contact">
              Get in touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
