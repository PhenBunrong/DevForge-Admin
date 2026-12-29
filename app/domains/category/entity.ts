import type { Model } from '~/domains/common/interface'

export interface CategoryEntity extends Model {
  id: number
  name: string
  status: boolean | 0 | 1
}
