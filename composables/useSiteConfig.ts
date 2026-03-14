import type { SiteConfig } from '~/types'
import { SITE_NAME } from '~/constants/site'

/**
 * Конфиг сайта из runtimeConfig.
 * Единая точка доступа к siteUrl, Telegram, Instagram и названию сайта.
 */
export function useSiteConfig(): SiteConfig {
  const config = useRuntimeConfig()
  const publicConfig = config.public as Record<string, string>
  return {
    siteUrl: (publicConfig.siteUrl ?? '').replace(/\/$/, ''),
    telegramUrl: publicConfig.telegramUrl || 'https://t.me/',
    instagramUrl: publicConfig.instagramUrl || 'https://instagram.com/',
    siteName: SITE_NAME,
  }
}
