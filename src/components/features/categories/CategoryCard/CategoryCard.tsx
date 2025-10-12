'use client'

// 🏷️ Category Card Component
// Client Component - Card de categoria individual

import { Flex, Heading, Text } from '@chakra-ui/react'
import { AnimatePresence } from 'framer-motion'
import { Icon } from '@/components/ui'
import { MotionFlex } from '@/components/animated/basic'
import { SubcategoryCard } from '@/components/features/subcategories/SubcategoryCard/SubcategoryCard'
import { useCategoryCard } from './useCategoryCard'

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

interface CategoryCardProps {
  category: Category
  onEdit: () => void
  onAddSubcategory: () => void
  onEditSubcategory?: (subcategory: Subcategory) => void
}

export function CategoryCard({
  category,
  onEdit,
  onAddSubcategory,
  onEditSubcategory,
}: CategoryCardProps) {
  const { isExpanded, toggleExpand, handleEditClick, handleAddSubcategory } =
    useCategoryCard({
      category,
      onEdit,
      onAddSubcategory,
    })

  // Subcategorias já vêm da API dentro de category.subcategories
  const subcategories = category.subcategories || []

  return (
    <Flex
      bg="surfaceContainer"
      borderRadius="xl"
      direction="column"
      overflow="hidden"
    >
      {/* Header do Card (todo clicável para expandir) */}
      <Flex
        onClick={toggleExpand}
        p={4}
        justify="space-between"
        align="center"
        w="100%"
        cursor="pointer"
        _hover={{ bg: 'surfaceContainerHigh/50' }}
        transition="background 0.2s"
      >
        {/* Esquerda: Ícone + Nome + Seta */}
        <Flex align="center" gap={3} flex={1}>
          <Icon name={category.icon} size={24} color={category.color} />
          <Heading size="sm" color="onSurface">
            {category.name}
          </Heading>
          <MotionFlex
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <Icon name="expand_more" size={20} color="onSurfaceVariant" />
          </MotionFlex>
        </Flex>

        {/* Direita: Botão editar (stopPropagation já está no hook) */}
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

      {/* Área de Subcategorias (expansível) */}
      <AnimatePresence>
        {isExpanded && (
          <MotionFlex
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            direction="column"
            overflow="hidden"
          >
            <Flex direction="column" px={4} pb={4} gap={2}>
              {/* Lista de Subcategorias */}
              {subcategories.length > 0 && (
                <MotionFlex
                  direction="column"
                  gap={2}
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: {
                      transition: {
                        staggerChildren: 0.05,
                      },
                    },
                  }}
                >
                  {subcategories.map((sub: any) => (
                    <MotionFlex
                      key={sub.id}
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        visible: { opacity: 1, x: 0 },
                      }}
                    >
                      <SubcategoryCard
                        subcategory={sub}
                        onEdit={() => onEditSubcategory?.(sub)}
                      />
                    </MotionFlex>
                  ))}
                </MotionFlex>
              )}

              {/* Botão Adicionar Subcategoria (sempre visível) */}
              <Flex
                as="button"
                onClick={handleAddSubcategory}
                mt={2}
                p={3}
                bg="surfaceContainerHigh"
                borderRadius="lg"
                align="center"
                justify="center"
                gap={2}
                _hover={{ bg: 'surfaceContainerHighest' }}
                transition="all 0.2s"
              >
                <Icon name="add" size={20} color="primary" />
                <Text fontSize="sm" color="primary" fontWeight="medium">
                  Adicionar subcategoria
                </Text>
              </Flex>
            </Flex>
          </MotionFlex>
        )}
      </AnimatePresence>
    </Flex>
  )
}
