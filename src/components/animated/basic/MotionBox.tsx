'use client'

import { Box, BoxProps } from '@chakra-ui/react'
import { motion, MotionProps } from 'framer-motion'

type MotionBoxProps = BoxProps & MotionProps

/**
 * Componente Box com animações do Framer Motion
 * 
 * Uso:
 * <MotionBox
 *   initial={{ opacity: 0, scale: 0.8 }}
 *   animate={{ opacity: 1, scale: 1 }}
 *   whileHover={{ scale: 1.05 }}
 * >
 *   Conteúdo aqui
 * </MotionBox>
 */
export const MotionBox = motion.create(Box)

export type { MotionBoxProps }

