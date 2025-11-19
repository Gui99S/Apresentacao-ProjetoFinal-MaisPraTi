// Paleta de cores global da apresentação
export const colors = {
  // Cores principais
  primary: '#6366f1',      // Indigo vibrante
  secondary: '#8b5cf6',    // Roxo
  accent: '#ec4899',       // Rosa
  
  // Backgrounds
  bgDark: '#1a1a1a',       // Cinza escuro neutro
  bgLight: '#2a2a2a',      // Cinza médio neutro
  bgCard: '#3a3a3a',       // Cinza card
  
  // Texto
  textPrimary: '#f8fafc',  // Branco suave
  textSecondary: '#fff', // Branco
  textMuted: '#cbd5e1',    // Cinza claro
  
  // Acentos
  success: '#10b981',      // Verde
  warning: '#f59e0b',      // Laranja
  info: '#3b82f6',         // Azul
};

// Exportar CSS variables para uso direto no CSS
export const cssVariables = `
:root {
  --color-primary: ${colors.primary};
  --color-secondary: ${colors.secondary};
  --color-accent: ${colors.accent};
  
  --color-bg-dark: ${colors.bgDark};
  --color-bg-light: ${colors.bgLight};
  --color-bg-card: ${colors.bgCard};
  
  --color-text-primary: ${colors.textPrimary};
  --color-text-secondary: ${colors.textSecondary};
  --color-text-muted: ${colors.textMuted};
  
  --color-success: ${colors.success};
  --color-warning: ${colors.warning};
  --color-info: ${colors.info};
}
`;
