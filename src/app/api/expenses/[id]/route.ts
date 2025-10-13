import { attachAuthCookies, validateAuth } from '@/lib/api-auth-helper'
import { NextRequest, NextResponse } from 'next/server'

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const auth = await validateAuth()
    if (!auth.success) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const body = await request.json()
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

    if (!date) {
      return NextResponse.json({ error: 'Date is required' }, { status: 400 })
    }

    const subcategoryId = rawSubcategoryId?.trim() || null
    const subcategoryCustom = rawSubcategoryCustom?.trim() || null

    if (!subcategoryId && !subcategoryCustom) {
      return NextResponse.json(
        { error: 'Subcategory is required' },
        { status: 400 }
      )
    }

    const expenseDate =
      date && date.trim() !== '' ? date : new Date().toISOString()
    const resolvedCategoryId = subcategoryId ? rawCategoryId ?? null : null
    const resolvedSubcategoryId = subcategoryId
    const resolvedSubcategoryCustom = subcategoryId ? null : subcategoryCustom

    const { data: expenseData, error: expenseError } = await auth.supabase
      .from('expenses')
      .update({
        category_id: resolvedCategoryId,
        subcategory_id: resolvedSubcategoryId,
        subcategory_custom: resolvedSubcategoryCustom,
        amount,
        description,
        date: expenseDate,
        user_id: auth.user.id,
      })
      .eq('id', id)
      .eq('user_id', auth.user.id)
      .select()
      .single()

    if (expenseError) {
      console.error('Erro ao atualizar despesa:', expenseError)
      return NextResponse.json(
        { error: 'Erro ao atualizar despesa' },
        { status: 500 }
      )
    }

    if (!expenseData) {
      return NextResponse.json({ error: 'Expense not found' }, { status: 404 })
    }

    return attachAuthCookies(
      NextResponse.json(
        { message: 'Expense updated successfully', expense: expenseData },
        { status: 200 }
      ),
      auth.refreshedSession
    )
  } catch (error) {
    console.error('Erro ao atualizar despesa:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar despesa' },
      { status: 500 }
    )
  }
}
