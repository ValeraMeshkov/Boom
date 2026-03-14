import type { Product } from '~/types'

/** Пример видео для демо в модалке (короткий sample). Замени на свои файлы в /public/videos/ */
const SAMPLE_VIDEO =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'

export const PRODUCTS_OPENKI: Product[] = [
  {
    id: '1',
    title: 'С днём рождения!',
    description: 'Конфетти и кубики вылетают из открытки — незабываемый сюрприз.',
    image: '/images/products/openki-1.png',
    images: [
      '/images/products/openki-1.png',
      '/images/products/openki-2.png',
      '/images/products/openki-3.png',
    ],
    videos: [SAMPLE_VIDEO],
    color: '#ffd6e8',
  },
  {
    id: '2',
    title: 'Любимой маме!',
    description: 'Трогательная открытка с эффектом взрыва радости для мамы.',
    image: '/images/products/openki-2.png',
    images: [
      '/images/products/openki-2.png',
      '/images/products/openki-1.png',
      '/images/products/openki-4.png',
    ],
    videos: [SAMPLE_VIDEO],
    color: '#c5e3ff',
  },
  {
    id: '3',
    title: 'Для влюблённых',
    description: 'Романтичный сюрприз: сердечки и конфетти из открытки.',
    image: '/images/products/openki-3.png',
    images: ['/images/products/openki-3.png', '/images/products/openki-1.png'],
    color: '#fff4c5',
  },
  {
    id: '4',
    title: 'Поздравляю!',
    description: 'Универсальная открытка с взрывом эмоций для любого праздника.',
    image: '/images/products/openki-4.png',
    images: [
      '/images/products/openki-4.png',
      '/images/products/openki-2.png',
      '/images/products/openki-3.png',
    ],
    videos: [SAMPLE_VIDEO],
    color: '#d4f0d4',
  },
]

export const PRODUCTS_PODARKI: Product[] = [
  {
    id: 'p1',
    title: "Взрывная коробка «Любовь»",
    description: 'Коробка с сюрпризом: открываешь — внутри конфетти и подарок.',
    image: '/images/products/podarki-1.png',
    images: [
      '/images/products/podarki-1.png',
      '/images/products/podarki-2.png',
    ],
    videos: [SAMPLE_VIDEO],
    color: '#e8d5e0',
  },
  {
    id: 'p2',
    title: "Подарок «Party Box»",
    description: 'Идеально для вечеринки: яркий взрыв и настроение праздника.',
    image: '/images/products/podarki-2.png',
    images: [
      '/images/products/podarki-2.png',
      '/images/products/podarki-1.png',
      '/images/products/podarki-3.png',
    ],
    color: '#e0d5e8',
  },
  {
    id: 'p3',
    title: "Сюрприз «Мечтатель»",
    description: 'Коробка-сюрприз с мягкими пастельными оттенками.',
    image: '/images/products/podarki-3.png',
    images: ['/images/products/podarki-3.png', '/images/products/podarki-4.png'],
    videos: [SAMPLE_VIDEO],
    color: '#d5e0e8',
  },
  {
    id: 'p4',
    title: "Набор «Вау!»",
    description: 'Несколько сюрпризов в одной коробке — максимум эмоций.',
    image: '/images/products/podarki-4.png',
    images: [
      '/images/products/podarki-4.png',
      '/images/products/podarki-1.png',
      '/images/products/podarki-2.png',
    ],
    color: '#e8e0d5',
  },
]
