// 💼 Expense Types

export interface ExpenseWithRelations {
  id: string
  category_id: string | null
  subcategory_id: string | null
  subcategory_custom: string | null
  amount: number
  description: string | null
  date: string
  created_at: string
  notes?: string | null
  subcategories?: {
    id: string
    name: string
    category_id: string
  } | null
  categories?: {
    id: string
    name: string
    icon?: string | null
    color?: string | null
  } | null
}
