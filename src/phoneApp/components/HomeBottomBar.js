import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { homeStyles } from '../screens/HomeScreen/HomeScreen.styles';
import SearchBar from './SearchBar';

export default function HomeBottomBar({ searchQuery, onSearchChange, onOrdersPress }) {
  return (
    <View style={homeStyles.floatingBar}>
      <TouchableOpacity style={homeStyles.ordersButton} onPress={onOrdersPress}>
        <Ionicons name="basket-outline" size={22} color={Colors.white} />
      </TouchableOpacity>
      <SearchBar
        placeholder="Search restaurants or food"
        value={searchQuery}
        onChangeText={onSearchChange}
      />
    </View>
  );
}
