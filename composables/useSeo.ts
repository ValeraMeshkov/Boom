import type { SeoMeta } from '~/types'
import { SEO_DEFAULT_TITLE, SEO_DEFAULT_DESCRIPTION, SITE_NAME } from '~/constants/site'
import { toAbsoluteUrl } from '~/utils/url'

/**
 * Устанавливает SEO-мета для страницы.
 * Поддерживает Open Graph, Twitter Card и JSON-LD (Organization + WebSite).
 */
export function useSeo(meta: Partial<SeoMeta> = {}) {
  const title = meta.title ?? SEO_DEFAULT_TITLE
  const description = meta.description ?? SEO_DEFAULT_DESCRIPTION
  const canonical = meta.canonical
  const image = meta.image

  const { siteUrl } = useSiteConfig()
  const fullCanonical = canonical || (siteUrl ? `${siteUrl}/` : '')
  const ogImage = image && siteUrl ? toAbsoluteUrl(siteUrl, image) : (image || '')

  const socialLinks = useSocialLinks()
  const sameAs = socialLinks.map((l) => l.href).filter(Boolean)

  useHead({
    title,
    meta: [
      { name: 'description', content: description },
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'theme-color', content: '#1a3a32' },
      // Open Graph
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'ru_RU' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      ...(ogImage ? [{ property: 'og:image', content: ogImage }] : []),
      ...(fullCanonical ? [{ property: 'og:url', content: fullCanonical }] : []),
      // Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      ...(ogImage ? [{ name: 'twitter:image', content: ogImage }] : []),
    ],
    link: [
      ...(fullCanonical ? [{ rel: 'canonical', href: fullCanonical }] : []),
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              name: SITE_NAME,
              description,
              ...(fullCanonical ? { url: fullCanonical } : {}),
              ...(sameAs.length ? { sameAs } : {}),
            },
            ...(fullCanonical
              ? [{ '@type': 'WebSite', name: SITE_NAME, description, url: fullCanonical }]
              : []),
          ],
        }),
      },
    ],
  })
}
