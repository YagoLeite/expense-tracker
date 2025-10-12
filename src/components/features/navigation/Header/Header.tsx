'use client'

// 🧭 Header Component
// Navigation header com menu

import { Flex, Heading } from '@chakra-ui/react'
import { Icon } from '@/components/ui'
import { useState } from 'react'
import { Menu } from '../Menu/Menu'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <Flex
        justify="space-between"
        align="center"
        bg="surfaceContainer"
        p={4}
        borderRadius="xl"
      >
        <Heading size="md" color="onSurface">
          💰 Expense Tracker
        </Heading>

        <Flex
          as="button"
          onClick={() => setIsMenuOpen(true)}
          cursor="pointer"
          p={2}
          borderRadius="md"
          _hover={{ bg: 'surfaceContainerHigh' }}
          transition="all 0.2s"
        >
          <Icon name="menu" size={24} color="onSurface" />
        </Flex>
      </Flex>

      {/* Menu Drawer */}
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  )
}
