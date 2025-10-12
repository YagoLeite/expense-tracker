// 🌐 Get Expenses (Client)
// Busca despesas via API routes

import api from '@/lib/api'
import { ExpenseWithRelations } from '@/types/expenses'

interface GetExpensesResponse {
  expenses: ExpenseWithRelations[]
}

export async function getExpenses(): Promise<ExpenseWithRelations[]> {
  const { data } = await api.get<GetExpensesResponse>('/expenses')
  return data.expenses
}
