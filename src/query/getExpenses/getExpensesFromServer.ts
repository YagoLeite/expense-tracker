// 📋 Get Expenses From Server
// SSR: busca diretamente no Supabase usando o token do cookie

import { createAuthenticatedClient } from '@/lib/supabase-auth'
import { getTokenFromCookies } from '@/lib/server-auth-helper'
import { ExpenseWithRelations } from '@/types/expenses'

type ExpenseRow = {
  id: string
  description: string | null
  amount: number
  date: string
  notes: string | null
  subcategory_id: string | null
  subcategory_custom: string | null
  category_id: string | null
  created_at: string
  categories: {
    id: string
    name: string
    icon: string | null
    color: string | null
  } | null
  subcategories: {
    id: string
    name: string
    category_id: string
  } | null
}

export async function getExpensesFromServer(): Promise<ExpenseWithRelations[]> {
  try {
    const token = await getTokenFromCookies()

    if (!token) {
      return []
    }

    const supabase = createAuthenticatedClient(token)

    const { data, error } = await supabase
      .from('expenses')
      .select(
        `
          id,
          description,
          amount,
          date,
          notes,
          subcategory_id,
          subcategory_custom,
          category_id,
          created_at,
          categories:categories (
            id,
            name,
            icon,
            color
          ),
          subcategories:subcategories (
            id,
            name,
            category_id
          )
        `
      )
      .order('date', { ascending: false })
      .returns<ExpenseRow[]>()

    if (error) {
      console.error('[SSR] Erro ao buscar despesas:', error)
      return []
    }

    return (data ?? []).map(expense => ({
      id: expense.id,
      category_id: expense.category_id,
      subcategory_id: expense.subcategory_id,
      subcategory_custom: expense.subcategory_custom,
      amount: expense.amount,
      description: expense.description,
      date: expense.date,
      created_at: expense.created_at,
      notes: expense.notes,
      subcategories: expense.subcategories,
      categories: expense.categories,
    }))
  } catch (error) {
    console.error('[SSR] Erro inesperado ao buscar despesas:', error)
    return []
  }
}
