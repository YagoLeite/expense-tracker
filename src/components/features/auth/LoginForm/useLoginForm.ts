'use client'

// 🔐 Login Form Logic
// Toda a lógica do formulário de login

import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useRouter } from 'next/navigation'
import * as yup from 'yup'
import { useLogin } from '@/query/login/useLogin'

// Schema de validação
const loginSchema = yup.object({
  email: yup.string().required('Email é obrigatório').email('Email inválido'),
  password: yup
    .string()
    .required('Senha é obrigatória')
    .min(6, 'Mínimo 6 caracteres'),
})

type LoginFormData = {
  email: string
  password: string
}

export function useLoginForm() {
  const router = useRouter()
  const {
    mutate: loginMutate,
    isPending,
    isError,
    error,
  } = useLogin({
    onSuccess,
    onError,
  })

  const form = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema) as any,
  })

  const onSubmit = ({ email, password }: LoginFormData) => {
    loginMutate({ email, password })
  }

  // Callbacks - declarados como function para hoisting
  function onSuccess() {
    router.push('/home')
  }

  function onError(error: any) {
    console.error('Erro no login:', error)
    // Aqui você pode adicionar toast depois
  }

  return {
    register: form.register,
    handleSubmit: form.handleSubmit,
    errors: form.formState.errors,
    isLoading: isPending,
    isError,
    error,
    onSubmit,
  }
}
