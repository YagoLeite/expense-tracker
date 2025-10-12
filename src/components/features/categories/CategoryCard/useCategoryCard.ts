'use client'

// 🏷️ Category Card Logic

import { useState } from 'react'

interface Category {
  id: string
  name: string
  icon: string
  color: string
  subcategories: Array<{ id: string; name: string }>
}

interface UseCategoryCardProps {
  category: Category
  onEdit: () => void
}

export function useCategoryCard({ category, onEdit }: UseCategoryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  function toggleExpand() {
    setIsExpanded(!isExpanded)
  }

  function handleEditClick(e: React.MouseEvent) {
    e.stopPropagation()
    onEdit()
  }

  return {
    category,
    isExpanded,
    toggleExpand,
    handleEditClick,
  }
}
