'use client'

// 🏷️ Category Card Logic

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
  function handleEditClick(e: React.MouseEvent) {
    e.stopPropagation()
    onEdit()
  }

  return {
    category,
    handleEditClick,
  }
}
