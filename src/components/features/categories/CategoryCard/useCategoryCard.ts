'use client'

// 🏷️ Category Card Logic

import { useState } from 'react'

interface Category {
  id: string
  name: string
  icon: string
  color: string
  user_id: string
  created_at: string
}

interface UseCategoryCardProps {
  category: Category
  onEdit: () => void
}

export function useCategoryCard({ category, onEdit }: UseCategoryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  function toggleExpand() {
    setIsExpanded(prev => !prev)
  }

  function handleEditClick(e: React.MouseEvent) {
    e.stopPropagation()
    onEdit()
  }

  function handleAddSubcategory(e: React.MouseEvent) {
    e.stopPropagation()
    // TODO: Abrir modal de criar subcategoria
    console.log('Adicionar subcategoria para:', category.name)
  }

  return {
    category,
    isExpanded,
    toggleExpand,
    handleEditClick,
    handleAddSubcategory,
  }
}
