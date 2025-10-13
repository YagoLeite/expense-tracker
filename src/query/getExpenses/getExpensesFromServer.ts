// 📋 Get Expenses From Server
// SSR: busca diretamente no Supabase usando o token do cookie

import { ExpenseWithRelations } from '@/types/expenses'

export async function getExpensesFromServer(): Promise<ExpenseWithRelations[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL
    const requestUrl = baseUrl
      ? new URL('/api/expenses', baseUrl).toString()
      : '/api/expenses'

    const response = await fetch(requestUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
      credentials: 'include',
    })

    if (!response.ok) {
      if (response.status !== 401) {
        console.error('[SSR] Erro ao buscar despesas:', await response.text())
      }
      return []
    }

    const data = (await response.json()) as { expenses: ExpenseWithRelations[] }

    return data.expenses ?? []
  } catch (error) {
    console.error('[SSR] Erro inesperado ao buscar despesas:', error)
    return []
  }
}
