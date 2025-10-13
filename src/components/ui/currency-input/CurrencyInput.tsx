'use client'

import { forwardRef, useImperativeHandle, useMemo, useState } from 'react'
import { NumericFormat, NumberFormatValues } from 'react-number-format'
import {
  FormControl,
  FormLabel,
  Text,
  Input as ChakraInput,
  InputProps as ChakraInputProps,
  Flex,
} from '@chakra-ui/react'

export interface CurrencyInputHandles {
  focus: () => void
  blur: () => void
}

export interface CurrencyInputProps {
  label?: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  prefix?: string
  isDisabled?: boolean
  isRequired?: boolean
  helperText?: string
  name?: string
}

export const CurrencyInput = forwardRef<
  CurrencyInputHandles,
  CurrencyInputProps
>(
  (
    {
      label,
      value,
      onChange,
      helperText,
      error,
      placeholder = '0,00',
      prefix = 'R$',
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

    const handleValueChange = (values: NumberFormatValues) => {
      onChange(values.value)
    }

    const displayValue = useMemo(() => value ?? '', [value])

    const FormattedInput = useMemo(() => {
      return forwardRef<HTMLInputElement, ChakraInputProps>(
        function CurrencyFormattedInput(props, forwardedRef) {
          return (
            <ChakraInput
              ref={forwardedRef}
              height="40px"
              px={4}
              borderRadius="xl"
              bg="surfaceContainerHighest"
              color="onSurface"
              fontSize="md"
              fontWeight="medium"
              letterSpacing="wide"
              transition="all 0.2s"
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
              _hover={{ borderColor: error ? 'error' : 'primary' }}
              borderColor={error ? 'error' : 'outline'}
              isDisabled={isDisabled}
              {...props}
            />
          )
        }
      )
    }, [error, isDisabled])

    return (
      <FormControl isInvalid={!!error} isDisabled={isDisabled}>
        {label && (
          <FormLabel color="onSurface" fontSize="sm" fontWeight="medium" mb="1">
            {label}
          </FormLabel>
        )}

        <NumericFormat
          thousandSeparator="."
          decimalSeparator=","
          decimalScale={2}
          allowNegative={false}
          fixedDecimalScale
          value={displayValue}
          onValueChange={handleValueChange}
          getInputRef={(ref: HTMLInputElement | null) => setInputRef(ref)}
          inputMode="decimal"
          name={name}
          prefix={prefix ? `${prefix} ` : undefined}
          placeholder={placeholder}
          customInput={FormattedInput as React.ComponentType<any>}
        />

        <Flex align="center" height="20px">
          {error && (
            <Text mt={0} fontSize="xs" color="error">
              {error}
            </Text>
          )}
        </Flex>
      </FormControl>
    )
  }
)

CurrencyInput.displayName = 'CurrencyInput'
