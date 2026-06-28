import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createHomeStyles } from '../screens/HomeScreen/HomeScreen.styles';
import SearchBar from './SearchBar';

export default function HomeBottomBar({ searchQuery, onSearchChange }) {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  return (
    <View style={homeStyles.floatingBar}>
      <SearchBar
        placeholder="Search restaurants or food"
        value={searchQuery}
        onChangeText={onSearchChange}
      />
    </View>
  );
}
