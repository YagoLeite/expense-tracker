// 🏠 Home Page Component
// Server Component - Estrutura da página inicial

import { Flex, Heading, Text } from '@chakra-ui/react'
import { Button, Icon } from '@/components/ui'
import { Header } from '@/components/features/navigation/Header/Header'

export function HomePage() {
  return (
    <Flex maxW="450px" mx="auto" px={4} py={6} direction="column" gap={6}>
      {/* Header com Navegação */}
      <Header />

      {/* Resumo do Mês - Placeholder */}
      <Flex
        bg="surfaceContainer"
        p={5}
        borderRadius="xl"
        direction="column"
        gap={3}
      >
        <Flex align="center" gap={2}>
          <Icon name="account_balance_wallet" size={24} color="primary" />
          <Heading size="sm" color="onSurface">
            Resumo do Mês
          </Heading>
        </Flex>
        <Text fontSize="sm" color="onSurfaceVariant">
          (Em breve: total gasto, categorias, etc)
        </Text>
      </Flex>

      {/* Botão Nova Despesa */}
      <Button variant="primary" size="lg" fullWidth>
        ➕ Nova Despesa
      </Button>

      {/* Lista de Despesas */}
      <Flex direction="column" gap={4}>
        <Heading size="sm" color="onSurface">
          Suas Despesas
        </Heading>

        {/* Cards de despesas virão aqui */}
        <Flex
          bg="surfaceContainer"
          p={4}
          borderRadius="xl"
          justify="center"
          align="center"
          minH="200px"
        >
          <Text fontSize="sm" color="onSurfaceVariant" textAlign="center">
            Nenhuma despesa ainda.
            <br />
            Clique em &quot;Nova Despesa&quot; para começar!
          </Text>
        </Flex>
      </Flex>
    </Flex>
  )
}
