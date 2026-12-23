import type { Metadata } from "next";

export const SITE_URL = "https://www.image2ad.com";

/** 1200 x 630 preview for shared links. Articles pass their own picture. */
const SHARE_IMAGE = {
  url: "/og-image2ad.jpg",
  width: 1200,
  height: 630,
  alt: "A plain product photo of a blue tote bag next to the finished ad made with Image2Ad",
};

/**
 * Metadata for a public page. Next.js replaces `openGraph` and `twitter` as a
 * whole, so building every field here keeps the canonical, the texts and the
 * share image of a page in step.
 */
export function pageMetadata(page: {
  /** Path with a leading slash; `/` for the homepage. */
  path: string;
  title: string;
  description: string;
  /** false keeps the page out of search results. */
  index?: boolean;
  image?: { url: string; width: number; height: number; alt: string };
  article?: { publishedTime: string; modifiedTime: string };
}): Metadata {
  const url = page.path === "/" ? SITE_URL : `${SITE_URL}${page.path}`;
  const image = page.image ?? SHARE_IMAGE;
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    ...(page.index === false
      ? { robots: { index: false, follow: true } }
      : {}),
    openGraph: {
      ...(page.article
        ? { type: "article" as const, ...page.article }
        : { type: "website" as const }),
      siteName: "Image2Ad",
      locale: "en_US",
      url,
      title: page.title,
      description: page.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image.url],
    },
  };
}
