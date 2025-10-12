'use client'

// 💼 Expense List Component

import { Flex, Spinner, Text } from '@chakra-ui/react'
import { useGetExpenses } from '@/query/getExpenses/useGetExpenses'
import { ExpenseWithRelations } from '@/types/expenses'

interface ExpenseListProps {
  initialExpenses: ExpenseWithRelations[]
}

export function ExpenseList({ initialExpenses }: ExpenseListProps) {
  const {
    data: expenses,
    isLoading,
    isError,
  } = useGetExpenses({
    initialData: initialExpenses,
  })

  if (isLoading) {
    return (
      <Flex justify="center" align="center" minH="200px">
        <Spinner size="lg" color="primary" />
      </Flex>
    )
  }

  if (isError) {
    return (
      <Flex
        bg="errorContainer"
        color="onErrorContainer"
        p={4}
        borderRadius="xl"
        justify="center"
        align="center"
        minH="200px"
      >
        <Text fontSize="sm" textAlign="center">
          Erro ao carregar despesas. Tente novamente.
        </Text>
      </Flex>
    )
  }

  if (!expenses || expenses.length === 0) {
    return (
      <Flex
        bg="surfaceContainer"
        p={4}
        borderRadius="xl"
        justify="center"
        align="center"
        minH="200px"
      >
        <Text fontSize="sm" color="onSurfaceVariant" textAlign="center">
          Nenhuma despesa ainda.
          <br />
          Clique em "Nova Despesa" para começar!
        </Text>
      </Flex>
    )
  }

  return (
    <Flex direction="column" gap={3}>
      {expenses.map(expense => (
        <Flex
          key={expense.id}
          bg="surfaceContainer"
          p={4}
          borderRadius="xl"
          direction="column"
          gap={1}
        >
          <Text fontSize="sm" color="onSurface">
            {expense.description || 'Despesa sem descrição'}
          </Text>
          <Text fontSize="xs" color="onSurfaceVariant">
            {expense.date}
          </Text>
        </Flex>
      ))}
    </Flex>
  )
}
