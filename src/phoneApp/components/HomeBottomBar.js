import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { homeStyles } from '../screens/HomeScreen/HomeScreen.styles';
import SearchBar from './SearchBar';

export default function HomeBottomBar({ searchQuery, onSearchChange }) {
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
