'use client'

import { HStack, StackProps } from '@chakra-ui/react'
import { motion, MotionProps } from 'framer-motion'

type MotionHStackProps = StackProps & MotionProps

/**
 * Componente HStack (Horizontal Stack) com animações do Framer Motion
 * 
 * Uso:
 * <MotionHStack
 *   initial={{ opacity: 0, x: -20 }}
 *   animate={{ opacity: 1, x: 0 }}
 *   spacing={4}
 * >
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 * </MotionHStack>
 */
export const MotionHStack = motion.create(HStack)

export type { MotionHStackProps }

