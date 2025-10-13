import { ExpenseWithRelations } from '@/types/expenses'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale/pt-BR'
import { useMemo } from 'react'
interface ExpenseCardProps {
  expense: ExpenseWithRelations
}

function formatDate(date: string) {
  try {
    const parsed = new Date(date)
    if (Number.isNaN(parsed.getTime())) return date
    return format(parsed, "dd 'de' MMM", { locale: ptBR })
  } catch {
    return date
  }
}

function getDisplayLabel(expense: ExpenseWithRelations) {
  if (expense.subcategory_custom) {
    return expense.subcategory_custom
  }
  if (expense.subcategories?.name) {
    return expense.subcategories.name
  }
  return expense.description || 'Despesa'
}

export default function useExpenseCard({ expense }: ExpenseCardProps) {
  const label = getDisplayLabel(expense)
  const formattedDate = formatDate(expense.date)
  const amountValue = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(expense.amount || 0)

  const categoryColor = useMemo(
    () => expense.categories?.color || '#52489C',
    [expense.categories?.color]
  )
  const categoryIcon = expense.categories?.icon || 'category'
  const categoryName = expense.categories?.name || 'Categoria'
  return {
    label,
    formattedDate,
    amountValue,
    categoryColor,
    categoryIcon,
    categoryName,
  }
}
