import 'server-only'

import { cookies } from 'next/headers'

import { SummaryDTO } from './getSummary'

export async function getSummaryFromServer(params?: {
  startDate?: string
  endDate?: string
}) {
  const cookieStore = await cookies()
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join('; ')

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? process.env.NEXTAUTH_URL
  if (!baseUrl) {
    throw new Error('NEXT_PUBLIC_APP_URL não configurada')
  }

  const url = new URL('/api/expenses/summary', baseUrl)

  // Adicionar parâmetros se fornecidos
  if (params?.startDate) {
    url.searchParams.set('startDate', params.startDate)
  }
  if (params?.endDate) {
    url.searchParams.set('endDate', params.endDate)
  }

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(cookieHeader ? { Cookie: cookieHeader } : {}),
    },
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('Falha ao obter resumo do servidor')
  }

  const data = (await response.json()) as { summary: SummaryDTO }
  return data.summary
}
