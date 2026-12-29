import type { VDataTable, VTextField } from 'vuetify/components'

export type SimpleObject<T = unknown> = Record<string, T>
export interface SortItem {
  key: string
  order?: 'asc' | 'desc' | boolean
}
export type PrimitiveId = number | null | string
export interface Model {
  created_at?: string
  deleted_at?: string
  id: PrimitiveId
  updated_at?: string
}
export interface Paginator {
  count: number
  page: number
  has_more: boolean
  links: SimpleObject<string>
  items_per_page: number
  sort_by?: Array<{ key: string, order: string }>
  sort_desc?: string[]
  items_length: number
  total_pages: number
}
export interface CrudRequestOptions {
  pathname?: string
  query?: DatatableSearch
  shouldRedirect?: boolean
  silent?: boolean
  module?: string
  options?: SimpleObject<any>
  redirectPath?: string
}
interface Meta {
  pagination: Paginator
}
export interface ItemResponse<T> {
  data: T
  meta?: Meta
}
export interface DataOptions {
  groupBy: string[]
  groupDesc: boolean[]
  itemsPerPage: number
  multiSort: boolean
  mustSort: boolean
  page: number
  sortBy: SortItem[]
  sortDesc: boolean[]
}
export interface DatatableOption extends DataOptions {
  count: number
  limit: number
  pageCount: number
  total: number
}
type OperatorType = '!=' | '!null' | '<' | '<=' | '=' | '>' | '>=' | 'between' | 'in' | 'like' | 'null'
export interface RequestOperator {
  field?: string
  exclude?: boolean
  operator: OperatorType
  value: number | number[] | string | string[] | undefined
}
export interface DatatableSearch {
  filter?: string
  limit?: number
  onlyTrashed?: boolean
  orderBy?: string
  page?: number
  search?: string
  searchFields?: string
  searchJoin?: string
  sortedBy?: 'asc' | 'desc' | boolean | undefined
  with?: string
  withCount?: string
  withTrashed?: boolean
}
export interface SearchOptions {
  basic?: boolean
  endOfDayColumns?: string[]
  itemsPerPage?: number
  limit?: number
  onlyTrashed?: boolean
  page?: number
  searchFields?: string
  sortBy: SortItem[]
}
export interface QueryOptions {
  [key: string]: RequestOperator
}
export interface DatatablePayload {
  fetchFn?: any
  fetchParams?: SimpleObject<number | string>
  moduleName?: string
  pagination?: Paginator
  query?: DatatableSearch
  tableHeaders?: VDataTable['$props']['headers']
  withCount?: string
}
export type VDataTableProps = InstanceType<typeof VDataTable>['$props']
export type DataTableHeader = VDataTableProps['headers']
export interface MenuItem {
  title: string
  viewable: boolean
  child?: boolean
  divider?: string
  icon?: string
  items?: MenuItem[]
  density?: VTextField['density']
  to: string
}
export type Locale = 'en' | 'km'
