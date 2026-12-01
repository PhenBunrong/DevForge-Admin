import { get, isObject } from 'lodash-es'
import { ref, type Ref } from 'vue'
import { plural } from 'pluralize'
import type { RouteNamedMap } from 'vue-router/auto-routes'
import type { CrudRequestOptions, Model, Paginator } from '~/domains/common/interface'

interface ModuleOption {
  moduleName?: string
  endpoint: string
  parent?: string
  pathname?: keyof RouteNamedMap
}

export function useCrud<T extends Model>(moduleOption: string | ModuleOption) {
  const { $httpSanctum } = useNuxtApp()
  const options = isObject(moduleOption) ? moduleOption : { moduleName: moduleOption, endpoint: moduleOption }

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
    const params = useRoute(options.pathname).params
    const parent = options.parent ? `${options.parent}/` : ''
    const endpoint = options.parent && options.pathname ? `${parent}${get(params, 'id')}/` : parent ?? ''

    return `api/${endpoint}${plural(options.endpoint)}`
  }

  async function getItems({ query, options }: CrudRequestOptions = {}) {
    // const waitName = `${moduleName}:${ALL}`
    try {
      // waitStart(waitName)
      console.warn(getEndpoint())
      const { data, meta } = await $httpSanctum.get(getEndpoint(), { query: { ...query, ...options } })

      items.value = data.value.data
      pagination.value = { ...pagination.value, ...meta.pagination }

      return data
    }
    catch {
      //
    }
    finally {
      // waitEnd(waitName)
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
  return { getItems, items, pagination }
}
