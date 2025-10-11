// 🎨 Sistema de cores semântico
// Paleta otimizada para app de gestão financeira

export const semanticTokens = {
  colors: {
    // Surface colors - Base neutra e confortável
    surface: {
      default: '#FAFAFA', // Branco levemente off-white (menos cansativo)
      _dark: '#0F0F0F', // Preto suave
    },
    surfaceContainer: {
      default: '#F5F5F5', // Cinza claríssimo
      _dark: '#1A1A1A', // Cinza escuro
    },
    surfaceContainerHigh: {
      default: '#EEEEEE', // Cinza claro
      _dark: '#262626', // Cinza médio-escuro
    },
    surfaceContainerLow: {
      default: '#FFFFFF', // Branco puro
      _dark: '#141414', // Quase preto
    },

    // On Surface (texto em cima de surface)
    onSurface: {
      default: '#1A1A1A', // Preto suave (melhor que preto puro)
      _dark: '#F5F5F5', // Branco suave
    },
    onSurfaceVariant: {
      default: '#666666', // Cinza médio
      _dark: '#A3A3A3', // Cinza claro
    },

    // Primary colors - Verde moderno (dinheiro, crescimento, positivo)
    primary: {
      default: '#10B981', // Verde esmeralda moderno
      _dark: '#34D399', // Verde mais claro no dark
    },
    onPrimary: {
      default: '#FFFFFF',
      _dark: '#1A1A1A',
    },
    primaryContainer: {
      default: '#D1FAE5', // Verde claríssimo
      _dark: '#064E3B', // Verde escuro
    },
    onPrimaryContainer: {
      default: '#065F46', // Verde escuro
      _dark: '#A7F3D0', // Verde claro
    },

    // Secondary colors - Azul/Roxo (confiança, informação)
    secondary: {
      default: '#6366F1', // Índigo moderno
      _dark: '#818CF8', // Índigo mais claro
    },
    onSecondary: {
      default: '#FFFFFF',
      _dark: '#1A1A1A',
    },
    secondaryContainer: {
      default: '#E0E7FF', // Índigo claríssimo
      _dark: '#312E81', // Índigo escuro
    },
    onSecondaryContainer: {
      default: '#3730A3', // Índigo escuro
      _dark: '#C7D2FE', // Índigo claro
    },

    // Success colors - Para metas atingidas, economias
    success: {
      default: '#14B8A6', // Teal/Verde-água
      _dark: '#2DD4BF',
    },
    onSuccess: {
      default: '#FFFFFF',
      _dark: '#1A1A1A',
    },
    successContainer: {
      default: '#CCFBF1',
      _dark: '#134E4A',
    },
    onSuccessContainer: {
      default: '#115E59',
      _dark: '#99F6E4',
    },

    // Warning colors - Alertas, limites próximos
    warning: {
      default: '#F59E0B', // Laranja/Âmbar
      _dark: '#FCD34D',
    },
    onWarning: {
      default: '#FFFFFF',
      _dark: '#1A1A1A',
    },
    warningContainer: {
      default: '#FEF3C7',
      _dark: '#78350F',
    },
    onWarningContainer: {
      default: '#92400E',
      _dark: '#FDE68A',
    },

    // Error colors - Despesas, alertas críticos
    error: {
      default: '#EF4444', // Vermelho moderno
      _dark: '#F87171',
    },
    onError: {
      default: '#FFFFFF',
      _dark: '#1A1A1A',
    },
    errorContainer: {
      default: '#FEE2E2',
      _dark: '#7F1D1D',
    },
    onErrorContainer: {
      default: '#991B1B',
      _dark: '#FECACA',
    },

    // Info colors - Informações neutras, dicas
    info: {
      default: '#3B82F6', // Azul moderno
      _dark: '#60A5FA',
    },
    onInfo: {
      default: '#FFFFFF',
      _dark: '#1A1A1A',
    },
    infoContainer: {
      default: '#DBEAFE',
      _dark: '#1E3A8A',
    },
    onInfoContainer: {
      default: '#1E40AF',
      _dark: '#BFDBFE',
    },

    // Outline
    outline: {
      default: '#E5E5E5', // Bordas suaves
      _dark: '#404040',
    },
    outlineVariant: {
      default: '#F5F5F5', // Bordas muito suaves
      _dark: '#262626',
    },
  },
}
