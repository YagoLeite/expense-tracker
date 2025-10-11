# 🎨 Sistema de Cores Semântico

Sistema de cores inspirado no Material Design 3 com suporte total a light/dark mode.

## 📖 Como Usar

### Cores Básicas

```tsx
import { Box, Text } from '@chakra-ui/react'

// Surface (fundo)
<Box bg="surface">
  <Text color="onSurface">Texto em cima do surface</Text>
</Box>

// Primary
<Box bg="primary">
  <Text color="onPrimary">Texto em cima do primary</Text>
</Box>

// Secondary
<Box bg="secondary">
  <Text color="onSecondary">Texto em cima do secondary</Text>
</Box>
```

### Cores com Opacidade

O Chakra UI suporta nativamente opacidade usando `/alpha`:

```tsx
// 50% de opacidade
<Box bg="onSurface/50">Texto semi-transparente</Box>

// 80% de opacidade
<Box bg="primary/80">Botão semi-transparente</Box>

// 10% de opacidade (para overlay sutil)
<Box bg="onSurface/10">Overlay</Box>
```

### Variações de Container

```tsx
// Surface principal
<Box bg="surface" />

// Container elevado
<Box bg="surfaceContainer" />

// Container mais elevado
<Box bg="surfaceContainerHigh" />

// Container menos elevado
<Box bg="surfaceContainerLow" />
```

## 🎨 Cores Disponíveis

### Surface

- `surface` - Fundo principal
- `surfaceContainer` - Container padrão
- `surfaceContainerHigh` - Container elevado
- `surfaceContainerLow` - Container baixo
- `onSurface` - Texto em surface
- `onSurfaceVariant` - Texto secundário em surface

### Primary

- `primary` - Cor primária
- `onPrimary` - Texto em primary
- `primaryContainer` - Container primário
- `onPrimaryContainer` - Texto em primary container

### Secondary

- `secondary` - Cor secundária
- `onSecondary` - Texto em secondary
- `secondaryContainer` - Container secundário
- `onSecondaryContainer` - Texto em secondary container

### Error

- `error` - Cor de erro
- `onError` - Texto em error
- `errorContainer` - Container de erro
- `onErrorContainer` - Texto em error container

### Outline

- `outline` - Bordas padrão
- `outlineVariant` - Bordas sutis

## 🌓 Light/Dark Mode

Todas as cores se adaptam automaticamente ao color mode!

```tsx
import { useColorMode } from '@chakra-ui/react'

function MeuComponente() {
  const { colorMode, toggleColorMode } = useColorMode()

  return (
    <Box bg="surface" color="onSurface">
      {/* Cores mudam automaticamente! */}
      <Button onClick={toggleColorMode}>Trocar tema</Button>
    </Box>
  )
}
```

## ✏️ Customizar Cores

Para mudar os valores das cores, edite `src/theme/colors.ts`:

```ts
export const semanticTokens = {
  colors: {
    primary: {
      default: 'teal.500', // ← Mude aqui para light mode
      _dark: 'teal.400', // ← Mude aqui para dark mode
    },
    // ...
  },
}
```
