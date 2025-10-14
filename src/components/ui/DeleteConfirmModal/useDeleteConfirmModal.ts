'use client'

// 🗑️ Delete Confirm Modal Logic

import { useRef, useState } from 'react'
import { useDisclosure } from '@chakra-ui/react'

export function useDeleteConfirmModal() {
  const { isOpen, onOpen, onClose: closeModal } = useDisclosure()
  const [itemName, setItemName] = useState('')
  const [itemType, setItemType] = useState<
    'categoria' | 'subcategoria' | 'despesa'
  >('categoria')
  const [isDeleting, setIsDeleting] = useState(false)
  const onConfirmRef = useRef<(() => Promise<void> | void) | null>(null)

  function open({
    itemName,
    itemType,
    onConfirm,
  }: {
    itemName: string
    itemType: 'categoria' | 'subcategoria' | 'despesa'
    onConfirm: () => Promise<void> | void
  }) {
    setItemName(itemName)
    setItemType(itemType)
    onConfirmRef.current = onConfirm
    onOpen()
  }

  function onClose() {
    setItemName('')
    setItemType('categoria')
    setIsDeleting(false)
    onConfirmRef.current = null
    closeModal()
  }

  async function handleConfirm() {
    if (!onConfirmRef.current) return

    setIsDeleting(true)
    try {
      await onConfirmRef.current()
      onClose()
    } catch (error) {
      setIsDeleting(false)
    }
  }

  return {
    isOpen,
    onClose,
    itemName,
    itemType,
    isDeleting,
    handleConfirm,
    open,
  }
}
