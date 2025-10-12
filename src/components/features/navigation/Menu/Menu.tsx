'use client'

// 📋 Menu Component
// Drawer lateral com navegação

import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  Flex,
  Heading,
  Text,
  Divider,
} from '@chakra-ui/react'
import { Icon } from '@/components/ui'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { logout } from '@/lib/auth'

interface MenuProps {
  isOpen: boolean
  onClose: () => void
}

export function Menu({ isOpen, onClose }: MenuProps) {
  const { profile } = useAuth()

  const menuItems = [
    { icon: 'home', label: 'Home', href: '/home' },
    { icon: 'receipt_long', label: 'Todas as Despesas', href: '/expenses' },
    { icon: 'category', label: 'Categorias', href: '/categories' },
    { icon: 'label', label: 'Subcategorias', href: '/subcategories' },
  ]

  return (
    <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
      <DrawerOverlay bg="onSurface/30" />
      <DrawerContent bg="surface">
        <DrawerCloseButton color="onSurface" />

        {/* Header do Menu */}
        <DrawerHeader
          bg="primaryContainer"
          borderBottomWidth="1px"
          borderColor="outline"
        >
          <Flex direction="column" gap={1}>
            <Heading size="sm" color="onPrimaryContainer">
              {profile?.first_name} {profile?.last_name}
            </Heading>
          </Flex>
        </DrawerHeader>

        <DrawerBody p={0}>
          <Flex direction="column" h="full">
            {/* Items do Menu */}
            <Flex direction="column" flex={1} py={2}>
              {menuItems.map(item => (
                <Flex
                  key={item.href}
                  as={Link}
                  href={item.href}
                  onClick={onClose}
                  align="center"
                  gap={3}
                  px={6}
                  py={3}
                  color="onSurface"
                  _hover={{ bg: 'surfaceContainer' }}
                  transition="all 0.2s"
                  cursor="pointer"
                >
                  <Icon name={item.icon} size={24} />
                  <Text fontSize="sm">{item.label}</Text>
                </Flex>
              ))}
            </Flex>

            {/* Divider */}
            <Divider borderColor="outline" />

            {/* Logout */}
            <Flex
              as="button"
              onClick={() => logout()}
              align="center"
              gap={3}
              px={6}
              py={4}
              color="error"
              _hover={{ bg: 'errorContainer' }}
              transition="all 0.2s"
              cursor="pointer"
            >
              <Icon name="logout" size={24} />
              <Text fontSize="sm">Sair</Text>
            </Flex>
          </Flex>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
}
