/** Проверяет, является ли строка внешним URL (http/https). */
export function isExternalUrl(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://')
}

/**
 * Преобразует относительный путь в абсолютный URL (base + path).
 * Если url уже абсолютный (http/https), возвращает как есть.
 */
export function toAbsoluteUrl(baseUrl: string, pathOrUrl: string): string {
  if (!pathOrUrl) return ''
  if (isExternalUrl(pathOrUrl)) return pathOrUrl
  const base = baseUrl.replace(/\/$/, '')
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${base}${path}`.replace(/\/+/g, '/')
}

/**
 * Собирает путь с учётом baseURL (для Nuxt/Vite).
 * Используется в компонентах для src изображений.
 */
export function resolvePath(baseURL: string, path: string): string {
  if (!path) return ''
  const base = baseURL.replace(/\/$/, '')
  const p = path.startsWith('/') ? path : `/${path}`
  return `${base}${p}`.replace(/\/+/g, '/')
}
