'use client'

// 🏷️ Subcategory Card Component
// Client Component - Card de subcategoria individual

import { Flex, Text } from '@chakra-ui/react'
import { ActionPopover } from '@/components/ui'

interface Subcategory {
  id: string
  name: string
  category_id: string
  user_id: string
  created_at: string
}

interface SubcategoryCardProps {
  subcategory: Subcategory
  onEdit: () => void
  onDelete: () => void
}

export function SubcategoryCard({
  subcategory,
  onEdit,
  onDelete,
}: SubcategoryCardProps) {
  return (
    <Flex
      bg="surfaceContainerHigh"
      p={3}
      borderRadius="lg"
      align="center"
      justify="space-between"
      w="full"
    >
      <Text fontSize="sm" color="onSurface">
        {subcategory.name}
      </Text>
      <ActionPopover onEdit={onEdit} onDelete={onDelete} />
    </Flex>
  )
}
