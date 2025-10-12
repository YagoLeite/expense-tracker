'use client'

// 🎯 Action Popover Logic

import { useDisclosure } from '@chakra-ui/react'

interface UseActionPopoverProps {
  onEdit: () => void
  onDelete: () => void
}

export function useActionPopover({ onEdit, onDelete }: UseActionPopoverProps) {
  const { isOpen, onOpen, onClose } = useDisclosure()

  function handleEdit(e: React.MouseEvent) {
    e.stopPropagation()
    onClose()
    onEdit()
  }

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation()
    onClose()
    onDelete()
  }

  return {
    isOpen,
    onOpen,
    onClose,
    handleEdit,
    handleDelete,
  }
}
