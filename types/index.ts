/** Товар (открытка или подарок) */
export interface Product {
  id: string
  title: string
  /** Краткое описание для карточки */
  description?: string
  /** URL главного изображения (превью в карточке) */
  image?: string
  /** Дополнительные фото для модалки (галерея). Если нет — используется image */
  images?: string[]
  /** URL видео для модалки (например, демо открытия) */
  videos?: string[]
  /** Цвет фона карточки / плейсхолдера (hex) */
  color?: string
}

/** ID секций на главной (совпадают с якорями навигации) */
export type SectionId = 'openki' | 'podarki' | 'novinki' | 'about' | 'contacts'

/** Пункт навигации */
export interface NavItem {
  id: SectionId
  label: string
  href: string
}

/** Ссылка на соцсеть */
export interface SocialLink {
  id: string
  name: string
  href: string
  label: string
}

/** SEO-мета для страницы */
export interface SeoMeta {
  title: string
  description: string
  /** Canonical URL (полный) */
  canonical?: string
  /** Open Graph image URL */
  image?: string
}

/** Конфиг сайта из runtimeConfig */
export interface SiteConfig {
  siteUrl: string
  telegramUrl: string
  instagramUrl: string
  siteName: string
}
