import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { FontSizes, FontWeights } from '../constants/typography';

export default function FormInput({ label, value, onChangeText, placeholder, secureTextEntry, autoCapitalize, keyboardType }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
      />
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: FontSizes.medium,
    fontWeight: FontWeights.semiBold,
    color: colors.textDark,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.inputBackground,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: FontSizes.body,
    color: colors.textDark,
  },
});
