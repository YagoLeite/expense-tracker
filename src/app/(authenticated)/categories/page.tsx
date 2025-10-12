// 🏷️ Página de Categorias
// Server Component

import { CategoriesPage } from '@/components/page/CategoriesPage/CategoriesPage'
import { getCategoriesFromServer } from '@/query/getCategories/getCategoriesFromServer'

export default async function Page() {
  const initialCategories = await getCategoriesFromServer()

  return <CategoriesPage initialCategories={initialCategories} />
}
