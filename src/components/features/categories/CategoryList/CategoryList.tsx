'use client'

// 📋 Category List Component
// Client Component - Lista de categorias com botão criar

import { Flex } from '@chakra-ui/react'
import { Button, Icon } from '@/components/ui'
import { CategoryCard } from '../CategoryCard/CategoryCard'
import { CategoryModal } from '../CategoryModal/CategoryModal'
import { useCategoryList } from './useCategoryList'

interface Category {
  id: string
  name: string
  icon: string
  color: string
  subcategories: Array<{ id: string; name: string }>
}

interface CategoryListProps {
  initialCategories: Category[]
}

export function CategoryList({ initialCategories }: CategoryListProps) {
  const { categories, modalRef, handleCreate, handleEdit } = useCategoryList({
    initialCategories,
  })

  return (
    <>
      <Flex direction="column" gap={4}>
        {/* Botão Nova Categoria */}
        <Button variant="primary" size="lg" fullWidth onClick={handleCreate}>
          <Flex align="center" gap={2}>
            <Icon name="add" size={20} color="onPrimary" />
            Nova Categoria
          </Flex>
        </Button>

        {/* Cards de Categorias */}
        {categories.map(category => (
          <CategoryCard
            key={category.id}
            category={category}
            onEdit={() => handleEdit({ category })}
          />
        ))}
      </Flex>

      {/* Modal */}
      <CategoryModal ref={modalRef} />
    </>
  )
}
