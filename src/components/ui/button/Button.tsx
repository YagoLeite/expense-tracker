'use client'

import {
  Button as ChakraButton,
  ButtonProps as ChakraButtonProps,
} from '@chakra-ui/react'
import { forwardRef } from 'react'

// 🎨 Variantes do botão
type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'outline'
  | 'ghost'

// 📐 Formas do botão
type ButtonShape = 'rounded' | 'square' | 'pill'

// 📏 Tamanhos do botão
type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps
  extends Omit<ChakraButtonProps, 'variant' | 'size'> {
  variant?: ButtonVariant
  shape?: ButtonShape
  size?: ButtonSize
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      shape = 'rounded',
      size = 'md',
      fullWidth = false,
      children,
      ...props
    },
    ref
  ) => {
    // 🎨 Configuração de cores por variante
    const variantStyles = {
      primary: {
        bg: 'primary',
        color: 'onPrimary',
        _hover: { opacity: 0.9 },
        _active: { opacity: 0.8 },
      },
      secondary: {
        bg: 'secondary',
        color: 'onSecondary',
        _hover: { opacity: 0.9 },
        _active: { opacity: 0.8 },
      },
      success: {
        bg: 'success',
        color: 'onSuccess',
        _hover: { opacity: 0.9 },
        _active: { opacity: 0.8 },
      },
      warning: {
        bg: 'warning',
        color: 'onWarning',
        _hover: { opacity: 0.9 },
        _active: { opacity: 0.8 },
      },
      error: {
        bg: 'error',
        color: 'onError',
        _hover: { opacity: 0.9 },
        _active: { opacity: 0.8 },
      },
      info: {
        bg: 'info',
        color: 'onInfo',
        _hover: { opacity: 0.9 },
        _active: { opacity: 0.8 },
      },
      outline: {
        bg: 'transparent',
        color: 'onSurface',
        borderWidth: '1px',
        borderColor: 'outline',
        _hover: { bg: 'surfaceContainer' },
        _active: { bg: 'surfaceContainerHigh' },
      },
      ghost: {
        bg: 'transparent',
        color: 'onSurface',
        _hover: { bg: 'surfaceContainer' },
        _active: { bg: 'surfaceContainerHigh' },
      },
    }

    // 📐 Configuração de formas
    const shapeStyles = {
      rounded: { borderRadius: 'xl' }, // 12px
      square: { borderRadius: 'md' }, // 6px
      pill: { borderRadius: 'full' }, // totalmente circular
    }

    // 📏 Configuração de tamanhos (mobile-first)
    const sizeStyles = {
      sm: {
        fontSize: 'xs', // 12px
        px: 3,
        py: 1.5,
        height: '32px',
      },
      md: {
        fontSize: 'sm', // 14px
        px: 4,
        py: 2,
        height: '40px', // Padrão mobile
      },
      lg: {
        fontSize: 'md', // 16px
        px: 6,
        py: 3,
        height: '48px',
      },
    }

    return (
      <ChakraButton
        ref={ref}
        width={fullWidth ? 'full' : 'auto'}
        fontWeight="semibold"
        transition="all 0.2s"
        _disabled={{
          opacity: 0.5,
          cursor: 'not-allowed',
          pointerEvents: 'none',
        }}
        {...variantStyles[variant]}
        {...shapeStyles[shape]}
        {...sizeStyles[size]}
        {...props}
      >
        {children}
      </ChakraButton>
    )
  }
)

Button.displayName = 'Button'
