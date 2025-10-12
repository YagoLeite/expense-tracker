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
          borderWidth="2px"
          borderColor={hasError ? 'error' : 'outline'}
          borderRadius="xl"
          outline="none"
          _hover={{
            borderColor: hasError ? 'error' : 'onSurface/30',
          }}
          _focus={{
            borderColor: hasError ? 'error' : 'primary',
            boxShadow: 'none',
            outline: 'none',
          }}
          _placeholder={{
            color: 'onSurfaceVariant',
            fontSize: 'sm',
          }}
          transition="all 0.2s"
          {...props}
        />

        {/* Espaço reservado para erro/helper */}
        <div style={{ height: '24px', paddingTop: '4px' }}>
          {/* Mensagem de Erro (animada) */}
          {hasError && (
            <MotionBox
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Text fontSize="xs" color="error">
                {error.message}
              </Text>
            </MotionBox>
          )}

          {/* Helper Text */}
          {!hasError && helperText && (
            <Text fontSize="xs" color="onSurfaceVariant">
              {helperText}
            </Text>
          )}
        </div>
      </FormControl>
    )
  }
)

Textarea.displayName = 'Textarea'
