import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } }).catch(() => null);
  if (!post || !post.isPublished) notFound();

  return (
    <main className="bg-white py-16 dark:bg-[#081A38]">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="text-xs font-bold text-[#12558B] dark:text-[#F3B639]">
          &larr; Back to All Articles
        </Link>
        <div className="mt-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4A2A8A] dark:text-[#F7D481]">
            {post.category}
          </span>
          <h1 className="mt-2 text-3xl font-bold text-[#0E2D5E] dark:text-white sm:text-4xl">{post.title}</h1>
        </div>

        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.coverAlt || post.title}
            className="mt-8 max-h-96 w-full rounded-2xl object-cover"
          />
        )}

        <div className="mt-8 space-y-5 whitespace-pre-line text-base leading-relaxed text-[#45495E] dark:text-[#E0E3E7]">
          {post.content}
        </div>
      </article>
    </main>
  );
}
