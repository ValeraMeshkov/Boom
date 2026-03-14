import type { SectionId } from '~/types'
import type { Product } from '~/types'
import {
  SECTION_OPENKI,
  SECTION_PODARKI,
  SECTION_NOVINKI,
} from '~/constants/site'
import { PRODUCTS_OPENKI, PRODUCTS_PODARKI } from '~/constants/products'

/** Описание продуктовой секции на главной */
export interface ProductSectionConfig {
  sectionId: SectionId
  title: string
  products: Product[]
}

/** Порядок и данные продуктовых секций на главной (единый источник правды) */
export const INDEX_PRODUCT_SECTIONS: ProductSectionConfig[] = [
  { sectionId: 'openki', title: SECTION_OPENKI, products: PRODUCTS_OPENKI },
  { sectionId: 'podarki', title: SECTION_PODARKI, products: PRODUCTS_PODARKI },
  { sectionId: 'novinki', title: SECTION_NOVINKI, products: PRODUCTS_OPENKI },
]
