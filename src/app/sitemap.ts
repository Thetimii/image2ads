import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog-posts'
import { SITE_URL } from '@/lib/seo'

/**
 * Pages Google should index. `lastModified` is the date the content last
 * changed: update it by hand when you rewrite a page. A date that changes on
 * every deploy tells Google nothing, so it stops using the field.
 */
const PAGES: { path: string; lastModified?: string; images?: string[] }[] = [
  { path: '', lastModified: '2026-12-24', images: ['/after1.jpg', '/after2.jpg', '/after3.jpg'] },
  { path: '/ai-product-photography', lastModified: '2026-12-24', images: ['/after1.jpg', '/after2.jpg'] },
  { path: '/blog', lastModified: '2026-12-24' },
  { path: '/about', lastModified: '2026-12-24' },
  { path: '/contact', lastModified: '2026-12-24' },
  { path: '/signup' },
  { path: '/privacy' },
  { path: '/terms' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map(({ path, lastModified, images }) => ({
      url: `${SITE_URL}${path}`,
      ...(lastModified ? { lastModified } : {}),
      ...(images ? { images: images.map((image) => `${SITE_URL}${image}`) } : {}),
    })),
    ...blogPosts.map((post) => {
      const images = post.sections.flatMap((section) =>
        section.figure ? [`${SITE_URL}${section.figure.src}`] : [],
      )
      return {
        url: `${SITE_URL}/blog/${post.slug}`,
        lastModified: post.updatedAt,
        ...(images.length > 0 ? { images } : {}),
      }
    }),
  ]
}
