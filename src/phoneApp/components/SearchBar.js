import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FontSizes } from '../constants/typography';

/**
 * Wolt-style search bar — a rounded input with a search icon.
 */
export default function SearchBar({ value, onChangeText, placeholder = 'Search' }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <Ionicons name="search" size={18} color={colors.white} style={styles.icon} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.white}
      />
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.floatingButton,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flex: 1,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: FontSizes.body,
    color: colors.white,
    padding: 0,
  },
});
