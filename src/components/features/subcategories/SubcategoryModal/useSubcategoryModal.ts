'use client'

// 🏷️ Subcategory Modal Logic

import { useState } from 'react'

export function useSubcategoryModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [categoryId, setCategoryId] = useState<string>('')
  const [subcategory, setSubcategory] = useState<any>(null)

  function open({
    categoryId,
    subcategory,
  }: {
    categoryId: string
    subcategory?: any
  }) {
    setCategoryId(categoryId)
    setSubcategory(subcategory || null)
    setIsEditMode(!!subcategory)
    setIsOpen(true)
  }

  function onClose() {
    setIsOpen(false)
    setIsEditMode(false)
    setCategoryId('')
    setSubcategory(null)
  }

  return {
    isOpen,
    isEditMode,
    categoryId,
    subcategory,
    open,
    onClose,
  }
}
