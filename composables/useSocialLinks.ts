import type { SocialLink } from '~/types'
import { SOCIAL_LINKS } from '~/constants/social'

/** Маппинг id соцсети → URL из runtimeConfig (расширяемо). */
const SOCIAL_URL_KEYS: Record<string, keyof ReturnType<typeof useSiteConfig>> = {
  telegram: 'telegramUrl',
  instagram: 'instagramUrl',
}

/**
 * Ссылки на соцсети с подстановкой URL из runtimeConfig.
 */
export function useSocialLinks(): SocialLink[] {
  const config = useSiteConfig()
  return SOCIAL_LINKS.map((link) => {
    const urlKey = SOCIAL_URL_KEYS[link.id]
    const href = urlKey ? (config[urlKey] as string) : link.href
    return { ...link, href: href || link.href }
  })
}
