import RichText, { plainText } from "@/components/RichText";
import MarketingShell from "@/components/studio/MarketingShell";
import { Icon } from "@/components/studio/StudioIcons";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts, getBlogPost, type BlogPost } from "@/lib/blog-posts";
import { SITE_URL, pageMetadata } from "@/lib/seo";
import "../article.css";

function firstFigure(post: BlogPost) {
  return post.sections.find((section) => section.figure)?.figure;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const figure = firstFigure(post);
  return pageMetadata({
    path: `/blog/${post.slug}`,
    title: post.metaTitle ?? post.title,
    description: post.description,
    image: figure && {
      url: figure.src,
      width: figure.width,
      height: figure.height,
      alt: figure.alt,
    },
    article: { publishedTime: post.publishedAt, modifiedTime: post.updatedAt },
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const figure = firstFigure(post);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: post.title,
        description: post.description,
        ...(figure ? { image: `${SITE_URL}${figure.src}` } : {}),
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: plainText(faq.a) },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Journal", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 2, name: post.title },
        ],
      },
    ],
  };

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-3xl mx-auto studio-article">
        <Link
          href="/blog"
          className="text-blue-600 hover:text-blue-800 mb-8 inline-block"
        >
          ← Back to Blog
        </Link>

        <h1>{post.title}</h1>
        <p className="studio-article-date">
          {post.updatedAt > post.publishedAt
            ? `Updated ${formatDate(post.updatedAt)}`
            : `Published ${formatDate(post.publishedAt)}`}
        </p>

        <div className="prose prose-lg max-w-none">
          {post.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                {section.heading}
              </h2>
              <p className="studio-article-summary">
                <RichText text={section.summary} />
              </p>
              {section.figure && (
                <figure>
                  <Image
                    src={section.figure.src}
                    alt={section.figure.alt}
                    width={section.figure.width}
                    height={section.figure.height}
                    sizes="(max-width: 860px) 92vw, 768px"
                  />
                  <figcaption>{section.figure.caption}</figcaption>
                </figure>
              )}
              {section.table && (
                <div
                  className="studio-article-table"
                  role="region"
                  aria-label={section.table.caption}
                  tabIndex={0}
                >
                  <table>
                    <caption className="sr-only">{section.table.caption}</caption>
                    <thead>
                      <tr>
                        {section.table.head.map((cell) => (
                          <th key={cell} scope="col">
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map(([first, ...cells]) => (
                        <tr key={first}>
                          <th scope="row">{first}</th>
                          {cells.map((cell, i) => (
                            <td key={i}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.paragraphs?.map((para, i) => (
                <p key={i}>
                  <RichText text={para} />
                </p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item, i) => (
                    <li key={i}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              )}
              {section.source && (
                <p className="studio-article-source">
                  Source: <a href={section.source.href}>{section.source.label}</a>
                </p>
              )}
            </section>
          ))}

          <section className="mt-16">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {post.faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {faq.q}
                  </h3>
                  <p>
                    <RichText text={faq.a} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          {post.relatedSlugs && post.relatedSlugs.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Keep reading
              </h2>
              <ul className="space-y-2 list-disc pl-5">
                {post.relatedSlugs.map((slug) => {
                  const related = getBlogPost(slug);
                  if (!related) return null;
                  return (
                    <li key={slug}>
                      <Link
                        href={`/blog/${related.slug}`}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        {related.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>

        <div className="studio-article-cta">
          <p>Turn your own product photo into an ad. 3 images are free, no card required.</p>
          <Link href="/signup" className="studio-button">
            Upload a product photo
            <span className="studio-button-icon">
              <Icon name="diagonal" width="17" height="17" />
            </span>
          </Link>
        </div>
      </div>
    </MarketingShell>
  );
}
