'use client'

import api from '@/lib/api'

export interface CreateExpenseParams {
  description: string
  amount: number
  date: string
  subcategoryId: string | null
  categoryId: string | null
  customSubcategory: string | null
  notes: string | null
}

export interface CreateExpenseResponse {
  message: string
  expense: unknown
}

export async function createExpense(params: CreateExpenseParams) {
  const payload = {
    description: params.description,
    amount: params.amount,
    date: params.date,
    subcategory_id: params.subcategoryId,
    category_id: params.categoryId,
    subcategory_custom: params.customSubcategory,
    notes: params.notes,
  }

  const response = await api.post<CreateExpenseResponse>('/expenses', payload)
  return response.data
}
