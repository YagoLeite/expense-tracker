// 🪝 Hook: useGetExpenses
// Hook do React Query para buscar despesas do usuário

'use client'

import { useQuery } from '@tanstack/react-query'
import { getExpenses } from './getExpenses'
import { ExpenseWithRelations } from '@/types/expenses'

interface UseGetExpensesParams {
  initialData?: ExpenseWithRelations[]
}

export function useGetExpenses({ initialData }: UseGetExpensesParams = {}) {
  return useQuery<ExpenseWithRelations[]>({
    queryKey: ['expenses'],
    queryFn: getExpenses,
    initialData,
  })
}
