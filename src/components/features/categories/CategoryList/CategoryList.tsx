'use client'

// 📋 Category List Component
// Client Component - Lista de categorias com botão criar

import { Flex, Text, Spinner } from '@chakra-ui/react'
import { Button, Icon, DeleteConfirmModal } from '@/components/ui'
import { CategoryCard } from '../CategoryCard/CategoryCard'
import { CategoryModal } from '../CategoryModal/CategoryModal'
import { SubcategoryModal } from '@/components/features/subcategories/SubcategoryModal/SubcategoryModal'
import { useCategoryList } from './useCategoryList'

interface Subcategory {
  id: string
  name: string
  category_id: string
  user_id: string
  created_at: string
}

interface Category {
  id: string
  name: string
  icon: string
  color: string
  user_id: string
  created_at: string
  subcategories: Subcategory[]
}

interface CategoryListProps {
  initialCategories: Category[]
}

export function CategoryList({ initialCategories }: CategoryListProps) {
  const {
    categories,
    isLoading,
    isError,
    categoryModalRef,
    subcategoryModalRef,
    deleteModalRef,
    handleCreateCategory,
    handleEditCategory,
    handleDeleteCategory,
    handleAddSubcategory,
    handleEditSubcategory,
    handleDeleteSubcategory,
  } = useCategoryList({
    initialCategories,
  })

  return (
    <>
      <Flex direction="column" gap={4}>
        {/* Botão Nova Categoria */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleCreateCategory}
        >
          <Flex align="center" gap={2}>
            <Icon name="add" size={20} color="onPrimary" />
            Nova Categoria
          </Flex>
        </Button>

        {/* Loading State */}
        {isLoading && (
          <Flex justify="center" align="center" py={8}>
            <Spinner size="lg" color="primary" />
          </Flex>
        )}

        {/* Error State */}
        {isError && !isLoading && (
          <Flex
            bg="errorContainer"
            color="onErrorContainer"
            p={4}
            borderRadius="xl"
            direction="column"
            align="center"
            gap={2}
          >
            <Icon name="error" size={32} />
            <Text fontSize="sm" textAlign="center">
              Erro ao carregar categorias. Tente novamente.
            </Text>
          </Flex>
        )}

        {/* Empty State */}
        {!isLoading && !isError && categories.length === 0 && (
          <Flex
            bg="surfaceContainer"
            p={8}
            borderRadius="xl"
            direction="column"
            align="center"
            gap={3}
          >
            <Icon name="category" size={48} color="onSurfaceVariant" />
            <Flex direction="column" align="center" gap={1}>
              <Text fontSize="md" fontWeight="semibold" color="onSurface">
                Nenhuma categoria ainda
              </Text>
              <Text fontSize="sm" color="onSurfaceVariant" textAlign="center">
                Crie sua primeira categoria para começar a organizar suas
                despesas
              </Text>
            </Flex>
          </Flex>
        )}

        {/* Cards de Categorias */}
        {!isLoading &&
          !isError &&
          categories.map((category: Category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onEdit={() => handleEditCategory({ category })}
              onDelete={() => handleDeleteCategory({ category })}
              onAddSubcategory={() =>
                handleAddSubcategory({ categoryId: category.id })
              }
              onEditSubcategory={subcategory =>
                handleEditSubcategory({ subcategory })
              }
              onDeleteSubcategory={subcategory =>
                handleDeleteSubcategory({ subcategory })
              }
            />
          ))}
      </Flex>

      {/* Modais */}
      <CategoryModal ref={categoryModalRef} />
      <SubcategoryModal ref={subcategoryModalRef} />
      <DeleteConfirmModal ref={deleteModalRef} />
    </>
  )
}
