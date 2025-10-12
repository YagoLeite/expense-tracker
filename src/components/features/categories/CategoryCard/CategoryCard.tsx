'use client'

// 🏷️ Category Card Component
// Client Component - Card de categoria individual

import { Flex, Heading, Text } from '@chakra-ui/react'
import { Icon } from '@/components/ui'
import { MotionBox } from '@/components/animated/basic/MotionBox'
import { useCategoryCard } from './useCategoryCard'
import { AnimatePresence } from 'framer-motion'

interface Category {
  id: string
  name: string
  icon: string
  color: string
  subcategories: Array<{ id: string; name: string }>
}

interface CategoryCardProps {
  category: Category
  onEdit: () => void
}

export function CategoryCard({ category, onEdit }: CategoryCardProps) {
  const { isExpanded, toggleExpand, handleEditClick } = useCategoryCard({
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
      <Flex
        p={4}
        justify="space-between"
        align="center"
        cursor="pointer"
        onClick={toggleExpand}
        _hover={{ bg: 'surfaceContainerHigh' }}
        transition="all 0.2s"
      >
        {/* Esquerda: Ícone + Nome */}
        <Flex align="center" gap={3}>
          <Icon name={category.icon} size={24} color={category.color} />
          <Flex direction="column">
            <Heading size="sm" color="onSurface">
              {category.name}
            </Heading>
            <Text fontSize="xs" color="onSurfaceVariant">
              {category.subcategories.length} subcategoria(s)
            </Text>
          </Flex>
        </Flex>

        {/* Direita: Botão editar + Seta */}
        <Flex align="center" gap={2}>
          <Flex
            as="button"
            onClick={handleEditClick}
            p={2}
            borderRadius="md"
            _hover={{ bg: 'surfaceContainer' }}
          >
            <Icon name="edit" size={20} color="onSurfaceVariant" />
          </Flex>

          <MotionBox
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <Icon name="expand_more" size={24} color="onSurfaceVariant" />
          </MotionBox>
        </Flex>
      </Flex>

      {/* Subcategorias (animado) */}
      <AnimatePresence>
        {isExpanded && category.subcategories.length > 0 && (
          <MotionBox
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            overflow="hidden"
          >
            <Flex
              as={MotionBox}
              direction="column"
              borderTopWidth="1px"
              borderColor="outline"
              bg="surface"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.05, // Delay entre cada item
                  },
                },
              }}
            >
              {category.subcategories.map(sub => (
                <MotionBox
                  key={sub.id}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <Flex
                    px={4}
                    py={3}
                    align="center"
                    justify="space-between"
                    borderBottomWidth="1px"
                    borderColor="outlineVariant"
                    _last={{ borderBottomWidth: 0 }}
                  >
                    <Flex align="center" gap={2}>
                      <Icon name="label" size={18} color="onSurfaceVariant" />
                      <Text fontSize="sm" color="onSurface">
                        {sub.name}
                      </Text>
                    </Flex>

                    <Flex
                      as="button"
                      p={2}
                      borderRadius="md"
                      _hover={{ bg: 'surfaceContainer' }}
                    >
                      <Icon name="edit" size={16} color="onSurfaceVariant" />
                    </Flex>
                  </Flex>
                </MotionBox>
              ))}
            </Flex>
          </MotionBox>
        )}
      </AnimatePresence>
    </Flex>
  )
}
