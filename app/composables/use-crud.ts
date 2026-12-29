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

export function useCrud<T extends Model, Input extends object = Partial<T>>(moduleOption: string | ModuleOption) {
  const client = useSanctumClient()
  const options: ModuleOption = typeof moduleOption === 'string' ? { endpoint: moduleOption } : moduleOption
  const route = useRoute(options.pathname)
  const resource = plural(options.endpoint)
  const loading = ref(false)
  const listError = ref(false)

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
    listError.value = false
    const data = shallowRef<ItemResponse<T[]>>()
    try {
      data.value = await client<ItemResponse<T[]>>(getEndpoint(), { query: { ...query, ...options } })
      items.value = data.value.data
      pagination.value = { ...pagination.value, ...data.value.meta?.pagination }
    }
    catch {
      listError.value = true
    }
    finally {
      loading.value = false
    }
    return data
  }

  async function getItem(id: NonNullable<T['id']>) {
    const { data } = await client<ItemResponse<T>>(`${getEndpoint()}/${id}`)
    return data
  }

  function createItem(body: Input) {
    return client<ItemResponse<T>>(getEndpoint(), { method: 'POST', body })
  }

  function updateItem(id: NonNullable<T['id']>, body: Input) {
    return client<ItemResponse<T>>(`${getEndpoint()}/${id}`, { method: 'PUT', body })
  }

  function deleteItem(id: NonNullable<T['id']>) {
    return client(`${getEndpoint()}/${id}`, { method: 'DELETE' })
  }

  return { getItems, getItem, createItem, updateItem, deleteItem, items, pagination, loading, listError }
}
