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
  onAddSubcategory: () => void
}

export function useCategoryCard({
  category,
  onEdit,
  onAddSubcategory,
}: UseCategoryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  function toggleExpand() {
    setIsExpanded(prev => !prev)
  }

  function handleEditClick(e: React.MouseEvent) {
    e.stopPropagation()
    onEdit()
  }

  function handleAddSubcategoryClick(e: React.MouseEvent) {
    e.stopPropagation()
    onAddSubcategory()
  }

  return {
    category,
    isExpanded,
    toggleExpand,
    handleEditClick,
    handleAddSubcategory: handleAddSubcategoryClick,
  }
}
