import { Flex, Text } from '@chakra-ui/react'
import { SummaryCategory } from '../../SummaryCardClient'
import { SummaryTopCategoryItem } from '../SummaryTopCategoryItem'
import { SummarySkeleton } from '../SummarySkeleton'

interface SummaryTopCategoriesProps {
  categories: any[]
  isLoading?: boolean
}

export function SummaryTopCategories({
  categories,
  isLoading = false,
}: SummaryTopCategoriesProps) {
  return (
    <Flex direction="column" gap={3}>
      <Text fontSize="xs" color="rgba(255,255,255,0.6)">
        Top categorias
      </Text>

      <Flex direction="column" gap={2}>
        {isLoading
          ? // Mostrar skeleton para as categorias
            Array.from({ length: 3 }).map((_, index) => (
              <Flex key={`skeleton-${index}`} align="center" gap={3} p={2}>
                <SummarySkeleton variant="secondary" />
                <SummarySkeleton variant="secondary" />
              </Flex>
            ))
          : categories.map((category, index) => (
              <SummaryTopCategoryItem
                key={`position-${index}`}
                index={index}
                category={category}
              />
            ))}
      </Flex>
    </Flex>
  )
}
