'use client'

import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  IconButton,
  useColorMode,
  Badge,
} from '@chakra-ui/react'
import { MotionBox } from '@/components/animated/basic/MotionBox'

export default function Home() {
  const { colorMode, toggleColorMode } = useColorMode()

  return (
    <Container maxW="450px" px={4} py={6}>
      <VStack spacing={6} align="stretch">
        {/* Header com botão de theme */}
        <HStack justify="space-between" align="center">
          <Heading size="lg" color="onSurface">
            Expense Tracker
          </Heading>
          <IconButton
            aria-label="Toggle theme"
            icon={
              <Text fontSize="xl">{colorMode === 'light' ? '🌙' : '☀️'}</Text>
            }
            onClick={toggleColorMode}
            bg="surfaceContainer"
            color="onSurface"
            _hover={{ bg: 'surfaceContainerHigh' }}
          />
        </HStack>

        {/* Card 1: Surface Container */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          bg="surfaceContainer"
          p={5}
          borderRadius="xl"
          borderWidth="1px"
          borderColor="outline"
        >
          <VStack align="start" spacing={3}>
            <HStack justify="space-between" w="full">
              <Heading size="md" color="onSurface">
                Card Surface Container
              </Heading>
              <Badge
                bg="primary"
                color="onPrimary"
                px={2}
                py={1}
                borderRadius="md"
              >
                Badge
              </Badge>
            </HStack>
            <Text color="onSurfaceVariant" fontSize="sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Text>
            <Button
              bg="primary"
              color="onPrimary"
              size="sm"
              _hover={{ opacity: 0.9 }}
            >
              Ação Primary
            </Button>
          </VStack>
        </MotionBox>

        {/* Card 2: Primary Container */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          bg="primaryContainer"
          p={5}
          borderRadius="xl"
        >
          <VStack align="start" spacing={3}>
            <Heading size="md" color="onPrimaryContainer">
              Card Primary Container
            </Heading>
            <Text color="onPrimaryContainer" fontSize="sm">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </Text>
            <HStack>
              <Button bg="primary" color="onPrimary" size="sm">
                Confirmar
              </Button>
              <Button
                bg="surfaceContainer"
                color="onSurface"
                size="sm"
                _hover={{ bg: 'surfaceContainerHigh' }}
              >
                Cancelar
              </Button>
            </HStack>
          </VStack>
        </MotionBox>

        {/* Card 3: Secondary Container */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          bg="secondaryContainer"
          p={5}
          borderRadius="xl"
        >
          <VStack align="start" spacing={3}>
            <Heading size="md" color="onSecondaryContainer">
              Card Secondary Container
            </Heading>
            <Text color="onSecondaryContainer" fontSize="sm">
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur.
            </Text>
            <Button
              bg="secondary"
              color="onSecondary"
              size="sm"
              _hover={{ opacity: 0.9 }}
            >
              Ação Secondary
            </Button>
          </VStack>
        </MotionBox>

        {/* Card 4: Surface com outline */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          bg="surface"
          p={5}
          borderRadius="xl"
          borderWidth="2px"
          borderColor="outline"
        >
          <VStack align="start" spacing={3}>
            <Heading size="md" color="onSurface">
              Card Surface com Outline
            </Heading>
            <Text color="onSurfaceVariant" fontSize="sm">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
              officia deserunt mollit anim id est laborum.
            </Text>
            <HStack spacing={2} wrap="wrap">
              <Box w="40px" h="40px" bg="primary" borderRadius="md" />
              <Box w="40px" h="40px" bg="secondary" borderRadius="md" />
              <Box w="40px" h="40px" bg="success" borderRadius="md" />
              <Box w="40px" h="40px" bg="warning" borderRadius="md" />
              <Box w="40px" h="40px" bg="error" borderRadius="md" />
              <Box w="40px" h="40px" bg="info" borderRadius="md" />
            </HStack>
          </VStack>
        </MotionBox>

        {/* Card 5: Success Container */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          bg="successContainer"
          p={5}
          borderRadius="xl"
        >
          <VStack align="start" spacing={3}>
            <Heading size="md" color="onSuccessContainer">
              Card Success (Economias)
            </Heading>
            <Text color="onSuccessContainer" fontSize="sm">
              Parabéns! Você economizou R$ 500 este mês e atingiu sua meta de
              gastos.
            </Text>
            <Button
              bg="success"
              color="onSuccess"
              size="sm"
              _hover={{ opacity: 0.9 }}
            >
              Ver Detalhes
            </Button>
          </VStack>
        </MotionBox>

        {/* Card 6: Warning Container */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
          bg="warningContainer"
          p={5}
          borderRadius="xl"
        >
          <VStack align="start" spacing={3}>
            <Heading size="md" color="onWarningContainer">
              Card Warning (Atenção)
            </Heading>
            <Text color="onWarningContainer" fontSize="sm">
              Você está próximo do seu limite mensal. Cuidado com os gastos!
            </Text>
            <Button
              bg="warning"
              color="onWarning"
              size="sm"
              _hover={{ opacity: 0.9 }}
            >
              Ajustar Limite
            </Button>
          </VStack>
        </MotionBox>

        {/* Card 7: Error Container */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.6 }}
          bg="errorContainer"
          p={5}
          borderRadius="xl"
        >
          <VStack align="start" spacing={3}>
            <Heading size="md" color="onErrorContainer">
              Card Error (Despesas)
            </Heading>
            <Text color="onErrorContainer" fontSize="sm">
              Você ultrapassou seu orçamento em R$ 200 este mês!
            </Text>
            <Button
              bg="error"
              color="onError"
              size="sm"
              _hover={{ opacity: 0.9 }}
            >
              Ver Despesas
            </Button>
          </VStack>
        </MotionBox>

        {/* Card 8: Info Container */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.7 }}
          bg="infoContainer"
          p={5}
          borderRadius="xl"
        >
          <VStack align="start" spacing={3}>
            <Heading size="md" color="onInfoContainer">
              Card Info (Dicas)
            </Heading>
            <Text color="onInfoContainer" fontSize="sm">
              Dica: Organize suas despesas por categoria para ter melhor
              controle do seu orçamento.
            </Text>
            <Button
              bg="info"
              color="onInfo"
              size="sm"
              _hover={{ opacity: 0.9 }}
            >
              Entendi
            </Button>
          </VStack>
        </MotionBox>

        {/* Card 9: Opacidade */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.8 }}
          bg="surfaceContainer"
          p={5}
          borderRadius="xl"
        >
          <VStack align="start" spacing={3}>
            <Heading size="md" color="onSurface">
              Teste de Opacidade
            </Heading>
            <HStack spacing={2} w="full">
              <Box flex="1" h="40px" bg="onSurface/10" borderRadius="md" />
              <Box flex="1" h="40px" bg="onSurface/30" borderRadius="md" />
              <Box flex="1" h="40px" bg="onSurface/50" borderRadius="md" />
              <Box flex="1" h="40px" bg="onSurface/80" borderRadius="md" />
            </HStack>
            <Text color="onSurfaceVariant" fontSize="xs">
              10% / 30% / 50% / 80%
            </Text>
          </VStack>
        </MotionBox>
      </VStack>
    </Container>
  )
}
