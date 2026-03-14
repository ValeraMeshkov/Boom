<template>
  <div class="error-page">
    <div class="error-inner">
      <h1 class="error-title">
        {{ error?.statusCode === 404 ? 'Страница не найдена' : 'Что-то пошло не так' }}
      </h1>
      <p class="error-text">
        {{ error?.statusCode === 404 ? 'Запрашиваемая страница не существует.' : 'Попробуйте обновить страницу или вернуться на главную.' }}
      </p>
      <NuxtLink to="/" class="error-link" @click="handleGoHome">
        На главную
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  error: { statusCode?: number; message?: string } | null
}>()

function handleGoHome() {
  clearError({ redirect: '/' })
}

// С неизвестных страниц (404) сразу редирект на главную
onMounted(() => {
  if (props.error?.statusCode === 404) {
    clearError({ redirect: '/' })
  }
})
</script>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: #f0f8f5;
  font-family: system-ui, sans-serif;
}
.error-inner {
  text-align: center;
  max-width: 400px;
}
.error-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a3a32;
  margin: 0 0 0.5rem;
}
.error-text {
  color: #5a7a72;
  margin: 0 0 1.5rem;
  line-height: 1.5;
}
.error-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #4db6ac;
  color: #fff;
  font-weight: 600;
  border-radius: 10px;
  text-decoration: none;
  transition: background 0.2s;
}
.error-link:hover {
  background: #3da89e;
}
</style>
