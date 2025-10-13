'use client'

import { Flex, Text } from '@chakra-ui/react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale/pt-BR'
import { Icon } from '@/components/ui/icon/Icon'
import { ExpenseWithRelations } from '@/types/expenses'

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

export function ExpenseCard({ expense }: ExpenseCardProps) {
  const categoryColor = expense.categories?.color || '#52489C'
  const categoryIcon = expense.categories?.icon || 'category'
  const label = getDisplayLabel(expense)
  const formattedDate = formatDate(expense.date)
  const amountValue = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(expense.amount || 0)

  return (
    <Flex
      direction="column"
      borderRadius="xl"
      borderWidth="1px"
      borderColor="transparent"
      background={`linear-gradient(135deg, ${categoryColor}1A, transparent)`}
      _hover={{
        background: `linear-gradient(135deg, ${categoryColor}33, transparent)`,
      }}
      transition="background 0.2s ease"
      p={4}
      gap={3}
    >
      <Flex align="center" gap={3}>
        <Flex
          align="center"
          justify="center"
          w="36px"
          h="36px"
          borderRadius="xl"
          backgroundColor={`${categoryColor}1A`}
        >
          <Icon name={categoryIcon} size={20} color={categoryColor} />
        </Flex>
        <Flex direction="column">
          <Text fontSize="sm" color="onSurface" fontWeight="medium">
            {label}
          </Text>
          <Text fontSize="xs" color="onSurfaceVariant">
            {expense.categories?.name || 'Categoria'} • {formattedDate}
          </Text>
        </Flex>
        <Flex ml="auto">
          <Text fontSize="sm" fontWeight="semibold" color="onSurface">
            {amountValue}
          </Text>
        </Flex>
      </Flex>

      {/* {expense.description && (
        <Text fontSize="xs" color="onSurfaceVariant">
          {expense.description}
        </Text>
      )} */}
    </Flex>
  )
}
