import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function BlogIndexPage() {
  let posts: any[] = [];
  try {
    posts = await prisma.blogPost.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: "desc" },
    });
  } catch {
    // Graceful fallback
  }

  return (
    <main className="bg-[#F7F8FC] py-16 dark:bg-[#081A38]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold text-[#0E2D5E] dark:text-white sm:text-5xl">
            Hotel Operations &amp; Technology Insights
          </h1>
          <p className="mt-4 text-base text-[#45495E] dark:text-[#E0E3E7]">
            Practical guidance on front desk workflows, dining operations, night audit accuracy, and direct revenue growth.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#E0E3E7] bg-white p-10 text-center dark:border-white/15 dark:bg-[#0E2D5E]">
            <p className="text-sm text-[#45495E] dark:text-[#E0E3E7]">
              No articles published yet. Articles created in the Admin Panel appear here automatically.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#E0E3E7] bg-white transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/15 dark:bg-[#0E2D5E]"
              >
                {post.coverImage && (
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt || post.title}
                    className="h-48 w-full object-cover"
                  />
                )}
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">
                    {post.category}
                  </span>
                  <h2 className="mt-2 text-lg font-bold text-[#0E2D5E] group-hover:text-[#12558B] dark:text-white dark:group-hover:text-[#F3B639]">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm text-[#45495E] dark:text-[#E0E3E7]">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
