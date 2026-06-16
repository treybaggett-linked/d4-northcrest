import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { INSIGHTS } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical accounting, tax, and advisory perspectives from the Northcrest Advisors team.",
};

export default function InsightsPage() {
  return (
    <div className="flex flex-col">
      {/* Header band */}
      <section className="bg-gray-950 pt-36 pb-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Badge variant="outline" className="mb-6 border-white/20 text-white/70">
            Insights
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Perspectives from the team
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
            Practical guidance on tax, accounting, and financial strategy for
            business owners who want to stay ahead.
          </p>
        </div>
      </section>

      {/* Article grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {INSIGHTS.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-gray-900/50"
              >
                {/* Cover image */}
                <div className="overflow-hidden">
                  <img
                    src={article.imageSrc}
                    alt={article.title}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="rounded-full bg-gray-100 px-3 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500">
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold leading-snug tracking-tight text-gray-900 dark:text-white">
                    {article.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                      <span>{article.author}</span>
                      <span aria-hidden="true">&middot;</span>
                      <time>{article.date}</time>
                    </div>
                    <span
                      className="text-sm font-medium text-gray-900 transition-transform duration-200 group-hover:translate-x-1 dark:text-white"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
