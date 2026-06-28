import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { FontSizes, FontWeights } from '../constants/typography';

export default function PrimaryButton({ title, onPress }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const createStyles = (colors) => StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: colors.white,
    fontSize: FontSizes.large,
    fontWeight: FontWeights.bold,
  },
});
