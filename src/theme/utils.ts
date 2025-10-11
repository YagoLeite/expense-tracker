// 🎨 Utilitários para trabalhar com cores

/**
 * Aplica opacidade a uma cor semântica
 *
 * Uso no Chakra UI:
 * - bg="primary" -> cor sólida
 * - bg="primary/50" -> 50% de opacidade (sintaxe nativa do Chakra)
 *
 * Ou usando CSS variables:
 * - style={{ backgroundColor: `color-mix(in srgb, var(--chakra-colors-primary) 50%, transparent)` }}
 *
 * Para facilitar, você pode usar diretamente no Chakra:
 * <Box bg="primary" opacity={0.5}>...</Box>
 *
 * Ou com alpha no próprio token (recomendado):
 * <Box bg="primary/50">...</Box> // 50% de opacidade
 * <Box bg="primary/80">...</Box> // 80% de opacidade
 */

// Não é necessário criar uma função, o Chakra já suporta nativamente!
// Exemplos de uso:

// ✅ Cor com opacidade via prop opacity
// <Box bg="onSurface" opacity={0.5}>Texto</Box>

// ✅ Cor com opacidade via sintaxe /alpha (recomendado)
// <Box bg="onSurface/50">Texto</Box>

// ✅ Cor com opacidade via rgba
// <Box bg="rgba(0,0,0,0.5)">Texto</Box>

export {}
