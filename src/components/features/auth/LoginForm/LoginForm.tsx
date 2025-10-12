'use client'

// 🔐 Login Form Component
// Client Component - Só JSX/apresentação

import { Flex, Heading, Text } from '@chakra-ui/react'
import { Button, Input } from '@/components/ui'
import { MotionBox } from '@/components/animated/basic/MotionBox'
import { useLoginForm } from './useLoginForm'

export function LoginForm() {
  const {
    register,
    handleSubmit,
    errors,
    isLoading,
    isError,
    error,
    onSubmit,
  } = useLoginForm()

  return (
    <>
      {/* Card de Login */}
      <MotionBox
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        bg="surfaceContainer"
        p={4}
        borderRadius="xl"
      >
        <Flex direction="column" gap={5}>
          <Flex direction="column" gap={1}>
            <Heading size="md" color="onSurface">
              Entrar
            </Heading>
            <Text fontSize="sm" color="onSurfaceVariant">
              Acesse sua conta para continuar
            </Text>
          </Flex>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Flex direction="column">
              <Input
                label="Email"
                type="email"
                placeholder="seu@email.com"
                error={errors.email}
                {...register('email')}
              />

              <Input
                label="Senha"
                type="password"
                placeholder="Mínimo 6 caracteres"
                error={errors.password}
                {...register('password')}
              />

              {/* Mensagem de erro geral */}
              {isError && (
                <MotionBox
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  mb={2}
                >
                  <Flex
                    bg="errorContainer"
                    color="onErrorContainer"
                    p={3}
                    borderRadius="lg"
                    fontSize="sm"
                  >
                    {(error as any)?.response?.data?.error ||
                      'Erro ao fazer login. Verifique suas credenciais.'}
                  </Flex>
                </MotionBox>
              )}

              <Button
                type="submit"
                variant="primary"
                fullWidth
                isLoading={isLoading}
                mt={1}
              >
                {isLoading ? 'Entrando...' : 'Entrar'}
              </Button>
            </Flex>
          </form>
        </Flex>
      </MotionBox>
    </>
  )
}
