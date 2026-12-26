import { LOCALE } from '../config'
import type { Item, Language, SortValue } from '../types'
import { itemTitle } from './itemText'

type Compare = (a: Item, b: Item, language: Language) => number

interface SortOption {
  value: SortValue
  label: string
  compare: Compare
}

const collator = new Intl.Collator(LOCALE, { sensitivity: 'base', numeric: true })
const byTitle: Compare = (a, b, language) => collator.compare(itemTitle(a, language), itemTitle(b, language))

// Items with the same price fall back to alphabetical order.
export const SORT_OPTIONS = [
  { value: 'price-desc', label: 'Price: high to low', compare: (a, b, language) => b.price - a.price || byTitle(a, b, language) },
  { value: 'price-asc', label: 'Price: low to high', compare: (a, b, language) => a.price - b.price || byTitle(a, b, language) },
  { value: 'title-asc', label: 'Title: A to Z', compare: byTitle },
  { value: 'title-desc', label: 'Title: Z to A', compare: (a, b, language) => byTitle(b, a, language) },
] as const satisfies readonly SortOption[]

export const DEFAULT_SORT: SortValue = 'price-desc'

export function sortItems(items: Item[], sortValue: SortValue, language: Language): Item[] {
  const option = SORT_OPTIONS.find((o) => o.value === sortValue) ?? SORT_OPTIONS[0]
  return [...items].sort((a, b) => option.compare(a, b, language))
}
