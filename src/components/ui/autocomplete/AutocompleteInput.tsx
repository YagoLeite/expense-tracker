'use client'

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import {
  Box,
  Flex,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputProps,
  InputRightElement,
  Spinner,
  Text,
} from '@chakra-ui/react'
import { Icon } from '@/components/ui/icon/Icon'

export interface AutocompleteSuggestion {
  id: string
  label: string
  description?: string
  metadata?: string
  categoryId?: string | null
}

export interface AutocompleteInputHandles {
  focus: () => void
  blur: () => void
}

interface AutocompleteInputProps
  extends Omit<InputProps, 'onChange' | 'value' | 'defaultValue'> {
  label?: string
  name?: string
  value: string
  onChange: (value: string) => void
  onFocusChange?: (isFocused: boolean) => void
  suggestions: AutocompleteSuggestion[]
  onSelectSuggestion: (suggestion: AutocompleteSuggestion) => void
  selectedSuggestionId?: string | null
  isLoading?: boolean
  errorMessage?: string
  emptyMessage?: string
  renderSuggestion?: (suggestion: AutocompleteSuggestion) => JSX.Element
}

export const AutocompleteInput = forwardRef<
  AutocompleteInputHandles,
  AutocompleteInputProps
>(function AutocompleteInput(
  {
    label,
    name,
    value,
    onChange,
    onFocusChange,
    suggestions,
    onSelectSuggestion,
    selectedSuggestionId = null,
    isLoading = false,
    errorMessage,
    emptyMessage = 'Nenhuma opção disponível',
    renderSuggestion,
    placeholder,
    ...inputProps
  },
  ref
) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [isFocused, setIsFocused] = useState(false)
  const blurTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const hasDropdownContent = isLoading || suggestions.length > 0
  const isDropdownVisible = isFocused && hasDropdownContent

  function clearBlurTimeout() {
    if (blurTimeoutRef.current) {
      clearTimeout(blurTimeoutRef.current)
      blurTimeoutRef.current = null
    }
  }

  useImperativeHandle(
    ref,
    () => ({
      focus: () => {
        inputRef.current?.focus()
      },
      blur: () => {
        inputRef.current?.blur()
      },
    }),
    []
  )

  const handleInputChange = useCallback<
    NonNullable<AutocompleteInputProps['onChange']>
  >(
    nextValue => {
      onChange(nextValue)
    },
    [onChange]
  )

  const handleFocus = () => {
    clearBlurTimeout()
    setIsFocused(true)
    onFocusChange?.(true)
  }

  const handleBlur = () => {
    // Small delay to allow suggestion click before closing dropdown
    clearBlurTimeout()
    blurTimeoutRef.current = setTimeout(() => {
      setIsFocused(false)
      onFocusChange?.(false)
    }, 100)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      clearBlurTimeout()
      setIsFocused(false)
      onFocusChange?.(false)
      inputRef.current?.blur()
    }
  }

  const handleSuggestionMouseDown = (event: React.MouseEvent) => {
    // Prevent blur before onClick triggers
    event.preventDefault()
  }

  const handleSuggestionClick = (suggestion: AutocompleteSuggestion) => {
    onSelectSuggestion(suggestion)
    setIsFocused(false)
  }

  useEffect(() => {
    return () => {
      clearBlurTimeout()
      setIsFocused(false)
    }
  }, [])

  const renderDefaultSuggestion = (suggestion: AutocompleteSuggestion) => (
    <Text fontSize="sm" color="onSurface" fontWeight="medium">
      {suggestion.label}
    </Text>
  )

  return (
    <FormControl position="relative" isInvalid={!!errorMessage}>
      {label && (
        <FormLabel color="onSurface" fontSize="sm" fontWeight="medium" mb="1">
          {label}
        </FormLabel>
      )}

      <Box position="relative">
        <InputGroup>
          <Input
            ref={inputRef}
            name={name}
            value={value}
            placeholder={placeholder}
            onChange={event => handleInputChange(event.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            bg="surfaceContainerHighest"
            color="onSurface"
            borderColor={errorMessage ? 'error' : 'outline'}
            borderRadius="xl"
            borderBottomLeftRadius={isDropdownVisible ? '0' : 'xl'}
            borderBottomRightRadius={isDropdownVisible ? '0' : 'xl'}
            _hover={{ borderColor: 'primary' }}
            _focus={{ borderColor: 'primary', boxShadow: 'none' }}
            _invalid={{
              borderColor: 'error',
              boxShadow: 'none',
            }}
            outline="none"
            focusBorderColor="transparent"
            errorBorderColor="transparent"
            {...inputProps}
          />

          <InputRightElement pointerEvents="none" height="full">
            <Flex align="center" justify="center" height="full" pr={2}>
              {isLoading ? (
                <Spinner size="sm" color="primary" />
              ) : (
                <Icon
                  name="expand_more"
                  size={20}
                  color="onSurfaceVariant"
                  style={{
                    transform: isDropdownVisible
                      ? 'rotate(180deg)'
                      : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              )}
            </Flex>
          </InputRightElement>
        </InputGroup>

        {isDropdownVisible && (
          <Box
            position="absolute"
            top="100%"
            left={0}
            right={0}
            bg="surfaceContainerHigh"
            borderBottomLeftRadius="xl"
            borderBottomRightRadius="xl"
            borderTopLeftRadius="0"
            borderTopRightRadius="0"
            border="1px solid"
            borderColor="outline"
            boxShadow="lg"
            overflow="hidden"
            maxH="135px"
            overflowY="auto"
            zIndex={20}
          >
            {suggestions.length === 0 && !isLoading && (
              <Flex align="center" justify="center" py={4} px={3}>
                <Text fontSize="sm" color="onSurfaceVariant">
                  {emptyMessage}
                </Text>
              </Flex>
            )}

            {suggestions.map(suggestion => {
              const isSelected = suggestion.id === selectedSuggestionId

              return (
                <Flex
                  key={suggestion.id}
                  as="button"
                  type="button"
                  width="100%"
                  textAlign="left"
                  px={4}
                  py={3}
                  direction="column"
                  bg={isSelected ? 'surfaceContainerHighest' : 'transparent'}
                  _hover={{ bg: 'surfaceContainerHighest' }}
                  onMouseDown={handleSuggestionMouseDown}
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {renderSuggestion
                    ? renderSuggestion(suggestion)
                    : renderDefaultSuggestion(suggestion)}
                </Flex>
              )
            })}
          </Box>
        )}
      </Box>

      <Flex align="center" height="20px">
        {errorMessage && (
          <Text fontSize="xs" color="error">
            {errorMessage}
          </Text>
        )}
      </Flex>
    </FormControl>
  )
})

AutocompleteInput.displayName = 'AutocompleteInput'
