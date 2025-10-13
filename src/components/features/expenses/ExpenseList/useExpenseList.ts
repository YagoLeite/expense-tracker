import { useGetExpenses } from '@/query/getExpenses/useGetExpenses'
import { ExpenseWithRelations } from '@/types/expenses'
import { useRef } from 'react'
import { ExpenseModalRef } from '../ExpenseModal/useExpenseModal'
interface ExpenseListProps {
  initialExpenses: ExpenseWithRelations[]
}
export default function useExpenseList({ initialExpenses }: ExpenseListProps) {
  const modalRef = useRef<ExpenseModalRef>(null)
  const {
    data: expenses,
    isLoading,
    isError,
  } = useGetExpenses({
    initialData: initialExpenses,
  })

  function handleOpen({ data }: { data: ExpenseWithRelations | null }) {
    modalRef?.current?.open({ data })
  }

  return {
    expenses,
    isLoading,
    isError,
    handleOpen,
    modalRef,
  }
}
