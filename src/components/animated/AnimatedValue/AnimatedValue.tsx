import { AnimatePresence, MotionProps, motion } from 'framer-motion'
import { ReactNode } from 'react'

const MotionBox = motion.div

interface AnimatedValueProps {
  valueKey: string
  children: ReactNode
  variants?: MotionProps
  mode?: 'sync' | 'wait' | 'popLayout'
}

const defaultMotion: MotionProps = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.25, ease: 'easeOut' },
}

export function AnimatedValue({
  valueKey,
  children,
  variants,
  mode = 'sync',
}: AnimatedValueProps) {
  const motionProps = { ...defaultMotion, ...(variants ?? {}) }

  return (
    <AnimatePresence mode={mode} custom={valueKey}>
      <MotionBox
        key={valueKey}
        style={{
          display: 'inline-flex',
          width: 'auto',
          minWidth: 'min-content',
        }}
        {...motionProps}
      >
        {children}
      </MotionBox>
    </AnimatePresence>
  )
}
