export const DATE_FORMAT = {
  LT: 'LT',
  DMY: 'DD-MM-YYYY',
  DMY_HM: 'DD-MM-YYYY HH:mm',
  DMY_HMA: 'DD-MM-YYYY hh:mm A',
  DMY_HMS: 'DD-MM-YYYY HH:mm:ss',
  HM: 'HH:mm',
  HMA: 'hh:mm A',
  HMS: 'HH:mm:ss',
  MDHM: 'MMDDHHmm',
  MDY: 'MM-DD-YYYY',
  MMMM_D_YYYY: 'MMMM D, YYYY',
  MY: 'MM-YYYY',
  YM: 'YYYY-MM',
  YMD: 'YYYY-MM-DD',
  YMD_HM: 'YYYY-MM-DD HH:mm',
  YMD_HMA: 'YYYY-MM-DD HH:mm:A',
  YMD_HMS: 'YYYY-MM-DD HH:mm:ss',
  // vue-datepicker
  yMd: 'yyyy-MM-dd',
  yMd_hm: 'yyyy-MM-dd hh:mm',
  yMd_Hm_24: 'yyyy-MM-dd HH:mm',
} as const
export const DEFAULT_HOUR = {
  MAX: '23:59:59',
  MIN: '00:00:00',
} as const
export const CRUD_WAITING = {
  ALL: 'all',
  CREATE: 'create',
  DELETE: 'delete',
  READ: 'detail',
  UPDATE: 'update',
} as const
export const FILE_TYPE = {
  IMG: 'img',
  PDF: 'pdf',
}
export const CURRENCY = {
  KHR: 2,
  USD: 1,
} as const
export const MENU_ACTION = {
  CREATE: 'create',
  DELETE: 'delete',
  EDIT: 'edit',
  EXPORT: 'export',
  PRINT: 'print',
  READ: 'detail',
  VISIT: 'visit',
  CANCEL: 'cancel',
  UPDATE: 'update',
} as const
export const OMIT_COLUMNS = ['created_at', 'updated_at', 'deleted_at'] as const
export const GENDER = {
  FEMALE: 2,
  MALE: 1,
  OTHER: 3,
} as const
export const TRUE_FALSE = {
  TRUE: 1,
  FALSE: 0,
} as const
export const GENDER_COLOR = {
  [GENDER.FEMALE]: '#FF69B4', // Pink
  [GENDER.MALE]: '#1E90FF', // Dodger Blue
  [GENDER.OTHER]: '#FFD700', // Gold
} as const
export const STATUS = {
  ACTIVE: 1,
  INACTIVE: 2,
  LOCKED: 4,
  SUSPENDED: 3,
} as const
export const ACTIVATE_STATUS = {
  ACTIVE: 1,
  INACTIVE: 2,
} as const
export const STATUS_COLOR = {
  [STATUS.ACTIVE]: '#22C55E', // green
  [STATUS.INACTIVE]: '#EF4444', // red
  [STATUS.LOCKED]: '#FF69B4', // pink
  [STATUS.SUSPENDED]: '#FF9800', // orange
} as const
export const OPERATOR = {
  LEST_THAN: 1,
  GREATER_THAN: 2,
  EQUAL: 3,
  LESS_THEN_OR_EQUAL: 4,
  GREATER_THEN_OR_EQUAL: 5,
  BETWEEN: 6,
} as const
