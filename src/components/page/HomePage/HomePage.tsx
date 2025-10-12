// 🏠 Home Page Component
// Server Component - Estrutura da página inicial

import { Flex, Heading, Text } from '@chakra-ui/react'
import { Suspense } from 'react'
import { Icon } from '@/components/ui'
import { Header } from '@/components/features/navigation/Header/Header'
import { ExpenseList } from '@/components/features/expenses/ExpenseList/ExpenseList'
import { ExpenseListSkeleton } from '@/components/features/expenses/ExpenseList/ExpenseListSkeleton'
import { ExpenseModalTrigger } from '@/components/features/expenses/ExpenseModal/ExpenseModalTrigger'
import { ExpenseWithRelations } from '@/types/expenses'

interface HomePageProps {
  initialExpenses: ExpenseWithRelations[]
}

export function HomePage({ initialExpenses }: HomePageProps) {
  return (
    <Flex maxW="450px" mx="auto" px={4} py={6} direction="column" gap={6}>
      {/* Header com Navegação */}
      <Header />

      {/* Resumo do Mês - Placeholder */}
      <Flex
        bg="surfaceContainer"
        p={5}
        borderRadius="xl"
        direction="column"
        gap={3}
      >
        <Flex align="center" gap={2}>
          <Icon name="account_balance_wallet" size={24} color="primary" />
          <Heading size="sm" color="onSurface">
            Resumo do Mês
          </Heading>
        </Flex>
        <Text fontSize="sm" color="onSurfaceVariant">
          (Em breve: total gasto, categorias, etc)
        </Text>
      </Flex>

      {/* Botão Nova Despesa */}
      <ExpenseModalTrigger />

      {/* Lista de Despesas */}
      <Flex direction="column" gap={4}>
        <Heading size="sm" color="onSurface">
          Suas Despesas
        </Heading>

        <Suspense fallback={<ExpenseListSkeleton />}>
          <ExpenseList initialExpenses={initialExpenses} />
        </Suspense>
      </Flex>
    </Flex>
  )
}
