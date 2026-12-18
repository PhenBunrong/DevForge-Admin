import { ref, type Ref } from 'vue'
import { plural } from 'pluralize'
import type { RouteNamedMap } from 'vue-router/auto-routes'
import type { CrudRequestOptions, ItemResponse, Model, Paginator } from '~/domains/common/interface'

interface ModuleOption {
  moduleName?: string
  endpoint: string
  parent?: string
  pathname?: keyof RouteNamedMap
}

export function useCrud<T extends Model>(moduleOption: string | ModuleOption) {
  const { $httpSanctum } = useNuxtApp()
  const options: ModuleOption = typeof moduleOption === 'string' ? { endpoint: moduleOption } : moduleOption
  const route = useRoute(options.pathname)
  const resource = plural(options.endpoint)
  const loading = ref(false)

  const items: Ref<T[]> = ref([])
  const pagination = ref<Paginator>({
    count: 0,
    page: 1,
    has_more: false,
    links: {},
    items_per_page: 20,
    items_length: 0,
    total_pages: 0,
  })

  function getEndpoint() {
    const parent = options.parent ? `${options.parent}/` : ''
    const params: Record<string, unknown> = route.params
    const endpoint = options.parent && options.pathname ? `${parent}${params.id}/` : parent

    return `api/${endpoint}${resource}`
  }

  async function getItems({ query, options }: CrudRequestOptions = {}) {
    loading.value = true
    try {
      const { data } = await $httpSanctum.get<{ data: Ref<ItemResponse<T[]> | undefined> }>(
        getEndpoint(),
        { query: { ...query, ...options } },
      )

      if (data.value) {
        items.value = data.value.data
        pagination.value = { ...pagination.value, ...data.value.meta?.pagination }
      }

      return data
    }
    finally {
      loading.value = false
    }
  }

  // async function getItems() {
  //   try {
  //     // const { data} = useSanctumFetch<any[]>('/api/users')
  //     const { data } = await $httpSanctum.get('/api/posts')

  //     items.value = data ?? []
  //   }
  //   catch {
  //     //
  //   }
  //   finally {
  //     console.log('Finished fetching items')
  //   }
  // }
  return { getItems, items, pagination, loading }
}
