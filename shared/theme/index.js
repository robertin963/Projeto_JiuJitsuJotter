// Tema baseado na logo oficial do JiuJitsuJotter
export const theme = {
  colors: {
    // Cores principais da logo
    primary: '#FF6B35',      // Laranja - botões principais, destaques
    secondary: '#FFD23F',    // Amarelo - elementos secundários, alertas
    background: '#000000',   // Preto - fundo principal
    surface: '#1A1A1A',      // Cinza escuro - cards, superfícies
    text: '#FFFFFF',         // Branco - texto principal
    textSecondary: '#CCCCCC', // Cinza claro - texto secundário
    
    // Cores de apoio
    accent: '#4A90E2',       // Azul - links, informações
    warning: '#FFD23F',      // Amarelo - alertas, avisos
    error: '#FF4444',        // Vermelho - erros, perigos
    success: '#4CAF50',      // Verde - sucesso, confirmações
    info: '#4A90E2',         // Azul - informações neutras
    
    // Cores específicas do jiu-jitsu
    belt: {
      white: '#FFFFFF',
      blue: '#4A90E2',
      purple: '#8E44AD',
      brown: '#8B4513',
      black: '#000000'
    }
  },
  
  // Espaçamentos
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48
  },
  
  // Tipografia
  typography: {
    fontFamily: {
      primary: 'System', // Será sobrescrito por cada plataforma
      secondary: 'System'
    },
    fontSize: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
      xxl: 24,
      xxxl: 32
    },
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
      bold: '700'
    }
  },
  
  // Bordas e sombras
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    round: 50
  },
  
  shadows: {
    sm: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
    md: '0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23)',
    lg: '0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23)'
  }
};

// Tema específico para React Native
export const mobileTheme = {
  ...theme,
  typography: {
    ...theme.typography,
    fontFamily: {
      primary: 'System',
      secondary: 'System'
    }
  }
};

// Tema específico para React Web
export const webTheme = {
  ...theme,
  typography: {
    ...theme.typography,
    fontFamily: {
      primary: '"Roboto", "Helvetica", "Arial", sans-serif',
      secondary: '"Roboto", "Helvetica", "Arial", sans-serif'
    }
  }
};
