// 🏷️ Categories Page Component
// Server Component - Estrutura da página de categorias

import { Flex, Heading } from '@chakra-ui/react'
import { Header } from '@/components/features/navigation/Header/Header'
import { Icon } from '@/components/ui'
import { CategoryList } from '@/components/features/categories/CategoryList/CategoryList'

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

interface CategoriesPageProps {
  initialCategories: Category[]
}

export function CategoriesPage({ initialCategories }: CategoriesPageProps) {
  return (
    <Flex maxW="450px" mx="auto" px={4} py={6} direction="column" gap={6}>
      {/* Header com Navegação */}
      <Header />

      {/* Título */}
      <Flex align="center" gap={2}>
        <Icon name="category" size={28} color="onSurface" />
        <Heading size="md" color="onSurface">
          Categorias
        </Heading>
      </Flex>

      {/* Lista de Categorias (Client Component) */}
      <CategoryList initialCategories={initialCategories} />
    </Flex>
  )
}
