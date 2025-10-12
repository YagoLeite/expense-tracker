// 🏷️ Categories Page Component
// Server Component - Estrutura da página de categorias

import { Flex, Heading } from '@chakra-ui/react'
import { Header } from '@/components/features/navigation/Header/Header'
import { Icon } from '@/components/ui'
import { CategoryList } from '@/components/features/categories/CategoryList/CategoryList'

export function CategoriesPage() {
  // Dados mockados (depois virá do servidor)
  const mockCategories = [
    {
      id: '1',
      name: 'Alimentação',
      icon: 'restaurant',
      color: '#10B981',
      subcategories: [
        { id: '1-1', name: 'Almoço' },
        { id: '1-2', name: 'Jantar' },
        { id: '1-3', name: 'Mercado' },
      ],
    },
    {
      id: '2',
      name: 'Transporte',
      icon: 'directions_car',
      color: '#3B82F6',
      subcategories: [
        { id: '2-1', name: 'Uber' },
        { id: '2-2', name: 'Ônibus' },
      ],
    },
    {
      id: '3',
      name: 'Lazer',
      icon: 'sports_esports',
      color: '#8B5CF6',
      subcategories: [],
    },
  ]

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
      <CategoryList initialCategories={mockCategories} />
    </Flex>
  )
}
