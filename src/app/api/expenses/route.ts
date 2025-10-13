import { NextRequest, NextResponse } from 'next/server'
import { attachAuthCookies, validateAuth } from '@/lib/api-auth-helper'
import { CreateExpenseInput } from '@/types/database'

export async function GET(request: NextRequest) {
  try {
    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }
    const { data: expensesData, error: expensesError } = await auth.supabase
      .from('expenses')
      .select(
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
      .order('created_at', { ascending: false })

    if (expensesError) {
      console.error('Erro ao buscar despesas:', expensesError)
      return NextResponse.json(
        { error: 'Erro ao buscar despesas' },
        { status: 500 }
      )
    }

    return attachAuthCookies(
      NextResponse.json({ expenses: expensesData }, { status: 200 }),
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
