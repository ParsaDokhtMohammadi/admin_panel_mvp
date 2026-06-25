export type SortDirection = 'asc' | 'desc'
export type Theme = 'light' | 'dark' | 'system'
export type Language = 'en' | 'fa'

export interface PaginationState {
  page: number
  pageSize: number
  total: number
}

export interface SelectOption<T = string> {
  value: T
  label: string
}
