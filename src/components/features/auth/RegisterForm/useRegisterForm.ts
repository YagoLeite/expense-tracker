'use client'

// 📝 Register Form Logic
// Toda a lógica do formulário de registro

import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useRouter } from 'next/navigation'
import * as yup from 'yup'
import { useRegister } from '@/query/register/useRegister'

// Schema de validação
const registerSchema = yup.object({
  first_name: yup.string().required('Nome é obrigatório'),
  last_name: yup.string().required('Sobrenome é obrigatório'),
  email: yup.string().required('Email é obrigatório').email('Email inválido'),
  password: yup
    .string()
    .required('Senha é obrigatória')
    .min(6, 'Mínimo 6 caracteres'),
})

type RegisterFormData = {
  first_name: string
  last_name: string
  email: string
  password: string
}

export function useRegisterForm() {
  const router = useRouter()

  const {
    mutate: registerMutate,
    isPending,
    isError,
    error,
  } = useRegister({
    onSuccess,
    onError,
  })

  const form = useForm<RegisterFormData>({
    resolver: yupResolver(registerSchema) as any,
  })

  const onSubmit = ({
    email,
    password,
    first_name,
    last_name,
  }: RegisterFormData) => {
    registerMutate({ email, password, first_name, last_name })
  }

  // Callbacks - declarados como function para hoisting
  function onSuccess() {
    // Vai para o login após criar conta
    router.push('/login')
  }

  function onError(error: any) {
    console.error('Erro ao criar conta:', error)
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
