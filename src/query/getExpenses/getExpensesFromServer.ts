// 📋 Get Expenses From Server
// SSR: busca diretamente no Supabase usando o token do cookie

import { cookies, headers } from 'next/headers'
import { ExpenseWithRelations } from '@/types/expenses'

export async function getExpensesFromServer(): Promise<ExpenseWithRelations[]> {
  try {
    const cookieStore = await cookies()
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join('; ')

    const baseFromEnv = process.env.NEXT_PUBLIC_APP_URL
    const headersList = await headers()
    const host = headersList.get('host') ?? 'localhost:3000'
    const protocol = baseFromEnv?.startsWith('https')
      ? 'https'
      : process.env.NODE_ENV === 'production'
      ? 'https'
      : 'http'

    const baseUrl = baseFromEnv ?? `${protocol}://${host}`
    const requestUrl = new URL('/api/expenses', baseUrl).toString()

    const response = await fetch(requestUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      },
      cache: 'no-store',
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
