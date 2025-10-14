import { NextRequest, NextResponse } from 'next/server'
import type { SupabaseClient } from '@supabase/supabase-js'
import { attachAuthCookies, validateAuth } from '@/lib/api-auth-helper'
import { CreateExpenseInput } from '@/types/database'

type GroupByOption = 'month' | null

type ExpenseRow = {
  date: string | null
  [key: string]: unknown
}

function createBaseExpensesQuery(client: SupabaseClient) {
  return client.from('expenses').select(
    `
        *,
        subcategories:subcategories (
          id,
          name,
          category_id
        ),
        categories:categories (
          id,
          name,
          icon,
          color
        )
      `
  )
}

function applyOrdering(
  query: ReturnType<typeof createBaseExpensesQuery>,
  groupBy: GroupByOption
) {
  return groupBy === 'month'
    ? query.order('date', { ascending: true })
    : query.order('created_at', { ascending: false })
}

function buildExpensesResponse(expenses: ExpenseRow[], groupBy: GroupByOption) {
  if (groupBy !== 'month') {
    return { expenses }
  }

  const groupedMap = new Map<string, ExpenseRow[]>()

  for (const expense of expenses) {
    const monthKey =
      typeof expense.date === 'string' ? expense.date.slice(0, 7) : 'sem-data'

    if (!groupedMap.has(monthKey)) {
      groupedMap.set(monthKey, [])
    }

    groupedMap.get(monthKey)!.push(expense)
  }

  const expensesByMonth = Array.from(groupedMap.entries())
    .map(([month, monthExpenses]) => ({ month, expenses: monthExpenses }))
    .sort((a, b) => a.month.localeCompare(b.month))

  return { expensesByMonth }
}

export async function GET(request: NextRequest) {
  try {
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }
    const groupByParam = request.nextUrl.searchParams.get('groupBy')
    const groupBy: GroupByOption = groupByParam === 'month' ? 'month' : null

    const baseQuery = createBaseExpensesQuery(auth.supabase)
    const orderedQuery = applyOrdering(baseQuery, groupBy)

    const { data: expensesData, error: expensesError } = await orderedQuery

    if (expensesError) {
      console.error('Erro ao buscar despesas:', expensesError)
      return NextResponse.json(
        { error: 'Erro ao buscar despesas' },
        { status: 500 }
      )
    }

    const expenses = (expensesData ?? []) as ExpenseRow[]
    const payload = buildExpensesResponse(expenses, groupBy)

    return attachAuthCookies(
      NextResponse.json(payload, { status: 200 }),
      auth.refreshedSession
    )
  } catch {
    return NextResponse.json(
      { error: 'Error ao buscar despesas' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }
    const body: CreateExpenseInput = await request.json()
    const {
      category_id: rawCategoryId,
      subcategory_id: rawSubcategoryId,
      subcategory_custom: rawSubcategoryCustom,
      amount,
      description,
      date,
    } = body

    if (typeof amount !== 'number' || Number.isNaN(amount)) {
      return NextResponse.json({ error: 'Amount is required' }, { status: 400 })
    }

    const expenseDate =
      date && date.trim() !== '' ? date : new Date().toISOString()

    const subcategoryId = rawSubcategoryId?.trim() || null
    const subcategoryCustom = rawSubcategoryCustom?.trim() || null

    if (!subcategoryId && !subcategoryCustom) {
      return NextResponse.json(
        { error: 'Subcategoria é obrigatória' },
        { status: 400 }
      )
    }

    const resolvedCategoryId = subcategoryId ? rawCategoryId ?? null : null
    const resolvedSubcategoryId = subcategoryId
    const resolvedSubcategoryCustom = subcategoryId ? null : subcategoryCustom

    const { data: expenseData, error: expenseError } = await auth.supabase
      .from('expenses')
      .insert({
        category_id: resolvedCategoryId,
        subcategory_id: resolvedSubcategoryId,
        subcategory_custom: resolvedSubcategoryCustom,
        amount,
        description,
        date: expenseDate,
        user_id: auth.user.id,
      })
      .select()
      .single()

    if (expenseError) {
      console.error('Erro ao criar despesa:', expenseError)
      return NextResponse.json(
        { error: 'Erro ao criar despesa' },
        { status: 500 }
      )
    }

    return attachAuthCookies(
      NextResponse.json(
        { message: 'Despesa criada com sucesso', expense: expenseData },
        { status: 201 }
      ),
      auth.refreshedSession
    )
  } catch {
    return NextResponse.json(
      { error: 'Error ao criar despesa' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const expenseId = request.nextUrl.searchParams.get('id')

    if (!expenseId) {
      return NextResponse.json(
        { error: 'ID da despesa é obrigatório' },
        { status: 400 }
      )
    }

    const { error: deleteError } = await auth.supabase
      .from('expenses')
      .delete()
      .eq('id', expenseId)

    if (deleteError) {
      console.error('Erro ao deletar despesa:', deleteError)
      return NextResponse.json(
        { error: 'Erro ao deletar despesa' },
        { status: 500 }
      )
    }

    return attachAuthCookies(
      NextResponse.json(
        { message: 'Despesa deletada com sucesso' },
        { status: 200 }
      ),
      auth.refreshedSession
    )
  } catch (error) {
    console.error('Erro ao deletar despesa:', error)
    return NextResponse.json(
      { error: 'Erro ao deletar despesa' },
      { status: 500 }
    )
  }
}
