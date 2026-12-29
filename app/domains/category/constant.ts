import type { CategoryEntity } from './entity'

export const CATEGORY_MODULE = 'category' as const
export const DEFAULT_CATEGORY_FORM = {
  name: '',
  status: true,
} as const satisfies Pick<CategoryEntity, 'name' | 'status'>
