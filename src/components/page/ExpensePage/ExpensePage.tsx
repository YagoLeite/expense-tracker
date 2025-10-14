import { ExpenseList } from '@/components/features/expenses/ExpenseList/ExpenseList'
import { ExpenseListSkeleton } from '@/components/features/expenses/ExpenseList/ExpenseListSkeleton'
import { Header } from '@/components/features/navigation/Header/Header'
import { ExpenseWithRelations } from '@/types/expenses'
import { Flex } from '@chakra-ui/react'
import { Suspense } from 'react'

interface ExpensePageProps {
  initialExpenses: ExpenseWithRelations[]
}

export function ExpensePage({ initialExpenses }: ExpensePageProps) {
  return (
    <Flex maxW="450px" mx="auto" px={4} py={6} direction="column" gap={6}>
      {/* Header com Navegação */}
      <Header />
      <Flex direction="column" gap={4}>
        <Suspense fallback={<ExpenseListSkeleton />}>
          <ExpenseList initialExpenses={initialExpenses} />
        </Suspense>
      </Flex>
    </Flex>
  )
}
