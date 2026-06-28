/**
 * Centralized color palettes for the app.
 */

const baseColors = {
  primary: '#00c2e8',
  ratingGold: '#ff9800',
  tabInactive: '#999999',
};

export const lightColors = {
  ...baseColors,
  white: '#ffffff',
  inputBackground: '#f8f9fa',
  textDark: '#333333',
  textSecondary: '#666666',
  placeholder: '#999999',
  inputBorder: '#e1e1e1',
  searchBackground: '#f5f5f5',
  cardShadow: 'rgba(0, 0, 0, 0.08)',
  floatingButton: '#1a1a1a',
  background: '#ffffff',
};

export const darkColors = {
  ...baseColors,
  white: '#121212', // Dark background replacing white
  inputBackground: '#1e1e1e',
  textDark: '#ffffff', // White text replacing dark text
  textSecondary: '#aaaaaa',
  placeholder: '#666666',
  inputBorder: '#333333',
  searchBackground: '#1e1e1e',
  cardShadow: 'rgba(255, 255, 255, 0.05)',
  floatingButton: '#00c2e8', // Primary color for floating button in dark mode
  background: '#121212',
};

// Default export for backwards compatibility
export const Colors = lightColors;
