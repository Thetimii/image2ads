import MarketingShell from "@/components/studio/MarketingShell";
import Link from "next/link";
import { blogPosts } from "@/lib/blog-posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Product Photo and Ad Guides for Online Sellers | Image2Ad",
  description:
    "Guides for online sellers: product photos with a phone, ad sizes for every platform, and how to turn a product photo into an ad with AI.",
});

export default function BlogIndexPage() {
  return (
    <MarketingShell>
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-800 mb-8 inline-block"
        >
          ← Back to Home
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Product photo and ad guides
        </h1>
        <p className="text-xl text-gray-700 mb-12">
          How to take product photos with a phone, which sizes your ads need,
          and how to turn a photo into an ad with AI.
        </p>

        <div className="space-y-8">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block p-6 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                {post.title}
              </h2>
              <p className="text-gray-600">{post.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </MarketingShell>
  );
}
