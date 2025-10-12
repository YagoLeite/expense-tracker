// 🔐 Login Page Component
// Server Component - Estrutura da página

import { Flex, Heading, Text } from '@chakra-ui/react'
import { MotionBox } from '@/components/animated/basic/MotionBox'
import { LoginForm } from '@/components/features/auth/LoginForm/LoginForm'
import { AuthLink } from '@/components/features/auth/AuthLink/AuthLink'

export function LoginPage() {
  return (
    <Flex
      maxW="450px"
      mx="auto"
      px={4}
      py={8}
      minH="100vh"
      alignItems="center"
      w="full"
    >
      <Flex direction="column" gap={8} w="full">
        {/* Header - Server Component */}
        <MotionBox
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          textAlign="center"
        >
          <Heading size="xl" mb={2} color="onSurface">
            💰 Expense Tracker
          </Heading>
          <Text color="onSurfaceVariant" fontSize="sm">
            Gerencie suas despesas de forma simples
          </Text>
        </MotionBox>

        {/* Form - Client Component (isolado) */}
        <LoginForm />

        {/* Footer Link - Server Component */}
        <AuthLink
          text="Ainda não tem conta?"
          linkText="Criar conta"
          href="/register"
        />
      </Flex>
    </Flex>
  )
}
