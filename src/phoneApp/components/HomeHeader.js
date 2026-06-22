import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { homeStyles } from '../screens/HomeScreen/HomeScreen.styles';

export default function HomeHeader({ onProfilePress }) {
  return (
    <View style={homeStyles.header}>
      <View style={homeStyles.headerLeft}>
        <Ionicons name="notifications-outline" size={24} color={Colors.textDark} />
      </View>
      <TouchableOpacity style={homeStyles.headerLeft}>
        <Ionicons name="location-outline" size={18} color={Colors.textDark} />
        <Text style={homeStyles.locationText}>My Location</Text>
        <Ionicons name="chevron-down" size={16} color={Colors.textDark} />
      </TouchableOpacity>
      <TouchableOpacity onPress={onProfilePress}>
        <View style={homeStyles.avatar} />
      </TouchableOpacity>
    </View>
  );
}
