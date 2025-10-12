'use client'

// 🔔 Custom Toast Hook
// Hook para mostrar toasts de sucesso e erro

import { useToast as useChakraToast } from '@chakra-ui/react'

interface ShowToastOptions {
  title?: string
  description?: string
}

export function useToast() {
  const toast = useChakraToast()

  function showSuccess({ title, description }: ShowToastOptions) {
    toast({
      title: title || 'Sucesso!',
      description,
      status: 'success',
      duration: 3000,
      isClosable: true,
      position: 'bottom',
      containerStyle: {
        marginBottom: '20px',
      },
    })
  }

  function showError({ title, description }: ShowToastOptions) {
    toast({
      title: title || 'Erro!',
      description,
      status: 'error',
      duration: 4000,
      isClosable: true,
      position: 'bottom',
      containerStyle: {
        marginBottom: '20px',
      },
    })
  }

  return {
    showSuccess,
    showError,
  }
}
