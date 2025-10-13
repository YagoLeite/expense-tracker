'use client'

// 🎨 Icon Component - Material Symbols do Google
// Renderiza ícones usando a fonte Material Symbols

import { Text } from '@chakra-ui/react'
import { CSSProperties, useMemo } from 'react'

interface IconProps {
  name: string // Nome do ícone (ex: 'restaurant', 'home', 'add')
  filled?: boolean // Se deve ser preenchido
  size?: number // Tamanho em pixels (padrão: 24)
  color?: string // Cor semântica (ex: 'primary', 'error')
  className?: string
  style?: CSSProperties
}

export function Icon({
  name,
  filled = false,
  size = 24,
  color,
  className,
  style,
}: IconProps) {
  const classes = useMemo(() => {
    const base = 'material-symbols-outlined'
    return className ? `${base} ${className}` : base
  }, [className])
  return (
    <Text
      as="span"
      className={classes}
      fontFamily="'Material Symbols Outlined'"
      fontSize={`${size}px`}
      lineHeight={1}
      display="inline-flex"
      alignItems="center"
      justifyContent="center"
      userSelect="none"
      color={color}
      style={{
        fontVariationSettings: filled
          ? "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24"
          : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
        ...style,
      }}
      aria-hidden="true"
    >
      {name}
    </Text>
  )
}
