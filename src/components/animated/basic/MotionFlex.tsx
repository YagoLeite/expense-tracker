'use client'

import { Flex, FlexProps } from '@chakra-ui/react'
import { motion, MotionProps } from 'framer-motion'

// Combina as props do Chakra Flex com as props do Framer Motion
type MotionFlexProps = FlexProps & MotionProps

/**
 * Componente Flex com animações do Framer Motion
 * 
 * Uso:
 * <MotionFlex
 *   initial={{ opacity: 0, y: 20 }}
 *   animate={{ opacity: 1, y: 0 }}
 *   transition={{ duration: 0.5 }}
 * >
 *   Conteúdo aqui
 * </MotionFlex>
 */
export const MotionFlex = motion.create(Flex)

// Exporta também com tipagem customizada se necessário
export type { MotionFlexProps }

