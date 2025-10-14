import { NextRequest, NextResponse } from 'next/server'
import { endOfDay, parseISO, startOfDay, subDays } from 'date-fns'

import { attachAuthCookies, validateAuth } from '@/lib/api-auth-helper'

type ExpenseSummaryRow = {
  amount: number | null
  category_id: string | null
  categories: {
    id: string
    name: string
    color: string | null
    icon: string | null
  } | null
}

function resolveRange(startParam: string | null, endParam: string | null) {
  const now = new Date()
  let end = endOfDay(now)
  let start = startOfDay(subDays(end, 29))

  if (startParam) {
    try {
      start = startOfDay(parseISO(startParam))
    } catch {
      // Ignora parse inválido e mantém default
    }
  }

  if (endParam) {
    try {
      end = endOfDay(parseISO(endParam))
    } catch {
      // Ignora parse inválido e mantém default
    }
  }

  if (end < start) {
    throw new Error('Invalid date range')
  }

  return { start, end }
}

function calculateTopCategories(expenses: ExpenseSummaryRow[], total: number) {
  if (!expenses.length) return []

  const totals = new Map<
    string,
    {
      amount: number
      category: ExpenseSummaryRow['categories']
    }
  >()

  for (const expense of expenses) {
    const amount = expense.amount ?? 0
    if (!amount) continue

    const key = expense.category_id ?? 'uncategorized'
    const existing = totals.get(key)

    if (existing) {
      existing.amount += amount
    } else {
      totals.set(key, { amount, category: expense.categories })
    }
  }

  const topEntries = Array.from(totals.entries())
    .sort((a, b) => b[1].amount - a[1].amount)
    .slice(0, 3)

  return topEntries.map(([key, value]) => ({
    id: key,
    name: value.category?.name ?? 'Sem categoria',
    color: value.category?.color ?? null,
    icon: value.category?.icon ?? null,
    amount: value.amount,
    percentage: total > 0 ? value.amount / total : null,
  }))
}

export async function GET(request: NextRequest) {
  try {
    const auth = await validateAuth()

    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const searchParams = request.nextUrl.searchParams
    const startParam = searchParams.get('startDate')
    const endParam = searchParams.get('endDate')

    const { start, end } = resolveRange(startParam, endParam)

    const startIso = start.toISOString()
    const endIso = end.toISOString()

    const { data, error } = await auth.supabase
      .from('expenses')
      .select(
        `
          amount,
          category_id,
          categories:categories (
            id,
            name,
            color,
            icon
          )
        `
      )
      .gte('date', startIso)
      .lte('date', endIso)
      .returns<ExpenseSummaryRow[]>()

    if (error) {
      console.error('[Summary] Erro ao buscar despesas:', error)
      return NextResponse.json(
        { error: 'Erro ao calcular resumo de despesas' },
        { status: 500 }
      )
    }

    const expenses = data ?? []
    const total = expenses.reduce(
      (sum, expense) => sum + (expense.amount ?? 0),
      0
    )
    const count = expenses.length
    const avgPerExpense = count > 0 ? total / count : null
    const topCategories = calculateTopCategories(expenses, total)

    const summary = {
      range: {
        start: startIso,
        end: endIso,
      },
      totals: {
        total,
      },
      count,
      avgPerExpense,
      topCategories,
    }

    return attachAuthCookies(
      NextResponse.json({ summary }, { status: 200 }),
      auth.refreshedSession
    )
  } catch (error) {
    console.error('[Summary] Erro ao calcular resumo:', error)
    const message =
      error instanceof Error && error.message === 'Invalid date range'
        ? 'Intervalo de datas inválido'
        : 'Erro ao calcular resumo de despesas'

    const status = message === 'Intervalo de datas inválido' ? 400 : 500

    return NextResponse.json({ error: message }, { status })
  }
}
