// 🏠 Home Page Component
// Server Component - Estrutura da página inicial

import { Flex, Text } from '@chakra-ui/react'
import { UserInfo } from '@/components/features/user/UserInfo/UserInfo'

export function HomePage() {
  return (
    <Flex maxW="450px" mx="auto" px={4} py={6} direction="column" gap={6}>
      {/* Informações do Usuário */}
      <UserInfo />

      {/* Aqui virão as despesas depois */}
      <Flex
        bg="surfaceContainer"
        p={4}
        borderRadius="xl"
        direction="column"
        gap={2}
      >
        <Text fontSize="sm" color="onSurface">
          Suas despesas aparecerão aqui em breve! 💰
        </Text>
      </Flex>
    </Flex>
  )
}
