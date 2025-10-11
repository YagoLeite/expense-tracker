'use client'

import { VStack, StackProps } from '@chakra-ui/react'
import { motion, MotionProps } from 'framer-motion'

type MotionVStackProps = StackProps & MotionProps

/**
 * Componente VStack (Vertical Stack) com animações do Framer Motion
 * 
 * Uso:
 * <MotionVStack
 *   initial={{ opacity: 0, y: 20 }}
 *   animate={{ opacity: 1, y: 0 }}
 *   spacing={4}
 * >
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 * </MotionVStack>
 */
export const MotionVStack = motion.create(VStack)

export type { MotionVStackProps }

