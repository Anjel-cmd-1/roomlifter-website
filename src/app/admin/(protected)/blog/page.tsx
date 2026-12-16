"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, Upload } from "lucide-react";

interface Post {
  id: string;
  title: string;
  slug: string;
  category: string;
  coverImage: string | null;
  isPublished: boolean;
  publishedAt: string;
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [draft, setDraft] = useState({
    title: "",
    slug: "",
    category: "Hotel Operations",
    excerpt: "",
    content: "",
    coverImage: "",
    coverAlt: "",
    isPublished: true,
  });
  const [saving, setSaving] = useState(false);

  const loadPosts = () => {
    fetch("/api/admin/blog")
      .then((r) => r.json())
      .then((data) => setPosts(Array.isArray(data) ? data : []));
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "blog");
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (res.ok && data.url) {
      setDraft((prev) => ({ ...prev, coverImage: data.url }));
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const slug =
      draft.slug.trim() ||
      draft.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const res = await fetch("/api/admin/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...draft, slug }),
    });
    setSaving(false);
    if (res.ok) {
      setDraft({
        title: "",
        slug: "",
        category: "Hotel Operations",
        excerpt: "",
        content: "",
        coverImage: "",
        coverAlt: "",
        isPublished: true,
      });
      loadPosts();
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this blog article permanently?")) return;
    await fetch(`/api/admin/blog?id=${id}`, { method: "DELETE" });
    loadPosts();
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-[#0E2D5E] dark:text-white">Blog Management</h1>

      <form onSubmit={handlePublish} className="space-y-4 rounded-2xl border border-[#E0E3E7] bg-white p-6 dark:border-white/15 dark:bg-[#0E2D5E]">
        <h2 className="text-base font-bold text-[#0E2D5E] dark:text-white">Publish New Article</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            required
            placeholder="Article Title"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            className="rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
          <input
            placeholder="Category (e.g., Front Desk, Food & Dining)"
            value={draft.category}
            onChange={(e) => setDraft({ ...draft, category: e.target.value })}
            className="rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#12558B] px-4 py-2 text-xs font-semibold text-white">
            <Upload className="h-4 w-4" />
            Upload Cover Image
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleImageUpload} className="hidden" />
          </label>
          {draft.coverImage && (
            <img src={draft.coverImage} alt="Cover preview" className="h-14 w-24 rounded-lg object-cover" />
          )}
        </div>

        <textarea
          required
          rows={2}
          placeholder="Short Excerpt"
          value={draft.excerpt}
          onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
          className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
        />

        <textarea
          required
          rows={6}
          placeholder="Full Article Content"
          value={draft.content}
          onChange={(e) => setDraft({ ...draft, content: e.target.value })}
          className="w-full rounded-lg border border-[#E0E3E7] px-3.5 py-2.5 text-sm dark:border-white/20 dark:bg-[#081A38] dark:text-white"
        />

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-[#F3B639] px-5 py-2.5 text-sm font-bold text-[#0E2D5E]"
        >
          <Plus className="h-4 w-4" />
          {saving ? "Publishing..." : "Publish Article"}
        </button>
      </form>

      <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex items-center justify-between rounded-xl border border-[#E0E3E7] bg-white p-4 dark:border-white/15 dark:bg-[#0E2D5E]"
          >
            <div className="flex items-center gap-4">
              {post.coverImage && (
                <img src={post.coverImage} alt={post.title} className="h-12 w-20 rounded-lg object-cover" />
              )}
              <div>
                <h3 className="text-sm font-bold text-[#0E2D5E] dark:text-white">{post.title}</h3>
                <p className="text-xs text-[#45495E] dark:text-[#E0E3E7]">{post.category}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(post.id)}
              aria-label="Delete article"
              className="rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
