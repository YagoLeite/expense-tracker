'use client'

import { extendTheme, type ThemeConfig } from '@chakra-ui/react'
import { semanticTokens } from './colors'

// Configuração do color mode
export const config: ThemeConfig = {
  initialColorMode: 'light',
  useSystemColorMode: true, // Detecta preferência do sistema
}

// Cores base do Chakra (você pode customizar depois)
const colors = {
  // Adicione cores customizadas aqui se quiser
  // Ex: brand: { ... }
}

export const theme = extendTheme({
  config,
  colors,
  semanticTokens,
  styles: {
    global: {
      body: {
        bg: 'surface',
        color: 'onSurface',
      },
    },
  },
})
