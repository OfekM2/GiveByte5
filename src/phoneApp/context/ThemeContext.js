import React, { createContext, useState, useContext, useMemo } from 'react';
import { lightColors, darkColors } from '../constants/colors';

const ThemeContext = createContext({
  isDarkMode: false,
  toggleTheme: () => {},
  setLightMode: () => {},
  colors: lightColors,
});

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const setLightMode = () => {
    setIsDarkMode(false);
  };

  const colors = useMemo(() => (isDarkMode ? darkColors : lightColors), [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, setLightMode, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
