import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { createHomeStyles } from '../screens/HomeScreen/HomeScreen.styles';
import SearchBar from './SearchBar';

export default function HomeBottomBar({ searchQuery, onSearchChange }) {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const navigation = useNavigation();

  return (
    <View style={homeStyles.floatingBar}>
      <TouchableOpacity 
        style={homeStyles.cartButton} 
        onPress={() => navigation.navigate('Cart')}
      >
        <Ionicons name="cart" size={24} color={colors.white} />
      </TouchableOpacity>
      <SearchBar
        placeholder="Search restaurants or food"
        value={searchQuery}
        onChangeText={onSearchChange}
      />
    </View>
  );
}
