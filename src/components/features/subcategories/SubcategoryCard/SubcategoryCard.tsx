'use client'

// 🏷️ Subcategory Card Component
// Client Component - Card de subcategoria individual

import { Flex, Text } from '@chakra-ui/react'
import { Icon } from '@/components/ui'
import { useSubcategoryCard } from './useSubcategoryCard'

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
}

export function SubcategoryCard({ subcategory, onEdit }: SubcategoryCardProps) {
  const { handleEditClick } = useSubcategoryCard({
    subcategory,
    onEdit,
  })

  return (
    <Flex
      bg="surfaceContainerHigh"
      p={3}
      borderRadius="lg"
      align="center"
      justify="space-between"
    >
      <Text fontSize="sm" color="onSurface">
        {subcategory.name}
      </Text>

      <Flex
        as="button"
        onClick={handleEditClick}
        p={1}
        borderRadius="md"
        _hover={{ bg: 'surfaceContainerHighest' }}
      >
        <Icon name="more_vert" size={18} color="onSurfaceVariant" />
      </Flex>
    </Flex>
  )
}
