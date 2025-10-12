'use client'

// 🎨 Category Modal Component
// Client Component - Modal para criar/editar categoria

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Flex,
  Text,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverBody,
  Grid,
  Input as ChakraInput,
} from '@chakra-ui/react'
import { Button, Input, Icon } from '@/components/ui'
import { MotionBox } from '@/components/animated/basic/MotionBox'
import { AnimatePresence } from 'framer-motion'
import { forwardRef, useImperativeHandle } from 'react'
import { useCategoryModal } from './useCategoryModal'

export interface CategoryModalRef {
  openModal: (options?: { data?: any }) => void
  closeModal: () => void
}

export const CategoryModal = forwardRef<CategoryModalRef>((props, ref) => {
  const {
    isOpen,
    isEditMode,
    openModal,
    closeModal,
    register,
    errors,
    onSubmit,
    isCreating,
    selectedIcon,
    iconSearch,
    setIconSearch,
    filteredIcons,
    handleIconSelect,
    isIconPopoverOpen,
    onIconPopoverOpen,
    onIconPopoverClose,
    selectedColor,
    colors,
    handleColorSelect,
    isUpdating,
  } = useCategoryModal()

  // Expõe funções via ref
  useImperativeHandle(ref, () => ({
    openModal,
    closeModal,
  }))

  return (
    <Modal isOpen={isOpen} onClose={closeModal} size="sm" isCentered>
      <ModalOverlay bg="onSurface/30" />
      <ModalContent bg="surface" mx={4}>
        <ModalHeader color="onSurface">
          {isEditMode ? 'Editar Categoria' : 'Nova Categoria'}
        </ModalHeader>
        <ModalCloseButton color="onSurface" />

        <ModalBody pb={6}>
          <form onSubmit={onSubmit} noValidate>
            <Flex direction="column" gap={0}>
              {/* Nome */}
              <Input
                label="Nome"
                placeholder="Ex: Alimentação"
                error={errors.name}
                {...register('name')}
              />

              {/* Ícone com Popover */}
              <Flex direction="column">
                <Text
                  fontSize="sm"
                  fontWeight="medium"
                  color="onSurface"
                  mb={1.5}
                >
                  Ícone
                </Text>
                <Popover
                  placement="bottom"
                  isLazy
                  isOpen={isIconPopoverOpen}
                  onOpen={onIconPopoverOpen}
                  onClose={onIconPopoverClose}
                >
                  <PopoverTrigger>
                    <Flex
                      as="button"
                      type="button"
                      bg={selectedColor || 'surfaceContainerLow'}
                      p={3}
                      borderRadius="xl"
                      borderWidth="1px"
                      borderColor={
                        errors.icon
                          ? 'error'
                          : selectedIcon
                          ? selectedColor
                          : 'outline'
                      }
                      justify="center"
                      align="center"
                      minH="60px"
                      cursor="pointer"
                      _hover={{
                        bg: selectedColor ? selectedColor : 'surfaceContainer',
                      }}
                      transition="all 0.2s"
                    >
                      {selectedIcon ? (
                        <Icon
                          name={selectedIcon}
                          size={32}
                          color={selectedColor ? '#FFFFFF' : 'onSurface'}
                        />
                      ) : (
                        <Text color="onSurfaceVariant" fontSize="sm">
                          Selecione um ícone
                        </Text>
                      )}
                    </Flex>
                  </PopoverTrigger>
                  <PopoverContent bg="surface" borderColor="outline" w="300px">
                    <PopoverBody p={0}>
                      <Flex direction="column" maxH="320px">
                        {/* Search Bar */}
                        <Flex
                          p={3}
                          borderBottomWidth="1px"
                          borderColor="outline"
                        >
                          <ChakraInput
                            placeholder="Buscar ícone..."
                            value={iconSearch}
                            onChange={e => setIconSearch(e.target.value)}
                            size="sm"
                            bg="surfaceContainerLow"
                            borderColor="outline"
                            color="onSurface"
                            _placeholder={{ color: 'onSurfaceVariant' }}
                          />
                        </Flex>

                        {/* Grid de Ícones com Scroll */}
                        <Grid
                          templateColumns="repeat(6, 1fr)"
                          gap={1}
                          p={2}
                          overflowY="auto"
                          maxH="260px"
                        >
                          {filteredIcons.map(icon => (
                            <Flex
                              key={icon}
                              as="button"
                              type="button"
                              onClick={() => handleIconSelect({ icon })}
                              p={2}
                              justify="center"
                              align="center"
                              borderRadius="md"
                              bg={
                                selectedIcon === icon
                                  ? 'surfaceContainerHigh'
                                  : 'transparent'
                              }
                              _hover={{ bg: 'surfaceContainer' }}
                              cursor="pointer"
                            >
                              <Icon name={icon} size={24} color="onSurface" />
                            </Flex>
                          ))}
                        </Grid>
                      </Flex>
                    </PopoverBody>
                  </PopoverContent>
                </Popover>

                {/* Espaço reservado para erro (sempre ocupado) */}
                <div style={{ height: '24px', paddingTop: '4px' }}>
                  <AnimatePresence>
                    {errors.icon && (
                      <MotionBox
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Text fontSize="xs" color="error">
                          {errors.icon.message}
                        </Text>
                      </MotionBox>
                    )}
                  </AnimatePresence>
                </div>
              </Flex>

              {/* Cor - Círculos */}
              <Flex direction="column">
                <Text
                  fontSize="sm"
                  fontWeight="medium"
                  color="onSurface"
                  mb={1.5}
                >
                  Cor
                </Text>
                <Flex gap={2} flexWrap="wrap">
                  {colors.map(colorOption => (
                    <Flex
                      key={colorOption.value}
                      as="button"
                      type="button"
                      onClick={() =>
                        handleColorSelect({ color: colorOption.value })
                      }
                      w="40px"
                      h="40px"
                      borderRadius="full"
                      bg={colorOption.value}
                      justify="center"
                      align="center"
                      cursor="pointer"
                      borderWidth="3px"
                      borderColor={
                        selectedColor === colorOption.value
                          ? 'onSurface'
                          : 'transparent'
                      }
                      _hover={{ transform: 'scale(1.1)' }}
                      transition="all 0.2s"
                    >
                      {selectedColor === colorOption.value && (
                        <Icon name="check" size={20} color="#FFFFFF" />
                      )}
                    </Flex>
                  ))}
                </Flex>

                {/* Espaço reservado para erro (sempre ocupado) */}
                <div style={{ height: '24px', paddingTop: '4px' }}>
                  <AnimatePresence>
                    {errors.color && (
                      <MotionBox
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Text fontSize="xs" color="error">
                          {errors.color.message}
                        </Text>
                      </MotionBox>
                    )}
                  </AnimatePresence>
                </div>
              </Flex>

              {/* Botões */}
              <Flex gap={3} mt={4}>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={closeModal}
                  isDisabled={isCreating}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  isLoading={isCreating || isUpdating}
                >
                  {isEditMode ? 'Salvar' : 'Criar'}
                </Button>
              </Flex>
            </Flex>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
})

CategoryModal.displayName = 'CategoryModal'
