// 🏠 Home Page Component
// Server Component - Estrutura da página inicial

import { Flex } from '@chakra-ui/react'
import { Suspense } from 'react'
import { Header } from '@/components/features/navigation/Header/Header'
import { ExpenseList } from '@/components/features/expenses/ExpenseList/ExpenseList'
import { ExpenseListSkeleton } from '@/components/features/expenses/ExpenseList/ExpenseListSkeleton'
import { ExpenseWithRelations } from '@/types/expenses'
import { SummaryCard } from '@/components/features/summary/SummaryCard'

interface HomePageProps {
  initialExpenses: ExpenseWithRelations[]
}

export function HomePage({ initialExpenses }: HomePageProps) {
  console.log('oi')
  return (
    <Flex maxW="450px" mx="auto" px={4} py={6} direction="column" gap={6}>
      {/* Header com Navegação */}
      <Header />

      {/* Resumo do Mês - Placeholder */}
      <SummaryCard />

      {/* Botão Nova Despesa */}
      {/* <ExpenseModalTrigger /> */}

      {/* Lista de Despesas */}
      <Flex direction="column" gap={4}>
        <Suspense fallback={<ExpenseListSkeleton />}>
          <ExpenseList initialExpenses={initialExpenses} />
        </Suspense>
      </Flex>
    </Flex>
  )
}
