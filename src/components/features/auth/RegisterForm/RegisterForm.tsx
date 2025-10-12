'use client'

// 📝 Register Form Component
// Client Component - Só JSX/apresentação

import { Flex, Heading, Text } from '@chakra-ui/react'
import { Button, Input } from '@/components/ui'
import { MotionBox } from '@/components/animated/basic/MotionBox'
import { AnimatePresence } from 'framer-motion'
import { useRegisterForm } from './useRegisterForm'

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    errors,
    isLoading,
    isError,
    error,
    onSubmit,
  } = useRegisterForm()

  return (
    <MotionBox
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      bg="surfaceContainer"
      p={6}
      borderRadius="xl"
    >
      <Flex direction="column" gap={6}>
        <Flex direction="column" gap={1}>
          <Heading size="md" color="onSurface">
            Criar Conta
          </Heading>
          <Text fontSize="sm" color="onSurfaceVariant">
            Preencha os dados para começar
          </Text>
        </Flex>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Flex direction="column">
            <Input
              label="Nome"
              type="text"
              placeholder="João"
              error={errors.first_name}
              {...register('first_name')}
            />

            <Input
              label="Sobrenome"
              type="text"
              placeholder="Silva"
              error={errors.last_name}
              {...register('last_name')}
            />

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
            <AnimatePresence mode="wait">
              {isError && (
                <MotionBox
                  key="register-error"
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.3 }}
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
                      'Erro ao criar conta. Tente novamente.'}
                  </Flex>
                </MotionBox>
              )}
            </AnimatePresence>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              isLoading={isLoading}
              mt={1}
            >
              {isLoading ? 'Criando conta...' : 'Criar Conta'}
            </Button>
          </Flex>
        </form>
      </Flex>
    </MotionBox>
  )
}
