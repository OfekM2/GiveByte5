import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { FontSizes } from '../constants/typography';

/**
 * Wolt-style search bar — a rounded input with a search icon.
 * Currently static (no search logic). Accepts standard TextInput props
 * so it's ready to wire up later.
 */
export default function SearchBar({ value, onChangeText, placeholder = 'Search' }) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={18} color={Colors.white} style={styles.icon} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.white}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.floatingButton,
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
    color: Colors.white,
    padding: 0,
  },
});
