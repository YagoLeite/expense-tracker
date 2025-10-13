// 📋 Get Expenses From Server
// SSR: chama a API interna /api/expenses e retorna as despesas

import 'server-only'
import { cookies, headers } from 'next/headers'
import { ExpenseWithRelations } from '@/types/expenses'

export async function getExpensesFromServer(): Promise<ExpenseWithRelations[]> {
  try {
    const cookieStore = await cookies()
    const cookiesArray = cookieStore.getAll()
    const cookieHeader = cookiesArray
      .map(({ name, value }) => `${name}=${value}`)
      .join('; ')

    const headerList = await headers()
    const hostHeader =
      headerList.get('x-forwarded-host') ?? headerList.get('host') ?? ''
    const protocolHeader =
      headerList.get('x-forwarded-proto') ??
      (hostHeader.includes('localhost') ? 'http' : 'https')
    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL ||
      `${protocolHeader}://${hostHeader || 'localhost:3000'}`

    const requestHeaders = new Headers()
    if (cookieHeader) {
      requestHeaders.set('Cookie', cookieHeader)
    }

    const response = await fetch(`${baseUrl}/api/expenses`, {
      headers: requestHeaders,
      cache: 'no-store',
    })

    if (!response.ok) {
      console.error('[SSR] Falha ao buscar despesas:', {
        status: response.status,
        statusText: response.statusText,
        baseUrl,
      })
      return []
    }

    const data = (await response.json()) as {
      expenses: ExpenseWithRelations[]
    }
    return data.expenses || []
  } catch (error) {
    console.error('[SSR] Erro ao buscar despesas no servidor:', error)
    return []
  }
}
