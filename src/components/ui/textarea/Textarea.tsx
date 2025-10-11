'use client'

import {
  FormControl,
  FormLabel,
  Textarea as ChakraTextarea,
  TextareaProps as ChakraTextareaProps,
  Text,
} from '@chakra-ui/react'
import { forwardRef } from 'react'
import { FieldError } from 'react-hook-form'
import { MotionBox } from '@/components/animated/basic/MotionBox'

export interface TextareaProps extends ChakraTextareaProps {
  label?: string
  error?: FieldError
  helperText?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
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

        {/* Textarea */}
        <ChakraTextarea
          ref={ref}
          fontSize="sm"
          minHeight="100px"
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

        {/* Espaço reservado para erro/helper */}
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

          {/* Helper Text */}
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

Textarea.displayName = 'Textarea'

