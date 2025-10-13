'use client'

import { Flex, Text } from '@chakra-ui/react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale/pt-BR'
import { useMemo } from 'react'
import { Icon } from '@/components/ui/icon/Icon'
import { ExpenseWithRelations } from '@/types/expenses'
import { ActionPopover } from '@/components/ui'

interface ExpenseCardProps {
  expense: ExpenseWithRelations
  onEdit?: () => void
  onDelete?: () => void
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

export function ExpenseCard({
  expense,
  onEdit = () => {},
  onDelete = () => {},
}: ExpenseCardProps) {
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

  return (
    <Flex
      direction="column"
      borderRadius="xl"
      borderWidth="1px"
      borderColor={`${categoryColor}66`}
      bg={`linear-gradient(135deg, ${categoryColor}12, rgba(0,0,0,0))`}
      transition="background 0.2s ease"
      _hover={{
        bg: `linear-gradient(135deg, ${categoryColor}22, rgba(0,0,0,0))`,
      }}
      p={4}
      gap={4}
    >
      <Flex align="center" gap={3}>
        <Flex
          align="center"
          justify="center"
          w="40px"
          h="40px"
          borderRadius="lg"
          backgroundColor={`${categoryColor}1A`}
          flexShrink={0}
        >
          <Icon name={categoryIcon} size={20} color={categoryColor} />
        </Flex>

        <Flex direction="column" gap={1} flex={1}>
          <Text fontSize="sm" color="onSurface" fontWeight="medium">
            {label}
          </Text>
          <Text fontSize="xs" color="onSurfaceVariant">
            {categoryName}
          </Text>
        </Flex>

        <ActionPopover onEdit={onEdit} onDelete={onDelete} />
      </Flex>

      <Flex justify="space-between" align="center">
        <Text fontSize="lg" fontWeight="semibold" color="onSurface">
          {amountValue}
        </Text>

        <Flex align="center" gap={2} color="onSurfaceVariant">
          <Icon name="calendar_today" size={16} color="onSurfaceVariant" />
          <Text fontSize="xs">{formattedDate}</Text>
        </Flex>
      </Flex>
    </Flex>
  )
}
