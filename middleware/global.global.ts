/**
 * Глобальный middleware (применяется к каждому переходу).
 * Используй для: редиректов, проверки авторизации, трекинга и т.п.
 * Редирект с 404 на главную выполняется в error.vue (onMounted).
 */
export default defineNuxtRouteMiddleware((_to, _from) => {
  // Пример: редирект с trailing slash на без слэша
  // if (_to.path !== '/' && _to.path.endsWith('/')) {
  //   return navigateTo(_to.path.slice(0, -1), { replace: true })
  // }
})
