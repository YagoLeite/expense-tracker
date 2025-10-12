// 💼 Expense List Skeleton

import { Flex, Skeleton, VStack } from '@chakra-ui/react'

export function ExpenseListSkeleton() {
  return (
    <Flex direction="column" gap={3}>
      <Skeleton height="60px" borderRadius="xl" />
      <Skeleton height="60px" borderRadius="xl" />
      <Skeleton height="60px" borderRadius="xl" />
    </Flex>
  )
}
