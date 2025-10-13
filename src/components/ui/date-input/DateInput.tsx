'use client'

import { forwardRef, useImperativeHandle, useMemo, useState } from 'react'
import {
  Input as ChakraInput,
  FormControl,
  FormLabel,
  Text,
  Box,
} from '@chakra-ui/react'
import { format } from 'date-fns'

export interface DateInputHandles {
  focus: () => void
  blur: () => void
}

interface DateInputProps {
  label?: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  isDisabled?: boolean
  isRequired?: boolean
  name?: string
}

export const DateInput = forwardRef<DateInputHandles, DateInputProps>(
  (
    {
      label,
      value,
      onChange,
      error,
      placeholder,
      isDisabled = false,
      isRequired = false,
      name,
    },
    ref
  ) => {
    const [inputRef, setInputRef] = useState<HTMLInputElement | null>(null)

    useImperativeHandle(
      ref,
      () => ({
        focus: () => inputRef?.focus(),
        blur: () => inputRef?.blur(),
      }),
      [inputRef]
    )

    const displayValue = useMemo(() => {
      if (!value) return ''
      const parsed = new Date(value)
      if (Number.isNaN(parsed.getTime())) return ''
      return format(parsed, 'yyyy-MM-dd')
    }, [value])

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
      const nextValue = event.target.value
      if (!nextValue) {
        onChange('')
        return
      }
      const parsed = new Date(nextValue)
      if (Number.isNaN(parsed.getTime())) {
        onChange('')
      } else {
        onChange(parsed.toISOString())
      }
    }

    return (
      <FormControl isInvalid={!!error} isDisabled={isDisabled}>
        {label && (
          <FormLabel color="onSurface" fontSize="sm" fontWeight="medium" mb="1">
            {label}
          </FormLabel>
        )}
        <ChakraInput
          ref={element => setInputRef(element)}
          type="date"
          value={displayValue}
          onChange={handleChange}
          placeholder={placeholder}
          name={name}
          height="40px"
          px={4}
          borderRadius="xl"
          bg="surfaceContainerHighest"
          color="onSurface"
          fontSize="md"
          fontWeight="medium"
          borderColor={error ? 'error' : 'outline'}
          _hover={{ borderColor: error ? 'error' : 'primary' }}
          _focus={{
            borderColor: error ? 'error' : 'primary',
            boxShadow: 'none',
          }}
          _invalid={{
            boxShadow: 'none',
          }}
          outline="none"
          focusBorderColor="transparent"
          errorBorderColor="transparent"
          _placeholder={{ color: 'onSurfaceVariant' }}
        />
        <Box height="24px" pt="4px">
          {error && (
            <Text fontSize="xs" color="error">
              {error}
            </Text>
          )}
        </Box>
      </FormControl>
    )
  }
)

DateInput.displayName = 'DateInput'
