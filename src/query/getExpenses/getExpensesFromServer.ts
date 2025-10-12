// 📋 Get Expenses From Server
// SSR: chama a API interna /api/expenses e retorna as despesas

import { cookies } from 'next/headers'
import { ExpenseWithRelations } from '@/types/expenses'

export async function getExpensesFromServer(): Promise<ExpenseWithRelations[]> {
  try {
    const cookieStore = await cookies()
    const cookieHeader = cookieStore
      .getAll()
      .map(cookie => `${cookie.name}=${cookie.value}`)
      .join('; ')

    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'
      }/api/expenses`,
      {
        headers: {
          Cookie: cookieHeader,
        },
        cache: 'no-store',
      }
    )

    if (!response.ok) {
      console.error('[SSR] Falha ao buscar despesas:', response.statusText)
      return []
    }

    const data = (await response.json()) as { expenses: ExpenseWithRelations[] }
    return data.expenses || []
  } catch (error) {
    console.error('[SSR] Erro ao buscar despesas no servidor:', error)
    return []
  }
}
