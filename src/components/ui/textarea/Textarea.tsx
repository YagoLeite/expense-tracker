'use client'

import {
  FormControl,
  FormLabel,
  Textarea as ChakraTextarea,
  TextareaProps as ChakraTextareaProps,
  Text,
  Box,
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
        {label && (
          <FormLabel
            color="onSurface"
            fontSize="sm"
            fontWeight="medium"
            mb="4px"
          >
            {label}
          </FormLabel>
        )}

        <ChakraTextarea
          ref={ref}
          fontSize="sm"
          minHeight="120px"
          resize="vertical"
          bg="surfaceContainerHighest"
          color="onSurface"
          borderWidth="1px"
          borderColor={hasError ? 'error' : 'outline'}
          borderRadius="xl"
          outline="none"
          _hover={{
            borderColor: hasError ? 'error' : 'primary',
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
          {...props}
        />

        <Box height="24px" pt="4px">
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
          {!hasError && helperText && (
            <Text fontSize="xs" color="onSurfaceVariant">
              {helperText}
            </Text>
          )}
        </Box>
      </FormControl>
    )
  }
)

Textarea.displayName = 'Textarea'
