'use client'

// 👤 User Info Component
// Client Component - Mostra dados do usuário

import { Flex, Heading, Text } from '@chakra-ui/react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui'
import { logout } from '@/lib/auth'

export function UserInfo() {
  const { user, profile, isLoading } = useAuth()

  if (isLoading) {
    return (
      <Flex bg="surfaceContainer" p={4} borderRadius="xl">
        <Text color="onSurfaceVariant" fontSize="sm">
          Carregando...
        </Text>
      </Flex>
    )
  }

  const displayName = profile?.first_name || 'Usuário'

  return (
    <Flex
      bg="surfaceContainer"
      p={4}
      borderRadius="xl"
      direction="column"
      gap={3}
    >
      <Flex justify="space-between" align="center">
        <Flex direction="column">
          <Heading size="md" color="onSurface">
            Olá, {displayName}! 👋
          </Heading>
          <Text fontSize="sm" color="onSurfaceVariant">
            {user?.email}
          </Text>
        </Flex>

        <Button variant="ghost" size="sm" onClick={logout}>
          Sair
        </Button>
      </Flex>
    </Flex>
  )
}
