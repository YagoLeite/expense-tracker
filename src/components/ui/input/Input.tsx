'use client'

import {
  FormControl,
  FormLabel,
  Input as ChakraInput,
  InputProps as ChakraInputProps,
  Text,
} from '@chakra-ui/react'
import { forwardRef } from 'react'
import { FieldError } from 'react-hook-form'
import { MotionBox } from '@/components/animated/basic/MotionBox'

export interface InputProps extends ChakraInputProps {
  label?: string
  error?: FieldError
  helperText?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, ...props }, ref) => {
    const hasError = !!error

    return (
      <FormControl isInvalid={hasError}>
        {/* Label */}
        {label && (
          <FormLabel
            fontSize="sm"
            fontWeight="medium"
            color="onSurface"
            mb={1.5}
          >
            {label}
          </FormLabel>
        )}

        {/* Input */}
        <ChakraInput
          ref={ref}
          fontSize="sm" // Mobile-friendly
          height="44px" // Touch-friendly
          bg="surfaceContainerLow"
          color="onSurface"
          borderWidth="1px"
          borderColor={hasError ? 'error' : 'outline'}
          borderRadius="xl"
          _hover={{
            borderColor: hasError ? 'error' : 'onSurface/30',
          }}
          _focus={{
            borderColor: hasError ? 'error' : 'primary',
            borderWidth: '2px',
            boxShadow: 'none',
          }}
          _placeholder={{
            color: 'onSurfaceVariant',
            fontSize: 'sm',
          }}
          transition="all 0.2s"
          {...props}
        />

        {/* Espaço reservado para erro/helper (sempre ocupado) */}
        <div style={{ minHeight: '20px', marginTop: '4px' }}>
          {/* Mensagem de Erro (animada) */}
          {hasError && (
            <MotionBox
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Text fontSize="xs" color="error" mt={1}>
                {error.message}
              </Text>
            </MotionBox>
          )}

          {/* Helper Text (quando não tem erro) */}
          {!hasError && helperText && (
            <Text fontSize="xs" color="onSurfaceVariant" mt={1}>
              {helperText}
            </Text>
          )}
        </div>
      </FormControl>
    )
  }
)

Input.displayName = 'Input'
