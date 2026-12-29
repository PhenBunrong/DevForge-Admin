import { defineStore } from 'pinia'
import type { CategoryEntity } from '~/domains/category/entity'

export const useCategoryStore = defineStore('category', () => {
  return useCrud<CategoryEntity>('category')
})

if (import.meta.hot) import.meta.hot.accept(acceptHMRUpdate(useCategoryStore, import.meta.hot))
