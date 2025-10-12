// 🗄️ TIPOS DO BANCO DE DADOS
// Baseado na estrutura das tabelas do Supabase

// ============================================
// USER PROFILE
// ============================================
export interface Profile {
  id: string // UUID
  first_name: string
  last_name: string
  created_at: string
  updated_at: string
}

export interface CreateProfileInput {
  id: string // vem do auth.users
  first_name: string
  last_name: string
}

// ============================================
// CATEGORY
// ============================================
export interface Category {
  id: string // UUID
  user_id: string
  name: string
  icon?: string | null
  color?: string | null
  created_at: string
  updated_at: string
}

export interface CreateCategoryInput {
  name: string
  icon?: string
  color?: string
}

export interface UpdateCategoryInput {
  name?: string
  icon?: string
  color?: string
}

// ============================================
// SUBCATEGORY
// ============================================
export interface Subcategory {
  id: string // UUID
  user_id: string
  category_id?: string | null
  name: string
  created_at: string
  updated_at: string
}

export interface CreateSubcategoryInput {
  name: string
  category_id?: string | null
}

export interface UpdateSubcategoryInput {
  name?: string
  category_id?: string | null
}

// ============================================
// EXPENSE
// ============================================
export interface Expense {
  id: string // UUID
  user_id: string
  category_id?: string | null
  subcategory_id?: string | null
  subcategory_custom?: string | null
  amount: number
  description?: string | null
  date: string // ISO date (YYYY-MM-DD)
  created_at: string
  updated_at: string
}

export interface CreateExpenseInput {
  category_id?: string | null
  subcategory_id?: string | null
  subcategory_custom?: string | null
  amount: number
  description?: string
  date: string // ISO date
}

export interface UpdateExpenseInput {
  category_id?: string | null
  subcategory_id?: string | null
  subcategory_custom?: string | null
  amount?: number
  description?: string | null
  date?: string
}

// ============================================
// AUTH
// ============================================
export interface RegisterInput {
  email: string
  password: string
  first_name: string
  last_name: string
}

export interface LoginInput {
  email: string
  password: string
}

export interface AuthResponse {
  user: {
    id: string
    email: string
  }
  profile?: Profile
}
