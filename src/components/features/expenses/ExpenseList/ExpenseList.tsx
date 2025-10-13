'use client'

// 💼 Expense List Component

import { Flex, Heading, Spinner, Text } from '@chakra-ui/react'
import { ExpenseWithRelations } from '@/types/expenses'
import { ExpenseCard } from '@/components/features/expenses/ExpenseCard'
import useExpenseList from './useExpenseList'
import { ExpenseModal } from '../ExpenseModal/ExpenseModal'

interface ExpenseListProps {
  initialExpenses: ExpenseWithRelations[]
}

export function ExpenseList({ initialExpenses }: ExpenseListProps) {
  const { expenses, isLoading, isError, handleOpen, modalRef } = useExpenseList(
    { initialExpenses }
  )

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
          Clique em &quot;Nova Despesa&quot; para começar!
        </Text>
      </Flex>
    )
  }

  return (
    <>
      <Flex direction="column" gap={3} w="full">
        <Flex w="full" align="center" justify="space-between">
          <Heading size="sm" color="onSurface">
            Suas Despesas
          </Heading>
          <Text
            textDecoration="underline"
            color="primary"
            fontSize="sm"
            onClick={() => handleOpen({ data: null })}
          >
            Adicionar nova despesa
          </Text>
        </Flex>
        <Flex direction="column" gap={3}>
          {expenses.map(expense => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              onEdit={() => handleOpen({ data: expense })}
            />
          ))}
        </Flex>
      </Flex>
      <ExpenseModal ref={modalRef} />
    </>
  )
}
