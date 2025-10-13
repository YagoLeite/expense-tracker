'use client'

import api from '@/lib/api'

export interface UpdateExpenseParams {
  id: string
  description: string | null
  amount: number
  date: string
  subcategoryId: string | null
  categoryId: string | null
  customSubcategory: string | null
  notes: string | null
}

export interface UpdateExpenseResponse {
  message: string
  expense: unknown
}

export async function updateExpense({
  id,
  description,
  amount,
  date,
  subcategoryId,
  categoryId,
  customSubcategory,
  notes,
}: UpdateExpenseParams) {
  const payload = {
    description,
    amount,
    date,
    subcategory_id: subcategoryId,
    category_id: categoryId,
    subcategory_custom: customSubcategory,
    notes,
  }

  const { data } = await api.put<UpdateExpenseResponse>(
    `/expenses/${id}`,
    payload
  )
  return data
}
