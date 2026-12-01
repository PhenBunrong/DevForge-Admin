import { defineStore } from 'pinia'

export const usePostStore = defineStore('post', () => {
  return useCrud('post')
})

if (import.meta.hot) import.meta.hot.accept(acceptHMRUpdate(usePostStore, import.meta.hot))
