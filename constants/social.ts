import type { SocialLink } from '~/types'

/** ID соцсетей, которые показываются в блоке «Контакты» (заказ) */
export const CONTACT_LINK_IDS = ['telegram', 'instagram'] as const

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'telegram', name: 'Telegram', href: 'https://t.me/', label: 'Telegram' },
  { id: 'instagram', name: 'Instagram', href: 'https://instagram.com/', label: 'Instagram' },
]
