'use client'

// 🏷️ Category Card Component
// Client Component - Card de categoria individual

import { Flex, Heading } from '@chakra-ui/react'
import { Icon } from '@/components/ui'
import { useCategoryCard } from './useCategoryCard'

interface Category {
  id: string
  name: string
  icon: string
  color: string
  user_id: string
  created_at: string
}

interface CategoryCardProps {
  category: Category
  onEdit: () => void
}

export function CategoryCard({ category, onEdit }: CategoryCardProps) {
  const { handleEditClick } = useCategoryCard({
    category,
    onEdit,
  })

  return (
    <Flex
      bg="surfaceContainer"
      borderRadius="xl"
      direction="column"
      overflow="hidden"
    >
      {/* Header do Card */}
      <Flex p={4} justify="space-between" align="center">
        {/* Esquerda: Ícone + Nome */}
        <Flex align="center" gap={3}>
          <Icon name={category.icon} size={24} color={category.color} />
          <Heading size="sm" color="onSurface">
            {category.name}
          </Heading>
        </Flex>

        {/* Direita: Botão editar */}
        <Flex
          as="button"
          onClick={handleEditClick}
          p={2}
          borderRadius="md"
          _hover={{ bg: 'surfaceContainerHigh' }}
        >
          <Icon name="edit" size={20} color="onSurfaceVariant" />
        </Flex>
      </Flex>
    </Flex>
  )
}
