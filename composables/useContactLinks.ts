import type { SocialLink } from '~/types'
import { CONTACT_LINK_IDS } from '~/constants/social'

/**
 * Ссылки для блока «Контакты» (заказ) и футера.
 * Переиспользуется в ContactsSection и FooterLinks.
 */
export function useContactLinks(): SocialLink[] {
  const socialLinks = useSocialLinks()
  return socialLinks.filter((link) =>
    (CONTACT_LINK_IDS as readonly string[]).includes(link.id)
  )
}
