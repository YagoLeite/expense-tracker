// 🎨 Cores disponíveis para categorias
// Paleta curada de 10 cores vibrantes

export const CATEGORY_COLORS = [
  { name: 'Verde', value: '#10B981' }, // Emerald
  { name: 'Azul', value: '#3B82F6' }, // Blue
  { name: 'Roxo', value: '#8B5CF6' }, // Violet
  { name: 'Rosa', value: '#EC4899' }, // Pink
  { name: 'Vermelho', value: '#EF4444' }, // Red
  { name: 'Laranja', value: '#F97316' }, // Orange
  { name: 'Amarelo', value: '#EAB308' }, // Yellow
  { name: 'Ciano', value: '#06B6D4' }, // Cyan
  { name: 'Índigo', value: '#6366F1' }, // Indigo
  { name: 'Cinza', value: '#6B7280' }, // Gray
] as const

export type CategoryColor = (typeof CATEGORY_COLORS)[number]['value']
