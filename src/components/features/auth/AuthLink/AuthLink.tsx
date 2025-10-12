// 🔗 Auth Link Component
// Server Component - Link para página de auth

import { Text } from '@chakra-ui/react'
import { MotionBox } from '@/components/animated/basic/MotionBox'
import Link from 'next/link'

interface AuthLinkProps {
  text: string
  linkText: string
  href: string
}

export function AuthLink({ text, linkText, href }: AuthLinkProps) {
  return (
    <MotionBox
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      textAlign="center"
    >
      <Text fontSize="sm" color="onSurfaceVariant">
        {text}{' '}
        <Text
          as={Link}
          href={href}
          color="primary"
          fontWeight="medium"
          _hover={{ textDecoration: 'underline' }}
        >
          {linkText}
        </Text>
      </Text>
    </MotionBox>
  )
}
