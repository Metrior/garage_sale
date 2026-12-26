import type { Item, Language } from '../types'

export function itemTitle(item: Pick<Item, 'title' | 'title_en'>, language: Language): string {
  return (language === 'en' && item.title_en) || item.title
}

export function itemDescription(item: Pick<Item, 'description' | 'description_en'>, language: Language): string {
  return (language === 'en' && item.description_en) || item.description
}
