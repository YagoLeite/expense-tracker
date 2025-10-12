'use client'

// 🏷️ Subcategory Card Logic

interface Subcategory {
  id: string
  name: string
  category_id: string
  user_id: string
  created_at: string
}

interface UseSubcategoryCardProps {
  subcategory: Subcategory
  onEdit: () => void
}

export function useSubcategoryCard({
  subcategory,
  onEdit,
}: UseSubcategoryCardProps) {
  function handleEditClick(e: React.MouseEvent) {
    e.stopPropagation()
    onEdit()
  }

  return {
    subcategory,
    handleEditClick,
  }
}
