import { Flex, Text } from '@chakra-ui/react'
import { SummaryCategory } from '../../SummaryCardClient'
import { SummaryTopCategoryItem } from '../SummaryTopCategoryItem'

interface SummaryTopCategoriesProps {
  categories: SummaryCategory[]
}

export function SummaryTopCategories({
  categories,
}: SummaryTopCategoriesProps) {
  if (!categories.length) {
    return null
  }

  return (
    <Flex direction="column" gap={3}>
      <Text fontSize="xs" color="rgba(255,255,255,0.6)">
        Top categorias
      </Text>

      <Flex direction="column" gap={2}>
        {categories.map((category, index) => (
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
